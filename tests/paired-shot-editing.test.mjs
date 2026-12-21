import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createDualOutputRuntime } from '../core/dual-output/runtime.mjs';
import { buildPromptPackage, updatePairedShot } from '../interfaces/api/web/prompt-output.mjs';

test('editing a paired story shot keeps image/video ids aligned and marks media stale', async () => {
  const runtime = await createDualOutputRuntime();
  const result = await runtime.execute({ idea: '狐狸发现一盏灯', duration_seconds: 12, preferred_skill_id: 'visual-storytelling' });
  const example = JSON.parse(fs.readFileSync(new URL('../examples/story-sequence/shot-01.json', import.meta.url), 'utf8'));
  const spec = { ...example, mode: 'story_sequence' };
  const promptPackage = buildPromptPackage({ spec, compiledPrompt: 'base prompt', dualOutput: result.output, planning: result.plan });
  const shot = promptPackage.videoStoryboard.shots[0];
  const image = promptPackage.imagePrompts[0];
  const oldPrompt = image.prompt;
  updatePairedShot(promptPackage, shot.id, { visualAction: '狐狸抬起灯，确认桥边的脚印' });
  assert.equal(image.shotId, shot.id);
  assert.notEqual(image.prompt, oldPrompt);
  assert.equal(shot.needs_regeneration, true);
  assert.match(promptPackage.videoStoryboard.prompt, /狐狸抬起灯/);
});
