// Episode 131 sets:
//  - a lagoon: sandy shore, a wide blue lake with ripples, reeds and
//    cattails, green hills; Affan stands on the shore and a flock of cute
//    low-poly flamingos wades in the water (long legs, S-shaped neck, a
//    bent black-tipped beak); flamingos can stand on one leg and sleep with
//    the head tucked on the back;
//  - the nest: a mud-cone nest where an egg cracks and a fluffy grey chick
//    pops out, with a pink parent beside it;
//  - the feeding cutaway: the lake seen from the side, half above and half
//    under the water; the flamingo feeds with its head upside down and tiny
//    shrimp and algae (with orange and red pigment dots) drift into the beak;
//    the dots travel up the neck into the feathers and it blushes pink;
//  - Affan's healthy plate (fruit and vegetables) for the tip;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add } from '../../shared/props.js';
import { std, gradientSky, canvasTex } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { makeAffan } from '../../shared/affan.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));
const lerp = (a, b, k) => a + (b - a) * k;

export const A_L = V(0.6, 0, 3.2); // Affan on the shore
export const SHORE_Z = 1.6;

const WHITE = new THREE.Color(0xf7f1ee), PINK = new THREE.Color(0xff6fa3), GREY = new THREE.Color(0xa8a6b0);
const WING_W = new THREE.Color(0xe8dcdc), WING_P = new THREE.Color(0xff4f8a);

