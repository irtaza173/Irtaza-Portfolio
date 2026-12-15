/**
 * Shapes for the 3D stage. One pool of COUNT rounded blocks is re-arranged into
 * each of them. A formation is `(i, t, o) => void`: for block i at time t
 * (seconds) it writes position o.p, scale o.s, rotation o.r and a colour that is
 * a mix of palette entries o.a and o.b by o.m. Scale 0 means "not used here".
 * Everything fits a sphere of radius ~2.3 around the origin.
 */
export const COUNT = 420;
export const PALETTE = ['#fff3de', '#5a3fe0', '#ffc93c', '#ff6b4a', '#1c1430', '#23bfae', '#8fcdff', '#ff9cc2'];
const [CREAM, VIOLET, BUTTER, CORAL, INK, TEAL, SKY, PINK] = PALETTE.keys();

const clamp = (v) => Math.min(1, Math.max(0, v));
const smooth = (v) => { const x = clamp(v); return x * x * (3 - 2 * x); };
const span = (t, a, b) => smooth((t - a) / (b - a));

const set = (o, x, y, z, sx, sy = sx, sz = sx, a = CREAM, b = a, m = 0) => {
  o.p[0] = x; o.p[1] = y; o.p[2] = z;
  o.s[0] = sx; o.s[1] = sy; o.s[2] = sz;
  o.r[0] = o.r[1] = o.r[2] = 0;
  o.a = a; o.b = b; o.m = m;
};
const hide = (o) => set(o, 0, 0, 0, 0);

/* Pixel picture → voxels. Each character is a colour, each row is one layer up. */
const KEY = { c: CREAM, v: VIOLET, b: BUTTER, r: CORAL, i: INK, t: TEAL, s: SKY, p: PINK };
function picture(rows, depth, cell, alt = {}, awning = 0) {
  const list = [];
  rows.forEach((row, y) => [...row].forEach((ch, x) => {
    if (!(ch in KEY)) return;
    for (let z = 0; z < depth + (y < awning ? 1 : 0); z++) {
      // `alt` recolours the middle layers so the sides aren't flat
      const inner = z > 0 && z < depth - 1 && alt[ch];
      list.push([(x - (row.length - 1) / 2) * cell, ((rows.length - 1) / 2 - y) * cell, (z - (depth - 1) / 2) * cell, KEY[inner || ch]]);
    }
  }));
  return (i, t, o) => {
    const v = list[i];
    if (!v) return hide(o);
    const ripple = Math.sin(t * 2 - v[0] * 1.6 - v[1] * 1.2) * 0.035;
    return set(o, v[0], v[1], v[2] + ripple, cell * 0.94, cell * 0.94, cell * 0.94, v[3]);
  };
}

/* Hero 1: a tesseract (4D cube) really rotating in four dimensions. */
const corners = [...Array(16)].map((_, n) => [0, 1, 2, 3].map((b) => ((n >> b) & 1 ? 0.5 : -0.5)));
const edges = [];
corners.forEach((c, n) => [0, 1, 2, 3].forEach((b) => { if (!((n >> b) & 1)) edges.push([c, corners[n | (1 << b)]]); }));
const PER = 12;
function tesseract(i, t, o) {
  let v; let size; let joint = false;
  if (i < 16) { v = corners[i]; size = 0.34; joint = true; } else {
    const n = i - 16; const e = edges[Math.floor(n / PER)];
    if (!e) return hide(o);
    const k = ((n % PER) + 1) / (PER + 1);
    v = e[0].map((x, j) => x + (e[1][j] - x) * k); size = 0.165;
  }
  const a = t * 0.5 + 0.5; const b = t * 0.31 + 0.3;
  const x = v[0] * Math.cos(a) - v[3] * Math.sin(a);
  let w = v[0] * Math.sin(a) + v[3] * Math.cos(a);
  const z = v[2] * Math.cos(b) - w * Math.sin(b);
  w = v[2] * Math.sin(b) + w * Math.cos(b);
  const f = (2 / (2 - w)) * 1.85;
  return set(o, x * f, v[1] * f, z * f, (size * f) / 1.85, undefined, undefined, joint ? BUTTER : CORAL, joint ? BUTTER : CREAM, clamp(0.6 + w));
}

