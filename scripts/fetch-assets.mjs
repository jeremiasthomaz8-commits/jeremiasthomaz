import { mkdir, writeFile } from 'node:fs/promises';

// Portraits from the existing portfolio. Cases are imported from user-supplied
// originals with import-case-images.mjs and must not revert to old thumbnails.
const names = ['jeremias-hero','jeremias-about'];
await mkdir('public/images', {recursive:true});
await Promise.all(names.map(async name => {
  const response = await fetch(`https://www.jeremiasthomaz.com/assets/${name}.webp`, {signal:AbortSignal.timeout(30000)});
  if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  await writeFile(`public/images/${name}.webp`, bytes);
  console.log(`${name}.webp: ${bytes.length} bytes`);
}));
