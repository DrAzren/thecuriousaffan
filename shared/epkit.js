// Episode kit: the boilerplate every short shares (renderer, overlay, camera
// helpers, tags and bubbles, question marks, hearts, the branded outro and
// window.EP), so an episode only has to describe its sets and shots.
//
//   import { createEpisode } from '../../shared/epkit.js';
//   createEpisode({ duration, outro, captions, keywords, worlds: { room, ... },
//                   shots: (K) => [[a, b, (t) => world], ...],
//                   thumbnail: (K) => world });
//
// K holds: cam, ov, V, talk, scr, mix3, sm, lookCam, camMove, pinTag, bubble,
// topTag, qmarks, hearts, measure, outro (the Episode 005 outro world) and the
// easing helpers from core.js.
import * as THREE from 'three';
import { makeRenderer, loadEnvelope, toScreen, clamp, lerp, inv, easeOut, easeIn, easeInOut, backOut, keys, rng, W, H, LANDSCAPE } from './core.js';
import { POSES, blinkAt } from './affan.js';
import { Overlay, pop, ICONS, drawLogo } from './overlay.js';
import { buildOutro } from '../episodes/005-bulan-ikut-kereta/worlds.js';

export const COL = { BLUE: '#2f9bff', ORANGE: '#ff8a3d', PURPLE: '#7a5cf0', GREEN: '#2fbf5f', PINK: '#ff5c9a', TEAL: '#20b8a0', RED: '#ff4d5e', BROWN: '#a0683a', GREY: '#6a7a8a', GOLD: '#d8a020' };
export const BUB = {
  sky: { top: '#eaf6ff', bot: '#2f9bff' },
  green: { top: '#f0ffe0', bot: '#4fbf4a' },
  pink: { top: '#fff0f6', bot: '#ff7aa8' },
  purple: { top: '#f3e6ff', bot: '#9a5cff' },
  orange: { top: '#fff4e0', bot: '#ff9a3d' },
  red: { top: '#fff0f0', bot: '#ff4d5e' },
};

