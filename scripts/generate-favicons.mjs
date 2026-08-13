#!/usr/bin/env node
/**
 * Build the favicon set from the ship-in-bottle logo.
 *
 *   npm run favicons
 *
 * Takes public/assets/logo-ship-bottle.jpg, crops out just the bottle-and-ship
 * (dropping the "U.S.S. Dry Creek" ribbon and "LIQUORS" wordmark, which turn to
 * mush below about 48px), and renders it as the ink mark on a gold field.
 *
 * Why gold-on-ink rather than the logo's native black-on-white: a browser tab is
 * either light or dark chrome, and a white-ground icon disappears into a light
 * tab strip while a transparent black one disappears into a dark strip. A filled
 * brand-gold square reads on both, and matches the site's own button treatment.
 *
 * The source is only 150x150, so the mark is thresholded to pure 2-tone before
 * scaling and re-thresholded after. That keeps edges hard at 512px instead of
 * letting an upscale go soft and grey.
 *
 * Outputs (Next's App Router picks all of these up by filename convention and
 * emits the <link> tags itself — no manual <head> wiring):
 *   src/app/favicon.ico    16 + 32 + 48, multi-resolution
 *   src/app/icon.png       512, modern browsers
 *   src/app/apple-icon.png 180, iOS home screen
 */

import { Buffer } from "node:buffer";
import { writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.join(ROOT, "public/assets/logo-ship-bottle.jpg");
const APP_DIR = path.join(ROOT, "src/app");

/** Bounding box of the bottle within the 150x150 source, measured, not guessed.
 *  Everything at y >= 90 is the ribbon and wordmark. */
const CROP = { left: 15, top: 34, width: 95, height: 56 };

const GOLD = { r: 0xe8, g: 0xc8, b: 0x77, alpha: 1 }; // --color-gold
const INK = { r: 0x14, g: 0x11, b: 0x10 }; //            --color-ink

/**
 * Share of the icon's width the mark spans, per shape.
 *
 * Square: the mark is 1.7:1, so fitting it to width makes it as large as
 * possible; 0.9 leaves a small even margin.
 *
 * Round: the corners are gone, so the mark has to fit the inscribed circle, not
 * the square. For a w×h box centred in a circle of radius r the constraint is
 * √((w/2)² + (h/2)²) ≤ r, which with this mark's 95:56 aspect caps the ratio at
 * about 0.86. 0.80 backs off from that so the bottle isn't grazing the edge.
 */
const MARK_WIDTH_RATIO = { square: 0.9, round: 0.8 };

/**
 * Anti-aliased circular alpha mask, built by supersampling.
 *
 * Generated rather than drawn as an SVG so the script doesn't depend on sharp
 * having been built with librsvg. 4×4 subsamples per pixel is enough to keep the
 * edge smooth at 16px, where a hard-edged circle would look visibly notched.
 */
function circleAlpha(size) {
  const SUB = 4;
  const mask = Buffer.alloc(size * size);
  const centre = size / 2;
  const radius = size / 2;
  const radiusSq = radius * radius;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let hits = 0;
      for (let sy = 0; sy < SUB; sy++) {
        for (let sx = 0; sx < SUB; sx++) {
          const px = x + (sx + 0.5) / SUB - centre;
          const py = y + (sy + 0.5) / SUB - centre;
          if (px * px + py * py <= radiusSq) hits++;
        }
      }
      mask[y * size + x] = Math.round((hits / (SUB * SUB)) * 255);
    }
  }
  return mask;
}

/**
 * Render one square icon.
 *
 * The mark is carried as a 1-channel alpha mask rather than as pixels, so the
 * colour is applied once at full opacity.
 *
 * Whether to re-threshold after scaling depends on direction, and getting this
 * backwards is what makes a 16px favicon look like mud:
 *
 *   Upscaling (180, 512) — threshold again. A lanczos upscale of a 95px crop
 *   leaves a soft grey halo; snapping back to 2-tone keeps the edges hard.
 *
 *   Downscaling (16, 32, 48) — keep the anti-aliasing. At 16px the sails and
 *   rigging are sub-pixel, and grey levels convey them far better than a hard
 *   threshold, which just drops them and leaves a blob.
 */
