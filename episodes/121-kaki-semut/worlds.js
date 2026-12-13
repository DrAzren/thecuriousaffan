// Episode 121 sets:
//  - the Episode 031 living room with a striped mengkuang mat on the rug,
//    where Affan sits cross-legged (bersila) and gets up with pins and
//    needles; cartoon ants for the "semut menggigit" feeling;
//  - the leg diagram: a see-through leg lying on the mat with a glowing
//    yellow nerve inside, running from the toes up to a pink brain; the other
//    leg presses down on it and squashes the nerve, little light dots carry
//    messages along the nerve, get stuck at the squeeze (the leg goes pale
//    and numb) and rush through all at once when the press lifts;
//  - the body diagram: a see-through child with a network of nerves between
//    the brain and the whole body, light dots running both ways;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, gradientSky, canvasTex } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { buildLivingRoom } from '../031-geletek-diri-sendiri/worlds.js';
import { makeAnt } from '../035-semut-berbaris/worlds.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const A_LR = V(0.3, 0, 1.0);

// ------------------------------------------------------------- cross-legged pose
// Body-local aims for the thighs and shins when sitting bersila.
const Y = V(0, 1, 0);
function aimQ(dir, fwd = V(0, 0, 1)) {
  // a frame whose -y points along dir and whose +z is as close to fwd as possible
  const y = dir.clone().normalize().negate();
  const z = fwd.clone().addScaledVector(y, -fwd.dot(y)).normalize();
  const x = new THREE.Vector3().crossVectors(y, z).normalize();
  const m = new THREE.Matrix4().makeBasis(x, y, z);
  return new THREE.Quaternion().setFromRotationMatrix(m);
}
const CROSS = {
  L: { thigh: aimQ(V(0.5, -0.06, 0.86)), shin: aimQ(V(-0.95, 0.06, -0.18), V(0, 0.5, 1)) },
  R: { thigh: aimQ(V(-0.5, -0.1, 0.86)), shin: aimQ(V(0.92, -0.04, -0.36), V(0, 0.5, 1)) },
};
const I = new THREE.Quaternion();
// k = 1 sitting cross-legged, 0 standing (applied after aff.pose)
export function crossLegs(aff, k) {
  const { legs, body } = aff.parts;
  legs.L.hip.position.z = legs.R.hip.position.z = 0;
  if (k <= 0.001) return;
  for (const s of ['L', 'R']) {
    const hq = I.clone().slerp(CROSS[s].thigh, k);
    const sq = I.clone().slerp(CROSS[s].shin, k);
    legs[s].hip.quaternion.copy(hq);
    // knee local = inverse(thigh) * shin
    legs[s].knee.quaternion.copy(hq.clone().invert().multiply(sq));
    legs[s].hip.position.z = 0.28 * k;
  }
  body.position.y += -0.8 * k;
}

// ------------------------------------------------------------- living room
function matTex() {
  return canvasTex(512, 768, (g, w, h) => {
    const cols = ['#f4d27a', '#e8b850', '#d8483a', '#f4d27a', '#2f8a6a', '#f4d27a', '#e8b850'];
    for (let i = 0; i < 24; i++) {
      g.fillStyle = cols[i % cols.length];
      g.fillRect(0, (i * h) / 24, w, h / 24 + 1);
    }
    g.globalAlpha = 0.18;
    g.fillStyle = '#7a4a1a';
    for (let y = 0; y < h; y += 8) for (let x = (y / 8) % 2 ? 0 : 8; x < w; x += 16) g.fillRect(x, y, 8, 8);
    g.globalAlpha = 1;
    g.strokeStyle = '#a0683a';
    g.lineWidth = 14;
    g.strokeRect(7, 7, w - 14, h - 14);
  });
}
export function buildRoom121() {
  const w = buildLivingRoom();
  w.kak.root.visible = false;
  const mat = add(w.scene, new THREE.PlaneGeometry(2.6, 3.4), std(0xffffff, 0.9, { map: matTex() }), [A_LR.x, 0.03, A_LR.z + 0.1], [-Math.PI / 2, 0, Math.PI / 2], [1, 1, 1], false);
  mat.receiveShadow = true;
  // imaginary ants that tickle the foot (pins and needles)
  const ants = Array.from({ length: 7 }, () => {
    const a = makeAnt({ shadow: false });
    a.scale.setScalar(0.42);
    a.visible = false;
    w.scene.add(a);
    return a;
  });
  return { ...w, mat, ants };
}