export function createEpisode({ fps = 30, duration, outro: OUTRO, captions, keywords, shots, thumbnail, setup }) {
  const stage = document.getElementById('stage');
  const canvas = document.createElement('canvas');
  stage.appendChild(canvas);
  const renderer = makeRenderer(canvas);
  const ov = new Overlay(stage);
  const outroW = buildOutro();
  const cam = new THREE.PerspectiveCamera(50, W / H, 0.02, 6000);
  const envRef = { env: { at: () => 0 } };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const mix3 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
  const K = {
    THREE, cam, ov, W, H, LANDSCAPE, V, mix3, POSES, blinkAt, ICONS, pop, clamp, lerp, inv, easeOut, easeIn, easeInOut, backOut, keys, rng,
    talk: (t) => clamp(envRef.env.at(t) * 1.2),
    scr: (p) => toScreen(p, cam),
    sm: (a, b, t) => easeInOut(inv(a, b, t)),
  };
  K.lookCam = (pos, look, fov = 50) => {
    cam.position.copy(pos);
    cam.fov = fov;
    cam.updateProjectionMatrix();
    cam.lookAt(look);
    cam.updateMatrixWorld(true);
  };
  K.camMove = (t, a, b, p0, l0, p1, l1, fov = 50, ease = easeInOut) => {
    const k = ease(inv(a, b, t));
    K.lookCam(V(...mix3(p0, p1, k)), V(...mix3(l0, l1, k)), fov);
  };
  K.pinTag = (id, text, p, t, a, b, style, dy = -90) => {
    const q = pop(t, a, b);
    if (q.o <= 0 || !p.visible) return;
    const x = LANDSCAPE ? clamp(p.x, 280, W - 280) : clamp(p.x, 300, 780);
    const y = LANDSCAPE ? clamp(p.y + dy, 130, 820) : clamp(p.y + dy, 300, 1380);
    ov.tag(id, text, { x, y, o: q.o, s: q.s }, style);
  };
  K.bubble = (id, text, t, a, b, y = 430, size = 120, style = {}, r = -2) => {
    const q = pop(t, a, b, { from: 2 });
    if (q.o > 0) ov.bubble(id, text, { x: W / 2, y, o: q.o, s: q.s, r }, { size, ...style });
  };
  K.topTag = (id, text, t, a, b, bg, y = LANDSCAPE ? 120 : 330) => {
    const q = pop(t, a, b);
    if (q.o > 0) ov.tag(id, text, { x: W / 2, y, o: q.o, s: q.s }, { bg, small: true });
  };
  K.tagAt = (id, text, x, y, t, a, b, bg, small = false) => {
    const q = pop(t, a, b);
    if (q.o > 0) ov.tag(id, text, { x, y, o: q.o, s: q.s }, { bg, small });
  };
  K.icon = (id, svg, x, y, t, a, b, s = 1, r = 0) => {
    const q = pop(t, a, b);
    if (q.o > 0) ov.html(id, svg, { x, y, o: q.o, s: q.s * s, r });
  };
  K.qmarks = (t, head, a, b, list) => {
    list.forEach(([t0, dx, dy, c, r], i) => {
      const q = pop(t, t0, b);
      if (q.o > 0 && t >= a) ov.html('qm' + i, ICONS.qmark(c), { x: clamp(head.x + dx, 110, 970), y: head.y + dy + Math.sin(t * 3 + i) * 10, o: q.o, s: q.s * 0.8, r });
    });
  };
  // three question marks round a head, starting at a, ending at b
  K.qm3 = (t, head, a, b) => K.qmarks(t, head, a, b, [[a + 0.05, -260, 80, '#ffcf33', -12], [a + 0.35, 250, 40, '#3fa2ff', 10], [a + 0.65, 280, 220, '#ffcf33', 14]]);
  K.hearts = (t, x, y, a, b, n = 6, seed = 1) => {
    if (t < a || t > b) return;
    const g = ov.g;
    for (let i = 0; i < n; i++) {
      const u = ((t - a) * 0.6 + i / n) % 1;
      const hx = x + Math.sin(i * 2.3 + seed) * 170 + Math.sin(t * 3 + i) * 12;
      const hy = y - u * 300;
      const s = 26 * (0.7 + 0.3 * Math.sin(i * 1.7));
      g.save();
      g.globalAlpha = Math.sin(u * Math.PI) * inv(a, a + 0.3, t) * (1 - inv(b - 0.3, b, t));
      g.fillStyle = ['#ff5c9a', '#ff8ab8', '#ff4d6e'][i % 3];
      g.translate(hx, hy);
      g.beginPath();
      g.moveTo(0, s * 0.35);
      g.bezierCurveTo(-s, -s * 0.4, -s * 0.45, -s * 1.1, 0, -s * 0.5);
      g.bezierCurveTo(s * 0.45, -s * 1.1, s, -s * 0.4, 0, s * 0.35);
      g.fill();
      g.restore();
    }
  };
  // a measuring line between two screen points, with end ticks and a label
  K.measure = (a, b, label, k, bg = COL.BLUE, color = '#ffffff') => {
    if (k <= 0.01) return;
    const g = ov.g;
    const e = { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k) };
    g.save();
    g.strokeStyle = color;
    g.lineWidth = 10;
    g.lineCap = 'round';
    g.shadowColor = 'rgba(0,0,0,0.35)';
    g.shadowBlur = 8;
    g.beginPath();
    g.moveTo(a.x, a.y);
    g.lineTo(e.x, e.y);
    g.stroke();
    const nx = -(b.y - a.y), ny = b.x - a.x, nl = Math.hypot(nx, ny) || 1;
    for (const p of [a, e]) {
      g.beginPath();
      g.moveTo(p.x + (nx / nl) * 26, p.y + (ny / nl) * 26);
      g.lineTo(p.x - (nx / nl) * 26, p.y - (ny / nl) * 26);
      g.stroke();
    }
    g.restore();
    if (k > 0.9) ov.tag('m_' + label, label, { x: clamp((a.x + b.x) / 2, 190, 890), y: (a.y + b.y) / 2, o: inv(0.9, 1, k), s: 1 }, { bg });
  };
  // an arrow drawn on the overlay from p to q (screen points)
  K.arrow = (p, q, k = 1, color = COL.ORANGE, w = 14) => {
    if (k <= 0.01) return;
    const g = ov.g;
    const e = { x: lerp(p.x, q.x, k), y: lerp(p.y, q.y, k) };
    const ang = Math.atan2(e.y - p.y, e.x - p.x);
    g.save();
    g.strokeStyle = '#ffffff';
    g.fillStyle = color;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    for (const [col, lw] of [['#ffffff', w + 10], [color, w]]) {
      g.strokeStyle = col;
      g.lineWidth = lw;
      g.beginPath();
      g.moveTo(p.x, p.y);
      g.lineTo(e.x - Math.cos(ang) * 20, e.y - Math.sin(ang) * 20);
      g.stroke();
    }
    g.beginPath();
    g.moveTo(e.x + Math.cos(ang) * 14, e.y + Math.sin(ang) * 14);
    g.lineTo(e.x - Math.cos(ang - 0.5) * 46, e.y - Math.sin(ang - 0.5) * 46);
    g.lineTo(e.x - Math.cos(ang + 0.5) * 46, e.y - Math.sin(ang + 0.5) * 46);
    g.closePath();
    g.lineWidth = 8;
    g.strokeStyle = '#ffffff';
    g.stroke();
    g.fill();
    g.restore();
  };
  K.outro = outroW;
  K.flash = (k, c) => ov.flash(k, c);
  K.epTag = (t, n) => {
    const q = pop(t, 0.4, 2.15);
    ov.tag('ep', (LANDSCAPE ? 'EPISODE ' : 'EPISOD ') + n, { x: W / 2, y: LANDSCAPE ? 80 : 268, o: q.o, s: q.s }, { bg: '#2f7bff', small: true });
  };
  K.papa = (t, a, b, x = 800, y = 470) => {
    const pp = pop(t, a, b, { from: 2 });
    ov.bubble('papa', 'PAPA!', { x, y, o: pp.o, s: pp.s * 0.8, r: 6 }, { size: 110 });
  };
  if (setup) setup(K);

  const outroShot = [OUTRO, duration, (t) => {
    const k = easeOut(inv(OUTRO, OUTRO + 0.7, t));
    outroW.aff.root.position.set(0, 0, 0);
    outroW.aff.pose({ ...POSES.thinkR, smile: 1, blink: blinkAt(t, 9), headRoll: -0.08, lookX: 0.25, lookY: 0.15, headYaw: 0.08 });
    if (LANDSCAPE) K.lookCam(V(-1.15, 2.45, lerp(8.2, 6.4, k)), V(-1.15, 2.1, 0), 34);
    else K.lookCam(V(0, 2.6, lerp(7.5, 5.4, k)), V(0, 2.3, 0), 40);
    const hc = K.scr(V(0, 2.95, 0));
    ov.flash(1 - inv(OUTRO, OUTRO + 0.35, t));
    const g = ov.g;
    const ra = inv(OUTRO + 0.1, OUTRO + 0.7, t);
    g.save();
    g.globalAlpha = ra;
    g.strokeStyle = '#ffe58a';
    g.shadowColor = '#fff3b0';
    g.shadowBlur = 40;
    g.lineWidth = 14;
    g.beginPath();
    g.arc(hc.x, hc.y, (LANDSCAPE ? 330 : 420) * (0.85 + 0.15 * easeOut(ra)), 0, Math.PI * 2);
    g.stroke();
    g.restore();
    ov.sparkles(t, LANDSCAPE ? { n: 34, seed: 41, y: 60, h: 960, a: ra } : { n: 30, seed: 41, y: 260, h: 1150, a: ra });
    const ic = pop(t, OUTRO + 0.6, Infinity);
    const [bx, by, q1x, q1y, q2x, q2y] = LANDSCAPE ? [hc.x - 420, hc.y - 120, hc.x + 360, hc.y - 230, hc.x - 380, hc.y + 230] : [175, 470, 880, 420, 220, 720];
    ov.html('oBulb', ICONS.bulb(), { x: bx, y: by + Math.sin(t * 2) * 8, o: ic.o, s: ic.s * 0.55, r: -10 });
    ov.html('oQ1', ICONS.qmark('#ffcf33'), { x: q1x, y: q1y + Math.sin(t * 2 + 1) * 8, o: ic.o, s: ic.s * 0.9, r: 12 });
    ov.html('oQ2', ICONS.qmark('#2f6fff'), { x: q2x, y: q2y + Math.sin(t * 2 + 2) * 8, o: ic.o, s: ic.s * 0.6, r: -12 });
    drawLogo(ov, { ...(LANDSCAPE ? { cx: 1340, y: 470, scale: 0.9 } : {}), k: [pop(t, OUTRO + 0.3, Infinity), pop(t, OUTRO + 0.5, Infinity), pop(t, OUTRO + 0.7, Infinity)], star: pop(t, OUTRO + 0.9, Infinity) });
    return outroW;
  }];
  const SHOTS = [...shots(K), outroShot];

  function render(w) {
    if (w.sky) w.sky.position.copy(cam.position);
    renderer.setViewport(0, 0, W, H);
    renderer.render(w.scene, cam);
  }
  function frame(t) {
    ov.begin();
    cam.aspect = W / H;
    cam.updateProjectionMatrix();
    const shot = SHOTS.find(([a, b]) => t >= a && t < b) || SHOTS[SHOTS.length - 1];
    const w = shot[2](t);
    render(w);
    if (w !== outroW) ov.vignette(0.2);
    ov.captions(t, captions, keywords);
    ov.end();
  }
  // thumbnail(K) sets up a world + camera and returns { world, badge, title, title2, style2, y }
  function thumb() {
    ov.begin();
    cam.aspect = W / H;
    cam.updateProjectionMatrix();
    const r = thumbnail(K);
    render(r.world);
    ov.vignette(0.3);
    if (LANDSCAPE) {
      // 16:9: big title stacked on the left, the picture on the right
      const x = r.x ?? 560, y = r.y ?? 150;
      if (r.badge) ov.tag('thBadge', r.badge, { x, y }, { bg: '#2f7bff', small: true });
      ov.bubble('thTitle', r.title, { x, y: y + (r.dy1 ?? 190), r: -3 }, { size: r.size1 ?? 150, width: 1100 });
      ov.bubble('thTitle2', r.title2, { x, y: y + (r.dy2 ?? 430), r: 2 }, { size: r.size2 ?? 170, width: 1100, ...(r.style2 || {}) });
      if (r.after) r.after(K);
      if (r.logo !== false) drawLogo(ov, { cx: r.logoX ?? x, y: r.logoY ?? 960, scale: 0.42 });
    } else {
      const y = r.y ?? 300;
      ov.tag('thBadge', r.badge, { x: W / 2, y }, { bg: '#2f7bff', small: true });
      ov.bubble('thTitle', r.title, { x: W / 2, y: y + 140, r: -3 }, { size: r.size1 ?? 110 });
      ov.bubble('thTitle2', r.title2, { x: W / 2, y: y + 285, r: 2 }, { size: r.size2 ?? 130, ...(r.style2 || {}) });
      if (r.after) r.after(K);
      drawLogo(ov, { y: r.logoY ?? 1440, scale: 0.55 });
    }
    ov.end();
  }
  window.EP = {
    fps,
    duration,
    frame,
    thumbnail: thumb,
    ready: (async () => {
      envRef.env = await loadEnvelope('./audio/narration.mp3', fps);
      await Promise.all(['800 60px "Baloo 2"', '700 60px "Baloo 2"', '700 60px Fredoka', '600 60px Fredoka'].map((f) => document.fonts.load(f)));
      frame(0);
      return true;
    })(),
  };
  return K;
}

