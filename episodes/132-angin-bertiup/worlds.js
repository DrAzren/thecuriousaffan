// Episode 132 sets:
//  - an open field (padang): short green grass, little flowers, a far line of
//    trees and electric poles at the edge, drifting clouds and a smiling sun;
//    Affan holds the string of a wau bulan (the Malaysian moon kite: wide
//    wings, a narrow waist and a crescent-moon tail, red and yellow with
//    blue and green flowers) flying high; white wind streaks can blow;
//  - the air lab: a cutaway of the field (soil block with a grass top) under
//    the sun; sun rays hit the ground and it glows orange, the air just above
//    warms; warm air puffs (light orange, see-through) rise with up arrows,
//    cool blue puffs slide in sideways along the ground, and big curved
//    arrows show the moving air;
//  - the beach diagram (daytime): the sea on one side, sand and land on the
//    other under the sun; the land glows warm, the sea stays blue; a breeze
//    arrow and wind streaks go from the sea to the land and a Malaysian flag
//    and a palm tree lean towards the land;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow, makeTree } from '../../shared/props.js';
import { std, gradientSky, canvasTex } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { makeAffan } from '../../shared/affan.js';
import { makeFlag } from '../114-angkasawan/worlds.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));

export const A_F = V(0, 0, 2.0); // Affan in the field

// ------------------------------------------------------------- sun with a face
function makeSun(r = 1) {
  const g = new THREE.Group();
  add(g, new THREE.SphereGeometry(r, 40, 24), new THREE.MeshBasicMaterial({ color: 0xffd23a }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  g.add(glow(0xffc040, r * 5, 0.75), glow(0xff9a30, r * 10, 0.3));
  const face = new THREE.MeshBasicMaterial({ color: 0x8a4410 });
  for (const s of [-1, 1]) add(g, new THREE.SphereGeometry(r * 0.11, 10, 8), face, [r * 0.33 * s, r * 0.16, r * 0.95], [0, 0, 0], [1, 1.4, 0.5], false);
  add(g, new THREE.TorusGeometry(r * 0.3, r * 0.05, 8, 16, Math.PI), face, [0, -r * 0.12, r * 0.95], [0, 0, Math.PI], [1, 1, 1], false);
  for (const s of [-1, 1]) add(g, new THREE.SphereGeometry(r * 0.12, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff8a5a }), [r * 0.55 * s, -r * 0.1, r * 0.82], [0, 0, 0], [1, 0.6, 0.4], false);
  return g;
}

// ------------------------------------------------------------- wau bulan
// flat kite in its xy plane, about 2.0 wide and 1.9 tall, front towards +z
function wauShape(k = 1) {
  const half = [[0, 1.0], [0.1, 0.96], [0.18, 0.86], [0.5, 0.8], [0.82, 0.68], [1.0, 0.52], [0.85, 0.42], [0.5, 0.36], [0.2, 0.26], [0.13, 0.05], [0.13, -0.18], [0.32, -0.26], [0.62, -0.26], [0.86, -0.16], [0.95, -0.08], [0.88, -0.32], [0.66, -0.52], [0.36, -0.66], [0.0, -0.72]];
  const pts = [...half.map(([x, y]) => [x * k, y * k]), ...half.slice(1, -1).reverse().map(([x, y]) => [-x * k, y * k])];
  const sh = new THREE.Shape();
  pts.forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y)));
  sh.closePath();
  return sh;
}
export function makeWau() {
  const g = new THREE.Group();
  const body = new THREE.Group();
  g.add(body);
  const two = { side: THREE.DoubleSide };
  add(body, new THREE.ShapeGeometry(wauShape(1.0)), std(0xd8202a, 0.6, two), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  add(body, new THREE.ShapeGeometry(wauShape(0.86)), std(0xffd23a, 0.6, two), [0, 0.0, 0.004], [0, 0, 0], [1, 1, 1], false);
  add(body, new THREE.ShapeGeometry(wauShape(0.64)), std(0xff5a3a, 0.6, two), [0, 0.0, 0.008], [0, 0, 0], [1, 1, 1], false);
  // flowers
  const fl = (x, y, r, petal, mid) => {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      add(body, new THREE.CircleGeometry(r * 0.45, 12), std(petal, 0.6, two), [x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, 0.012], [0, 0, 0], [1, 1, 1], false);
    }
    add(body, new THREE.CircleGeometry(r * 0.35, 12), std(mid, 0.6, two), [x, y, 0.016], [0, 0, 0], [1, 1, 1], false);
  };
  fl(0, 0.55, 0.16, 0x2f6fe0, 0xffffff);
  fl(-0.5, 0.6, 0.1, 0x2fbf5f, 0xffd23a);
  fl(0.5, 0.6, 0.1, 0x2fbf5f, 0xffd23a);
  fl(0, -0.45, 0.13, 0x2f6fe0, 0xffffff);
  fl(-0.45, -0.32, 0.08, 0x2fbf5f, 0xffd23a);
  fl(0.45, -0.32, 0.08, 0x2fbf5f, 0xffd23a);
  // spine and the bow (busur) on top
  add(body, new THREE.CylinderGeometry(0.02, 0.02, 1.75, 6), std(0x6a4a2a, 0.7), [0, 0.14, -0.02], [0, 0, 0], [1, 1, 1], false);
  add(body, new THREE.TorusGeometry(0.75, 0.015, 6, 32, Math.PI * 0.7), std(0x6a4a2a, 0.7), [0, 0.42, -0.05], [0, 0, Math.PI * 0.15], [1, 0.45, 1], false);
  // tassels at the wing tips
  const tassels = [-1, 1].map((s) => add(body, new THREE.ConeGeometry(0.05, 0.3, 6), std(0xffd23a, 0.6), [s * 1.0, 0.36, 0], [0, 0, 0], [1, 1, 1], false));
  const set = (t, { sway = 1 } = {}) => {
    body.rotation.set(0.25 + 0.06 * Math.sin(t * 1.7) * sway, 0.12 * Math.sin(t * 0.9) * sway, 0.12 * Math.sin(t * 1.3) * sway);
    tassels.forEach((m, i) => (m.rotation.z = 0.3 * Math.sin(t * 6 + i)));
  };
  set(0);
  return { g, set, nose: () => body.localToWorld(V(0, 0.2, 0)) };
}

