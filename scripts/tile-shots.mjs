// Slices every full-length PDP screenshot (src/assets/pdp/<slug>/<before|after>-<mobile|desktop>-full.jpg)
// into 1200px-tall tiles (source pixels) in src/assets/pdp/<slug>/tiles/. CompareSlider stacks the tiles instead of one
// 14000px image: each tile decodes on its own, only when it nears the view, so scrolling never waits on
// one giant bitmap. Re-run after recapturing screenshots: `npm run tiles`.
import sharp from 'sharp';
import { readdir, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';

const ROOT = 'src/assets/pdp';
const TILE = 1200;
// Tiles are stored at the widest size CompareSlider ever serves (phone frame ≤ 26rem at 2x, browser frame ≤ 40rem at ~1.7x).
const MAX_W = { mobile: 640, desktop: 1100 };
let count = 0;
for (const slug of (await readdir(ROOT, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name)) {
  const dir = path.join(ROOT, slug);
  const out = path.join(dir, 'tiles');
  await rm(out, { recursive: true, force: true });
  await mkdir(out, { recursive: true });
  for (const file of (await readdir(dir)).filter((f) => /^(before|after)-(mobile|desktop)-full\.jpg$/.test(f))) {
    const src = path.join(dir, file);
    const { width, height } = await sharp(src).metadata();
    for (let top = 0, n = 0; top < height; top += TILE, n++) {
      const h = Math.min(TILE, height - top);
      if (h < 8) break; // a sliver below the page: nothing worth showing
      await sharp(src)
        .extract({ left: 0, top, width, height: h })
        .resize({ width: Math.min(width, MAX_W[file.includes('mobile') ? 'mobile' : 'desktop']) })
        .jpeg({ quality: 82, mozjpeg: true })
        .toFile(path.join(out, `${file.replace('.jpg', '')}-${String(n).padStart(2, '0')}.jpg`));
      count++;
    }
  }
}
console.log(`${count} tiles written`);