// ------------------------------------------------------------- nerve helpers
const NERVE_M = () => new THREE.MeshStandardMaterial({ color: 0xffd23a, emissive: 0xffb000, emissiveIntensity: 0.9, roughness: 0.3 });
const DOT_M = new THREE.MeshBasicMaterial({ color: 0x8ae4ff });

// A tube along a curve that can be squeezed at one point.
function squeezeTube(parent, curve, r, mat, segs = 220) {
  const geo = new THREE.TubeGeometry(curve, segs, r, 14, false);
  const pos = geo.attributes.position;
  const base = pos.array.slice();
  const centers = [];
  for (let i = 0; i <= segs; i++) centers.push(curve.getPointAt(i / segs));
  const mesh = add(parent, geo, mat, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // squeeze at curve parameter u0 with width du, amount k (0..1)
  const squeeze = (u0, du, k) => {
    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const f = 1 - k * Math.exp(-(((u - u0) / du) ** 2));
      const c = centers[i];
      for (let j = 0; j <= 14; j++) {
        const n = (i * 15 + j) * 3;
        // flatten vertically (pressed from above), a little wider sideways
        pos.array[n] = c.x + (base[n] - c.x) * (1 + 0.25 * (1 - f));
        pos.array[n + 1] = c.y + (base[n + 1] - c.y) * f;
        pos.array[n + 2] = c.z + (base[n + 2] - c.z) * (1 + 0.25 * (1 - f));
      }
    }
    pos.needsUpdate = true;
  };
  return { mesh, squeeze };
}

function lumpyBrain(r = 1) {
  const g = new THREE.SphereGeometry(r, 64, 48);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const n = Math.sin(9 * x + 2 * Math.sin(3 * y)) * Math.sin(8 * y + 1.6 * Math.sin(2.5 * z)) + 0.6 * Math.sin(11 * z + Math.sin(4 * x));
    const k = 1 + 0.05 * n;
    p.setXYZ(i, x * 1.25 * k, y * 0.9 * k, z * k);
  }
  g.computeVertexNormals();
  return g;
}
export function makeBrain() {
  const g = new THREE.Group();
  const m = std(0xff9ec4, 0.5, { emissive: 0xff4a8a, emissiveIntensity: 0.15 });
  add(g, lumpyBrain(1), m, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const halo = glow(0xff7ab8, 4.2, 0);
  g.add(halo);
  return { g, m, halo };
}

function bgStage(top, bot) {
  const scene = new THREE.Scene();
  const sky = gradientSky(top, bot, -0.4, 0.7);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xb89a8a, 1.5));
  const key = new THREE.DirectionalLight(0xfff4e8, 1.6);
  key.position.set(-3, 8, 10);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xdcecff, 0.6);
  fill.position.set(6, 2, 6);
  scene.add(fill);
  const R = rng(121);
  for (let i = 0; i < 12; i++) {
    const b = glow([0xffffff, 0xfff0c0, 0xffd8e8][i % 3], 2 + R() * 3, 0.3);
    b.position.set((R() - 0.5) * 18, R() * 16 - 6, -10 - R() * 6);
    scene.add(b);
  }
  return { scene, sky };
}