/* Hero 2 and 3: the clinics and stores in the headline. */
const clinic = picture([
  '....cccc....', '....cccc....', '....cccc....', '....cccc....',
  'cccccccccccc', 'cccccccccccc', 'cccccccccccc', 'cccccccccccc',
  '....cccc....', '....cccc....', '....cccc....', '....cccc....'], 4, 0.3, { c: 's' });
// A shop front: the top three rows are an awning that sticks out one block further.
const store = picture([
  'rrccrrccrrcc', 'rrccrrccrrcc', 'rrccrrccrrcc',
  '.bbbbbbbbbb.', '.bssssbvvvb.', '.bssssbvvvb.', '.bssssbvvvb.', '.bssssbvcvb.', '.bbbbbbvvvb.', '.bbbbbbvvvb.',
  'cccccccccccc'], 3, 0.32, {}, 3);

/* 70+ repositories hop from an old pile to a tidy wall. */
const REPOS = 72;
const jitter = (n) => { const x = Math.sin(n * 91.7) * 4375.85; return x - Math.floor(x); };
function repos(i, t, o) {
  if (i >= REPOS) return hide(o);
  const T = t % 11; const size = 0.34; const gap = 0.37;
  const fromTop = REPOS - 1 - i;
  const x0 = -1.5 + ((fromTop % 3) - 1) * gap + (jitter(i) - 0.5) * 0.14;
  const z0 = (Math.floor(fromTop / 3) % 3 - 1) * gap + (jitter(i + 9) - 0.5) * 0.14;
  const y0 = -1.75 + Math.floor(fromTop / 9) * gap;
  const x1 = 0.35 + (i % 6) * gap; const y1 = -1.75 + Math.floor(i / 12) * gap * 1.02;
  const z1 = (Math.floor(i / 6) % 2 - 0.5) * gap;
  const start = 0.6 + i * 0.088; const k = span(T, start, start + 1.1);
  const reset = span(T, 10, 10.6); const back = 1 - span(T, 0, 0.5);
  const s = size * (1 - reset) * (1 - back);
  set(o, x0 + (x1 - x0) * k, y0 + (y1 - y0) * k + Math.sin(Math.PI * k) * (1.9 - (y0 + 1.75) * 0.4), z0 + (z1 - z0) * k, s, s, s, INK, i % 9 === 4 ? CORAL : VIOLET, k);
  o.r[2] = -k * Math.PI; o.r[1] = (1 - k) * (jitter(i + 3) - 0.5) * 0.7;
  return o;
}

/* 30 → 3: thirty slabs, twenty-seven of them leave. */
function build(i, t, o) {
  if (i >= 30) return hide(o);
  const T = t % 9; const keep = i < 3; const n = 29 - i;
  const out = keep ? 0 : span(T, 1.4 + n * 0.07, 2.4 + n * 0.07) * (1 - span(T, 7 + (i - 3) * 0.035, 7.8 + (i - 3) * 0.035));
  const tall = keep ? span(T, 3.6, 4.4) * (1 - span(T, 6.8, 7.3)) : 0;
  const ang = i * 2.4; const d = out * 4.2;
  const s = 1 - out;
  set(o, Math.cos(ang) * d, -1.95 + i * 0.135 + tall * i * 0.42 + tall * 0.2 + out * 0.9, Math.sin(ang) * d * 0.6,
    1.9 * s, (0.12 + tall * 0.36) * s, 1.9 * s, keep ? VIOLET : (i % 2 ? CREAM : BUTTER));
  o.r[1] = out * 2.5 + tall * i * 0.35; o.r[2] = out * 1.2;
  return o;
}

