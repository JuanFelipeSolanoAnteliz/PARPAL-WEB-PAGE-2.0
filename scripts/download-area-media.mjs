import { mkdir, writeFile, stat } from 'node:fs/promises';

const areas = [
  { slug: 'oil-and-gas', image: 'EzXbFr9dMAHsqxbuPCfiBjaXPU.jpg', video: 'EZH2c8eh7s5w31BIY4wI5TS4iyE.mp4' },
  { slug: 'industrial', image: 'Af8zbPrm9nqAgDA9UqiJgOeVAPc.jpg', detail: 'YO6A3J9ZYhRQEJizXVhhA0PGJlY.jpeg' },
  { slug: 'design', image: '58FGH6veGoxJzZGVnsXFUC2n0E.jpg', video: 'wR32pVkj8OGbqlkA1TbtDYzEw.mp4' },
];
const manifest = [];
for (const area of areas) {
  for (const kind of ['image', 'detail', 'video']) {
    if (!area[kind]) continue;
    const video = kind === 'video';
    const source = `https://framerusercontent.com/${video ? 'assets' : 'images'}/${area[kind]}`;
    const file = `public/assets/${video ? 'videos' : 'images'}/areas/${area.slug}${kind === 'detail' ? '-detail' : ''}.${area[kind].split('.').at(-1)}`;
    await mkdir(file.slice(0, file.lastIndexOf('/')), { recursive: true });
    let bytes;
    try { bytes = (await stat(file)).size; } catch {}
    if (!bytes) {
      const response = await fetch(source);
      if (!response.ok || !response.headers.get('content-type')?.startsWith(video ? 'video/' : 'image/')) throw Error(`Invalid media: ${source} (${response.status})`);
      const data = Buffer.from(await response.arrayBuffer());
      await writeFile(file, data);
      bytes = data.length;
    }
    manifest.push({ area: area.slug, kind, sourcePage: kind === 'image' ? 'https://parpalco.com/services' : `https://parpalco.com/areas/${area.slug}`, source, file, bytes });
    console.log(`${file}: ${(bytes / 1024 / 1024).toFixed(2)} MB`);
  }
}
await writeFile('docs/area-media-sources.json', JSON.stringify(manifest, null, 2) + '\n');