// a string between two points with a little sag (rebuilt each frame)
function makeString(color = 0xffffff) {
  const m = new THREE.MeshBasicMaterial({ color });
  const mesh = new THREE.Mesh(new THREE.BufferGeometry(), m);
  const set = (a, b, sag = 0.12, r = 0.012) => {
    const mid = a.clone().lerp(b, 0.5);
    mid.y -= a.distanceTo(b) * sag;
    const c = new THREE.QuadraticBezierCurve3(a, mid, b);
    mesh.geometry.dispose();
    mesh.geometry = new THREE.TubeGeometry(c, 40, r, 5, false);
  };
  return { mesh, set };
}

// white wind streaks: curvy dashes moving along +dir
function makeWind(scene, n, box, R) {
  const m = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false });
  const geo = (() => {
    const pts = [];
    for (let i = 0; i <= 16; i++) pts.push(V(i / 16 * 1.6, 0.08 * Math.sin(i / 16 * Math.PI * 2), 0));
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.025, 5, false);
  })();
  const list = Array.from({ length: n }, () => {
    const s = new THREE.Mesh(geo, m.clone());
    s.userData = { y: box.y0 + R() * (box.y1 - box.y0), z: box.z0 + R() * (box.z1 - box.z0), ph: R(), sp: 0.5 + R() * 0.4 };
    s.renderOrder = 9;
    scene.add(s);
    return s;
  });
  const set = (t, k = 0, dir = 1) => {
    list.forEach((s, i) => {
      const u = s.userData;
      const c = (t * u.sp * 0.6 + u.ph) % 1;
      const x = box.x0 + (box.x1 - box.x0) * c;
      s.position.set(dir > 0 ? x : box.x1 + box.x0 - x, u.y + 0.1 * Math.sin(t * 2 + i), u.z);
      s.rotation.y = dir > 0 ? 0 : Math.PI;
      s.material.opacity = 0.85 * k * Math.sin(Math.PI * c);
      s.visible = k > 0.01;
    });
  };
  return { set };
}

