// Episode 148 sets:
//  - the Episode 052 park on a hot day: Affan, sweaty after playing, with a
//    ball at his feet; sweat drops come out under his fringe, run along his
//    eyebrows and slide down beside his glasses, not into his eyes;
//  - the face studio: a big friendly cartoon face on a soft blue stage. Its
//    arched eyebrows grow in, a yellow glow traces the arch; drops of sweat
//    and rain (from a little grey cloud) run down the forehead, are caught by
//    the brows and steered out to the sides, away from the eyes; the brows
//    bounce to show feelings; three smaller faces show surprised, angry and
//    happy brows; an eye with long lashes that knock away specks of dust;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, makeStage } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { park, A_PK, makeBall } from '../_lib/b3sets.js';
import { makeDrop } from '../066-kenapa-berpeluh/worlds.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));
const lerp = (a, b, k) => a + (b - a) * k;

// ------------------------------------------------------------- park
// sweat paths on Affan's face, head-local: from under the fringe, along the
// brow, then down past the outside of the glasses
const HEAD_DROPS = [[-1, 0.5, 0.0], [1, 0.46, 0.33], [-1, 0.42, 0.55], [1, 0.52, 0.8]];
function headPath(s, x0, u) {
  const sz = (x, y) => 0.79 * Math.sqrt(Math.max(0.02, 1 - (x / 0.85) ** 2 - (y / 0.833) ** 2)) + 0.05;
  let x, y;
  if (u < 0.2) {
    x = s * x0;
    y = 0.3;
  } else if (u < 0.5) {
    const k = (u - 0.2) / 0.3;
    x = s * lerp(x0, 0.66, k);
    y = lerp(0.3, 0.2, k);
  } else {
    const k = (u - 0.5) / 0.5;
    x = s * lerp(0.66, 0.62, k);
    y = lerp(0.2, -0.5, k);
  }
  return V(x, y, sz(x, y));
}
export function buildPark148() {
  const w = park();
  const ball = makeBall(0.3);
  ball.position.set(A_PK.x + 1.1, 0.3, A_PK.z + 0.6);
  w.scene.add(ball);
  const head = w.aff.parts.head;
  const drops = HEAD_DROPS.map(() => {
    const d = makeDrop(0.1);
    d.castShadow = false;
    head.add(d);
    return d;
  });
  // sweat k 0..1, flowing along the brows
  const sweat = (t, k) => {
    drops.forEach((d, i) => {
      const [s, x0, ph] = HEAD_DROPS[i];
      const u = (t * 0.42 + ph) % 1;
      d.visible = k > 0.02;
      d.position.copy(headPath(s, x0, u));
      const grow = Math.min(1, u / 0.12) * (u > 0.92 ? (1 - u) / 0.08 : 1);
      d.scale.setScalar(Math.max(0.001, 0.2 * k * grow));
      d.rotation.z = u > 0.2 && u < 0.5 ? s * 1.1 : 0;
    });
  };
  sweat(0, 0);
  return { ...w, ball, sweat };
}

// ------------------------------------------------------------- the face
// A big friendly face: ellipsoid head (front at +z), hair cap, ears, eyes
// with irises that can look about, arched brows (tubes laid on the surface,
// rebuilt each frame so they can grow and change shape), nose, blush and four
// mouths (smile, O, frown, grin). Face-local units: head 3.2 wide.
export const FR = [1.6, 1.75, 1.0];
export const surf = (x, y, off = 0) => V(x, y, FR[2] * Math.sqrt(Math.max(0.0, 1 - (x / FR[0]) ** 2 - (y / FR[1]) ** 2)) + off);
export const EYE_X = 0.58, EYE_Y = 0.0;
// brow shapes: inY / outY (end heights) and arch (bulge in the middle)
export const BROWS = {
  neutral: { inY: 0.42, outY: 0.4, arch: 0.22 },
  surprised: { inY: 0.66, outY: 0.6, arch: 0.3 },
  angry: { inY: 0.24, outY: 0.62, arch: 0.02 },
  happy: { inY: 0.5, outY: 0.46, arch: 0.26 },
};
export const browY = (sh, u) => lerp(sh.inY, sh.outY, u) + sh.arch * 4 * u * (1 - u);
const BIN = 0.24, BOUT = 1.0;
export const browX = (s, u) => s * lerp(BIN, BOUT, u);

