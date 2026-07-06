// Dev-only: generates the PWA icons (no image libraries needed).
// Draws a warm rounded square with the Spanish-flag bands (muted red / gold /
// red) and a white speech-bubble dot cluster (learning to talk).
// Run: node scripts/make-icons.cjs

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const OUT = path.join(__dirname, '..', 'assets', 'icons');
fs.mkdirSync(OUT, { recursive: true });

// Muted flag palette (matches css/styles.css).
const RED = [0xb8, 0x43, 0x4a];
const GOLD = [0xd9, 0xb2, 0x5a];
const BG = [0x24, 0x1c, 0x17];

function drawIcon(size) {
  const buf = Buffer.alloc(size * size * 4);
  const r = size * 0.22; // corner radius
  const cx = size / 2, cy = size / 2;

  // Flag bands: red (top 1/3), gold (middle 1/3), red (bottom 1/3).
  const band1 = size / 3;
  const band2 = (size * 2) / 3;

  // Speech-bubble dot cluster (three dots) centred in the gold band.
  const dotR = size * 0.045;
  const dots = [
    [cx - size * 0.11, cy],
    [cx, cy],
    [cx + size * 0.11, cy],
  ];

  const inRoundRect = (x, y) => {
    const dx = Math.max(Math.abs(x - cx) - (size / 2 - r), 0);
    const dy = Math.max(Math.abs(y - cy) - (size / 2 - r), 0);
    return dx * dx + dy * dy <= r * r;
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      if (!inRoundRect(x, y)) { buf[i + 3] = 0; continue; }

      let col = y < band1 ? RED : y < band2 ? GOLD : RED;

      // white dots in the gold band
      for (const [dx, dy] of dots) {
        if ((x - dx) ** 2 + (y - dy) ** 2 <= dotR * dotR) { col = [0xff, 0xff, 0xff]; break; }
      }

      buf[i] = col[0]; buf[i + 1] = col[1]; buf[i + 2] = col[2]; buf[i + 3] = 0xff;
    }
  }
  return buf;
}

function encodePNG(size, rgba) {
  const stride = size * 4;
  const raw = Buffer.alloc((stride + 1) * size);
  for (let y = 0; y < size; y++) {
    raw[y * (stride + 1)] = 0; // filter byte
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, y * stride + stride);
  }
  const idat = zlib.deflateSync(raw);

  const chunk = (type, data) => {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const t = Buffer.from(type, 'ascii');
    const body = Buffer.concat([t, data]);
    const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(body) >>> 0);
    return Buffer.concat([len, body, crc]);
  };

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;   // bit depth
  ihdr[9] = 6;   // color type RGBA
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', idat), chunk('IEND', Buffer.alloc(0))]);
}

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
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

void BG; // reserved for a future background variant
for (const [name, size] of [['icon-192.png', 192], ['icon-512.png', 512], ['apple-touch-icon.png', 180]]) {
  const png = encodePNG(size, drawIcon(size));
  fs.writeFileSync(path.join(OUT, name), png);
  console.log('wrote', name, `(${size}x${size}, ${png.length} bytes)`);
}
console.log('Icons done.');