// ------------------------------------------------------------- flamingo
// facing +x, feet at y = 0, about 2.05 tall with the neck up
const POSE_PTS = {
  up: [[0.3, 1.12], [0.48, 1.38], [0.3, 1.66], [0.36, 1.92]],
  feed: [[0.3, 1.12], [0.62, 1.05], [0.72, 0.55], [0.62, 0.18]],
  tuck: [[0.3, 1.12], [0.36, 1.36], [0.12, 1.42], [-0.08, 1.3]],
};
const HEAD_A = { up: [-0.35, 0], feed: [-2.0, Math.PI], tuck: [Math.PI - 0.15, 0] }; // [pitch about z, roll about x]
export function makeFlamingo(seed = 1) {
  const root = new THREE.Group();
  const bodyM = std(PINK.getHex(), 0.65, { flatShading: true });
  const wingM = std(WING_P.getHex(), 0.65, { flatShading: true });
  const legM = std(0xff8fb2, 0.55);
  const black = std(0x1a1a22, 0.5);
  // body
  const body = new THREE.Group();
  body.position.set(0, 1.0, 0);
  root.add(body);
  add(body, new THREE.IcosahedronGeometry(1, 2), bodyM, [0, 0, 0], [0, 0, -0.12], [0.42, 0.26, 0.25]);
  add(body, new THREE.ConeGeometry(0.12, 0.3, 6), bodyM, [-0.45, 0.04, 0], [0, 0, Math.PI / 2 + 0.3], [1, 1, 0.8]);
  for (const s of [-1, 1]) {
    add(body, new THREE.IcosahedronGeometry(1, 1), wingM, [-0.06, 0.04, s * 0.2], [0, 0, -0.18], [0.32, 0.16, 0.07]);
    add(body, new THREE.ConeGeometry(0.06, 0.24, 5), black, [-0.36, 0.08, s * 0.19], [0, 0, Math.PI / 2 + 0.25], [1, 1, 0.5]);
  }
  // legs: hip -> joint (backward-bending) -> foot
  const legs = [-1, 1].map((s) => {
    const hip = new THREE.Group();
    hip.position.set(0, 0.86, s * 0.07);
    root.add(hip);
    add(hip, new THREE.CylinderGeometry(0.028, 0.022, 0.42, 8), legM, [0, -0.21, 0]);
    const joint = new THREE.Group();
    joint.position.set(0, -0.42, 0);
    hip.add(joint);
    add(joint, new THREE.SphereGeometry(0.036, 10, 8), legM, [0, 0, 0]);
    add(joint, new THREE.CylinderGeometry(0.022, 0.02, 0.43, 8), legM, [0, -0.215, 0]);
    const foot = new THREE.Group();
    foot.position.set(0, -0.44, 0);
    joint.add(foot);
    add(foot, new THREE.ConeGeometry(0.07, 0.14, 3), legM, [0.05, 0.0, 0], [0, 0, -Math.PI / 2], [1, 1, 0.25]);
    return { hip, joint, foot };
  });
  // neck beads
  const N = 34;
  const beadG = new THREE.SphereGeometry(1, 12, 10);
  const beads = Array.from({ length: N }, (_, i) => {
    const r = lerp(0.065, 0.042, i / (N - 1));
    const b = add(root, beadG, bodyM, [0, 0, 0], [0, 0, 0], [r, r, r]);
    return b;
  });
  // head and beak
  const head = new THREE.Group();
  root.add(head);
  add(head, new THREE.IcosahedronGeometry(0.085, 2), bodyM, [0, 0, 0], [0, 0, 0], [1.15, 1, 0.95]);
  const beak = new THREE.Group();
  beak.position.set(0.07, -0.01, 0);
  head.add(beak);
  add(beak, new THREE.CylinderGeometry(0.035, 0.045, 0.12, 8), std(0xfff0f0, 0.5), [0.06, 0, 0], [0, 0, Math.PI / 2], [1, 1, 0.85]);
  const tip = new THREE.Group();
  tip.position.set(0.12, 0, 0);
  tip.rotation.z = -0.95;
  beak.add(tip);
  add(tip, new THREE.ConeGeometry(0.036, 0.13, 8), black, [0.065, 0, 0], [0, 0, -Math.PI / 2], [1, 1, 0.85]);
  for (const s of [-1, 1]) {
    add(head, new THREE.SphereGeometry(0.02, 8, 6), new THREE.MeshBasicMaterial({ color: 0x111111 }), [0.03, 0.025, s * 0.072], [0, 0, 0], [1, 1, 1], false);
    add(head, new THREE.SphereGeometry(0.007, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffffff }), [0.038, 0.032, s * 0.088], [0, 0, 0], [1, 1, 1], false);
  }
  const curve = new THREE.CatmullRomCurve3([V(0, 0, 0), V(0, 0, 0), V(0, 0, 0), V(0, 0, 0)]);
  // w = { up, feed, tuck } weights; lift 0..1 (leg folded up); pink 0..1; sway
  const set = (t, { up = 1, feed = 0, tuck = 0, lift = 0, pink = 1, grey = 0, bob = 0 } = {}) => {
    const sum = up + feed + tuck || 1;
    const w = { up: up / sum, feed: feed / sum, tuck: tuck / sum };
    curve.points.forEach((p, i) => {
      let x = 0, y = 0;
      for (const k of ['up', 'feed', 'tuck']) {
        x += POSE_PTS[k][i][0] * w[k];
        y += POSE_PTS[k][i][1] * w[k];
      }
      if (i > 0) y += 0.02 * Math.sin(t * 1.3 + seed + i) * (1 - w.tuck) + bob * (i / 3) * 0.04;
      p.set(x, y, 0);
    });
    beads.forEach((b, i) => b.position.copy(curve.getPoint(i / (N - 1))));
    const end = curve.getPoint(1);
    head.position.copy(end);
    let pz = 0, rx = 0;
    for (const k of ['up', 'feed', 'tuck']) {
      pz += HEAD_A[k][0] * w[k];
      rx += HEAD_A[k][1] * w[k];
    }
    head.rotation.set(rx, 0, pz + 0.05 * Math.sin(t * 1.1 + seed), 'XYZ');
    if (w.tuck > 0.5) head.position.y += 0.03;
    // legs: right leg (index 1) can fold up under the body
    legs[1].hip.rotation.z = 0.75 * lift;
    legs[1].joint.rotation.z = -2.5 * lift;
    legs[1].foot.rotation.z = 0.9 * lift;
    legs[0].hip.rotation.z = 0;
    legs[0].joint.rotation.z = 0;
    // colour
    const c = WHITE.clone().lerp(PINK, pink).lerp(GREY, grey);
    bodyM.color.copy(c);
    wingM.color.copy(WING_W.clone().lerp(WING_P, pink).lerp(GREY, grey).multiplyScalar(grey > 0 ? 0.9 : 1));
  };
  set(0);
  // world-space helpers
  const neckAt = (u) => root.localToWorld(curve.getPoint(u));
  const headAt = () => head.localToWorld(V(0.12, -0.04, 0));
  const bodyAt = (k) => body.localToWorld(V(Math.cos(k * 2.4) * 0.3, 0.12 + 0.08 * Math.sin(k * 1.7), Math.sin(k * 2.4) * 0.2));
  return { root, set, head, neckAt, headAt, bodyAt, body };
}