export function makeFace({ seed = 1 } = {}) {
  const root = new THREE.Group();
  const skin = std(0xe8a57c, 0.55, { emissive: 0x3a1608, emissiveIntensity: 0.18 });
  const hairM = std(0x22160f, 0.45, { emissive: 0x0d0805, emissiveIntensity: 0.2 });
  const dark = std(0x2a1a12, 0.5);
  add(root, new THREE.SphereGeometry(1, 64, 48), skin, [0, 0, 0], [0, 0, 0], FR, false);
  // hair: a cap over the top and the back, a soft fringe line
  add(root, new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.27), hairM, [0, 0.02, -0.02], [0, 0, 0], [FR[0] * 1.04, FR[1] * 1.03, FR[2] * 1.12], false);
  add(root, new THREE.SphereGeometry(1, 48, 32, Math.PI, Math.PI, 0, Math.PI * 0.45), hairM, [0, 0.02, -0.06], [0, 0, 0], [FR[0] * 1.04, FR[1] * 1.03, FR[2] * 1.05], false);
  for (let i = 0; i < 6; i++) {
    const x = -1.0 + i * 0.4, y = 1.2 - 0.12 * Math.abs(x);
    const p = surf(x, y, -0.04);
    add(root, new THREE.SphereGeometry(0.3, 20, 14), hairM, p.toArray(), [0, 0, 0.35], [1.15, 0.42, 0.45], false);
  }
  // ears
  for (const s of [-1, 1]) {
    add(root, new THREE.SphereGeometry(0.32, 20, 14), skin, [s * 1.55, -0.05, -0.1], [0, 0, 0], [0.5, 1, 0.7], false);
  }
  // eyes
  const whiteM = std(0xffffff, 0.3, { emissive: 0xffffff, emissiveIntensity: 0.12 });
  const irisM = std(0x4b2a16, 0.3), pupM = std(0x0a0605, 0.2);
  const shineM = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const eyes = [-1, 1].map((s) => {
    const g = new THREE.Group();
    const p = surf(s * EYE_X, EYE_Y, -0.06);
    g.position.copy(p);
    g.rotation.y = s * 0.32;
    root.add(g);
    add(g, new THREE.SphereGeometry(0.3, 32, 24), whiteM, [0, 0, 0], [0, 0, 0], [1, 1.15, 0.5], false);
    const iris = new THREE.Group();
    g.add(iris);
    add(iris, new THREE.SphereGeometry(0.17, 24, 16), irisM, [0, 0, 0.13], [0, 0, 0], [1, 1.08, 0.35], false);
    add(iris, new THREE.SphereGeometry(0.095, 18, 12), pupM, [0, 0, 0.165], [0, 0, 0], [1, 1.05, 0.3], false);
    add(iris, new THREE.SphereGeometry(0.045, 10, 8), shineM, [0.05, 0.07, 0.19], [0, 0, 0], [1, 1, 0.5], false);
    // lashes along the upper rim, pointing up and out
    const lashes = new THREE.Group();
    g.add(lashes);
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (0.14 + 0.72 * (i / 6));
      const l = new THREE.Group();
      l.position.set(Math.cos(a) * 0.29, Math.sin(a) * 0.335, 0.08);
      l.rotation.set(0.55, 0, a - Math.PI / 2);
      add(l, new THREE.CylinderGeometry(0.008, 0.016, 0.17, 6), dark, [0, 0.085, 0], [0, 0, 0], [1, 1, 1], false);
      lashes.add(l);
    }
    // lid line
    add(g, new THREE.TorusGeometry(0.3, 0.025, 8, 32, Math.PI * 0.9), dark, [0, 0.0, 0.07], [0, 0, Math.PI * 0.05], [1, 1.15, 1], false);
    return { g, iris, lashes, s };
  });
  // nose, blush
  add(root, new THREE.SphereGeometry(0.16, 20, 14), std(0xd98f68, 0.55), surf(0, -0.38, -0.05).toArray(), [0, 0, 0], [1.1, 0.85, 0.9], false);
  const blushM = new THREE.MeshBasicMaterial({ color: 0xf3887e, transparent: true, opacity: 0.45, depthWrite: false });
  for (const s of [-1, 1]) {
    const b = add(root, new THREE.CircleGeometry(0.2, 24), blushM, surf(s * 0.98, -0.45, 0.01).toArray(), [0, s * 0.62, 0], [1.2, 0.8, 1], false);
    void b;
  }
  // mouths
  const mouthM = std(0x5e1f24, 0.5), lipM = std(0xa8524a, 0.5);
  const mp = surf(0, -0.92, 0.0);
  const smile = add(root, new THREE.TorusGeometry(0.36, 0.055, 10, 32, Math.PI), lipM, [0, mp.y + 0.12, mp.z - 0.02], [-0.25, 0, Math.PI], [1, 0.75, 1], false);
  const frown = add(root, new THREE.TorusGeometry(0.3, 0.055, 10, 32, Math.PI), lipM, [0, mp.y - 0.12, mp.z - 0.02], [0.25, 0, 0], [1, 0.55, 1], false);
  const oMouth = add(root, new THREE.SphereGeometry(0.2, 24, 16), mouthM, [0, mp.y - 0.02, mp.z - 0.08], [0, 0, 0], [1, 1.3, 0.4], false);
  const grin = new THREE.Group();
  grin.position.set(0, mp.y + 0.06, mp.z - 0.03);
  grin.rotation.x = -0.35;
  root.add(grin);
  add(grin, new THREE.CircleGeometry(0.42, 32, Math.PI, Math.PI), mouthM, [0, 0, 0], [0, 0, 0], [1, 0.95, 1], false);
  add(grin, new THREE.PlaneGeometry(0.62, 0.1), std(0xffffff, 0.4), [0, -0.05, 0.005], [0, 0, 0], [1, 1, 1], false);
  add(grin, new THREE.CircleGeometry(0.2, 24, Math.PI, Math.PI), std(0xe57c7c, 0.5), [0, -0.24, 0.006], [0, 0, 0], [1, 0.7, 1], false);
  // brows: a tube along the arch, with round caps
  const browM = std(0x22160f, 0.45, { emissive: 0x0d0805, emissiveIntensity: 0.2 });
  const brows = [-1, 1].map((s) => {
    const mesh = add(root, new THREE.BufferGeometry(), browM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    const c0 = add(root, new THREE.SphereGeometry(1, 12, 10), browM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    const c1 = add(root, new THREE.SphereGeometry(1, 12, 10), browM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    return { s, mesh, c0, c1 };
  });
  // the glowing arch (s1 highlight)
  const archM = new THREE.MeshBasicMaterial({ color: 0xffe14a, transparent: true, opacity: 0, depthWrite: false });
  const arches = [-1, 1].map(() => add(root, new THREE.BufferGeometry(), archM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false));
  const browCurve = (s, sh, k = 1, off = 0.05, lift = 0) => {
    const pts = [];
    for (let i = 0; i <= 16; i++) {
      const u = (i / 16) * k;
      pts.push(surf(browX(s, u), browY(sh, u) + lift, off));
    }
    return new THREE.CatmullRomCurve3(pts);
  };
  let lastKey = '';
  const set = (t, { brow = BROWS.neutral, grow = 1, thick = 0.085, mouth = 'smile', lookX = 0, lookY = 0, eyeS = 1, lash = 0, arch = 0, wiggle = 0 } = {}) => {
    const sh = { ...brow, inY: brow.inY + wiggle, outY: brow.outY + wiggle * 0.6 };
    const key = [sh.inY, sh.outY, sh.arch, grow, thick, arch].map((v) => v.toFixed(3)).join(',');
    if (key !== lastKey) {
      lastKey = key;
      brows.forEach((b) => {
        const k = Math.max(0.02, grow);
        const c = browCurve(b.s, sh, k);
        b.mesh.geometry.dispose();
        b.mesh.geometry = new THREE.TubeGeometry(c, 24, thick, 10, false);
        const r = thick * 1.0;
        b.c0.position.copy(c.getPoint(0));
        b.c1.position.copy(c.getPoint(1));
        b.c0.scale.setScalar(r);
        b.c1.scale.setScalar(r);
        b.mesh.visible = b.c0.visible = b.c1.visible = grow > 0.02;
      });
      arches.forEach((m, i) => {
        m.geometry.dispose();
        m.geometry = new THREE.TubeGeometry(browCurve(i ? 1 : -1, sh, 1, 0.06, 0.13), 24, 0.035, 8, false);
      });
    }
    archM.opacity = arch;
    arches.forEach((m) => (m.visible = arch > 0.01));
    eyes.forEach((e) => {
      e.iris.position.set(lookX * 0.07, lookY * 0.08, 0);
      e.g.scale.setScalar(eyeS);
      e.lashes.visible = lash > 0.01;
      e.lashes.scale.setScalar(Math.max(0.01, lash));
    });
    smile.visible = mouth === 'smile';
    frown.visible = mouth === 'frown';
    oMouth.visible = mouth === 'o';
    grin.visible = mouth === 'grin';
  };
  set(0);
  return { root, set, eyes };
}

// a puffy grey rain cloud
function makeCloud() {
  const g = new THREE.Group();
  const m = std(0xc8d2e0, 0.9, { emissive: 0x404858, emissiveIntensity: 0.2 });
  for (const [x, y, r] of [[-0.6, 0, 0.42], [0, 0.18, 0.55], [0.6, 0, 0.45], [0.25, -0.12, 0.4], [-0.3, -0.12, 0.4]]) add(g, new THREE.SphereGeometry(r, 20, 14), m, [x, y, 0], [0, 0, 0], [1, 0.85, 0.8], false);
  return g;
}

// ------------------------------------------------------------- face studio
export const TRIO = V(30, 0, 0);
export const TRIO_POS = [V(-1.107, 1.288, 0), V(1.107, 1.288, 0), V(0, -0.765, 0)];
export const TRIO_S = 0.6;
export function buildFaceStudio() {
  const st = makeStage({ top: 0xdff1ff, bot: 0xa8d4f4, floor: null });
  const { scene } = st;
  const face = makeFace();
  scene.add(face.root);
  // a soft rim glow behind the face
  const halo = glow(0xffffff, 6.5, 0.55);
  halo.position.set(0, 0, -1.2);
  scene.add(halo);
  // drops that run down the forehead and along the brows
  const R = rng(148);
  const ND = 10;
  const drops = Array.from({ length: ND }, (_, i) => {
    const d = makeDrop(0.16);
    scene.add(d);
    const s = i % 2 ? 1 : -1;
    return { d, s, x0: 0.3 + R() * 0.55, delay: (i >> 1) * 0.42 + R() * 0.15, rain: i >= 6 };
  });
  // the path of a drop for u 0..1 (face-local)
  const dropAt = (s, x0, u, sh) => {
    const ux = (x0 - BIN) / (BOUT - BIN);
    const yb = browY(sh, ux) + 0.16;
    if (u < 0.3) {
      const k = u / 0.3;
      return { p: surf(s * x0, lerp(1.02, yb, k * k), 0.08), rz: 0 };
    }
    if (u < 0.68) {
      const k = (u - 0.3) / 0.38;
      const uu = lerp(ux, 1.04, k);
      return { p: surf(browX(s, uu), browY(sh, Math.min(1, uu)) + 0.16 - (uu > 1 ? (uu - 1) * 2 : 0), 0.08), rz: s * 1.25 };
    }
    const k = (u - 0.68) / 0.32;
    return { p: surf(s * lerp(1.06, 1.18, k), lerp(browY(sh, 1) + 0.06, -0.9, k * k * 0.5 + k * 0.5), 0.08), rz: s * 0.2 };
  };
  // rain streaks from the cloud
  const cloud = makeCloud();
  cloud.position.set(0, 2.45, 0.6);
  scene.add(cloud);
  const rainM = new THREE.MeshBasicMaterial({ color: 0x6fc0ff, transparent: true, opacity: 0.85, depthWrite: false });
  const rain = Array.from({ length: 14 }, (_, i) => {
    const m = add(scene, new THREE.CylinderGeometry(0.018, 0.018, 0.28, 6), rainM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    return { m, x: -1.0 + (i / 13) * 2.0 + (R() - 0.5) * 0.1, ph: R() };
  });
  // three smaller faces for the feelings
  const trio = ['surprised', 'angry', 'happy'].map((k, i) => {
    const f = makeFace({ seed: i + 2 });
    f.root.scale.setScalar(TRIO_S);
    f.root.position.copy(TRIO).add(TRIO_POS[i]);
    scene.add(f.root);
    const mouth = { surprised: 'o', angry: 'frown', happy: 'grin' }[k];
    return { f, k, mouth };
  });
  const trioHalo = TRIO_POS.map((p, i) => {
    const h = glow([0xc8b0ff, 0xff9a9a, 0xb8f0a0][i], 3.2, 0.7);
    h.position.copy(TRIO).add(p).add(V(0, 0, -0.6));
    scene.add(h);
    return h;
  });
  // dust specks for the eyelashes
  const dustM = std(0xa89070, 0.9, { flatShading: true, emissive: 0x302010, emissiveIntensity: 0.3 });
  const dust = Array.from({ length: 9 }, (_, i) => {
    const m = add(scene, new THREE.IcosahedronGeometry(0.03 + (i % 3) * 0.01, 0), dustM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    return { m, dx: (R() - 0.5) * 0.5, dy: 0.15 + R() * 0.35, delay: i * 0.33, spin: R() * 6 };
  });
  const eyeR = () => face.eyes[1].g.position.clone();

  // set(t, opts)
  //  face: face.set options; drops: 0..1 how many sweat drops; rainK: cloud and
  //  rain; flow: start time of the flow along the brows (null = drops sit on the
  //  forehead); trioK: [k, k, k] scale-in of the three faces; dustT: time the
  //  dust starts flying in (null = hidden)
  const set = (t, { face: fo = {}, drops: dk = 0, rainK = 0, flow = null, trioK = [0, 0, 0], dustT = null } = {}) => {
    face.set(t, fo);
    const sh = fo.brow || BROWS.neutral;
    drops.forEach((o, i) => {
      const { d, s, x0, delay, rain: isRain } = o;
      const want = isRain ? rainK : dk * (i < 6 ? 1 : 0);
      d.visible = want > 0.02;
      if (!d.visible) return;
      let u = 0.25;
      let wob = 0;
      if (flow !== null && t > flow + delay) u = (0.25 + (t - flow - delay) / 2.3) % 1;
      else if (isRain) u = Math.min(0.25, ((t * 0.7 + i * 0.13) % 1) * 0.6);
      else wob = 0.015 * Math.sin(t * 4 + i);
      const { p, rz } = dropAt(s, x0, u, sh);
      d.position.copy(p).add(V(0, wob, 0));
      d.rotation.set(0, 0, rz);
      const fade = u > 0.9 ? (1 - u) / 0.1 : 1;
      d.scale.setScalar(Math.max(0.001, 0.16 * want * fade));
    });
    cloud.visible = rainK > 0.01;
    cloud.scale.setScalar(Math.max(0.01, rainK));
    cloud.position.x = 0.05 * Math.sin(t * 0.8);
    rain.forEach((r) => {
      r.m.visible = rainK > 0.01;
      const u = (t * 1.6 + r.ph) % 1;
      r.m.position.set(r.x, lerp(2.1, 1.0, u), 0.9);
      r.m.scale.setScalar(Math.max(0.01, rainK) * (u > 0.85 ? (1 - u) / 0.15 : 1));
    });
    trio.forEach((o, i) => {
      const k = trioK[i];
      o.f.root.visible = k > 0.01;
      o.f.root.scale.setScalar(Math.max(0.01, TRIO_S * k));
      o.f.set(t, { brow: BROWS[o.k], mouth: o.mouth, eyeS: o.k === 'surprised' ? 1.12 : 1, wiggle: o.k === 'surprised' ? 0.03 * Math.sin(t * 6) : 0, lookY: o.k === 'surprised' ? 0.3 : 0 });
      o.f.root.rotation.set(0, 0.08 * Math.sin(t * 1.3 + i), 0.05 * Math.sin(t * 1.7 + i));
      trioHalo[i].visible = k > 0.01;
      trioHalo[i].material.opacity = 0.7 * k;
    });
    // dust flies at the eye and is knocked away by the lashes
    const E = eyeR();
    dust.forEach((o) => {
      if (dustT === null) {
        o.m.visible = false;
        return;
      }
      const tt = t - dustT - o.delay;
      const u = (tt / 1.3) % 1;
      o.m.visible = tt > 0;
      if (!o.m.visible) return;
      const start = E.clone().add(V(0.15 + o.dx, 0.55 + o.dy, 1.6));
      const hit = E.clone().add(V(o.dx * 0.45, 0.4 + o.dy * 0.08, 0.26));
      const away = E.clone().add(V(0.5 + o.dx * 1.6, 0.75 + o.dy, 1.1));
      let p;
      if (u < 0.5) p = start.clone().lerp(hit, u / 0.5);
      else {
        const k = (u - 0.5) / 0.5;
        p = hit.clone().lerp(away, k).add(V(0, -0.5 * k * k, 0));
      }
      o.m.position.copy(p);
      o.m.rotation.set(t * o.spin, t * 2, 0);
      o.m.scale.setScalar(u > 0.9 ? (1 - u) / 0.1 : 1);
    });
  };
  set(0);
  return { scene, sky: st.sky, set, face, eyeR, brow: (s, u = 0.5, sh = BROWS.neutral) => surf(browX(s, u), browY(sh, u), 0.1), trioAt: (i) => TRIO.clone().add(TRIO_POS[i]) };
}
