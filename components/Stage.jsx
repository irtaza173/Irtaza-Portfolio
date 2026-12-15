'use client';
import { useEffect, useRef } from 'react';
import { COUNT, FORMATIONS, HERO_CYCLE, PALETTE, REST } from '@/lib/formations';

const HOLD = 5.2; // seconds each hero shape stays
const MORPH = 1.5;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);
const blank = () => ({ p: [0, 0, 0], s: [0, 0, 0], r: [0, 0, 0], a: 0, b: 0, m: 0, c: [0, 0, 0] });

/**
 * One fixed WebGL canvas behind the page text. Every section with `data-scene`
 * holds an empty `.slot`; the blocks fly between slots as the page scrolls and
 * rebuild themselves into that section's shape. Sections without a scene are
 * opaque and simply cover the canvas.
 */
export default function Stage() {
  const ref = useRef(null);

  useEffect(() => {
    let dead = false;
    let stop = () => {};
    (async () => {
      const THREE = await import('three');
      const { RoundedBoxGeometry } = await import('three/examples/jsm/geometries/RoundedBoxGeometry.js');
      if (!dead && ref.current) stop = start(THREE, RoundedBoxGeometry, ref.current);
    })().catch(() => document.documentElement.classList.add('no-stage'));
    return () => { dead = true; stop(); };
  }, []);

  return <canvas ref={ref} className="stage" aria-hidden="true" />;
}

