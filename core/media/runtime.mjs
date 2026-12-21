import { mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { describeMediaProvider, discoverMediaProviders } from '../../adapters/media/registry.mjs';

const MEDIA_STATES = new Set(['submitted', 'processing', 'completed', 'failed', 'awaiting_assistant']);
const UPLOAD_TYPES = new Map([
  ['image/jpeg', { type: 'image', extension: 'jpg' }], ['image/png', { type: 'image', extension: 'png' }],
  ['image/webp', { type: 'image', extension: 'webp' }], ['image/gif', { type: 'image', extension: 'gif' }],
  ['image/avif', { type: 'image', extension: 'avif' }], ['video/mp4', { type: 'video', extension: 'mp4' }],
  ['video/webm', { type: 'video', extension: 'webm' }], ['video/quicktime', { type: 'video', extension: 'mov' }],
  ['audio/mpeg', { type: 'audio', extension: 'mp3' }], ['audio/wav', { type: 'audio', extension: 'wav' }],
  ['audio/ogg', { type: 'audio', extension: 'ogg' }], ['audio/mp4', { type: 'audio', extension: 'm4a' }],
  ['audio/x-wav', { type: 'audio', extension: 'wav' }], ['audio/aac', { type: 'audio', extension: 'aac' }],
  ['audio/x-m4a', { type: 'audio', extension: 'm4a' }]
]);

export async function createMediaRuntime(rootDir) {
  const registry = await discoverMediaProviders(rootDir);
  const jobs = new Map();
  const assets = new Map();
  const mediaDir = path.join(rootDir, 'data', 'media');
  await mkdir(mediaDir, { recursive: true });
  const statePath = path.join(mediaDir, 'runtime-state.json');
  try {
    const state = JSON.parse(await readFile(statePath, 'utf8'));
    for (const job of state.jobs || []) jobs.set(job.id, job);
    for (const asset of state.assets || []) if (!asset.local_path || isWithin(asset.local_path, mediaDir)) assets.set(asset.id, asset);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  const persistState = async () => {
    const temporaryPath = `${statePath}.${randomUUID()}.tmp`;
    const payload = JSON.stringify({ version: 1, jobs: [...jobs.values()], assets: [...assets.values()] }, null, 2);
    await writeFile(temporaryPath, payload, { encoding: 'utf8', flag: 'wx' });
    await rename(temporaryPath, statePath);
  };

  return {
    listProviders() { return registry.providers.map(describeMediaProvider); },
    listAssets() {
      return [...assets.values()]
        .sort((left, right) => String(right.created_at || '').localeCompare(String(left.created_at || '')))
        .map(publicAsset);
    },
    async importAsset({ data, file_name, mime_type } = {}) {
      const mimeType = String(mime_type || '').split(';', 1)[0].trim().toLowerCase();
      const uploadType = UPLOAD_TYPES.get(mimeType);
      if (!uploadType) throw Object.assign(new TypeError('unsupported_media_type'), { status: 415 });
      const payload = Buffer.isBuffer(data) ? data : Buffer.from(data || []);
      if (!payload.length) throw Object.assign(new TypeError('empty_media_file'), { status: 400 });
      const id = `asset-${randomUUID()}`;
      const localPath = path.join(mediaDir, `${id}.${uploadType.extension}`);
      const safeName = sanitizeFileName(file_name, uploadType.extension);
      await writeFile(localPath, payload, { flag: 'wx' });
      const stored = {
        id, type: uploadType.type, mime_type: mimeType, index: 0, local_path: localPath,
        url: '', file_name: safeName, source: 'uploaded', created_at: new Date().toISOString()
      };
      assets.set(id, stored);
      try {
        await persistState();
      } catch (error) {
        assets.delete(id);
        await unlink(localPath).catch(() => {});
        throw error;
      }
      return publicAsset(stored);
    },
    async submit(input = {}) {
      const request = normalizeRequest(input);
      const provider = selectProvider(registry, request);
      const job = {
        contract_version: 'media-job/1.0',
        id: `media-${randomUUID()}`,
        status: 'submitted',
        provider_id: provider.id,
        created_at: new Date().toISOString(),
        request,
        assets: [],
        message: ''
      };
      jobs.set(job.id, job);
      if (!provider.ready) {
        job.status = 'awaiting_assistant';
        job.message = 'Media provider is not configured. Use the AI assistant fallback or configure the provider locally.';
        job.assistant_prompt = request.prompts.join('\n\n');
        await persistState();
        return publicJob(job);
      }
      try {
        const result = await provider.instance.submit({ jobId: job.id, request });
        await applyProviderResult(job, result, provider, { mediaDir, assets });
      } catch (error) {
        job.status = 'failed';
        job.message = error.message;
      }
      await persistState();
      return publicJob(job);
    },
    getJob(id) {
      const job = jobs.get(id);
      if (!job) return null;
      return publicJob(job);
    },
    async refreshJob(id) {
      const job = jobs.get(id);
      if (!job) return null;
      if (!['submitted', 'processing'].includes(job.status)) return publicJob(job);
      const provider = registry.byId.get(job.provider_id);
      if (!provider?.instance.poll || !job.provider_job_id) return publicJob(job);
      try {
        const result = await provider.instance.poll({ jobId: job.id, providerJobId: job.provider_job_id, request: job.request });
        await applyProviderResult(job, result, provider, { mediaDir, assets });
      } catch (error) {
        job.status = 'failed';
        job.message = error.message;
      }
      await persistState();
      return publicJob(job);
    },
    getAsset(id) {
      const asset = assets.get(id);
      return asset ? { ...asset } : null;
    }
  };
}

function normalizeRequest(input) {
  const assetType = input.asset_type || (input.mode === 'text_to_image' ? 'image' : 'video');
  const mode = input.mode || (assetType === 'image' ? 'text_to_image' : 'text_to_video');
  if (!['image', 'video'].includes(assetType)) throw new TypeError('asset_type must be image or video');
  if (!['text_to_image', 'image_to_video', 'text_to_video'].includes(mode)) throw new TypeError('unsupported media mode');
  if (assetType === 'image' && mode !== 'text_to_image') throw new TypeError('image jobs only support text_to_image');
  if (assetType === 'video' && mode === 'text_to_image') throw new TypeError('video jobs require image_to_video or text_to_video');
  const prompts = Array.isArray(input.prompts) ? input.prompts.map((prompt) => String(prompt).trim()).filter(Boolean) : [input.prompt].map((prompt) => String(prompt || '').trim()).filter(Boolean);
  if (!prompts.length) throw new TypeError('media job requires prompt or prompts');
  const count = Number.isInteger(input.count) ? input.count : prompts.length;
  if (count < 1 || count > 12) throw new TypeError('media job count must be between 1 and 12');
  return {
    provider_id: input.provider_id || input.provider || null,
    asset_type: assetType,
    mode,
    prompts,
    count,
    source_asset_ids: Array.isArray(input.source_asset_ids) ? input.source_asset_ids.map(String) : [],
    aspect_ratio: input.aspect_ratio || null,
    duration_seconds: input.duration_seconds || null,
    options: isPlainObject(input.options) ? redactObject(input.options) : {},
    metadata: isPlainObject(input.metadata) ? redactObject(input.metadata) : {}
  };
}

function selectProvider(registry, request) {
  const explicitId = request.provider_id || request.provider;
  if (explicitId) {
    const provider = registry.byId.get(explicitId);
    if (!provider) throw new Error(`Unknown media provider: ${explicitId}`);
    if (!provider.manifest.capabilities.includes(request.mode)) throw new Error(`Media provider ${explicitId} does not support ${request.mode}`);
    return provider;
  }
  return registry.providers.find((provider) => provider.ready && provider.manifest.capabilities.includes(request.mode))
    || registry.providers.find((provider) => provider.id === 'local-preview' && provider.manifest.capabilities.includes(request.mode))
    || registry.providers.find((provider) => provider.manifest.capabilities.includes(request.mode));
}

async function applyProviderResult(job, result = {}, provider, context) {
  const status = result.status || 'processing';
  if (!MEDIA_STATES.has(status)) throw new Error(`Unsupported media job state: ${status}`);
  job.status = status;
  job.message = result.message || '';
  if (result.provider_job_id) job.provider_job_id = result.provider_job_id;
  if (result.assistant_prompt) job.assistant_prompt = result.assistant_prompt;
  if (Array.isArray(result.assets)) {
    job.assets = [];
    for (const [index, asset] of result.assets.entries()) job.assets.push(await persistAsset(asset, job, provider, index, context));
  }
}

async function persistAsset(asset, job, provider, index, { mediaDir, assets }) {
  const id = `asset-${randomUUID()}`;
  const mimeType = asset.mime_type || (job.request.asset_type === 'video' ? 'video/mp4' : 'image/png');
  const extension = mimeType.includes('mp4') ? 'mp4' : mimeType.includes('webm') ? 'webm' : 'png';
  let localPath = '';
  if (asset.data) {
    localPath = path.join(mediaDir, `${job.id}-${index + 1}.${extension}`);
    await writeFile(localPath, Buffer.from(asset.data, 'base64'));
  } else if (asset.local_path) {
    localPath = path.resolve(asset.local_path);
    if (!isWithin(localPath, mediaDir)) throw new Error('Provider asset path must stay inside the local media directory');
  }
  const stored = { id, type: job.request.asset_type, mime_type: mimeType, index, local_path: localPath, url: asset.url || '', file_name: `${job.id}-${index + 1}.${extension}`, source: 'generated', created_at: new Date().toISOString() };
  assets.set(id, stored);
  return publicAsset(stored);
}

function publicJob(job) {
  return {
    contract_version: job.contract_version,
    id: job.id,
    status: job.status,
    provider_id: job.provider_id,
    created_at: job.created_at,
    request: job.request,
    assets: job.assets,
    message: job.message,
    assistant_prompt: job.assistant_prompt,
    provider_job_id: job.provider_job_id
  };
}

function publicAsset(asset) {
  return {
    id: asset.id,
    type: asset.type,
    mime_type: asset.mime_type,
    index: asset.index,
    file_name: asset.file_name,
    source: asset.source || 'generated',
    created_at: asset.created_at || null,
    preview_url: asset.local_path ? `/v1/media/assets/${asset.id}` : asset.url || null,
    download_url: asset.local_path ? `/v1/media/assets/${asset.id}/download` : asset.url || null
  };
}

function sanitizeFileName(value, extension) {
  const basename = path.basename(String(value || 'upload'));
  const stem = basename.replace(/\.[^.]*$/, '').replace(/[^\p{L}\p{N}._() -]/gu, '_').trim().slice(0, 100) || 'upload';
  return `${stem}.${extension}`;
}

function isPlainObject(value) { return value !== null && typeof value === 'object' && !Array.isArray(value); }

function redactObject(value) {
  if (Array.isArray(value)) return value.map(redactObject);
  if (!isPlainObject(value)) return value;
  return Object.fromEntries(Object.entries(value).filter(([key]) => !/(api[-_]?key|token|secret|authorization|password)/i.test(key)).map(([key, child]) => [key, redactObject(child)]));
}

function isWithin(filePath, directory) {
  const relative = path.relative(path.resolve(directory), path.resolve(filePath));
  return relative === '' || (!relative.startsWith('..') && !path.isAbsolute(relative));
}