// ------------------------------------------------------------- flamingo chick
export function makeChick() {
  const root = new THREE.Group();
  const fluff = std(0xaeacb8, 0.95);
  const fluff2 = std(0xc4c2cc, 0.95);
  add(root, new THREE.SphereGeometry(0.22, 28, 20), fluff, [0, 0.3, 0], [0, 0, 0], [1.1, 1, 1]);
  // soft tufts
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    add(root, new THREE.SphereGeometry(0.07, 14, 10), i % 2 ? fluff : fluff2, [Math.cos(a) * 0.2, 0.42 + 0.03 * Math.sin(a * 3), Math.sin(a) * 0.18], [0, 0, 0], [1, 0.8, 1], false);
  }
  add(root, new THREE.SphereGeometry(0.1, 16, 12), fluff2, [-0.2, 0.36, 0], [0, 0, 0], [1, 0.8, 1.2], false);
  const head = new THREE.Group();
  head.position.set(0.12, 0.6, 0);
  root.add(head);
  add(head, new THREE.SphereGeometry(0.14, 24, 18), fluff2, [0, 0, 0]);
  add(head, new THREE.SphereGeometry(0.05, 12, 10), fluff, [-0.02, 0.13, 0], [0, 0, 0], [1, 0.7, 1], false);
  add(head, new THREE.ConeGeometry(0.035, 0.12, 10), std(0x3a3a44, 0.5), [0.16, -0.02, 0], [0, 0, -Math.PI / 2 - 0.2], [1, 1, 0.9]);
  for (const s of [-1, 1]) {
    add(head, new THREE.SphereGeometry(0.038, 12, 10), new THREE.MeshBasicMaterial({ color: 0x111111 }), [0.07, 0.04, s * 0.1], [0, 0, 0], [1, 1, 1], false);
    add(head, new THREE.SphereGeometry(0.012, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffffff }), [0.085, 0.06, s * 0.13], [0, 0, 0], [1, 1, 1], false);
    add(head, new THREE.SphereGeometry(0.025, 8, 6), std(0xffb0c8, 0.8), [0.06, -0.04, s * 0.11], [0, 0, 0], [1, 0.6, 0.4], false);
    add(root, new THREE.CylinderGeometry(0.03, 0.03, 0.14, 8), std(0x6a6a72, 0.6), [0, 0.07, s * 0.08]);
  }
  return { root, head };
}

// ------------------------------------------------------------- water helpers
function waterTex() {
  return canvasTex(512, 512, (g, w) => {
    g.fillStyle = '#4ab8e0';
    g.fillRect(0, 0, w, w);
    const R = rng(1311);
    for (let i = 0; i < 160; i++) {
      g.strokeStyle = `rgba(255,255,255,${0.15 + R() * 0.3})`;
      g.lineWidth = 2 + R() * 3;
      const x = R() * w, y = R() * w, l = 10 + R() * 30;
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + l / 2, y - 4, x + l, y);
      g.stroke();
    }
  });
}
function makeReeds(scene, R, cx, cz, n = 9, spread = 1.2) {
  const g = new THREE.Group();
  g.position.set(cx, 0, cz);
  scene.add(g);
  const green = [std(0x3a9a3a, 0.7), std(0x56b04a, 0.7)];
  for (let i = 0; i < n; i++) {
    const h = 1.2 + R() * 1.1;
    const x = (R() - 0.5) * spread, z = (R() - 0.5) * spread * 0.6;
    add(g, new THREE.ConeGeometry(0.05, h, 5), green[i % 2], [x, h / 2, z], [(R() - 0.5) * 0.2, 0, (R() - 0.5) * 0.25]);
    if (i % 3 === 0) add(g, new THREE.CapsuleGeometry(0.05, 0.22, 4, 8), std(0x7a4a2a, 0.8), [x, h * 0.8, z], [0, 0, 0]);
  }
  return g;
}
function makeRipple() {
  const m = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, depthWrite: false });
  const r = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 40), m);
  r.rotation.x = -Math.PI / 2;
  return { r, m };
}

