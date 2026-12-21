import test from 'node:test';
import assert from 'node:assert/strict';
import { cp, mkdtemp, mkdir, readFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createMediaRuntime } from '../core/media/runtime.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));

test('local media jobs survive a runtime restart without persisting credential fields', async () => {
  const temporary = await mkdtemp(path.join(os.tmpdir(), 'sayelf-media-state-'));
  try {
    for (const directory of ['schemas', 'config', 'core', 'adapters/media', 'adapters/providers']) {
      await mkdir(path.join(temporary, directory), { recursive: true });
      await cp(path.join(root, directory), path.join(temporary, directory), { recursive: true });
    }
    await mkdir(path.join(temporary, 'plugins/media-providers'), { recursive: true });
    const firstRuntime = await createMediaRuntime(temporary);
    const submitted = await firstRuntime.submit({ provider_id: 'local-preview', asset_type: 'image', mode: 'text_to_image', prompt: 'private creative' });
    const secondRuntime = await createMediaRuntime(temporary);
    assert.equal(secondRuntime.getJob(submitted.id).status, 'awaiting_assistant');
    const stored = await readFile(path.join(temporary, 'data/media/runtime-state.json'), 'utf8');
    assert.match(stored, /private creative/);
    assert.doesNotMatch(stored, /apiKey|OPENAI_API_KEY|secret-value/);
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
});
