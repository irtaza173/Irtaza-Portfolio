/**
 * What the 3D laptop, phone and business card show. Each function paints one
 * frame on a 2D canvas that is used as the texture. `t` is seconds.
 */
const INK = '#15171c'; const VIOLET = '#5a3fe0'; const MUTED = '#5e6472'; const OK = '#138a5b';
const DISPLAY = "'Bricolage Grotesque Variable', sans-serif"; const SANS = "'Geist Variable', sans-serif";
const clamp = (v) => Math.min(1, Math.max(0, v));
export const ease = (v) => { const x = clamp(v); return x * x * (3 - 2 * x); };
const span = (t, a, b) => ease((t - a) / (b - a));

export const LAPTOP = [1280, 800];
export const PHONE = [600, 1260];
export const CARD = [1400, 800];

const box = (g, x, y, w, h, r, fill, stroke) => {
  g.beginPath(); g.roundRect(x, y, w, h, r);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = 3; g.stroke(); }
};
const text = (g, s, x, y, size, color = INK, weight = 500, font = SANS, align = 'left') => {
  g.font = `${weight} ${size}px ${font}`; g.fillStyle = color; g.textAlign = align; g.fillText(s, x, y);
};
const tick = (g, x, y, r, k = 1, color = OK) => {
  if (k <= 0) return;
  g.beginPath(); g.arc(x, y, r * k, 0, 7); g.fillStyle = color; g.fill();
  g.beginPath(); g.moveTo(x - r * 0.42 * k, y); g.lineTo(x - r * 0.1 * k, y + r * 0.34 * k); g.lineTo(x + r * 0.46 * k, y - r * 0.34 * k);
  g.strokeStyle = '#fff'; g.lineWidth = r * 0.24; g.lineCap = g.lineJoin = 'round'; g.stroke();
};

/* Hero: the real project screenshots, one sliding over the other. */
export const SHOW = 3.6;
export function projects(g, t, { shots }) {
  const [w, h] = LAPTOP;
  if (!shots.length) { box(g, 0, 0, w, h, 0, VIOLET); return; }
  const n = Math.floor(t / SHOW); const k = span(t - n * SHOW, SHOW - 0.8, SHOW);
  g.drawImage(shots[n % shots.length].img, -w * 0.25 * k, 0, w, h);
  if (k > 0) {
    g.fillStyle = `rgba(16,12,40,${0.4 * k})`; g.fillRect(0, 0, w, h);
    g.drawImage(shots[(n + 1) % shots.length].img, w * (1 - k), 0, w, h);
  }
}

/* 70+ repositories moving to GitHub, the one with a secret held back. */
export function repos(g, t) {
  const [w, h] = LAPTOP; const T = t % 12; const p = span(T, 0.6, 10); const done = Math.round(p * 70);
  box(g, 0, 0, w, h, 0, '#fff');
  box(g, 0, 0, w, 100, 0, INK);
  text(g, 'Git server to GitHub', 56, 65, 40, '#fff', 650, DISPLAY);
  text(g, `${done}${done === 70 ? '+' : ''} repositories moved`, w - 56, 64, 34, '#c9c0ff', 600, SANS, 'right');
  box(g, 56, 138, w - 112, 22, 11, '#eaedf2'); box(g, 56, 138, Math.max(22, (w - 112) * p), 22, 11, VIOLET);
  ['Repository', 'History', 'Secrets', 'Branch rules'].forEach((s, i) => text(g, s, [56, 520, 740, 960][i], 222, 30, MUTED, 500));
  const scroll = p * 66; const first = Math.floor(scroll); const rowH = 100;
  g.save(); g.beginPath(); g.rect(0, 245, w, h - 245); g.clip();
  for (let i = 0; i < 7; i++) {
    const n = first + i; const y = 250 + (i - (scroll - first)) * rowH;
    const bad = n % 9 === 5; const at = scroll + 4.2 - n;
    g.fillStyle = '#d8dce4'; g.fillRect(56, y + rowH - 2, w - 112, 2);
    if (bad) box(g, 40, y + 6, w - 80, rowH - 14, 16, '#ffe9e3');
    text(g, `repository ${String(n + 1).padStart(2, '0')}`, 56, y + 62, 36, INK, 600);
    tick(g, 560, y + 50, 24, clamp(at * 1.5));
    if (bad && at < 2.4) text(g, at > 0.4 ? 'Secret found, held until fixed' : '', 716, y + 62, 34, '#c2321a', 600);
    else { tick(g, 785, y + 50, 24, clamp((bad ? at - 2.4 : at - 0.5) * 1.5)); tick(g, 1030, y + 50, 24, clamp((bad ? at - 2.8 : at - 1) * 1.5)); }
  }
  g.restore();
}