function start(THREE, RoundedBoxGeometry, canvas) {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gl = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  gl.shadowMap.enabled = true;
  gl.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 80);

  // A small photo studio, only used for reflections.
  const studio = new THREE.Scene();
  const panel = (w, h, d, x, y, z, v) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(v, v, v), side: THREE.DoubleSide }));
    m.position.set(x, y, z);
    studio.add(m);
  };
  panel(20, 20, 20, 0, 0, 0, 0.5); panel(7, 0.1, 5, 0, 8, 0, 7); panel(0.1, 9, 3, -8, 2, 3, 5); panel(0.1, 7, 1.2, 8, 1, 4, 5); panel(6, 2, 0.1, 2, 3, 9, 3);
  const pmrem = new THREE.PMREMGenerator(gl);
  const env = pmrem.fromScene(studio, 0.03);
  scene.environment = env.texture;
  pmrem.dispose();

  const sun = new THREE.DirectionalLight(0xffffff, 1.9);
  sun.position.set(-3.5, 7, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -4.5, right: 4.5, top: 4.5, bottom: -4.5, near: 1, far: 20 });
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0008;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ color: 0x140a2c, opacity: 0.26 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -2.45;
  floor.receiveShadow = true;
  scene.add(floor);

  const geo = new RoundedBoxGeometry(1, 1, 1, 3, 0.12);
  const mat = new THREE.MeshPhysicalMaterial({ roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 0.75 });
  const mesh = new THREE.InstancedMesh(geo, mat, COUNT);
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  const group = new THREE.Group();
  group.add(mesh);
  scene.add(group);

  const colors = PALETTE.map((h) => new THREE.Color(h));
  const tint = new THREE.Color();
  mesh.setColorAt(0, tint);

  // Per-block randomness: when it leaves, which way it swings.
  const rnd = [...Array(COUNT)].map((_, i) => {
    const f = (n) => { const x = Math.sin(i * 127.1 + n * 311.7) * 43758.5453; return x - Math.floor(x); };
    const a = f(1) * Math.PI * 2; const u = f(2) * 2 - 1; const q = Math.sqrt(1 - u * u);
    return { late: f(3), x: Math.cos(a) * q, y: u, z: Math.sin(a) * q, spin: (f(4) - 0.5) * 7 };
  });

  const M = new THREE.Matrix4(); const Q = new THREE.Quaternion(); const E = new THREE.Euler();
  const P = new THREE.Vector3(); const S = new THREE.Vector3();
  const A = blank(); const B = blank(); const H = blank();

  const resolve = (o) => {
    const x = colors[o.a]; const y = colors[o.b];
    o.c[0] = mix(x.r, y.r, o.m); o.c[1] = mix(x.g, y.g, o.m); o.c[2] = mix(x.b, y.b, o.m);
  };
  /** Blend `o` towards `to`; each block travels on its own schedule and arc. */
  const blend = (o, to, k, r, arc) => {
    const e = smooth(clamp(k * 1.7 - r.late * 0.7));
    const b = Math.sin(Math.PI * e) * arc;
    for (let j = 0; j < 3; j++) {
      o.p[j] = mix(o.p[j], to.p[j], e); o.s[j] = mix(o.s[j], to.s[j], e);
      o.r[j] = mix(o.r[j], to.r[j], e); o.c[j] = mix(o.c[j], to.c[j], e);
    }
    o.p[0] += r.x * b; o.p[1] += r.y * b; o.p[2] += r.z * b;
    o.r[0] += r.spin * b * 0.5; o.r[1] += r.spin * b * 0.4;
  };

  const heroAt = (i, t, o) => {
    if (still) { HERO_CYCLE[0](i, REST.hero, o); resolve(o); return; }
    const len = HOLD + MORPH; const n = Math.floor(t / len); const k = clamp((t - n * len - HOLD) / MORPH);
    HERO_CYCLE[n % HERO_CYCLE.length](i, t, o); resolve(o);
    if (k > 0) { HERO_CYCLE[(n + 1) % HERO_CYCLE.length](i, t, H); resolve(H); blend(o, H, k, rnd[i], 0.9); }
  };
  const shapeAt = (name, i, t, o) => {
    if (name === 'hero') return heroAt(i, t, o);
    FORMATIONS[name](i, still ? REST[name] : t, o);
    return resolve(o);
  };

  const scenes = [...document.querySelectorAll('[data-scene]')].map((el) => ({ name: el.dataset.scene, slot: el.querySelector('.slot') }));
  // The opening assembly waits for the intro curtain.
  const curtain = document.documentElement.classList.contains('intro-seen') ? 0.1 : Math.max(0.1, 1.75 - performance.now() / 1000);

  let W = 0; let Hh = 0; let raf = 0; let last = performance.now(); let t = 0; let drawn = true;
  const resize = () => {
    W = canvas.clientWidth; Hh = canvas.clientHeight;
    gl.setSize(W, Hh, false);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  const turn = { y: 0, x: 0, vy: 0, vx: 0 };
  let drag = null;
  const mouse = { x: -1e4, y: -1e4, power: 0, on: false };
  const ray = new THREE.Raycaster(); const ndc = new THREE.Vector2(); const inv = new THREE.Matrix4(); const near = new THREE.Vector3();
  const down = (e) => { if (e.target.classList?.contains('slot')) { drag = [e.clientX, e.clientY]; e.target.classList.add('is-held'); } };
  const move = (e) => {
    mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = e.pointerType === 'mouse';
    if (!drag) return;
    turn.vy = (e.clientX - drag[0]) * 0.009;
    turn.vx = e.pointerType === 'mouse' ? (e.clientY - drag[1]) * 0.006 : 0;
    turn.y += turn.vy; turn.x = clamp(turn.x + turn.vx, -0.9, 0.9);
    drag = [e.clientX, e.clientY];
  };
  const up = () => { drag = null; document.querySelectorAll('.slot.is-held').forEach((s) => s.classList.remove('is-held')); };
  const leave = () => { mouse.on = false; };
  window.addEventListener('pointerdown', down);
  window.addEventListener('pointermove', move, { passive: true });
  window.addEventListener('pointerup', up);
  window.addEventListener('pointercancel', up);
  document.documentElement.addEventListener('pointerleave', leave);

  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    const dt = clamp((now - last) / 1000, 0, 0.05); // the first frame can predate `last`
    last = now;

    const boxes = scenes.map((s) => s.slot.getBoundingClientRect());
    const seen = boxes.some((b) => b.bottom > -Hh * 0.6 && b.top < Hh * 1.1);
    if (!seen) {
      if (drawn) { gl.clear(); drawn = false; }
      return;
    }
    drawn = true;
    t += dt;

    // Which two slots are we between?
    const line = Hh * (W < 1024 ? 0.34 : 0.5);
    const mid = boxes.map((b) => b.top + b.height / 2);
    let n = 0;
    while (n < mid.length - 2 && mid[n + 1] < line) n++;
    const f = clamp(((line - mid[n]) / (mid[n + 1] - mid[n]) - 0.24) / 0.52);
    const g = smooth(f);
    const a = boxes[n]; const b = boxes[n + 1];
    const cx = mix(a.left + a.width / 2, b.left + b.width / 2, g);
    const cy = mix(mid[n], mid[n + 1], g);
    const size = mix(Math.min(a.width, a.height), Math.min(b.width, b.height), g);

    // Point the camera so the group lands exactly on the slot.
    cam.aspect = W / Hh;
    cam.position.set(0, 1.5, (4.9 * Hh) / (size * 2 * Math.tan(Math.PI / 12)));
    cam.lookAt(0, 0, 0);
    cam.setViewOffset(W, Hh, W / 2 - cx, Hh / 2 - cy, W, Hh);
    cam.updateMatrixWorld();

    if (!drag) {
      turn.y += turn.vy; turn.x = clamp(turn.x + turn.vx, -0.9, 0.9);
      const d = Math.exp(-dt * 3.5); turn.vy *= d; turn.vx *= d;
      const home = 1 - Math.exp(-dt * 0.9);
      turn.y += (Math.round(turn.y / (Math.PI * 2)) * Math.PI * 2 - turn.y) * home;
      turn.x -= turn.x * home;
    }
    group.rotation.set(0.16 + turn.x, -0.42 + (still ? 0 : Math.sin(t * 0.45) * 0.34) + turn.y, 0);
    group.updateMatrixWorld();

    // Blocks lean away from the pointer.
    mouse.power = mix(mouse.power, mouse.on && !drag && !still ? 1 : 0, 1 - Math.exp(-dt * 6));
    ndc.set((mouse.x / W) * 2 - 1, 1 - (mouse.y / Hh) * 2);
    ray.setFromCamera(ndc, cam);
    ray.ray.applyMatrix4(inv.copy(group.matrixWorld).invert());

    const open = still ? 1 : clamp((t - curtain) / 1.9);
    for (let i = 0; i < COUNT; i++) {
      const r = rnd[i];
      const single = f >= 1 ? n + 1 : n;
      shapeAt(scenes[single].name, i, t, A);
      if (f > 0 && f < 1) { shapeAt(scenes[n + 1].name, i, t, B); blend(A, B, f, r, 1.5); }
      if (open < 1) {
        const e = 1 - (1 - clamp(open * 1.8 - r.late * 0.8)) ** 4;
        for (let j = 0; j < 3; j++) A.s[j] *= e;
        A.p[0] += r.x * (1 - e) * 5; A.p[1] += r.y * (1 - e) * 5; A.p[2] += r.z * (1 - e) * 5;
        A.r[0] += r.spin * (1 - e); A.r[1] += r.spin * (1 - e);
      }
      P.set(A.p[0], A.p[1], A.p[2]);
      if (mouse.power > 0.01) {
        ray.ray.closestPointToPoint(P, near);
        const d = P.distanceTo(near);
        if (d < 1.1 && d > 1e-4) P.addScaledVector(near.subVectors(P, near).divideScalar(d), (1 - d / 1.1) ** 2 * 0.55 * mouse.power);
      }
      S.set(Math.max(A.s[0], 1e-4), Math.max(A.s[1], 1e-4), Math.max(A.s[2], 1e-4));
      mesh.setMatrixAt(i, M.compose(P, Q.setFromEuler(E.set(A.r[0], A.r[1], A.r[2])), S));
      mesh.setColorAt(i, tint.setRGB(A.c[0], A.c[1], A.c[2]));
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor.needsUpdate = true;
    gl.render(scene, cam);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    window.removeEventListener('pointerdown', down);
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', up);
    window.removeEventListener('pointercancel', up);
    document.documentElement.removeEventListener('pointerleave', leave);
    geo.dispose(); mat.dispose(); env.dispose(); mesh.dispose(); gl.dispose();
  };
}