/* dev → test → prod, with a gate that has to open first. */
const PLAT = [[-1.55, -1.35], [0, -0.85], [1.55, -0.35]];
function release(i, t, o) {
  const T = t % 8; const g = 0.27;
  if (i < 75) {
    const p = Math.floor(i / 25); const n = i % 25; const gx = (n % 5) - 2; const gz = Math.floor(n / 5) - 2;
    const d = Math.hypot(gx, gz);
    const lit = p === 2 ? span(T, 4.7 + d * 0.16, 5 + d * 0.16) * (1 - span(T, 7.3, 7.8)) : 0;
    const bump = p === 2 ? Math.sin(Math.PI * clamp((T - 4.6 - d * 0.16) / 0.5)) * 0.16 : 0;
    return set(o, PLAT[p][0] + gx * g, PLAT[p][1] + bump, gz * g, g * 0.95, 0.24, g * 0.95, [INK, VIOLET, CREAM][p], TEAL, lit);
  }
  const hop1 = span(T, 0.9, 1.8); const hop2 = span(T, 3.8, 4.7);
  if (i === 75) { // the release itself
    const s = 0.56 * span(T, 0, 0.5) * (1 - span(T, 7.2, 7.7));
    const x = PLAT[0][0] + 1.55 * (hop1 + hop2); const base = PLAT[0][1] + 0.5 * (hop1 + hop2) + 0.4;
    set(o, x, base + Math.sin(Math.PI * hop1) * 0.75 + Math.sin(Math.PI * hop2) * 0.28, 0, s, s, s, CORAL);
    o.r[2] = -(hop1 + hop2) * Math.PI; return o;
  }
  const gx = 0.78;
  if (i === 76 || i === 77) return set(o, gx, 0.15, i === 76 ? -0.85 : 0.85, 0.2, 2.1, 0.2, INK);
  if (i === 78) return set(o, gx, 1.28, 0, 0.26, 0.26, 2, INK);
  if (i < 84) { // gate bars slide up into the beam
    const open = span(T, 3, 3.7) * (1 - span(T, 5, 5.6));
    return set(o, gx, 0.2 + open * 0.75, -0.6 + (i - 79) * 0.3, 0.1, 1.8 * (1 - open * 0.8), 0.14, CORAL, TEAL, open);
  }
  return hide(o);
}

/* A patient portal, pulled apart so each layer of the screen shows. */
const PHONE = [ // x, y, lift, w, h, depth, colour
  [0, 0, 0, 2.2, 4.1, 0.3, INK], [0, 0, 0.17, 1.98, 3.86, 0.06, CREAM],
  [0, 1.5, 0.42, 1.74, 0.5, 0.12, VIOLET], [-0.62, 1.5, 0.62, 0.26, 0.26, 0.1, BUTTER], [0.14, 1.5, 0.62, 0.95, 0.12, 0.06, CREAM],
  [0, -1.62, 0.5, 1.5, 0.36, 0.14, CORAL], [0, -1.62, 0.66, 0.7, 0.09, 0.05, CREAM],
  [0, 0.45, 0.4, 1.74, 1.3, 0.08, SKY],
  [0, -0.6, 0.4, 1.74, 0.42, 0.1, BUTTER], [-0.62, -0.6, 0.56, 0.22, 0.22, 0.08, TEAL], [0.16, -0.6, 0.56, 0.9, 0.1, 0.05, INK],
  [0, -1.1, 0.4, 1.74, 0.42, 0.1, PINK], [-0.62, -1.1, 0.56, 0.22, 0.22, 0.08, VIOLET], [0.16, -1.1, 0.56, 0.9, 0.1, 0.05, INK],
];
function portal(i, t, o) {
  const lift = 0.75 + 0.45 * Math.sin(t * 0.8);
  if (i < PHONE.length) {
    const [x, y, l, w, h, d, c] = PHONE[i];
    return set(o, x, y, l > 0.2 ? 0.2 + (l - 0.2) * (0.6 + lift * 1.5) : l, w, h, d, c);
  }
  const n = i - PHONE.length;
  if (n < 6) { // the report chart
    const h = 0.28 + 0.6 * Math.abs(Math.sin(n * 1.3 + 0.7 + Math.sin(t * 0.7 + n) * 0.35));
    return set(o, -0.65 + n * 0.26, -0.08 + h / 2, 0.2 + 0.42 * (0.6 + lift * 1.5), 0.17, h, 0.17, n === 3 ? CORAL : VIOLET);
  }
  return hide(o);
}

/* Contact: an envelope. */
const envelope = picture([
  'rrccccccccccrr', 'crrccccccccrrc', 'ccrrccccccrrcc', 'cccrrccccrrccc', 'ccccrrccrrcccc',
  'cccccrrrrccccc', 'ccccccrrcccccc', 'cccccccccccccc', 'cccccccccccccc'], 3, 0.29, { c: 'b' });

export const HERO_CYCLE = [tesseract, clinic, store];
export const FORMATIONS = { repos, build, release, portal, contact: envelope };
/** A good still moment of each animated formation, for reduced motion. */
export const REST = { hero: 1.2, repos: 4.2, build: 5.6, release: 2.6, portal: 1.9, contact: 0 };