// ------------------------------------------------------------- field
export function buildField132() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x4aa8f0, 0xe8f6ff, -0.1, 0.6);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x6a9a4a, 1.3));
  const key = new THREE.DirectionalLight(0xfff2e0, 2.2);
  key.position.set(-6, 10, 8);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 });
  key.shadow.bias = -0.0005;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xdcecff, 0.6);
  fill.position.set(6, 4, 6);
  scene.add(fill);
  const R = rng(132);
  const grassTex = canvasTex(256, 256, (g, w) => {
    g.fillStyle = '#6cc451';
    g.fillRect(0, 0, w, w);
    for (let i = 0; i < 600; i++) {
      g.fillStyle = ['#5fb446', '#78d05a', '#64bc4c'][i % 3];
      g.fillRect(R() * w, R() * w, 2, 5);
    }
  });
  grassTex.wrapS = grassTex.wrapT = THREE.RepeatWrapping;
  grassTex.repeat.set(40, 40);
  add(scene, new THREE.CircleGeometry(200, 64), std(0xffffff, 0.95, { map: grassTex }), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false).receiveShadow = true;
  // flowers
  for (let i = 0; i < 40; i++) {
    const x = (R() - 0.5) * 16, z = 4 - R() * 18;
    add(scene, new THREE.SphereGeometry(0.06, 8, 6), std([0xffffff, 0xffd23a, 0xff7aa8][i % 3], 0.6), [x, 0.06, z], [0, 0, 0], [1, 0.6, 1], false);
  }
  // far trees and electric poles at the edge of the field
  for (let i = 0; i < 14; i++) {
    const t = makeTree(R, { scale: 1.3 + R() * 0.6 });
    t.position.set(-40 + i * 6.2 + (R() - 0.5) * 2, 0, -56 - R() * 6);
    t.scale.multiplyScalar(1.5);
    scene.add(t);
  }
  const poleM = std(0x8a7a6a, 0.8);
  const poles = [];
  for (let i = 0; i < 6; i++) {
    const x = -36 + i * 14, z = -46;
    add(scene, new THREE.CylinderGeometry(0.12, 0.15, 7, 8), poleM, [x, 3.5, z]);
    add(scene, new THREE.BoxGeometry(1.6, 0.12, 0.12), poleM, [x, 6.6, z]);
    poles.push(V(x, 6.6, z));
  }
  for (let i = 0; i + 1 < poles.length; i++) for (const dx of [-0.7, 0.7]) {
    const a = poles[i].clone().add(V(dx, 0.05, 0)), b = poles[i + 1].clone().add(V(dx, 0.05, 0));
    const mid = a.clone().lerp(b, 0.5).add(V(0, -0.6, 0));
    add(scene, new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, mid, b), 20, 0.025, 4, false), std(0x333333, 0.6), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  }
  // hills
  for (const [x, z, r, c] of [[-40, -70, 26, 0x7acc6a], [20, -80, 32, 0x68bc5a], [55, -62, 20, 0x88d478]]) add(scene, new THREE.SphereGeometry(r, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), std(c, 0.9), [x, -1, z], [0, 0, 0], [1, 0.4, 1], false);
  // clouds
  const cloudM = std(0xffffff, 0.9, { emissive: 0xffffff, emissiveIntensity: 0.25 });
  const clouds = Array.from({ length: 6 }, (_, i) => {
    const c = new THREE.Group();
    for (let k = 0; k < 5; k++) add(c, new THREE.SphereGeometry(1.0 + R() * 0.8, 16, 12), cloudM, [k * 1.2 - 2.4, R() * 0.6, R() * 0.6], [0, 0, 0], [1, 0.75, 1], false);
    c.userData = { x: -30 + i * 12, y: 14 + R() * 6, z: -30 - R() * 10 };
    scene.add(c);
    return c;
  });
  const sun = makeSun(2.2);
  sun.position.set(16, 21, -40);
  sun.lookAt(0, 2, 6);
  scene.add(sun);
  // the kite and its string
  const wau = makeWau();
  wau.g.scale.setScalar(0.9);
  scene.add(wau.g);
  const str = makeString(0xffffff);
  scene.add(str.mesh);
  const wind = makeWind(scene, 26, { x0: -9, x1: 9, y0: 0.6, y1: 9, z0: -6, z1: 1.5 }, R);
  const aff = makeAffan();
  aff.root.scale.setScalar(0.55);
  scene.add(aff.root);
  // kite position: height h (0..1 low..high), lift adds height; hand = Affan's hand
  const kiteAt = (t, h = 1) => V(-1.6 + 0.3 * Math.sin(t * 0.5), 3.4 + 4.2 * h + 0.25 * Math.sin(t * 0.8), -4.5 - 1.5 * h);
  const set = (t, { h = 1, windK = 0, showKite = 1 } = {}) => {
    clouds.forEach((c) => {
      const u = c.userData;
      c.position.set(((u.x + t * 0.6 + 40) % 80) - 40, u.y, u.z);
    });
    const kp = kiteAt(t, h);
    wau.g.position.copy(kp);
    wau.g.lookAt(kp.clone().add(V(0.3, -0.35, 1)));
    wau.set(t, { sway: 1 + windK });
    wau.g.visible = showKite > 0;
    aff.root.updateMatrixWorld(true);
    const hand = aff.parts.arms.L.hand.getWorldPosition(V());
    str.mesh.visible = showKite > 0;
    if (showKite > 0) str.set(hand, wau.g.localToWorld(V(0, -0.1, 0.05)), 0.06);
    wind.set(t, windK, -1);
  };
  set(0);
  return { scene, sky, aff, wau, set, kiteAt, sun };
}

