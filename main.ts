const fs = require('node:fs');

const name = fs.readdirSync('/input')[0];
const id = (name || '').replace(/\.in$/, '');

const buf = name ? fs.readFileSync('/input/' + name) : new Uint8Array(0);
const out = new Uint8Array(buf.length);
let w = 0;
let s = 0; // 0=line-start, 1=in-text, 2=pending-blank
const bl = buf.length;

for (let i = 0; i < bl; i++) {
  const b = buf[i];
  if (b > 32) {
    if (s === 2) out[w++] = 32;
    out[w++] = b;
    s = 1;
  } else if (b === 32 || b === 9) {
    if (s === 1) s = 2;
  } else if (b === 10) {
    out[w++] = 10;
    s = 0;
  } else {
    if (s === 2) out[w++] = 32;
    out[w++] = b;
    s = 1;
  }
}

fs.mkdirSync('/output', { recursive: true });
if (id) {
  fs.writeFileSync('/output/' + id + '.out', out.subarray(0, w));
} else {
  fs.writeFileSync('/output/out.out', out.subarray(0, w));
}

process.exit(0);