// ------------------------------------------------------------- lagoon
// flamingo spots in the water: [x, z, yaw, seed]
export const FLOCK = [[-0.9, -0.6, 0.5, 1], [1.6, -1.6, 2.6, 2], [-2.4, -2.6, 0.2, 3], [0.4, -3.4, -0.4, 4], [2.9, -4.0, 2.9, 5], [-1.2, -5.0, 0.8, 6]];
export function buildLagoon131() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x6ac0ff, 0xfff0e0, -0.1, 0.6);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xc8b890, 1.3));
  const key = new THREE.DirectionalLight(0xfff2e0, 2.1);
  key.position.set(6, 10, 8);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 1, far: 40 });
  key.shadow.bias = -0.0005;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xdcecff, 0.6);
  fill.position.set(-6, 4, 6);
  scene.add(fill);
  const R = rng(131);
  // sand + lake
  add(scene, new THREE.CircleGeometry(80, 64), std(0xf2dba6, 0.95), [0, -0.01, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false).receiveShadow = true;
  const wt = waterTex();
  wt.wrapS = wt.wrapT = THREE.RepeatWrapping;
  wt.repeat.set(8, 8);
  const lake = add(scene, new THREE.CircleGeometry(40, 64), std(0xffffff, 0.15, { map: wt, metalness: 0.1 }), [0, 0.02, SHORE_Z - 40], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  lake.receiveShadow = true;
  add(scene, new THREE.RingGeometry(39.6, 40.2, 96), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 }), [0, 0.03, SHORE_Z - 40], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  // hills and far trees
  for (const [x, z, r, c] of [[-24, -48, 16, 0x6ac25a], [8, -55, 20, 0x58b050], [30, -46, 14, 0x7acc6a], [-6, -60, 12, 0x4a9a4a]]) add(scene, new THREE.SphereGeometry(r, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), std(c, 0.9), [x, -1, z], [0, 0, 0], [1, 0.45, 1], false);
  // reeds on the shore
  for (const [x, z, n] of [[-3.2, 1.2, 12], [3.6, 0.9, 10], [-5.5, -1.5, 12], [5.8, -2.4, 10], [-1.8, 2.3, 6]]) makeReeds(scene, R, x, z, n, 1.6);
  // pebbles
  for (let i = 0; i < 14; i++) add(scene, new THREE.DodecahedronGeometry(0.08 + R() * 0.1, 0), std([0xd8c8b0, 0xb8a890, 0xe8e0d0][i % 3], 0.9, { flatShading: true }), [(R() - 0.5) * 8, 0.04, SHORE_Z + 0.4 + R() * 3], [R() * 3, R() * 3, 0]);
  // flock
  const flock = FLOCK.map(([x, z, yaw, seed]) => {
    const f = makeFlamingo(seed);
    f.root.position.set(x, -0.15, z);
    f.root.rotation.y = yaw;
    f.root.scale.setScalar(0.9);
    scene.add(f.root);
    const rp = makeRipple();
    rp.r.position.set(x, 0.035, z);
    scene.add(rp.r);
    return { ...f, rp };
  });
  // zzz for the sleeper
  const zt = canvasTex(128, 128, (g) => {
    g.font = '800 104px "Baloo 2", Fredoka, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineWidth = 14;
    g.strokeStyle = '#ffffff';
    g.strokeText('z', 64, 66);
    g.fillStyle = '#7a5cf0';
    g.fillText('z', 64, 66);
  });
  const zs = Array.from({ length: 3 }, (_, i) => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: zt, transparent: true, depthWrite: false, opacity: 0 }));
    sp.userData.ph = i / 3;
    sp.renderOrder = 10;
    scene.add(sp);
    return sp;
  });
  // the plate for the tip
  const plate = makeHealthyPlate();
  scene.add(plate.g);
  plate.g.visible = false;
  const bite = new THREE.Group();
  add(bite, new THREE.ConeGeometry(0.05, 0.09, 10), std(0xff3a4a, 0.4), [0, 0, 0], [Math.PI, 0, 0]);
  add(bite, new THREE.ConeGeometry(0.03, 0.03, 6), std(0x3aa83a, 0.6), [0, 0.05, 0]);
  scene.add(bite);
  bite.visible = false;
  const aff = makeAffan();
  aff.root.scale.setScalar(0.55);
  scene.add(aff.root);
  // oneLeg 0..1 the flock stands on one leg; sleep 0..1 flock[0] tucks its head
  const setFlock = (t, { oneLeg = 0, sleep = 0, feedSome = 1, pink = 1 } = {}) => {
    flock.forEach((f, i) => {
      const feeding = feedSome && i % 2 === 1 && i !== 0 ? 0.5 + 0.5 * Math.sin(t * 0.5 + i) : 0;
      const tuck = i === 0 ? sleep : 0;
      f.set(t, { up: (1 - feeding * 0.9) * (1 - tuck), feed: feeding * (1 - oneLeg), tuck, lift: oneLeg, pink });
      const u = (t * 0.4 + i * 0.3) % 1;
      f.rp.r.scale.setScalar(0.15 + 0.5 * u);
      f.rp.m.opacity = 0.5 * (1 - u);
    });
    const h = flock[0].head.getWorldPosition(V());
    zs.forEach((z) => {
      const u = (t * 0.4 + z.userData.ph) % 1;
      z.position.copy(h).add(V(0.15 + 0.3 * u, 0.25 + 0.6 * u, 0.1));
      const sc = 0.14 + 0.16 * u;
      z.scale.set(sc, sc, 1);
      z.material.opacity = sleep * Math.sin(Math.PI * u);
    });
  };
  setFlock(0);
  return { scene, sky, aff, flock, setFlock, plate, bite };
}

