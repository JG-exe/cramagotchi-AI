// ─── Cramagotchi icon generator ─────────────────────────────────────────────
// Regenerates the egg favicon.ico and the Android launcher mipmaps from the
// same silhouette as the EGG-stage art in monster-sanctuary.component.html.
//
// Pure Node (zlib only) — no image dependencies: the egg outline is flattened
// from its cubic beziers to a polygon, filled by ray-cast, stroked by
// distance-to-segment, box-downsampled from a 4x supersample, encoded as PNG
// blobs and wrapped in an ICO container.
//
// Usage (from cramagotchi/):
//   node tools/generate-icons.cjs                                # favicon.ico + mipmaps
//   node tools/generate-icons.cjs --preview [size]               # print a preview PNG path
//
// Outputs:
//   shared-app/public/favicon.ico        16/32/48 px, egg on rounded cream card
//   androidApp/src/main/res/mipmap-*/ic_launcher.png   48..192 px, egg on transparency
//   shared-app/public/icons/icon-{192,512}.png          PWA "any" icons, rounded cream card
//   shared-app/public/icons/icon-maskable-512.png       PWA maskable, full-bleed cream square
//   shared-app/public/icons/apple-touch-icon.png        180 px iOS home-screen icon, opaque square
//
// NOTE: shared-app/public/favicon.svg (the primary page icon) and the inline
// egg in monster-sanctuary.component.html are hand-maintained; keep the path
// data in sync with the eggPath/crack/eyes constants below if the art changes.
'use strict';

const zlib = require('zlib');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const FAVICON_OUT = path.join(ROOT, 'shared-app', 'public', 'favicon.ico');
const PWA_DIR = path.join(ROOT, 'shared-app', 'public', 'icons');
const MIPMAP_SIZES = { 'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192 };

const CARD = [250, 246, 240];   // #FAF6F0 rounded card (favicon backdrop)
const FILL = [250, 241, 227];   // #FAF1E3 egg body
const STROKE = [44, 34, 30];    // #2C221E espresso outline
const EYE = [253, 250, 243];    // eye whites (slightly warm)

// Cubic bezier flatten helpers ------------------------------------------------
function cubic(p0, p1, p2, p3, steps) {
  const pts = [];
  for (let i = 1; i <= steps; i++) {
    const t = i / steps, u = 1 - t;
    const x = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0];
    const y = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1];
    pts.push([x, y]);
  }
  return pts;
}

// Same 220x220 viewBox as the SVG art (monster-sanctuary EGG symbol).
const eggPath = [
  [[110, 54], [138, 54], [153, 80], [157, 106]],
  [[157, 106], [161, 136], [150, 170], [110, 170]],
  [[110, 170], [70, 170], [59, 136], [63, 106]],
  [[63, 106], [67, 80], [82, 54], [110, 54]],
];
const eggPoly = [[110, 54], ...eggPath.flatMap(seg => cubic(...seg, 48))];
const crack = [[97, 118], [105, 124], [113, 117], [122, 123]];
const eyes = [[94, 95, 8], [126, 95, 8]];
const speckles = [[92, 74, 3.2], [127, 88, 2.6], [117, 63, 2.0]];