// ------------------------------------------------------------- the leg diagram
// The leg lies along x: hip at x = -3.2, toes at x = +3.4, on the mat at y = 0.
// The nerve runs from the toes (u = 0) along the leg, then up to the brain (u = 1).
export const PRESS_X = 0.9;
export function buildLeg() {
  const { scene, sky } = bgStage(0xfff4d8, 0xffc890);
  const dia = new THREE.Group();
  dia.scale.setScalar(0.85);
  scene.add(dia);
  // mat
  add(dia, new THREE.BoxGeometry(10, 0.12, 4.4), std(0xffffff, 0.9, { map: matTex() }), [0, -0.68, 0], [0, 0, 0], [1, 1, 1], false);
  // the see-through leg: pale skin with a darker outline shell
  const skinM = new THREE.MeshStandardMaterial({ color: 0xf0b08a, roughness: 0.55, transparent: true, opacity: 0.38, depthWrite: false, emissive: 0x5a2010, emissiveIntensity: 0.2 });
  const lineM = new THREE.MeshBasicMaterial({ color: 0xc0704a, side: THREE.BackSide, transparent: true, opacity: 0.85, depthWrite: false });
  const leg = new THREE.Group();
  dia.add(leg);
  const part = (geo, pos, rot, sc = [1, 1, 1]) => {
    add(leg, geo, skinM, pos, rot, sc, false);
    const o = add(leg, geo, lineM, pos, rot, sc.map((v) => v * 1.06), false);
    o.renderOrder = -1;
  };
  part(new THREE.CapsuleGeometry(0.62, 3.0, 10, 28), [-1.4, 0, 0], [0, 0, Math.PI / 2]); // thigh
  part(new THREE.CapsuleGeometry(0.5, 2.6, 10, 28), [1.4, -0.08, 0], [0, 0, Math.PI / 2]); // shin
  part(new THREE.SphereGeometry(0.62, 24, 18), [0.05, -0.04, 0], [0, 0, 0]); // knee
  const foot = new THREE.Group();
  foot.position.set(3.25, 0.1, 0);
  leg.add(foot);
  const footPart = (geo, pos, rot, sc) => {
    add(foot, geo, skinM, pos, rot, sc, false);
    add(foot, geo, lineM, pos, rot, sc.map((v) => v * 1.08), false).renderOrder = -1;
  };
  footPart(new THREE.CapsuleGeometry(0.42, 0.55, 8, 20), [0.05, 0.45, 0], [0, 0, 0.1], [1, 1, 0.85]);
  for (let i = 0; i < 5; i++) footPart(new THREE.SphereGeometry(0.13 - i * 0.012, 12, 10), [0.25, 1.05 - i * 0.04, -0.3 + i * 0.15], [0, 0, 0], [1, 1, 1]);
  // bones inside (soft white)
  const boneM = std(0xfff8ec, 0.6, { transparent: true, opacity: 0.5 });
  add(leg, new THREE.CylinderGeometry(0.13, 0.13, 3.0, 12), boneM, [-1.4, 0.12, -0.2], [0, 0, Math.PI / 2], [1, 1, 1], false);
  add(leg, new THREE.CylinderGeometry(0.1, 0.1, 2.5, 12), boneM, [1.4, 0.02, -0.2], [0, 0, Math.PI / 2], [1, 1, 1], false);
  // the nerve
  const pts = [V(3.35, 0.95, 0.15), V(3.2, 0.45, 0.2), V(2.6, -0.12, 0.22), V(1.6, -0.2, 0.22), V(PRESS_X, -0.2, 0.22), V(0.0, -0.16, 0.22), V(-1.2, -0.12, 0.22), V(-2.6, -0.05, 0.22), V(-3.4, 0.4, 0.2), V(-3.7, 1.6, 0.1), V(-3.4, 3.0, 0), V(-2.6, 4.0, 0), V(-1.7, 4.5, 0)];
  const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  const nerveM = NERVE_M();
  const nerve = squeezeTube(dia, curve, 0.14, nerveM);
  // u of the press point on the nerve
  let uPress = 0, best = 1e9;
  for (let i = 0; i <= 400; i++) {
    const p = curve.getPointAt(i / 400);
    const d = Math.abs(p.x - PRESS_X) + Math.abs(p.y + 0.2) * 0.2;
    if (d < best && p.y < 0.5) {
      best = d;
      uPress = i / 400;
    }
  }
  const nerveGlow = Array.from({ length: 18 }, (_, i) => {
    const s = glow(0xffd23a, 0.9, 0.35);
    s.position.copy(curve.getPointAt(i / 17));
    dia.add(s);
    return s;
  });
  // the brain (top left)
  const brain = makeBrain();
  brain.g.position.set(-0.6, 4.9, -0.2);
  brain.g.scale.setScalar(1.05);
  dia.add(brain.g);
  // the other leg pressing down across the shin (navy trousers like Affan's)
  const press = new THREE.Group();
  dia.add(press);
  add(press, new THREE.CapsuleGeometry(0.6, 3.6, 10, 28), std(0xe8a57c, 0.55, { emissive: 0x3a1608, emissiveIntensity: 0.18, transparent: true, opacity: 0.72, depthWrite: false }), [0, 0, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false).renderOrder = 3;
  add(press, new THREE.CapsuleGeometry(0.6, 3.6, 10, 28), new THREE.MeshBasicMaterial({ color: 0xa05a38, side: THREE.BackSide, transparent: true, opacity: 0.9, depthWrite: false }), [0, 0, 0], [Math.PI / 2, 0, 0], [1.06, 1.02, 1.06], false).renderOrder = 2;
  // down arrows showing the weight
  const arrowM = new THREE.MeshBasicMaterial({ color: 0xff4d5e, transparent: true, opacity: 0 });
  const arrows = [-1.0, 1.0].map((z) => {
    const g = new THREE.Group();
    add(g, new THREE.CylinderGeometry(0.09, 0.09, 0.6, 10), arrowM, [0, 0.35, 0], [0, 0, 0], [1, 1, 1], false);
    add(g, new THREE.ConeGeometry(0.24, 0.36, 14), arrowM, [0, -0.1, 0], [Math.PI, 0, 0], [1, 1, 1], false);
    g.position.set(0, 1.3, z);
    press.add(g);
    return g;
  });
  // message dots
  const dots = Array.from({ length: 40 }, () => {
    const d = new THREE.Group();
    add(d, new THREE.SphereGeometry(0.2, 16, 12), DOT_M, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    d.add(glow(0x4ac8ff, 1.3, 1));
    d.visible = false;
    dia.add(d);
    return d;
  });
  const SKIN = new THREE.Color(0xf0b08a), PALE = new THREE.Color(0xaec4f4);
  // press: 0 lifted away, 1 pressing; numb: 0..1 pale; flow: 'off' | 'stuck' | 'rush'
  const set = (t, { press: pk = 0, numb = 0, mode = 'off', since = 0, n = 10, brainK = 0 } = {}) => {
    press.position.set(PRESS_X + 4.5 * (1 - pk) ** 1.5, 0.62 + 0.55 + 4.0 * (1 - pk), 0.1 - 2.0 * (1 - pk));
    press.rotation.set(0, 0.55, 0);
    arrowM.opacity = Math.max(0, Math.min(1, pk * 2 - 1)) * (0.6 + 0.4 * Math.sin(t * 8));
    arrows.forEach((a, i) => {
      a.position.y = 1.3 + 0.08 * Math.sin(t * 8 + i);
      a.rotation.y = -0.55;
    });
    const sq = Math.max(0, Math.min(1, (pk - 0.82) / 0.18));
    nerve.squeeze(uPress, 0.025, 0.8 * sq);
    nerveM.emissiveIntensity = 0.9 - 0.4 * numb;
    skinM.color.copy(SKIN).lerp(PALE, numb);
    // dots
    const dt = t - since;
    dots.forEach((d, i) => {
      d.visible = false;
      if (mode === 'off' || i >= n) return;
      let u;
      if (mode === 'stuck') {
        // dots leave the toes one by one and pile up before the squeeze
        const start = i * 0.32;
        const run = Math.max(0, dt - start) * 0.22;
        const stop = uPress - 0.075 - (i % 40) * 0.022;
        u = Math.min(run, stop);
        if (dt < start) return;
      } else {
        // all at once: many dots race along the whole nerve
        u = ((i / n) * 0.55 + dt * 0.55) % 1;
        if (dt * 0.55 + (i / n) * 0.55 < 0.02) return;
      }
      d.visible = true;
      d.position.copy(curve.getPointAt(Math.max(0, Math.min(1, u))));
      const s = mode === 'stuck' && u >= uPress - 0.08 - (i % 40) * 0.022 ? 1 + 0.15 * Math.sin(t * 10 + i) : 1;
      d.scale.setScalar(s);
    });
    nerveGlow.forEach((g, i) => (g.material.opacity = 0.25 + 0.15 * Math.sin(t * 3 + i) + (mode === 'rush' ? 0.25 : 0)));
    brain.m.emissiveIntensity = 0.15 + 0.5 * brainK;
    brain.halo.material.opacity = 0.8 * brainK;
    brain.g.scale.setScalar(1.05 * (1 + 0.04 * brainK * Math.sin(t * 12)));
  };
  set(0);
  return { scene, sky, set, curve, uPress, brain, leg, press, foot, dia, at: (u) => dia.localToWorld(curve.getPointAt(u)), brainAt: () => brain.g.getWorldPosition(V()) };
}

// ------------------------------------------------------------- the body diagram
export function buildBodyNerves() {
  const { scene, sky } = bgStage(0xfff0fa, 0xb89aff);
  const ghost = new THREE.MeshStandardMaterial({ color: 0xffc8a8, roughness: 0.6, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide });
  const body = new THREE.Group();
  scene.add(body);
  add(body, new THREE.SphereGeometry(1.25, 32, 24), ghost, [0, 6.2, 0], [0, 0, 0], [1, 1.05, 0.95], false); // head
  add(body, new THREE.CapsuleGeometry(1.05, 1.7, 10, 24), ghost, [0, 3.3, 0], [0, 0, 0], [1, 1, 0.6], false); // torso
  for (const s of [-1, 1]) {
    add(body, new THREE.CapsuleGeometry(0.3, 2.4, 8, 16), ghost, [s * 1.55, 3.35, 0], [0, 0, s * 0.28], [1, 1, 1], false); // arms
    add(body, new THREE.CapsuleGeometry(0.42, 2.6, 8, 16), ghost, [s * 0.55, 0.2, 0], [0, 0, s * 0.05], [1, 1, 1], false); // legs
  }
  const brain = makeBrain();
  brain.g.position.set(0, 6.35, 0);
  brain.g.scale.setScalar(0.72);
  scene.add(brain.g);
  // nerve network
  const nerveM = NERVE_M();
  const paths = [];
  const P = (...a) => new THREE.CatmullRomCurve3(a.map((q) => V(...q)), false, 'centripetal');
  const spine = P([0, 5.6, 0.1], [0, 4.6, 0.15], [0, 3.2, 0.2], [0, 2.0, 0.2]);
  paths.push(spine);
  for (const s of [-1, 1]) {
    paths.push(P([0, 4.5, 0.15], [s * 0.9, 4.4, 0.15], [s * 1.6, 3.4, 0.15], [s * 1.95, 2.3, 0.15], [s * 2.1, 1.85, 0.2]));
    paths.push(P([0, 2.0, 0.2], [s * 0.45, 1.3, 0.2], [s * 0.6, -0.2, 0.2], [s * 0.62, -1.3, 0.25], [s * 0.7, -1.75, 0.35]));
    paths.push(P([0, 3.6, 0.2], [s * 0.8, 3.2, 0.25], [s * 0.95, 2.6, 0.2]));
    paths.push(P([0, 2.6, 0.2], [s * 0.7, 2.2, 0.25], [s * 0.85, 1.7, 0.2]));
    paths.push(P([s * 0.5, 1.0, 0.2], [s * 0.85, 0.4, 0.25], [s * 0.82, -0.3, 0.2]));
    paths.push(P([s * 1.4, 3.5, 0.15], [s * 1.25, 3.0, 0.25]));
  }
  const tubes = paths.map((c, i) => {
    const m = new THREE.Mesh(new THREE.TubeGeometry(c, 60, i === 0 ? 0.14 : 0.085, 10, false), nerveM);
    scene.add(m);
    return m;
  });
  const dots = Array.from({ length: 28 }, (_, i) => {
    const d = new THREE.Group();
    add(d, new THREE.SphereGeometry(0.13, 12, 10), DOT_M, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    d.add(glow(0x4ac8ff, 0.9, 1));
    d.userData = { path: [0, 1, 2, 7, 8][i % 5], ph: (i * 0.37) % 1, dir: i % 2 ? 1 : -1 };
    scene.add(d);
    return d;
  });
  // the whole-body route to the brain: limb path then the spine
  const set = (t, { draw = 1, flow = 1, brainK = 0 } = {}) => {
    tubes.forEach((m, i) => {
      const k = Math.max(0, Math.min(1, draw * 1.6 - i * 0.05));
      m.visible = k > 0.01;
      m.scale.setScalar(1);
      m.geometry.setDrawRange(0, Math.floor(m.geometry.index.count * k / 6) * 6);
    });
    dots.forEach((d, i) => {
      const u0 = (d.userData.ph + t * 0.35) % 1;
      const u = d.userData.dir > 0 ? u0 : 1 - u0;
      const c = paths[d.userData.path];
      d.visible = flow > 0.01 && draw > 0.6;
      d.position.copy(c.getPointAt(u));
      d.scale.setScalar(flow);
    });
    brain.m.emissiveIntensity = 0.15 + 0.4 * brainK * (0.6 + 0.4 * Math.sin(t * 6));
    brain.halo.material.opacity = 0.6 * brainK;
  };
  set(0);
  return { scene, sky, set, brain, paths };
}