// ------------------------------------------------------------- healthy plate
export function makeHealthyPlate() {
  const g = new THREE.Group();
  add(g, new THREE.CylinderGeometry(0.3, 0.24, 0.04, 32), std(0xffffff, 0.35), [0, 0, 0]);
  add(g, new THREE.TorusGeometry(0.29, 0.015, 6, 32), std(0x3fa2ff, 0.4), [0, 0.02, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  // watermelon wedge
  const wm = new THREE.Group();
  wm.position.set(-0.1, 0.06, -0.08);
  g.add(wm);
  add(wm, new THREE.CylinderGeometry(0.13, 0.13, 0.05, 16, 1, false, 0, Math.PI / 2.2), std(0xff4a5a, 0.5), [0, 0, 0], [0, 0.3, 0]);
  // apple, orange, grapes, broccoli, carrot sticks
  add(g, new THREE.SphereGeometry(0.075, 16, 12), std(0xe8302a, 0.35), [0.12, 0.09, -0.08]);
  add(g, new THREE.SphereGeometry(0.07, 16, 12), std(0xff9a1a, 0.5), [0.14, 0.08, 0.1]);
  for (let i = 0; i < 6; i++) add(g, new THREE.SphereGeometry(0.035, 10, 8), std(0x8a4ad0, 0.35), [-0.08 + (i % 3) * 0.05, 0.05 + Math.floor(i / 3) * 0.04, 0.12 - Math.floor(i / 3) * 0.02]);
  const broc = new THREE.Group();
  broc.position.set(-0.17, 0.04, 0.05);
  g.add(broc);
  add(broc, new THREE.CylinderGeometry(0.02, 0.025, 0.08, 8), std(0x8ac85a, 0.6), [0, 0.04, 0]);
  for (let i = 0; i < 5; i++) add(broc, new THREE.SphereGeometry(0.04, 10, 8), std(0x2f9a3a, 0.7), [Math.cos(i * 1.3) * 0.035, 0.1, Math.sin(i * 1.3) * 0.035]);
  for (let i = 0; i < 3; i++) add(g, new THREE.BoxGeometry(0.16, 0.025, 0.025), std(0xff8a2a, 0.5), [0.02, 0.04 + i * 0.012, 0.0 + i * 0.03], [0, 0.4 + i * 0.3, 0]);
  return { g };
}

// ------------------------------------------------------------- nest
export function buildNest131() {
  const w = buildLagoon131();
  const s = w.scene;
  const nest = new THREE.Group();
  nest.position.set(2.5, 0, 1.0);
  s.add(nest);
  const mud = std(0x9a6a44, 0.95, { flatShading: true });
  add(nest, new THREE.CylinderGeometry(0.42, 0.62, 0.38, 12), mud, [0, 0.19, 0]);
  add(nest, new THREE.TorusGeometry(0.36, 0.07, 6, 16), mud, [0, 0.38, 0], [Math.PI / 2, 0, 0]);
  add(nest, new THREE.CircleGeometry(0.34, 16), std(0x7a5236, 0.95), [0, 0.37, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  // egg: bottom shell + top shell
  const eggM = std(0xfbf8f0, 0.4);
  const eggB = add(nest, new THREE.SphereGeometry(0.13, 20, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xfbf8f0, roughness: 0.4, side: THREE.DoubleSide }), [0, 0.47, 0], [0, 0, 0], [1, 1.3, 1]);
  const eggT = new THREE.Group();
  eggT.position.set(0, 0.47, 0);
  nest.add(eggT);
  add(eggT, new THREE.SphereGeometry(0.13, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xfbf8f0, roughness: 0.4, side: THREE.DoubleSide }), [0, 0, 0], [0, 0, 0], [1, 1.3, 1]);
  void eggM;
  // zig-zag crack
  const crackPts = [];
  for (let i = 0; i <= 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    crackPts.push(V(Math.cos(a) * 0.132, (i % 2 ? 0.02 : -0.02), Math.sin(a) * 0.132));
  }
  const crack = add(nest, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(crackPts, true), 64, 0.006, 4, true), new THREE.MeshBasicMaterial({ color: 0x5a4a3a }), [0, 0.47, 0], [0, 0, 0], [1, 1, 1], false);
  const chick = makeChick();
  chick.root.position.set(0, 0.36, 0);
  nest.add(chick.root);
  const parent = w.flock[0];
  // hatch 0..1: crack (0.2) -> top pops (0.5) -> chick stands up (1)
  const setNest = (t, { hatch = 0 } = {}) => {
    crack.visible = hatch > 0.1 && hatch < 0.6;
    const pop = clamp((hatch - 0.35) / 0.3);
    eggT.position.set(-0.25 * pop, 0.47 + 0.25 * Math.sin(Math.PI * Math.min(1, pop)) + 0.0 * pop - 0.38 * clamp((pop - 0.6) / 0.4), 0.1 * pop);
    eggT.rotation.set(0.6 * pop, 0, 1.8 * pop);
    eggT.position.y = pop >= 1 ? 0.4 : eggT.position.y;
    const up = clamp((hatch - 0.45) / 0.45);
    chick.root.scale.setScalar(Math.max(0.01, 0.4 + 0.6 * up));
    chick.root.position.y = 0.3 + 0.12 * up;
    chick.root.visible = hatch > 0.42;
    chick.head.rotation.z = 0.15 * Math.sin(t * 3);
    chick.root.rotation.y = -0.5 + 0.1 * Math.sin(t * 1.5);
    eggB.visible = true;
    eggB.position.y = 0.47 - 0.02 * up;
    // a little wobble before it cracks
    eggT.rotation.z += hatch < 0.35 ? 0.15 * Math.sin(t * 18) * clamp(hatch * 4) : 0;
  };
  setNest(0, {});
  return { ...w, nest, chick, setNest, parent };
}

// ------------------------------------------------------------- feeding cutaway
export const FEED_F = V(0, -0.95, 0); // flamingo feet
export function buildFeed131() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x7ac8ff, 0xfff4e6, -0.05, 0.5);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x80a8c0, 1.35));
  const key = new THREE.DirectionalLight(0xfff2e0, 1.9);
  key.position.set(4, 8, 6);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xdcecff, 0.6);
  fill.position.set(-5, 2, 6);
  scene.add(fill);
  const R = rng(1312);
  // the water body (seen from the side) and the muddy bottom
  const WW = 14, D = 6, DEPTH = 1.05;
  add(scene, new THREE.BoxGeometry(WW, 0.5, D), std(0xf0d4a0, 0.95), [0, -DEPTH - 0.25, -1.5], [0, 0, 0], [1, 1, 1], false);
  for (let i = 0; i < 18; i++) add(scene, new THREE.DodecahedronGeometry(0.06 + R() * 0.1, 0), std([0xa88a60, 0xd8c098][i % 2], 0.9, { flatShading: true }), [(R() - 0.5) * 8, -DEPTH + 0.02, -0.5 + (R() - 0.5) * 2.5], [R() * 3, R() * 3, 0], [1, 0.6, 1], false);
  // water weeds
  for (let i = 0; i < 10; i++) {
    const h = 0.3 + R() * 0.5;
    add(scene, new THREE.ConeGeometry(0.04, h, 5), std(0x3aa85a, 0.7), [(R() - 0.5) * 9, -DEPTH + h / 2, -1.2 - R() * 1.5], [0, 0, (R() - 0.5) * 0.4], [1, 1, 1], false);
  }
  const waterM = new THREE.MeshPhysicalMaterial({ color: 0x3ab8f0, roughness: 0.1, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide });
  const water = add(scene, new THREE.BoxGeometry(WW, DEPTH, D), waterM, [0, -DEPTH / 2, -1.5], [0, 0, 0], [1, 1, 1], false);
  water.renderOrder = 9;
  const surfM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 });
  const surf = add(scene, new THREE.BoxGeometry(WW, 0.03, 0.03), surfM, [0, 0, 1.5], [0, 0, 0], [1, 1, 1], false);
  surf.renderOrder = 10;
  // far shore and reeds
  add(scene, new THREE.BoxGeometry(40, 0.3, 10), std(0xf2dba6, 0.95), [0, -0.15, -10], [0, 0, 0], [1, 1, 1], false);
  makeReeds(scene, R, -3.5, -6, 14, 2.4);
  makeReeds(scene, R, 4.0, -6.5, 12, 2.4);
  for (const [x, z, r, c] of [[-16, -30, 10, 0x6ac25a], [6, -34, 13, 0x58b050]]) add(scene, new THREE.SphereGeometry(r, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), std(c, 0.9), [x, -1, z], [0, 0, 0], [1, 0.45, 1], false);
  // the flamingo
  const f = makeFlamingo(7);
  f.root.position.copy(FEED_F);
  f.root.scale.setScalar(1.25);
  f.root.rotation.y = 0;
  scene.add(f.root);
  // food: shrimp (orange-red) and algae (green-teal blobs) with pigment dots
  const shrimpM = std(0xff7a4a, 0.45, { emissive: 0xc03a10, emissiveIntensity: 0.35 });
  const algaeM = std(0x5ac89a, 0.6);
  const dotMs = [new THREE.MeshBasicMaterial({ color: 0xff8a1a }), new THREE.MeshBasicMaterial({ color: 0xff2a3a })];
  const foods = Array.from({ length: 22 }, (_, i) => {
    const g = new THREE.Group();
    const shrimp = i % 2 === 0;
    if (shrimp) {
      for (let k = 0; k < 5; k++) add(g, new THREE.SphereGeometry(0.045 - k * 0.006, 10, 8), shrimpM, [Math.cos(k * 0.5) * 0.06 - 0.02, Math.sin(k * 0.5) * 0.06, 0], [0, 0, 0], [1, 1, 1], false);
      add(g, new THREE.SphereGeometry(0.012, 6, 4), new THREE.MeshBasicMaterial({ color: 0x111111 }), [0.03, 0.01, 0.035], [0, 0, 0], [1, 1, 1], false);
    } else {
      add(g, new THREE.IcosahedronGeometry(0.06, 1), algaeM, [0, 0, 0], [0, 0, 0], [1.4, 0.8, 1], false);
    }
    const dots = Array.from({ length: shrimp ? 2 : 3 }, (_, k) => add(g, new THREE.SphereGeometry(0.018, 8, 6), dotMs[(i + k) % 2], [(k - 1) * 0.04, 0.03 * ((k % 2) * 2 - 1), 0.05], [0, 0, 0], [1, 1, 1], false));
    g.userData = { p: V(0.1 + (R() - 0.5) * 2.6, -DEPTH + 0.15 + R() * (DEPTH - 0.3), 0.2 + (R() - 0.5) * 0.6), ph: R(), sp: 0.15 + R() * 0.15, dots };
    scene.add(g);
    return g;
  });
  // pigment dots that travel up the neck into the feathers
  const travel = Array.from({ length: 30 }, (_, i) => {
    const m = add(scene, new THREE.SphereGeometry(0.035, 10, 8), dotMs[i % 2], [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { ph: (i * 0.618) % 1, k: i };
    m.renderOrder = 11;
    return m;
  });
  const glowT = canvasTex(64, 64, (g, w) => {
    const gr = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, w);
  });
  const halos = travel.map((m, i) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: i % 2 ? 0xff4a3a : 0xffa02a, transparent: true, depthWrite: false, opacity: 0 }));
    s.renderOrder = 10;
    scene.add(s);
    return s;
  });
  // feed 0..1 head down in the water; eat 0..1 food drifts into the beak;
  // dotK 0..1 pigment dots glow bigger; flow 0..1 dots travel to the feathers;
  // pink 0..1 colour of the feathers
  const set = (t, { feed = 1, eat = 0, dotK = 0, flow = 0, pink = 0, foodK = 1 } = {}) => {
    f.set(t, { up: 1 - feed, feed, pink });
    f.root.updateMatrixWorld(true);
    const mouth = f.headAt();
    surf.position.y = 0.01 * Math.sin(t * 2);
    foods.forEach((g, i) => {
      const u = g.userData;
      const base = u.p.clone().add(V(0.15 * Math.sin(t * 0.7 + u.ph * 6), 0.08 * Math.sin(t * 0.9 + u.ph * 4), 0));
      // drift into the beak and vanish, then start again
      const c = (t * u.sp + u.ph) % 1;
      const k = eat * clamp((c - 0.3) / 0.7);
      g.position.copy(base).lerp(mouth, k * k);
      g.scale.setScalar(Math.max(0.01, (1 - k * k * 0.9)) * foodK * 1.9);
      g.visible = foodK > 0.01 && k < 0.97;
      g.rotation.set(0, 0, Math.sin(t * 2 + i) * 0.3 + (i % 2 ? 0 : t));
      u.dots.forEach((d) => d.scale.setScalar(1 + 0.45 * dotK + 0.15 * dotK * Math.sin(t * 6 + i)));
    });
    travel.forEach((m, i) => {
      const u = m.userData;
      const c = (t * 0.35 + u.ph) % 1;
      let p;
      if (c < 0.6) p = f.neckAt(1 - c / 0.6);
      else p = f.neckAt(0).lerp(f.bodyAt(u.k), (c - 0.6) / 0.4);
      m.position.copy(p).add(V(0, 0, 0.12));
      const op = flow * Math.min(1, Math.sin(Math.PI * c) * 2);
      m.visible = op > 0.02;
      m.scale.setScalar(Math.max(0.01, op));
      halos[i].position.copy(m.position);
      halos[i].scale.setScalar(0.22);
      halos[i].material.opacity = 0.6 * op;
    });
  };
  set(0);
  return { scene, sky, f, set, mouth: () => f.headAt() };
}