function pointInPoly(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function distSeg(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

// One coverage sample at 220-viewBox coordinates -------------------------------
// opts.card  — paint the rounded cream card backdrop (favicon) or stay
//              transparent outside the egg (launcher mipmap)
//              'square' paints a full-bleed opaque square (the OS applies
//              its own mask: iOS home screen, Android maskable icons)
// opts.zoom  — zoom about the egg's centre (launchers want a fuller egg)
function sample(u, v, { card = true, zoom = 1 } = {}) {
  if (card === true) {
    const R = 48;
    const cx = Math.max(R, Math.min(220 - R, u)), cy = Math.max(R, Math.min(220 - R, v));
    if (Math.hypot(u - cx, v - cy) > R) return [0, 0, 0, 0];
  }
  let color = CARD, alpha = card ? 1 : 0;
  // Everything below lives inside the egg's box (+ stroke): skip it outside,
  // which keeps the 512 px renders fast.
  if (u < 58 || u > 162 || v < 49 || v > 175) return [...color, alpha];
  if (pointInPoly(u, v, eggPoly)) { color = FILL; alpha = 1; }
  for (const [sx, sy, sr] of speckles) {
    if (Math.hypot(u - sx, v - sy) <= sr) {
      color = [
        Math.round(0.32 * 215 + 0.68 * color[0]),
        Math.round(0.32 * 151 + 0.68 * color[1]),
        Math.round(0.32 * 73 + 0.68 * color[2]),
      ];
    }
  }
  for (const [ex, ey, er] of eyes) {
    const d = Math.hypot(u - ex, v - ey);
    if (d <= er - 2.25) color = EYE;
    else if (d <= er + 2.25) color = STROKE;
  }
  for (let i = 0; i < crack.length - 1; i++) {
    if (distSeg(u, v, ...crack[i], ...crack[i + 1]) <= 2.5) color = STROKE;
  }
  for (let i = 0, j = eggPoly.length - 1; i < eggPoly.length; j = i++) {
    if (distSeg(u, v, ...eggPoly[j], ...eggPoly[i]) <= 3.5) { color = STROKE; alpha = 1; }
  }
  return [...color, alpha];
}

function render(size, opts) {
  const SS = 4, big = size * SS, s = big / 220;
  const img = Buffer.alloc(size * size * 4);
  const acc = new Float64Array(4);
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      acc.fill(0);
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const lu = (px * SS + sx + 0.5) / s, lv = (py * SS + sy + 0.5) / s;
          const [r, g, b, a] = sample(110 + (lu - 110) / (opts?.zoom ?? 1), 112 + (lv - 112) / (opts?.zoom ?? 1), opts);
          acc[0] += r * a; acc[1] += g * a; acc[2] += b * a; acc[3] += a;
        }
      }
      const n = SS * SS, o = (py * size + px) * 4, A = acc[3] / n;
      const norm = acc[3] > 0 ? 1 / acc[3] : 0;
      img[o] = Math.round(acc[0] * norm);
      img[o + 1] = Math.round(acc[1] * norm);
      img[o + 2] = Math.round(acc[2] * norm);
      img[o + 3] = Math.round(A * 255);
    }
  }
  return img;
}

// PNG encoder ------------------------------------------------------------------
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}
function encodePng(img, size) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 6; // 8-bit RGBA
  const raw = Buffer.alloc(size * (size * 4 + 1));
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0;
    img.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4);
  }
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

// ICO container ----------------------------------------------------------------
function writeIco(out, sizes) {
  const pngs = sizes.map(s => encodePng(render(s, { card: true }), s));
  let offset = 6 + 16 * sizes.length;
  const dir = [], blobs = [];
  sizes.forEach((s, i) => {
    const e = Buffer.alloc(16);
    e[0] = s % 256; e[1] = s % 256; e[2] = 0; e[3] = 0;
    e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(pngs[i].length, 8); e.writeUInt32LE(offset, 12);
    offset += pngs[i].length;
    dir.push(e); blobs.push(pngs[i]);
  });
  fs.writeFileSync(out, Buffer.concat([Buffer.from([0, 0, 1, 0, sizes.length, 0]), ...dir, ...blobs]));
  console.log('wrote', out, fs.statSync(out).size, 'bytes');
}

function main() {
  writeIco(FAVICON_OUT, [16, 32, 48]);
  for (const [dpi, size] of Object.entries(MIPMAP_SIZES)) {
    const dir = path.join(ROOT, 'androidApp', 'src', 'main', 'res', `mipmap-${dpi}`);
    fs.mkdirSync(dir, { recursive: true });
    const out = path.join(dir, 'ic_launcher.png');
    fs.writeFileSync(out, encodePng(render(size, { card: false, zoom: 1.5 }), size));
    console.log('wrote', out, fs.statSync(out).size, 'bytes');
  }
  fs.mkdirSync(PWA_DIR, { recursive: true });
  const pwaIcons = [
    ['icon-192.png', 192, { card: true, zoom: 1.15 }],
    ['icon-512.png', 512, { card: true, zoom: 1.15 }],
    // Maskable safe zone is the centre circle of 80% diameter: zoom 1.3
    // keeps the egg (max ~58 units from centre) inside its 88-unit radius.
    ['icon-maskable-512.png', 512, { card: 'square', zoom: 1.3 }],
    ['apple-touch-icon.png', 180, { card: 'square', zoom: 1.3 }],
  ];
  for (const [name, size, opts] of pwaIcons) {
    const out = path.join(PWA_DIR, name);
    fs.writeFileSync(out, encodePng(render(size, opts), size));
    console.log('wrote', out, fs.statSync(out).size, 'bytes');
  }
  if (process.argv.includes('--preview')) {
    const size = parseInt(process.argv[process.argv.indexOf('--preview') + 1] || '32', 10);
    const out = path.join(__dirname, `icon-preview-${size}.png`);
    fs.writeFileSync(out, encodePng(render(size, { card: true }), size));
    console.log('preview', out);
  }
}

if (require.main === module) main();
module.exports = { render, encodePng };
