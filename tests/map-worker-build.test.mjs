import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile, stat} from 'node:fs/promises';
import {resolve} from 'node:path';

import {emittedMapWorkerUrl} from './map-worker-url.mjs';

test('the production map references an emitted, self-contained worker asset', async () => {
  const root=resolve('dist/client');
  const url=await emittedMapWorkerUrl(root);
  const worker=resolve(root,`.${url}`);
  assert.ok((await stat(worker)).size>100000, 'Worker must include its shared runtime');
  const code=await readFile(worker,'utf8');
  assert.doesNotMatch(code,/from\s*["'`]\.\/maplibre-gl-shared/, 'No unshipped sibling module');
});