// ------------------------------------------------------------- air lab
// soil block from x -4..4, top at y 0; air above it
function puff(color, op = 0.55) {
  const g = new THREE.Group();
  const m = new THREE.MeshStandardMaterial({ color, roughness: 0.6, transparent: true, opacity: op, depthWrite: false, emissive: color, emissiveIntensity: 0.35 });
  for (const [x, y, z, r] of [[0, 0, 0, 0.42], [0.36, -0.06, 0.05, 0.3], [-0.36, -0.05, 0.05, 0.32], [0.12, 0.24, 0, 0.3]]) add(g, new THREE.SphereGeometry(r, 18, 14), m, [x, y, z], [0, 0, 0], [1, 1, 1], false);
  g.userData.m = m;
  g.renderOrder = 8;
  return g;
}
function curvedArrow(points, color, r = 0.09) {
  const curve = new THREE.CatmullRomCurve3(points);
  const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95, depthWrite: false });
  const g = new THREE.Group();
  const tube = add(g, new THREE.TubeGeometry(curve, 80, r, 10, false), m, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const head = add(g, new THREE.ConeGeometry(r * 2.8, r * 5, 16), m, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  tube.renderOrder = head.renderOrder = 12;
  const total = tube.geometry.index.count;
  const set = (k) => {
    g.visible = k > 0.01;
    const kk = Math.max(0.02, Math.min(1, k));
    tube.geometry.setDrawRange(0, Math.floor((total * kk) / 6) * 6);
    const p = curve.getPointAt(Math.min(0.999, kk)), d = curve.getTangentAt(Math.min(0.999, kk));
    head.position.copy(p).addScaledVector(d, r * 2);
    head.quaternion.setFromUnitVectors(V(0, 1, 0), d);
  };
  set(0);
  return { g, set, m };
}
export function buildAirLab132() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x6ab8f8, 0xf0f8ff, -0.1, 0.6);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a9a7a, 1.3));
  const key = new THREE.DirectionalLight(0xfff2e0, 1.8);
  key.position.set(-4, 8, 6);
  scene.add(key);
  const R = rng(1321);
  // soil block with a grass top
  const groundM = std(0x8a5a36, 0.9);
  add(scene, new THREE.BoxGeometry(9, 8, 3), groundM, [0, -4.0, 0], [0, 0, 0], [1, 1, 1], false);
  for (let i = 0; i < 12; i++) add(scene, new THREE.SphereGeometry(0.08 + R() * 0.08, 8, 6), std(0x6a4026, 0.9), [(R() - 0.5) * 8.6, -0.3 - R() * 1.2, 1.5], [0, 0, 0], [1, 0.7, 0.3], false);
  const grassM = std(0x5fbf4a, 0.85, { emissive: 0xff6a1a, emissiveIntensity: 0 });
  add(scene, new THREE.BoxGeometry(9.05, 0.16, 3.05), grassM, [0, 0.0, 0], [0, 0, 0], [1, 1, 1], false);
  for (let i = 0; i < 70; i++) add(scene, new THREE.ConeGeometry(0.03, 0.2, 4), grassM, [(R() - 0.5) * 8.8, 0.15, (R() - 0.5) * 2.9], [0, 0, (R() - 0.5) * 0.4], [1, 1, 1], false);
  // a small tree and a house on the field, for scale
  const tree = makeTree(R, { scale: 0.55, toy: true });
  tree.position.set(2.5, 0.05, -0.9);
  scene.add(tree);
  // heat glow on the ground
  const hotM = new THREE.MeshBasicMaterial({ color: 0xff8a2a, transparent: true, opacity: 0, depthWrite: false });
  const hot = add(scene, new THREE.PlaneGeometry(8.6, 2.8), hotM, [0, 0.1, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  hot.renderOrder = 5;
  const warmLayerM = new THREE.MeshBasicMaterial({ color: 0xffb060, transparent: true, opacity: 0, depthWrite: false });
  const warmLayer = add(scene, new THREE.BoxGeometry(5.0, 0.8, 2.4), warmLayerM, [0, 0.55, 0], [0, 0, 0], [1, 1, 1], false);
  warmLayer.renderOrder = 6;
  // the sun and rays
  const sun = makeSun(0.75);
  sun.position.set(-2.2, 5.5, -1.5);
  sun.lookAt(0, 3, 8);
  scene.add(sun);
  const rayM = new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true, opacity: 0, depthWrite: false });
  const rays = Array.from({ length: 7 }, (_, i) => {
    const m = add(scene, new THREE.CylinderGeometry(0.05, 0.05, 0.9, 8), rayM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { x: -2.4 + i * 0.8, ph: i / 7 };
    m.renderOrder = 7;
    return m;
  });
  // warm air puffs that rise, cool puffs that come in from both sides
  const warm = Array.from({ length: 4 }, (_, i) => {
    const p = puff(0xffa040, 0.55);
    p.userData.x = -0.9 + i * 0.6;
    p.userData.ph = i / 4;
    scene.add(p);
    return p;
  });
  const cool = Array.from({ length: 6 }, (_, i) => {
    const p = puff(0x5ab0ff, 0.6);
    p.userData.side = i % 2 ? 1 : -1;
    p.userData.ph = Math.floor(i / 2) / 3;
    scene.add(p);
    return p;
  });
  // straight arrows on the puffs and big curved arrows of the moving air
  const upA = curvedArrow([V(0, 0.9, 0.8), V(0.05, 2.2, 0.8), V(0, 3.6, 0.8)], 0xff7a1a, 0.11);
  scene.add(upA.g);
  const inL = curvedArrow([V(-3.3, 0.6, 0.9), V(-2.2, 0.5, 0.9), V(-1.1, 0.55, 0.9)], 0x2f8bff, 0.11);
  const inR = curvedArrow([V(3.3, 0.6, 0.9), V(2.2, 0.5, 0.9), V(1.1, 0.55, 0.9)], 0x2f8bff, 0.11);
  scene.add(inL.g, inR.g);
  const loopL = curvedArrow([V(-0.3, 3.9, 0.7), V(-1.9, 4.2, 0.7), V(-2.8, 3.0, 0.7), V(-2.9, 1.3, 0.7)], 0xffffff, 0.08);
  const loopR = curvedArrow([V(0.3, 3.9, 0.7), V(1.9, 4.2, 0.7), V(2.8, 3.0, 0.7), V(2.9, 1.3, 0.7)], 0xffffff, 0.08);
  scene.add(loopL.g, loopR.g);
  // sunK rays; heat ground glow; warmAir layer above the ground; rise 0..1
  // puffs rise; coolK cool puffs come in; arrows: up, in, loop
  const set = (t, { sunK = 1, heat = 0, warmAir = 0, rise = 0, coolK = 0, upK = 0, inK = 0, loopK = 0 } = {}) => {
    rays.forEach((m) => {
      const u = m.userData;
      const c = (t * 0.9 + u.ph) % 1;
      const from = sun.position.clone(), to = V(u.x * 1.4 + 0.6, 0.2, 0.3);
      const p = from.clone().lerp(to, c);
      m.position.copy(p);
      m.quaternion.setFromUnitVectors(V(0, 1, 0), to.clone().sub(from).normalize());
      m.scale.set(1, 1, 1);
    });
    rayM.opacity = 0.9 * sunK;
    rays.forEach((m) => (m.visible = sunK > 0.01));
    grassM.emissiveIntensity = 0.55 * heat * (0.85 + 0.15 * Math.sin(t * 4));
    hotM.opacity = 0.35 * heat;
    warmLayerM.opacity = 0.28 * warmAir * (1 - 0.6 * rise);
    warm.forEach((p, i) => {
      const u = p.userData;
      const c = (t * 0.22 + u.ph) % 1;
      const y = 0.7 + rise * (0.2 + 3.4 * c);
      p.position.set(u.x + 0.15 * Math.sin(t * 1.5 + i), y, 0.2);
      const s = (0.75 + 0.35 * rise * c);
      p.scale.setScalar(s);
      p.userData.m.opacity = 0.55 * Math.max(warmAir * (1 - rise), rise * Math.sin(Math.PI * Math.min(1, c * 1.1 + 0.05)));
      p.visible = p.userData.m.opacity > 0.01;
    });
    cool.forEach((p, i) => {
      const u = p.userData;
      const c = (t * 0.25 + u.ph) % 1;
      const x = u.side * (3.8 - 2.8 * c);
      p.position.set(x, 0.55 + 0.05 * Math.sin(t * 2 + i), 0.4);
      p.scale.setScalar(0.7);
      p.userData.m.opacity = 0.6 * coolK * Math.min(1, Math.sin(Math.PI * c) * 2);
      p.visible = p.userData.m.opacity > 0.01;
    });
    upA.set(upK);
    inL.set(inK);
    inR.set(inK);
    loopL.set(loopK);
    loopR.set(loopK);
  };
  set(0);
  return { scene, sky, set, sun };
}