/* 30 → 3: the build timer running down to its target. */
export function build(g, t) {
  const [w, h] = LAPTOP; const T = t % 8; const k = span(T, 1, 4.6) * (1 - span(T, 7.3, 8)); const min = 30 - 27 * k;
  box(g, 0, 0, w, h, 0, INK);
  text(g, 'Build time', 64, 98, 42, '#fff', 650, DISPLAY);
  text(g, 'Angular 11 to Nx modules', w - 64, 96, 32, '#a3a8b6', 500, SANS, 'right');
  const cx = w / 2; const cy = 400; const r = 215; const a0 = -Math.PI / 2;
  g.lineCap = 'round'; g.lineWidth = 44;
  g.beginPath(); g.arc(cx, cy, r, 0, 7); g.strokeStyle = '#2c3040'; g.stroke();
  g.beginPath(); g.arc(cx, cy, r, a0, a0 + Math.PI * 2 * Math.min(0.9999, min / 30)); g.strokeStyle = k > 0.97 ? '#3ecf8e' : '#ff6b4a'; g.stroke();
  text(g, String(Math.round(min)), cx, cy + 50, 190, '#fff', 750, DISPLAY, 'center');
  text(g, 'minutes', cx, cy + 110, 36, '#c3c7d2', 500, SANS, 'center');
  text(g, 'Before: about 30 min', 64, h - 62, 36, '#ff9a82', 600);
  text(g, 'Target: 2 to 3 min', w - 64, h - 62, 36, '#3ecf8e', 600, SANS, 'right');
}

