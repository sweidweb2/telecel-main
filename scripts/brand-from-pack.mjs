#!/usr/bin/env node
/**
 * Builds the site's brand files from the official TGS logo pack (local-only,
 * git-ignored: Docs/05-about project/). Outputs, all git-ignored:
 *   public/brand/telecel-wordmark.png   horizontal lockup, trimmed
 *   public/brand/telecel-wordmark-reversed.png  red mark, white words
 *   public/brand/telecel-mark.png       circular "t" mark, 256px
 *   public/brand/telecel-mark-512.png   circular "t" mark, 512px
 *   app/icon.png, app/apple-icon.png, app/favicon.ico
 * Usage: npm run brand:pack -- [path/to/horizontal.png]
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const input =
  process.argv[2] ??
  path.join(
    root,
    "Docs",
    "05-about project",
    "TELECEL GLOBAL LOGO HORIZONTAL PNG.png",
  );
const brand = path.join(root, "public", "brand");
mkdirSync(brand, { recursive: true });

// tight lockup: trim the transparent margin
const lockup = await sharp(input).trim({ threshold: 1 }).png().toBuffer();
const { width, height } = await sharp(lockup).metadata();
await sharp(lockup).toFile(path.join(brand, "telecel-wordmark.png"));

// reversed lockup for dark grounds: the mark keeps its red, the words go white
{
  const { data, info } = await sharp(lockup)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  for (let y = 0; y < info.height; y += 1) {
    for (let x = Math.ceil(info.height * 1.04); x < info.width; x += 1) {
      const i = (y * info.width + x) * 4;
      data[i] = 255;
      data[i + 1] = 255;
      data[i + 2] = 255;
    }
  }
  await sharp(data, { raw: info })
    .png()
    .toFile(path.join(brand, "telecel-wordmark-reversed.png"));
}

// the mark is the full-height circle at the left of the lockup
const mark = await sharp(lockup)
  .extract({ left: 0, top: 0, width: height, height })
  .png()
  .toBuffer();
await sharp(mark).resize(256, 256).toFile(path.join(brand, "telecel-mark.png"));
await sharp(mark)
  .resize(512, 512)
  .toFile(path.join(brand, "telecel-mark-512.png"));
await sharp(mark)
  .resize(512, 512)
  .toFile(path.join(root, "app", "icon.png"));
await sharp(mark)
  .resize(140, 140)
  .extend({ top: 20, bottom: 20, left: 20, right: 20, background: "#ffffff" })
  .flatten({ background: "#ffffff" })
  .toFile(path.join(root, "app", "apple-icon.png"));

// favicon.ico: one 32px PNG-compressed entry (valid ICO since Vista)
const png32 = await sharp(mark).resize(32, 32).png().toBuffer();
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
const entry = Buffer.alloc(16);
entry.writeUInt8(32, 0);
entry.writeUInt8(32, 1);
entry.writeUInt16LE(1, 4);
entry.writeUInt16LE(32, 6);
entry.writeUInt32LE(png32.length, 8);
entry.writeUInt32LE(22, 12);
writeFileSync(
  path.join(root, "app", "favicon.ico"),
  Buffer.concat([header, entry, png32]),
);

console.log(`wordmark ${width}x${height}; mark and favicons written`);
