'use client';
import { useEffect, useRef } from 'react';
import { SiGithub } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa';
import { personalInfo } from '@/data/resume';
import { useProjects } from '@/context/ProjectsContext';
import * as screens from '@/lib/screens';
import { techIcons } from './techIcons';

const logos = { ...techIcons, GitHub: [SiGithub, '#15171c'], LinkedIn: [FaLinkedinIn, '#0a66c2'] };

/**
 * Which device each section shows, what is on its screen, the tech logos around
 * it, and `fit`: how many world units fill the slot (smaller = closer shot).
 */
const SCENES = {
  hero: { device: 'laptop', screen: 'projects', fit: 4, logos: ['.NET Core', 'Angular', 'React.js', 'AWS', 'Azure'] },
  repos: { device: 'laptop', screen: 'repos', fit: 3.75, logos: ['GitHub', 'Node.js', 'Git'] },
  build: { device: 'laptop', screen: 'build', fit: 3.75, logos: ['Angular', 'TypeScript'] },
  release: { device: 'laptop', screen: 'release', fit: 3.75, logos: ['AWS', 'Docker', 'CI/CD'] },
  portal: { device: 'phone', screen: 'portal', fit: 4.7, logos: ['.NET Core', 'Angular'] },
  reel: { device: 'reel', fit: 4.1, logos: [] },
  contact: { device: 'card', fit: 4.7, logos: ['GitHub', 'LinkedIn'] },
};
/** Height of the reflecting floor under each device. */
const FLOOR = { laptop: -1.24, phone: -2.06, reel: -1.16, card: -1.4 };
const used = [...new Set(Object.values(SCENES).flatMap((s) => s.logos))];
/** A good still moment of each screen, for reduced motion. */
const REST = { projects: 0, repos: 6, build: 6, release: 7.5, portal: 3 };

/** Where logo n of a scene floats around the device. */
const SPOTS = {
  hero: [[-2.15, 0.95, -0.3], [2.15, 1.05, -0.3], [2.2, 0.15, 0], [-2.05, -0.02, 0], [2.22, -0.75, 0]],
  laptop: [[-2.2, 0.35, 0.5], [2.2, 0.85, -0.2], [2.4, -0.35, 0.5]],
  phone: [[-1.75, 0.9, 0.3], [1.75, -0.4, 0.5]],
  card: [[-2.25, 1.45, -0.4], [2.2, -0.95, 0.5]],
};

const spots = (s) => SPOTS[s.screen === 'projects' ? 'hero' : s.device];

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);
/** Hands the main thread back, so building the stage never freezes the page. */
const breathe = () => new Promise((r) => setTimeout(r, 0));

/**
 * Layers, back to front: the dark backdrop and its glow, the giant type
 * (`.layer-back`), this fixed WebGL canvas, then the copy. Every section with
 * `data-scene` holds an empty `.slot`; the devices travel between slots as the
 * page scrolls. Sections without a scene are opaque and cover all of it.
 */
export default function Stage() {
  const ref = useRef(null);
  const icons = useRef(null);
  const { projects } = useProjects();

  useEffect(() => {
    let dead = false;
    let stop = () => {};
    (async () => {
      const THREE = await import('three');
      await document.fonts?.ready;
      if (!dead && ref.current) await start(THREE, ref.current, icons.current, projects, () => dead, (fn) => { stop = fn; });
    })().catch(() => !dead && document.documentElement.classList.add('no-stage'));
    return () => { dead = true; stop(); };
  }, [projects]);

  return (
    <>
      <div className="backdrop" aria-hidden="true"><i /></div>
      <canvas ref={ref} className="stage" aria-hidden="true" />
      <div ref={icons} hidden aria-hidden="true">
        {used.map((name) => { const [Icon, color] = logos[name]; return <Icon key={name} data-logo={name} color={color} size={256} />; })}
      </div>
    </>
  );
}