// ------------------------------------------------------------ set helpers
export const std = (color, rough = 0.7, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });
export function gradientSky(top, bot, lo = -0.3, hi = 0.7, r = 400) {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: { top: { value: new THREE.Color(top) }, bot: { value: new THREE.Color(bot) } },
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform vec3 top, bot; varying vec3 vP;
      void main(){ gl_FragColor = vec4(mix(bot, top, smoothstep(${lo.toFixed(2)}, ${hi.toFixed(2)}, vP.y)), 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 16), mat);
  m.renderOrder = -10;
  return m;
}
export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
// a studio stage: gradient sky, hemisphere + key (with shadows) + fill lights, and a round floor
export function makeStage({ top = 0x9fd8ff, bot = 0xfff4e0, floor = 0xbfe8c8, radius = 9, shadow = 10, bg = null } = {}) {
  const scene = new THREE.Scene();
  const sky = gradientSky(top, bot, -0.2, 0.6);
  scene.add(sky);
  if (bg !== null) scene.background = new THREE.Color(bg);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xb0a090, 1.4));
  const key = new THREE.DirectionalLight(0xfff4e8, 2.2);
  key.position.set(-5, 10, 8);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -shadow, right: shadow, top: shadow, bottom: -shadow });
  key.shadow.bias = -0.0004;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xdcecff, 0.7);
  fill.position.set(6, 4, 6);
  scene.add(fill);
  let disc = null;
  if (floor !== null) {
    disc = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 1.03, 0.4, 64), std(floor, 0.85));
    disc.position.y = -0.2;
    disc.receiveShadow = true;
    scene.add(disc);
  }
  return { scene, sky, key, fill, disc };
}
// recolour a character's own materials: pairs [[fromHex, toHex], ...]
export function recolor(root, pairs) {
  const near = (c, hex) => {
    const d = new THREE.Color(hex);
    return Math.abs(c.r - d.r) + Math.abs(c.g - d.g) + Math.abs(c.b - d.b) < 0.01;
  };
  const done = new Set();
  root.traverse((o) => {
    if (!o.isMesh || !o.material || !o.material.color || done.has(o.material)) return;
    done.add(o.material);
    for (const [from, to] of pairs) {
      if (!near(o.material.color, from)) continue;
      o.material.color.setHex(to);
      break;
    }
  });
}
// a tapered tube from a chain of spheres along a curve
export function taper(parent, curve, r0, r1, mat, n = 24, sy = 1) {
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const p = curve.getPoint(u);
    const m = new THREE.Mesh(new THREE.SphereGeometry(lerp(r0, r1, u), 18, 12), mat);
    m.position.copy(p);
    m.scale.set(1, sy, 1);
    m.castShadow = true;
    parent.add(m);
  }
}