/* dev → test → approval → prod. */
export function release(g, t) {
  const [w, h] = LAPTOP; const T = t % 9; const xs = [170, 483, 797, 1110];
  const p = span(T, 0.5, 1.5) + span(T, 1.9, 2.9) + span(T, 4.4, 5.4); const ok = span(T, 3.9, 4.2);
  box(g, 0, 0, w, h, 0, '#f4f6f9');
  text(g, 'Production release', 64, 104, 46, INK, 650, DISPLAY);
  const live = T > 5.5; box(g, w - 300, 58, 236, 64, 32, live ? OK : '#e1dcfb');
  text(g, live ? 'Live' : 'In progress', w - 182, 101, 32, live ? '#fff' : VIOLET, 650, SANS, 'center');
  box(g, xs[0], 268, xs[3] - xs[0], 14, 7, '#d8dce4'); box(g, xs[0], 268, Math.max(14, ((xs[3] - xs[0]) * p) / 3), 14, 7, VIOLET);
  ['Dev', 'Test', 'Approval', 'Prod'].forEach((s, i) => {
    const on = i === 2 ? ok : clamp((p - i + 0.08) * 12); const wait = i === 2 && p > 1.9 && ok < 1;
    g.beginPath(); g.arc(xs[i], 275, 58, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 8; g.strokeStyle = wait ? '#ffb020' : '#d8dce4'; g.stroke();
    tick(g, xs[i], 275, 62, on, i === 3 ? OK : VIOLET);
    text(g, s, xs[i], 388, 38, INK, 650, SANS, 'center');
  });
  if (T < 4.9) {
    const up = span(T, 2.9, 3.3); const gone = 1 - span(T, 4.5, 4.9); g.globalAlpha = gone;
    box(g, 64, 470, w - 128, 250, 28, '#fff', '#d8dce4');
    if (up < 1) {
      const run = span(T, 0.3, 2.8); g.globalAlpha = 1 - up;
      text(g, run < 1 ? 'Running the tests' : 'All tests passed', 112, 560, 42, INK, 650, DISPLAY);
      box(g, 112, 620, w - 224, 22, 11, '#eaedf2'); box(g, 112, 620, Math.max(22, (w - 224) * run), 22, 11, run < 1 ? VIOLET : OK);
    }
    g.globalAlpha = up * gone;
    text(g, 'Ready for production', 112, 560, 42, INK, 650, DISPLAY); text(g, 'Needs a manual approval first', 112, 622, 34, MUTED);
    box(g, w - 440, 545, 320, 100, 50, ok > 0.5 ? OK : VIOLET); text(g, ok > 0.5 ? 'Approved' : 'Approve', w - 280, 609, 38, '#fff', 650, SANS, 'center'); g.globalAlpha = 1;
  } else ['Database setup', 'Health checks', 'Rollback ready'].forEach((s, i) => {
    const on = span(T, 5.1 + i * 0.45, 5.5 + i * 0.45); g.globalAlpha = on; const x = 64 + i * 392;
    box(g, x, 480, 368, 220, 28, '#fff', '#d8dce4'); tick(g, x + 64, 552, 30, on); text(g, s, x + 34, 652, 38, INK, 650); g.globalAlpha = 1;
  });
}

/* A customer portal: documents, bookings, profile. An illustration. */
export function portal(g, t) {
  const [w, h] = PHONE; const T = t % 10; const tab = T < 5 ? 0 : 1; const k = span(T, 4.7, 5.2) - span(T, 9.6, 10);
  box(g, 0, 0, w, h, 0, '#f4f6f9'); box(g, 0, 0, w, 270, 0, VIOLET);
  text(g, 'Customer portal', 44, 140, 52, '#fff', 650, DISPLAY); text(g, tab ? 'Book a time' : 'My documents', 44, 206, 34, '#ddd5ff');
  g.save(); g.beginPath(); g.rect(0, 270, w, h - 400); g.clip(); g.translate(-w * k, 0);
  ['Report', 'Invoice', 'Contract'].forEach((s, i) => {
    const y = 310 + i * 190; const on = span(T, 0.5 + i * 0.5, 1 + i * 0.5);
    box(g, 32, y, w - 64, 166, 26, '#fff', '#d8dce4'); box(g, 60, y + 38, 74, 90, 12, ['#ffd9cf', '#d3eafe', '#fff0c4'][i]);
    for (let l = 0; l < 3; l++) box(g, 74, y + 58 + l * 20, 46, 8, 4, ['#ff6b4a', '#2f8fe0', '#d99a00'][i]);
    text(g, s, 164, y + 76, 38, INK, 650); text(g, 'Ready to open', 164, y + 122, 30, OK, 600); tick(g, w - 84, y + 83, 26, on);
  });
  box(g, 32, 890, w - 64, 104, 52, INK); text(g, 'Download all', w / 2, 954, 36, '#fff', 650, SANS, 'center');
  g.translate(w, 0);
  text(g, 'Choose a day', 44, 356, 36, INK, 650);
  ['M', 'T', 'W', 'T', 'F'].forEach((s, i) => { const on = i === 2 && T > 6; box(g, 32 + i * 109, 386, 98, 130, 24, on ? VIOLET : '#fff', on ? VIOLET : '#d8dce4'); text(g, s, 81 + i * 109, 466, 42, on ? '#fff' : INK, 650, SANS, 'center'); });
  text(g, 'Choose a time', 44, 600, 36, INK, 650);
  ['9:00', '10:30', '12:00', '2:30', '4:00', '5:30'].forEach((s, i) => { const on = i === 1 && T > 6.8; const x = 32 + (i % 3) * 183; const y = 630 + Math.floor(i / 3) * 112; box(g, x, y, 168, 94, 24, on ? VIOLET : '#fff', on ? VIOLET : '#d8dce4'); text(g, s, x + 84, y + 60, 36, on ? '#fff' : INK, 600, SANS, 'center'); });
  const b = T > 7.8; box(g, 32, 890, w - 64, 104, 52, b ? OK : INK); text(g, b ? 'Booking confirmed' : 'Confirm booking', w / 2, 954, 36, '#fff', 650, SANS, 'center');
  g.restore();
  box(g, 0, h - 150, w, 150, 0, '#fff'); ['Files', 'Bookings', 'Profile'].forEach((s, i) => { const on = i === tab; if (on) box(g, 22 + i * 190, h - 126, 176, 76, 38, '#ece8fd'); text(g, s, 110 + i * 190, h - 77, 32, on ? VIOLET : MUTED, 650, SANS, 'center'); });
}

/* Business card, front and back. */
export function cardFront(g, _, { photo, person }) {
  const [w, h] = CARD; box(g, 0, 0, w, h, 0, '#fffaf0');
  if (photo) { const ph = 560; const pw = (ph * 760) / 950; const x = w - pw; g.drawImage(photo, 0, 40, 760, 910, x - 80, 0, pw + 80, h); } else box(g, w - 528, 0, 528, h, 0, VIOLET);
  text(g, person.firstName, 80, 190, 120, INK, 750, DISPLAY); text(g, person.lastName, 80, 310, 120, INK, 750, DISPLAY);
  text(g, person.title, 84, 400, 43, VIOLET, 650);
  text(g, person.email, 84, 610, 43, INK, 500); text(g, person.location, 84, 680, 43, MUTED, 500);
}
export function cardBack(g, _, { person }) {
  const [w, h] = CARD; box(g, 0, 0, w, h, 0, VIOLET);
  text(g, 'Available for remote roles', w / 2, 330, 84, '#fff3de', 700, DISPLAY, 'center'); text(g, 'and freelance projects', w / 2, 430, 84, '#fff3de', 700, DISPLAY, 'center');
  text(g, person.github.replace('https://', ''), w / 2, 580, 46, '#ddd5ff', 500, SANS, 'center');
}

export function keyboard(g) {
  const w = 1280; const h = 800; box(g, 0, 0, w, h, 0, '#d9dce6'); box(g, 60, 50, w - 120, 400, 22, '#b9bdcb');
  [14, 14, 13, 12].forEach((n, r) => { const kw = (w - 136) / n; for (let i = 0; i < n; i++) box(g, 70 + i * kw, 60 + r * 78, kw - 9, 69, 11, '#23252e'); });
  let x = 70; [80, 80, 80, 100, 464, 100, 80, 80, 80].forEach((k) => { box(g, x, 372, k - 9, 69, 11, '#23252e'); x += k; });
  box(g, 400, 490, 480, 280, 22, '#cdd1dd', '#b3b8c7');
}
