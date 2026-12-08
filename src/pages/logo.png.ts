/**
 * The studio's square logo as a 512×512 PNG, rendered at build time from the favicon SVG. Search engines want a
 * raster logo for the Organization in structured data (publisher.logo), and SVG is not accepted there.
 */
import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

export const GET: APIRoute = async () => {
  const svg = await readFile(join(process.cwd(), 'public/favicon.svg')); // the build runs from the project root
  const png = await sharp(svg, { density: 1200 }).resize(512, 512).png({ compressionLevel: 9 }).toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
