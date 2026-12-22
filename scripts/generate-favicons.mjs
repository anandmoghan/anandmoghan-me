// Renders the favicon files in public/ from public/favicon.svg. Run after changing the SVG.
import { readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const file = (name) => new URL(`../public/${name}`, import.meta.url);
const svg = readFileSync(file("favicon.svg"));
const png = (size) => sharp(svg).resize(size, size).png().toBuffer();

// An .ico file: a 6-byte header, one 16-byte entry per image, then the PNG files themselves.
function ico(images) {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, data }, i) => {
    const entry = 6 + 16 * i;
    header.writeUInt8(size, entry);
    header.writeUInt8(size, entry + 1);
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(data.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map(({ data }) => data)]);
}

const [png16, png32, png180] = await Promise.all([16, 32, 180].map(png));
writeFileSync(file("favicon-16x16.png"), png16);
writeFileSync(file("favicon-32x32.png"), png32);
writeFileSync(file("apple-touch-icon.png"), png180);
writeFileSync(file("favicon.ico"), ico([{ size: 16, data: png16 }, { size: 32, data: png32 }]));
console.log("Wrote favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png and favicon.ico");