async function renderIcon(size, shape = "round") {
  const markWidth = Math.round(size * MARK_WIDTH_RATIO[shape]);
  const markHeight = Math.max(1, Math.round((markWidth * CROP.height) / CROP.width));
  const isUpscale = markWidth > CROP.width;

  // Each stage is its own sharp() call, deliberately. Chaining these would not
  // work: sharp runs resize early in its internal pipeline no matter where it
  // sits in the chain, so a chained threshold always lands *after* the resize
  // and flattens the anti-aliasing we want to keep at small sizes.

  // Stage 1 — flatten JPEG ringing to pure 2-tone at native resolution, and
  // invert so the mark is opaque (255) and the ground transparent (0).
  const flattened = await sharp(SOURCE)
    .extract(CROP)
    .greyscale()
    .threshold(128)
    .negate()
    .png()
    .toBuffer();

  // Stage 2 — scale. Downscales keep their anti-aliasing.
  const scaled = await sharp(flattened)
    .resize(markWidth, markHeight, { kernel: "lanczos3", fit: "fill" })
    .png()
    .toBuffer();

  // Stage 3 — upscales only: snap back to hard edges.
  //
  // extractChannel(0) is required, not cosmetic: a PNG round-trip re-expands a
  // greyscale image to 3-channel sRGB, and feeding that to joinChannel as if it
  // were 1 channel reads at triple stride and shears the mask into stripes.
  const mask = isUpscale
    ? await sharp(scaled).threshold(128).extractChannel(0).raw().toBuffer()
    : await sharp(scaled).extractChannel(0).raw().toBuffer();

  const inkField = await sharp({
    create: { width: markWidth, height: markHeight, channels: 3, background: INK },
  })
    .raw()
    .toBuffer();

  const mark = await sharp(inkField, {
    raw: { width: markWidth, height: markHeight, channels: 3 },
  })
    .joinChannel(mask, { raw: { width: markWidth, height: markHeight, channels: 1 } })
    .png()
    .toBuffer();

  // Flatten the gold field and the mark to opaque RGB first, so the shape mask
  // below is the single source of the icon's alpha. Compositing onto an already
  // transparent canvas would leave the mark's own antialiasing fighting it.
  //
  // removeAlpha() is required: compositing an RGBA input promotes the pipeline
  // to 4 channels even though the canvas was created with 3, and handing that to
  // joinChannel as 3-channel data shears the colour planes into stripes.
  const field = await sharp({
    create: { width: size, height: size, channels: 3, background: GOLD },
  })
    .composite([
      {
        input: mark,
        left: Math.round((size - markWidth) / 2),
        top: Math.round((size - markHeight) / 2),
      },
    ])
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Cheap guard against the failure above reappearing silently — a stride
  // mismatch produces a plausible-looking file, not an error.
  if (field.info.channels !== 3) {
    throw new Error(
      `expected 3-channel RGB before joinChannel, got ${field.info.channels}`,
    );
  }

  const alpha = shape === "round" ? circleAlpha(size) : Buffer.alloc(size * size, 255);

  return sharp(field.data, { raw: { width: size, height: size, channels: 3 } })
    .joinChannel(alpha, { raw: { width: size, height: size, channels: 1 } })
    .png({ compressionLevel: 9 })
    .toBuffer();
}

/**
 * Pack PNGs into an .ico container.
 *
 * ICO can embed PNG payloads directly (rather than legacy BMP+AND-mask), which
 * every browser in use has supported for well over a decade and keeps the file
 * a fraction of the size.
 */
function buildIco(pngs) {
  const HEADER = 6;
  const ENTRY = 16;
  const header = Buffer.alloc(HEADER);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // 1 = icon
  header.writeUInt16LE(pngs.length, 4);

  let offset = HEADER + ENTRY * pngs.length;
  const entries = [];

  for (const { size, data } of pngs) {
    const entry = Buffer.alloc(ENTRY);
    entry.writeUInt8(size >= 256 ? 0 : size, 0); // 0 encodes 256
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2); // palette count
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // colour planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    offset += data.length;
  }

  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.data)]);
}

const ICO_SIZES = [16, 32, 48];

const icoMembers = [];
for (const size of ICO_SIZES) {
  icoMembers.push({ size, data: await renderIcon(size, "round") });
}
writeFileSync(path.join(APP_DIR, "favicon.ico"), buildIco(icoMembers));
console.log(`favicon.ico     ${ICO_SIZES.join(" + ")}  round`);

writeFileSync(path.join(APP_DIR, "icon.png"), await renderIcon(512, "round"));
console.log("icon.png        512            round");

// Deliberately square. iOS applies its own squircle mask to the home-screen
// icon, so shipping a pre-rounded circle here renders as a circle floating
// inside a squircle with dead corners. Full-bleed is the correct input.
writeFileSync(path.join(APP_DIR, "apple-icon.png"), await renderIcon(180, "square"));
console.log("apple-icon.png  180            square (iOS masks it itself)");
