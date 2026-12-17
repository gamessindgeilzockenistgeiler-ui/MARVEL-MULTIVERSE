import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const svgPath = path.join(root, 'assets', 'marvel-multiverse.svg');
const pngPath = path.join(root, 'assets', 'marvel-multiverse.png');
const icoPath = path.join(root, 'assets', 'marvel-multiverse.ico');

const png = await sharp(svgPath).resize(256, 256).png({ compressionLevel: 9 }).toBuffer();
await fs.writeFile(pngPath, png);

// Windows Vista and later support PNG-compressed images in ICO resources.
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // icon resource
header.writeUInt16LE(1, 4); // one 256x256 PNG image
header.writeUInt8(0, 6); // 0 encodes 256px
header.writeUInt8(0, 7);
header.writeUInt8(0, 8);
header.writeUInt8(0, 9);
header.writeUInt16LE(1, 10); // color planes
header.writeUInt16LE(32, 12); // bits per pixel
header.writeUInt32LE(png.length, 14);
header.writeUInt32LE(22, 18);
await fs.writeFile(icoPath, Buffer.concat([header, png]));

console.log(`Created ${path.relative(root, pngPath)} and ${path.relative(root, icoPath)}`);
