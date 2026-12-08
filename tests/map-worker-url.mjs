import assert from 'node:assert/strict';
import {readFile, readdir} from 'node:fs/promises';

// Vinext 1.0 emitted named chunks (grid-map-*, maplibre-gl-worker-*); later
// versions emit hash-only chunks and put workers under /_next/static/workers/.
const workerUrl=/\/_next\/static\/(?:maplibre-gl-worker-[\w-]+|workers\/[\w-]+)\.js/;

export async function emittedMapWorkerUrl(root) {
  const dir=`${root}/_next/static/chunks`;
  let url;
  for (const name of (await readdir(dir)).filter(name=>name.endsWith('.js'))) {
    const source=await readFile(`${dir}/${name}`,'utf8');
    if (source.includes('setWorkerUrl')) url??=source.match(workerUrl)?.[0];
  }
  assert.ok(url, 'Use the bundler-emitted worker URL rather than relative discovery');
  return url;
}