async function start(THREE, canvas, icons, projects, isDead, onStop) {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gl = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  // Start at a resolution any laptop can hold; `frame` lowers it if the device struggles.
  const sharp = Math.min(window.devicePixelRatio || 1, window.matchMedia('(pointer: coarse)').matches ? 1.5 : 1.25);
  const LEVELS = [1, 0.85, 0.7];
  let level = 0;
  gl.setPixelRatio(sharp);
  gl.autoClear = false;
  gl.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 80);
  const trash = [];
  const keep = (x) => { trash.push(x); return x; };
  let cleanup = () => {};
  onStop(() => { cleanup(); trash.forEach((x) => x.dispose()); gl.dispose(); });

  // A small photo studio, only used for reflections.
  const studio = new THREE.Scene();
  const panel = (w, h, d, x, y, z, v) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(v, v, v), side: THREE.DoubleSide }));
    m.position.set(x, y, z); studio.add(m);
  };
  panel(20, 20, 20, 0, 0, 0, 0.12); panel(8, 0.1, 3, 0, 8, -2, 9); panel(0.1, 9, 2, -8, 2, 2, 7); panel(0.1, 8, 1, 8, 1, 3, 6); panel(7, 0.6, 0.1, 0, 5, 9, 3);
  const pmrem = new THREE.PMREMGenerator(gl);
  scene.environment = keep(pmrem.fromScene(studio, 0.03)).texture;
  pmrem.dispose();
  await breathe();
  if (isDead()) return;

  // Film lighting: soft key from the front, a violet rim from behind, a lilac kicker.
  const light = (color, power, x, y, z) => { const l = new THREE.DirectionalLight(color, power); l.position.set(x, y, z); scene.add(l); return l; };
  const key = light('#fff4ea', 2.2, -3, 5, 6);
  light('#7a5cff', 5, -5, 3, -5);
  light('#c9b8ff', 3, 6, 2, -3);
  const glow = new THREE.PointLight('#b9a8ff', 6, 6, 1.6);

  // `world` is drawn twice: upside down for the reflection, then the right way up.
  const world = new THREE.Group(); scene.add(world);
  const fadeScene = new THREE.Scene(); const fadeCam = new THREE.Camera();
  const fade = keep(new THREE.ShaderMaterial({
    uniforms: { base: { value: 0 }, k: { value: 0.3 } }, transparent: true, depthTest: false, depthWrite: false,
    // Multiplies what is already on the canvas, so the reflection melts into the page.
    blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.SrcAlphaFactor,
    vertexShader: 'varying float y; void main(){ y = position.y; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: 'varying float y; uniform float base; uniform float k; void main(){ gl_FragColor = vec4(0., 0., 0., k * pow(clamp(1. - (base - y) / .42, 0., 1.), 1.8)); }',
  }));
  const veil = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), fade); veil.frustumCulled = false; fadeScene.add(veil);

  /* ── helpers ── */
  const rounded = (w, h, r) => {
    const s = new THREE.Shape(); const x = -w / 2; const y = -h / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
    s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
    return s;
  };
  /** A rounded slab lying in the x–y plane, `d` thick, centred on z = 0. */
  const slab = (w, h, d, r, mat) => {
    const b = Math.min(0.02, d * 0.3);
    const geo = keep(new THREE.ExtrudeGeometry(rounded(w - b * 2, h - b * 2, r), { depth: d - b * 2, bevelThickness: b, bevelSize: b, bevelSegments: 3, curveSegments: 10 }));
    geo.translate(0, 0, -d / 2 + b);
    const m = new THREE.Mesh(geo, mat); return m;
  };
  const face = (w, h, r, mat) => {
    const geo = keep(new THREE.ShapeGeometry(rounded(w, h, r), 10)); const p = geo.attributes.position;
    geo.setAttribute('uv', new THREE.Float32BufferAttribute([...Array(p.count)].flatMap((_, i) => [p.getX(i) / w + 0.5, p.getY(i) / h + 0.5]), 2));
    return new THREE.Mesh(geo, mat);
  };
  const papers = [];
  /** A canvas used as a texture. `moving` ones repaint often, so they are smaller and skip mipmaps. */
  const paper = ([w, h], moving = false) => {
    const k = moving ? 0.75 : 1;
    const c = document.createElement('canvas'); c.width = w * k; c.height = h * k;
    const tex = keep(new THREE.CanvasTexture(c)); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    if (moving) { tex.generateMipmaps = false; tex.minFilter = THREE.LinearFilter; }
    papers.push(tex);
    const g = c.getContext('2d', { alpha: false }); g.textBaseline = 'alphabetic'; g.scale(k, k);
    return { g, tex, paint: (fn, t, data) => { fn(g, t, data); tex.needsUpdate = true; } };
  };
  const metal = keep(new THREE.MeshStandardMaterial({ color: '#8d87a6', roughness: 0.3, metalness: 0.85 }));
  const black = keep(new THREE.MeshStandardMaterial({ color: '#0b0913', roughness: 0.25 }));
  const lit = (tex) => keep(new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  const print = (tex) => keep(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45, envMapIntensity: 0.6 }));

  /* ── devices ── */
  const root = new THREE.Group(); world.add(root);

  const laptop = new THREE.Group(); root.add(laptop);
  const deck = new THREE.Group(); deck.rotation.x = -Math.PI / 2; deck.position.set(0, -1.15, 0.25); laptop.add(deck);
  deck.add(slab(3.7, 2.4, 0.13, 0.15, metal));
  const keys = paper([1280, 800]); keys.paint(screens.keyboard);
  const keyFace = face(3.5, 2.2, 0.1, print(keys.tex)); keyFace.position.z = 0.068; deck.add(keyFace);
  const lid = new THREE.Group(); lid.position.set(0, -1.06, -0.93); laptop.add(lid);
  const shell = slab(3.7, 2.42, 0.08, 0.15, metal); shell.position.set(0, 1.21, 0); lid.add(shell);
  const bezel = face(3.64, 2.36, 0.13, black); bezel.position.set(0, 1.21, 0.042); lid.add(bezel);
  const view = paper(screens.LAPTOP, true); const viewFace = face(3.46, 2.1625, 0.05, lit(view.tex)); viewFace.position.set(0, 1.23, 0.046); lid.add(viewFace);
  // The light stays in the scene and only dims: adding or removing one rebuilds every shader.
  glow.position.set(0, 0, 0.5); root.add(glow);
  await breathe();

  const phone = new THREE.Group(); root.add(phone);
  phone.add(slab(2.02, 4.02, 0.2, 0.31, metal));
  const rim = face(1.96, 3.96, 0.29, black); rim.position.z = 0.1015; phone.add(rim);
  const app = paper(screens.PHONE, true); const appFace = face(1.82, 3.822, 0.23, lit(app.tex)); appFace.position.z = 0.104; phone.add(appFace);

  const card = new THREE.Group(); root.add(card);
  card.add(slab(4.2, 2.4, 0.07, 0.1, keep(new THREE.MeshStandardMaterial({ color: '#fff3de', roughness: 0.4 }))));
  const front = paper(screens.CARD); const back = paper(screens.CARD);
  const f1 = face(4.16, 2.36, 0.09, print(front.tex)); f1.position.z = 0.037; card.add(f1);
  const f2 = face(4.16, 2.36, 0.09, print(back.tex)); f2.position.z = -0.037; f2.rotation.y = Math.PI; card.add(f2);

  await breathe();
  if (isDead()) return;

  // The reel: every project screenshot as a screen of its own.
  const reel = new THREE.Group(); root.add(reel);
  const blank = keep(new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1)); blank.colorSpace = THREE.SRGBColorSpace; blank.needsUpdate = true;
  const frames = projects.filter((p) => p.image).map((p) => {
    const m = new THREE.Group(); m.add(slab(3.3, 2.09, 0.07, 0.09, metal));
    const mat = keep(new THREE.MeshBasicMaterial({ map: blank, color: '#2a2148', toneMapped: false }));
    const pic = face(3.2, 2, 0.06, mat); pic.position.z = 0.038; m.add(pic); reel.add(m);
    return { m, mat, src: p.image, on: false };
  });
  const devices = { laptop, phone, card, reel };

  /* ── tech logos on round badges ── */
  const badgeSide = keep(new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.3 }));
  const disc = keep(new THREE.CylinderGeometry(0.31, 0.31, 0.08, 56)); disc.rotateX(Math.PI / 2);
  const badges = Object.fromEntries(used.map((name) => {
    const p = paper([256, 256]); p.paint((g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256); });
    const svg = icons.querySelector(`[data-logo="${name}"]`)?.cloneNode(true);
    if (svg) {
      svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      const img = new Image();
      img.onload = () => p.paint((g) => g.drawImage(img, 56, 56, 144, 144));
      img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`;
    }
    const group = new THREE.Group(); group.add(new THREE.Mesh(disc, badgeSide));
    const logo = face(0.58, 0.58, 0.29, lit(p.tex)); logo.position.z = 0.042; group.add(logo);
    world.add(group); group.visible = false;
    return [name, group];
  }));

  /* ── pictures ── */
  const data = { shots: [], photo: null, person: personalInfo };
  const load = (src) => new Promise((ok) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => i.decode().then(() => ok(i), () => ok(i)); i.onerror = () => ok(null); i.src = src; });
  const paintCard = () => { front.paint(screens.cardFront, 0, data); back.paint(screens.cardBack, 0, data); };
  paintCard(); app.paint(screens.portal, 0.9, data);
  load('/profile-enhanced.webp').then((i) => { data.photo = i; paintCard(); });
  const loadShots = async () => {
    const all = await Promise.all(projects.filter((p) => p.image).map(async (p) => ({ name: p.name, img: await load(p.image) })));
    for (let i = 0; i < all.length; i++) {
      if (isDead()) return;
      const { img } = all[i];
      if (!img) continue;
      const tex = keep(new THREE.Texture(img)); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; tex.needsUpdate = true;
      gl.initTexture(tex); // one upload at a time, spread out
      frames[i].mat.map = tex; frames[i].on = true;
      await breathe();
    }
    data.shots = all.filter((x) => x.img); painted = '';
  };

  const scenes = [...document.querySelectorAll('[data-scene]')].map((el) => ({ ...SCENES[el.dataset.scene], el, slot: el.querySelector('.slot') }));
  const halo = document.querySelector('.backdrop i');
  const caption = document.querySelector('[data-now]');
  const hint = caption?.closest('.slot-hint'); let hintSeen = 1;
  let W = 0; let H = 0; let raf = 0; let last = 0; let t = 0; let curtain = 0.1; let sy = window.scrollY; let drawn = true; let painted = ''; let shown = ''; let since = 0; let active = 0;
  const resize = () => { W = canvas.clientWidth; H = canvas.clientHeight; gl.setPixelRatio(sharp * LEVELS[level]); gl.setSize(W, H, false); };

  // Slot positions are measured once and then worked out from the scroll position,
  // so scrolling never forces the browser to lay the page out again.
  let spotsOnPage = [];
  const measure = () => {
    const y = window.scrollY;
    spotsOnPage = scenes.map(({ el, slot }) => {
      const shot = el.querySelector('.shot'); const sticky = shot && getComputedStyle(shot).position === 'sticky';
      const e = el.getBoundingClientRect(); const s = slot.getBoundingClientRect(); const r = sticky ? shot.getBoundingClientRect() : e;
      return { top: e.top + y, tall: e.height, hold: sticky ? Math.max(0, e.height - r.height) : 0, off: s.top - r.top, left: s.left, width: s.width, height: s.height };
    });
  };
  const place = (m) => {
    const top = m.top - sy + clamp(sy - m.top, 0, m.hold) + m.off;
    return { top, bottom: top + m.height, left: m.left, width: m.width, height: m.height };
  };
  let due = 0;
  const ro = new ResizeObserver(() => { clearTimeout(due); due = setTimeout(() => { resize(); measure(); }, 60); });
  ro.observe(canvas); ro.observe(document.getElementById('main')); resize(); measure();

  // Quality guard: only a device that is late on most frames, for two stretches
  // in a row, gets fewer pixels and then no reflection. One hiccup changes nothing.
  let late = 0; let seenFrames = 0; let slow = 0;
  const guard = (ms) => {
    if (ms > 120) return;
    if (ms > 22) late += 1;
    seenFrames += 1;
    if (seenFrames < 60) return;
    slow = late > 33 ? slow + 1 : 0;
    if (slow > 1 && level < LEVELS.length - 1) { level += 1; slow = 0; resize(); }
    late = 0; seenFrames = 0;
  };

  const turn = { y: 0, x: 0, vy: 0, vx: 0 };
  const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  let drag = null; let haloDone = false;
  const probe = new THREE.Vector3();
  const down = (e) => { if (e.target.classList?.contains('slot')) { drag = [e.clientX, e.clientY]; e.target.classList.add('is-held'); } };
  const move = (e) => {
    if (e.pointerType === 'mouse') { mouse.x = e.clientX / W - 0.5; mouse.y = e.clientY / H - 0.5; }
    if (!drag) return;
    turn.vy = (e.clientX - drag[0]) * 0.009; turn.vx = e.pointerType === 'mouse' ? (e.clientY - drag[1]) * 0.005 : 0;
    turn.y += turn.vy; turn.x = clamp(turn.x + turn.vx, -0.13, 0.7); drag = [e.clientX, e.clientY];
  };
  const up = () => { drag = null; document.querySelectorAll('.slot.is-held').forEach((s) => s.classList.remove('is-held')); };
  window.addEventListener('pointerdown', down);
  window.addEventListener('pointermove', move, { passive: true });
  window.addEventListener('pointerup', up);
  window.addEventListener('pointercancel', up);

  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    const dt = last ? clamp((now - last) / 1000, 0, 0.05) : 0;
    if (last && t > 1) guard(now - last);
    last = now;
    // Follow the scroll with a touch of inertia, which evens out mouse-wheel steps.
    const goal = window.scrollY; sy = coarse || Math.abs(goal - sy) > H * 1.5 ? goal : mix(sy, goal, 1 - Math.exp(-dt * 16));
    const boxes = spotsOnPage.map(place);
    if (!boxes.some((b) => b.bottom > -H * 0.6 && b.top < H * 1.1)) {
      if (drawn) { gl.clear(); drawn = false; }
      return;
    }
    drawn = true; t += dt;

    // Which two slots are we between?
    const line = H * (W < 1024 ? 0.34 : 0.5);
    const mid = boxes.map((b) => b.top + b.height / 2);
    let n = 0;
    while (n < mid.length - 2 && mid[n + 1] < line) n++;
    const f = clamp(((line - mid[n]) / (mid[n + 1] - mid[n]) - 0.24) / 0.52); const g = smooth(f);
    const a = boxes[n]; const b = boxes[n + 1]; const from = scenes[n]; const to = scenes[n + 1];
    const cx = mix(a.left + a.width / 2, b.left + b.width / 2, g); const cy = mix(mid[n], mid[n + 1], g);
    const unit = (r, d) => Math.min(r.width, r.height * 1.12) / (d.fit * (W < 1024 && d.logos.length ? 1.24 : 1));
    const px = mix(unit(a, from), unit(b, to), g); // screen pixels per world unit

    // How far through its section each shot is: drives the slow push-in and drift.
    const through = (d) => { const m = spotsOnPage[scenes.indexOf(d)]; return m.tall > H * 1.15 ? clamp((sy - m.top) / (m.tall - H)) : 0.5; };
    const pa = through(from); const pb = through(to); const shot = mix(pa, pb, g);

    // Opening shot: start close on the screen, then pull back as the lid opens.
    const opening = still ? 1 : smooth(clamp((t - curtain) / 1.9));
    const dolly = (still ? 1 : 1.05 - shot * 0.1) * mix(0.72, 1, opening) * (1 + Math.sin(Math.PI * g) * 0.1);
    const dist = (H * dolly) / (px * 2 * Math.tan(Math.PI / 12));
    const rise = clamp(0.15 + turn.x + mouse.sy * 0.18 + Math.sin(Math.PI * g) * 0.12, 0.02, 1);
    cam.aspect = W / H;
    cam.position.set(0, Math.sin(rise) * dist, Math.cos(rise) * dist); cam.lookAt(0, 0, 0);
    // Point the camera so the group lands exactly on the slot.
    cam.setViewOffset(W, H, W / 2 - cx, H / 2 - cy, W, H);
    halo.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) scale(${(0.9 + opening * 0.25 - Math.sin(Math.PI * g) * 0.2) * 4})`;
    if (opening < 1 || !haloDone) { halo.style.opacity = opening; haloDone = opening === 1; }

    if (!drag) {
      turn.y += turn.vy; turn.x = clamp(turn.x + turn.vx, -0.13, 0.7);
      const d = Math.exp(-dt * 3.5); turn.vy *= d; turn.vx *= d;
      const home = 1 - Math.exp(-dt * 0.9);
      turn.y += (Math.round(turn.y / (Math.PI * 2)) * Math.PI * 2 - turn.y) * home; turn.x -= turn.x * home;
    }
    const calm = still ? 0 : 1; const ck = 1 - Math.exp(-dt * 4);
    mouse.sx = mix(mouse.sx, mouse.x * calm, ck); mouse.sy = mix(mouse.sy, mouse.y * calm, ck);
    // Devices beside the copy turn towards it; centred ones face the visitor.
    const side = (r, d, p) => (d.device === 'reel' ? 0 : clamp((W / 2 - r.left - r.width / 2) / W, -0.4, 0.4) * 2 - (W < 1024 ? 0.2 : 0) + (p - 0.5) * 0.4 * calm);
    const yaw = mix(side(a, from, pa), side(b, to, pb), g);
    root.rotation.y = yaw + Math.sin(t * 0.45) * 0.07 * calm + mouse.sx * 0.45 + turn.y;

    // Same device in both sections: the lid closes, the screen changes, it opens again.
    const here = f > 0.5 ? to : from; const same = from.device === to.device;
    const shut = same ? Math.sin(Math.PI * g) : 0;
    lid.rotation.x = mix(Math.PI / 2, -0.24, opening * (1 - shut));
    for (const [name, d] of Object.entries(devices)) {
      // Different devices pass each other: one turns away to the left as the next arrives from the right.
      const out = from.device === name; const into = to.device === name;
      const s = out && into ? 1 : out ? clamp(1 - f / 0.8) : into ? clamp((f - 0.2) / 0.8) : 0;
      const away = out && into ? 0 : 1 - smooth(s);
      d.visible = s > 0.01; d.scale.setScalar(Math.max(0.01, 1 - (1 - s) * (1 - s)));
      // The reel is wide, so it rises from below and stays clear of the copy.
      d.position.set((out ? -1.9 : name === 'reel' ? 0.3 : 1.9) * away, name === 'reel' ? -1.5 * away : 0, 0);
      d.rotation.y = (out ? 0.8 : -0.8) * away * calm;
    }
    if (hint) {
      const seen = n ? 0 : 1 - clamp(f * 5);
      if (seen !== hintSeen) { hintSeen = seen; hint.style.opacity = seen; }
    }
    glow.intensity = laptop.visible ? 6 * laptop.scale.x : 0;
    if (reel.visible) {
      const last = frames.length - 1; const want = (to.device === 'reel' ? pb : pa) * last;
      const i = Math.floor(want); const held = i + smooth(clamp((want - i - 0.25) / 0.5));
      active = still ? held : mix(active, held, 1 - Math.exp(-dt * 9));
      frames.forEach(({ m, mat, on }, k) => {
        const d = k - active; const e = Math.abs(d); const near = Math.min(1, e); const s = Math.sign(d);
        m.visible = e < 4.5;
        m.position.set(s * (near * 2.5 + Math.max(0, e - 1) * 1.15), 0, -near * 1.5 - Math.max(0, e - 1) * 0.9);
        m.rotation.y = -s * near * 0.75;
        if (on) mat.color.setScalar(mix(1, 0.34, near) * Math.max(0.15, 1 - Math.max(0, e - 1) * 0.28));
      });
    }

    // Repaint the visible screen 20 times a second, or only when it changes.
    if (here.screen) {
      if (here.screen !== shown) { shown = here.screen; since = t; painted = ''; }
      const local = still ? REST[shown] : Math.max(0, t - since + (shown === 'projects' ? -1 : 0.9));
      let stamp = Math.floor(local * (level > 1 ? 12 : 20));
      if (shown === 'projects') {
        const at = local / screens.SHOW; const i = Math.floor(at);
        stamp = (at - i) * screens.SHOW < screens.SHOW - 0.8 ? `still-${i}` : Math.floor(local * 40);
        const now = data.shots[Math.round(at - 0.4) % (data.shots.length || 1)]?.name;
        if (caption && now && caption.textContent !== now) caption.textContent = now;
      }
      if (shown + stamp !== painted) { painted = shown + stamp; (shown === 'portal' ? app : view).paint(screens[shown], local, data); }
    }

    // Logos always face the visitor.
    for (const name of used) {
      const i = from.logos.indexOf(name); const j = to.logos.indexOf(name); const m = badges[name];
      const wa = i < 0 ? 0 : 1 - (j < 0 ? smooth(clamp(f * 3)) : g); const wb = j < 0 ? 0 : i < 0 ? smooth(clamp(f * 3 - 2)) : g;
      const k = (wa + wb) * (still ? 1 : smooth(clamp((t - curtain - 0.9 - Math.max(i, 0) * 0.12) / 0.6)));
      m.visible = k > 0.01; if (!m.visible) continue;
      const p = i < 0 ? spots(to)[j] : spots(from)[i]; const q = j < 0 ? p : spots(to)[j]; const e = i < 0 ? 1 : g;
      const phase = used.indexOf(name) * 1.7;
      m.position.set(mix(p[0], q[0], e) + mouse.sx * 0.3, mix(p[1], q[1], e) + Math.sin(t * 1.1 + phase) * 0.08 * calm, mix(p[2], q[2], e));
      m.rotation.set(Math.sin(t * 0.8 + phase) * 0.12 * calm, Math.sin(t * 0.7 + phase) * 0.35 * calm + turn.y, 0);
      m.scale.setScalar(Math.max(0.01, k));
    }

    // Reflection first, faded out downwards, then the real thing on top.
    const ground = mix(FLOOR[from.device], FLOOR[to.device], g);
    gl.toneMappingExposure = mix(0.15, 1.05, opening);
    key.intensity = mix(0, 2.2, opening);
    cam.updateMatrixWorld(); cam.updateProjectionMatrix();
    fade.uniforms.k.value = W < 1024 ? 0.16 : 0.28;
    fade.uniforms.base.value = probe.set(0, ground, 0.9).project(cam).y;
    gl.clear();
    const below = Math.ceil(clamp((fade.uniforms.base.value + 1) / 2) * H) + 2; // only the strip under the floor line
    if (level < 2 && below > 2) {
      gl.setScissorTest(true); gl.setScissor(0, 0, W, below);
      world.scale.y = -1; world.position.y = 2 * ground; gl.render(scene, cam);
      gl.render(fadeScene, fadeCam); gl.clearDepth();
      gl.setScissorTest(false);
    }
    world.scale.y = 1; world.position.y = 0; gl.render(scene, cam);
  };
  cleanup = () => {
    cancelAnimationFrame(raf); clearTimeout(due); ro.disconnect();
    window.removeEventListener('pointerdown', down); window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
  };

  // Compile every shader and upload every texture before anything moves, so no
  // section pays for them the first time it scrolls into view.
  await breathe();
  await gl.compileAsync(scene, cam);
  if (isDead()) return;
  for (const tex of papers) { gl.initTexture(tex); await breathe(); }
  if (isDead()) return;
  const shownNow = Object.values(badges).map((m) => [m, m.visible]);
  shownNow.forEach(([m]) => { m.visible = true; });
  scene.traverse((o) => { o.frustumCulled = false; });
  gl.setViewport(0, 0, 4, 4); gl.clear(); gl.render(scene, cam); gl.render(fadeScene, fadeCam);
  scene.traverse((o) => { o.frustumCulled = true; });
  shownNow.forEach(([m, v]) => { m.visible = v; });
  resize(); measure(); gl.clear();

  // On a first visit the lid opens as the intro bars part.
  if (!document.documentElement.classList.contains('intro-seen')) curtain = Math.max(0.1, 1 - performance.now() / 1000);
  canvas.classList.add('is-ready');
  raf = requestAnimationFrame(frame);
  loadShots();
}