// ------------------------------------------------------------- beach diagram
export function buildBeach132() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x4aa8f0, 0xfff4e0, -0.1, 0.6);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x9a9a7a, 1.3));
  const key = new THREE.DirectionalLight(0xfff2e0, 2.0);
  key.position.set(-3, 9, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 });
  scene.add(key);
  const R = rng(1322);
  // sea on the left (x < 0), sand then grass on the right
  const seaM = std(0x2f9ae0, 0.25, { metalness: 0.1 });
  const sea = add(scene, new THREE.BoxGeometry(30, 1.2, 40), seaM, [-15.2, -0.62, -6], [0, 0, 0], [1, 1, 1], false);
  void sea;
  const waves = Array.from({ length: 5 }, (_, i) => add(scene, new THREE.TorusGeometry(0.5, 0.04, 6, 20, Math.PI), new THREE.MeshBasicMaterial({ color: 0xffffff }), [-1.0 - (i % 3) * 1.3, 0.0, 3.4 - i * 1.5], [0, 0, 0], [1, 0.4, 1], false));
  const landM = std(0xf2d8a0, 0.9, { emissive: 0xff6a1a, emissiveIntensity: 0 });
  add(scene, new THREE.BoxGeometry(30, 1.3, 40), landM, [15.0, -0.55, -6], [0, 0, 0], [1, 1, 1], false);
  const grassM = std(0x6cc451, 0.9, { emissive: 0xff6a1a, emissiveIntensity: 0 });
  add(scene, new THREE.BoxGeometry(30, 0.12, 40), grassM, [19.1, 0.16, -6], [0, 0, 0], [1, 1, 1], false);
  // palm tree on the sand, a house on the land
  const palm = new THREE.Group();
  palm.position.set(1.9, 0.1, -1.4);
  scene.add(palm);
  const trunk = new THREE.Group();
  palm.add(trunk);
  for (let i = 0; i < 8; i++) add(trunk, new THREE.CylinderGeometry(0.11, 0.13, 0.4, 8), std(0x9a6a3a, 0.8), [i * 0.03, 0.2 + i * 0.38, 0], [0, 0, -0.05]);
  const fronds = new THREE.Group();
  fronds.position.set(0.24, 3.1, 0);
  trunk.add(fronds);
  for (let i = 0; i < 7; i++) {
    const f = new THREE.Group();
    f.rotation.y = (i / 7) * Math.PI * 2;
    fronds.add(f);
    add(f, new THREE.ConeGeometry(0.22, 1.6, 4), std(0x3aa83a, 0.7, { flatShading: true }), [0.7, -0.15, 0], [0, 0, -Math.PI / 2 - 0.35], [1, 1, 0.3]);
  }
  const house = new THREE.Group();
  house.position.set(3.4, 0.22, -4.6);
  scene.add(house);
  add(house, new THREE.BoxGeometry(1.4, 1.0, 1.2), std(0xfff0d8, 0.7), [0, 0.5, 0]);
  add(house, new THREE.ConeGeometry(1.15, 0.7, 4), std(0xd8503a, 0.7), [0, 1.35, 0], [0, Math.PI / 4, 0]);
  add(house, new THREE.BoxGeometry(0.3, 0.5, 0.02), std(0x8a5a36, 0.7), [0, 0.25, 0.61]);
  // flag pole on the sand
  const flag = makeFlag(0.9);
  flag.g.position.set(0.8, 0.75, 0.6);
  scene.add(flag.g);
  // sun
  const sun = makeSun(0.9);
  sun.position.set(-1.6, 7.6, -6);
  sun.lookAt(0, 3, 8);
  scene.add(sun);
  // warm shimmer over the land
  const shim = Array.from({ length: 10 }, (_, i) => {
    const g = glow(0xff9a40, 0.9, 0);
    g.material.blending = THREE.NormalBlending;
    g.userData = { x: 1.5 + R() * 6.5, z: -2 + R() * 3, ph: R() };
    scene.add(g);
    return g;
  });
  const breeze = curvedArrow([V(-3.6, 0.9, 2.4), V(-1.6, 1.05, 2.4), V(0.4, 1.0, 2.4), V(2.6, 0.95, 2.4)], 0x2f8bff, 0.13);
  scene.add(breeze.g);
  const wind = makeWind(scene, 14, { x0: -6, x1: 4, y0: 0.5, y1: 2.6, z0: -1.5, z1: 1.8 }, R);
  const set = (t, { warmK = 0, breezeK = 0, windK = 0 } = {}) => {
    waves.forEach((w, i) => (w.position.y = 0.0 + 0.04 * Math.sin(t * 2 + i)));
    landM.emissiveIntensity = 0.3 * warmK;
    grassM.emissiveIntensity = 0.25 * warmK;
    shim.forEach((g, i) => {
      const u = g.userData;
      const c = (t * 0.35 + u.ph) % 1;
      g.position.set(u.x + 0.1 * Math.sin(t * 2 + i), 0.4 + c * 2.2, u.z);
      g.material.opacity = 0.35 * warmK * Math.sin(Math.PI * c);
    });
    flag.g.rotation.set(0, 0.25, 0.08 * windK);
    flag.wave(t * (1 + windK));
    trunk.rotation.z = -0.08 * windK - 0.02 * Math.sin(t * 1.5) * windK;
    fronds.rotation.z = -0.15 * windK * (0.8 + 0.2 * Math.sin(t * 3));
    breeze.set(breezeK);
    wind.set(t, windK, 1);
  };
  set(0);
  return { scene, sky, set };
}
