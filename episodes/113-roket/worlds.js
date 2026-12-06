// Episode 113 sets:
//  - the launch site: a wide green field by the sea, a concrete launch pad
//    with a red-and-white launch tower and a tall white rocket; Affan stands
//    behind a railing at a safe distance; the rocket lifts off on a big
//    flame with clouds of smoke rolling out along the ground;
//  - the rocket: a lower stage (fuel and oxygen tanks, a burning chamber and
//    a big nozzle, four fins) and an upper stage with a red nose cone and its
//    own small engine; the lower stage can be made see-through to show what
//    is inside, and can drop away from the upper stage;
//  - the studio: a soft blue stage for the cut-away rocket, the hot gas
//    shooting down, the push arrows and a balloon that flies off as its air
//    rushes out;
//  - space: the Earth (Episode 053 map) with a glowing orbit ring and a
//    small rocket racing round it, and a big curved Earth below for the
//    stage drop;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow, makeStars } from '../../shared/props.js';
import { std, makeStage } from '../../shared/epkit.js';
import { makeAffan } from '../../shared/affan.js';
import { earthTex } from '../053-siang-malam/worlds.js';
import { makeBalloon } from '../093-belon-helium/worlds.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const A_LS = V(0, 0, 0);
export const PAD = V(-6, 0, -30);
export const R_SCALE = 1.4;

// ------------------------------------------------------------- arrow
export function makeArrow(color) {
  const g = new THREE.Group();
  const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, depthWrite: false });
  add(g, new THREE.CylinderGeometry(0.12, 0.12, 0.7, 12), m, [0, 0.35, 0], [0, 0, 0], [1, 1, 1], false);
  add(g, new THREE.ConeGeometry(0.3, 0.4, 16), m, [0, 0.9, 0], [0, 0, 0], [1, 1, 1], false);
  return { g, m };
}

// ------------------------------------------------------------- exhaust
// instanced puffs flowing from an origin along a direction; colour goes
// from hot white-yellow to orange and then to grey smoke
function makeExhaust(scene, n = 90, size = 0.22) {
  const mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(size, 1), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, depthWrite: false }), n);
  mesh.frustumCulled = false;
  scene.add(mesh);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = V(1, 1, 1), p = V(0, 0, 0), c = new THREE.Color();
  const hot = new THREE.Color(0xfff2a0), mid = new THREE.Color(0xff7a1a), smoke = new THREE.Color(0xb8b8c0);
  const seed = Array.from({ length: n }, (_, i) => [Math.sin(i * 12.9898) * 43758.5453 % 1, Math.sin(i * 78.233) * 12543.123 % 1, Math.sin(i * 3.71) * 9876.5 % 1].map((v) => Math.abs(v)));
  const set = (t, { from = V(0, 0, 0), dir = V(0, -1, 0), k = 0, len = 3, spread = 0.5, rate = 1.6, grow = 3, smokeK = 0.6 } = {}) => {
    const side1 = Math.abs(dir.y) > 0.9 ? V(1, 0, 0) : V(0, 1, 0);
    const a = side1.clone().cross(dir).normalize(), b = dir.clone().cross(a).normalize();
    for (let i = 0; i < n; i++) {
      const [r1, r2, r3] = seed[i];
      const u = (t * rate + i / n) % 1;
      const ang = r1 * Math.PI * 2, rr = Math.sqrt(r2) * spread * u;
      p.copy(from).addScaledVector(dir, u * len).addScaledVector(a, Math.cos(ang) * rr).addScaledVector(b, Math.sin(ang) * rr);
      const sc = k > 0 ? (0.5 + u * grow) * (0.7 + r3 * 0.6) * Math.min(1, k * 1.5) * (u > 0.85 ? (1 - u) / 0.15 : 1) : 0.0001;
      s.setScalar(sc);
      m4.compose(p, q, s);
      mesh.setMatrixAt(i, m4);
      if (u < 0.35) c.copy(hot).lerp(mid, u / 0.35);
      else c.copy(mid).lerp(smoke, Math.min(1, ((u - 0.35) / 0.65) * (0.4 + smokeK)));
      mesh.setColorAt(i, c);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor.needsUpdate = true;
  };
  return { mesh, set };
}

// ------------------------------------------------------------- rocket
// built along +y with the nozzle exit at y = 0; height about 10.6
export function makeRocket({ cut = false } = {}) {
  const g = new THREE.Group();
  const white = std(0xf6f7fb, 0.35);
  const red = std(0xe8303a, 0.4);
  const dark = std(0x3a3f4a, 0.5, { metalness: 0.4 });
  // lower stage
  const lower = new THREE.Group();
  g.add(lower);
  const shellM = cut ? new THREE.MeshPhysicalMaterial({ color: 0xe8f2ff, roughness: 0.1, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }) : white;
  add(lower, new THREE.CylinderGeometry(0.62, 0.62, 5.0, 40, 1, cut), shellM, [0, 3.3, 0]);
  add(lower, new THREE.CylinderGeometry(0.635, 0.635, 0.35, 40), red, [0, 1.2, 0]);
  add(lower, new THREE.CylinderGeometry(0.635, 0.635, 0.2, 40), dark, [0, 5.75, 0]);
  add(lower, new THREE.CylinderGeometry(0.5, 0.62, 0.3, 32), dark, [0, 0.95, 0]);
  const nozzle = add(lower, new THREE.CylinderGeometry(0.22, 0.48, 0.8, 32, 1, true), std(0x2a2e36, 0.4, { metalness: 0.6, side: THREE.DoubleSide }), [0, 0.4, 0]);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const fin = new THREE.Shape();
    fin.moveTo(0, 0);
    fin.lineTo(0.75, -0.35);
    fin.lineTo(0.75, 0.25);
    fin.lineTo(0, 1.4);
    fin.closePath();
    const geo = new THREE.ExtrudeGeometry(fin, { depth: 0.07, bevelEnabled: false });
    geo.translate(0, 0, -0.035);
    const f = add(lower, geo, red, [Math.cos(a) * 0.58, 0.9, Math.sin(a) * 0.58], [0, -a, 0]);
    f.castShadow = true;
  }
  // inside (seen when cut)
  const inside = new THREE.Group();
  lower.add(inside);
  const fuelM = std(0x2f9bff, 0.3, { emissive: 0x1050c0, emissiveIntensity: 0.2 });
  const oxM = std(0x5ad8ff, 0.3, { emissive: 0x2080a0, emissiveIntensity: 0.2 });
  add(inside, new THREE.CylinderGeometry(0.5, 0.5, 1.9, 32), fuelM, [0, 4.5, 0]);
  add(inside, new THREE.SphereGeometry(0.5, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), fuelM, [0, 5.45, 0]);
  add(inside, new THREE.CylinderGeometry(0.5, 0.5, 1.7, 32), oxM, [0, 2.5, 0]);
  add(inside, new THREE.SphereGeometry(0.5, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), oxM, [0, 1.65, 0]);
  const pipeM = std(0xffb03a, 0.3, { emissive: 0xff6a00, emissiveIntensity: 0 });
  add(inside, new THREE.CylinderGeometry(0.05, 0.05, 2.2, 8), pipeM, [0.28, 2.3, 0.1]);
  add(inside, new THREE.CylinderGeometry(0.05, 0.05, 0.6, 8), pipeM, [-0.2, 1.3, 0.1]);
  const chamberM = std(0xff8a2a, 0.3, { emissive: 0xff5a00, emissiveIntensity: 0.1 });
  const chamber = add(inside, new THREE.SphereGeometry(0.3, 24, 16), chamberM, [0, 1.05, 0]);
  const chamberGlow = glow(0xffa030, 1.6, 0);
  chamberGlow.position.set(0, 1.05, 0);
  inside.add(chamberGlow);
  inside.visible = cut;
  // big flame
  const flameM = new THREE.MeshBasicMaterial({ color: 0xffa52a, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false });
  const coreM = new THREE.MeshBasicMaterial({ color: 0xfff4c0, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
  const flame = new THREE.Group();
  lower.add(flame);
  add(flame, new THREE.ConeGeometry(0.5, 3.0, 24, 1, true), flameM, [0, -1.5, 0], [Math.PI, 0, 0], [1, 1, 1], false);
  add(flame, new THREE.ConeGeometry(0.28, 1.8, 20, 1, true), coreM, [0, -0.9, 0], [Math.PI, 0, 0], [1, 1, 1], false);
  const flameGlow = glow(0xff9a30, 4, 0.9);
  flameGlow.position.set(0, -0.8, 0);
  flame.add(flameGlow);
  // upper stage
  const upper = new THREE.Group();
  g.add(upper);
  add(upper, new THREE.CylinderGeometry(0.62, 0.62, 3.0, 40), white, [0, 7.35, 0]);
  add(upper, new THREE.CylinderGeometry(0.635, 0.635, 0.22, 40), std(0x2a5ae8, 0.4), [0, 6.3, 0]);
  add(upper, new THREE.CylinderGeometry(0.635, 0.635, 0.22, 40), std(0x2a5ae8, 0.4), [0, 8.4, 0]);
  add(upper, new THREE.ConeGeometry(0.62, 1.7, 40), red, [0, 9.7, 0]);
  const win = add(upper, new THREE.CircleGeometry(0.2, 24), std(0x8ad0ff, 0.1, { emissive: 0x3a8ad0, emissiveIntensity: 0.4 }), [0, 7.5, 0.625]);
  add(upper, new THREE.TorusGeometry(0.2, 0.04, 8, 24), dark, [0, 7.5, 0.63]);
  add(upper, new THREE.CylinderGeometry(0.16, 0.32, 0.45, 24, 1, true), std(0x2a2e36, 0.4, { metalness: 0.6, side: THREE.DoubleSide }), [0, 5.65, 0]);
  const flame2 = new THREE.Group();
  flame2.position.set(0, 5.42, 0);
  upper.add(flame2);
  add(flame2, new THREE.ConeGeometry(0.3, 1.8, 20, 1, true), flameM, [0, -0.9, 0], [Math.PI, 0, 0], [1, 1, 1], false);
  add(flame2, new THREE.ConeGeometry(0.16, 1.0, 16, 1, true), coreM, [0, -0.5, 0], [Math.PI, 0, 0], [1, 1, 1], false);
  const flame2Glow = glow(0x8ad0ff, 2.2, 0.9);
  flame2Glow.position.set(0, -0.4, 0);
  flame2.add(flame2Glow);
  void win;

  const set = (t, { flame: f = 0, flame2: f2 = 0, burn = 0, sep = 0, tumble = 0 } = {}) => {
    const fl = 1 + 0.12 * Math.sin(t * 37) + 0.08 * Math.sin(t * 23 + 1);
    flame.visible = f > 0.01;
    flame.scale.set(0.6 + 0.4 * f, Math.max(0.01, f * fl), 0.6 + 0.4 * f);
    flameGlow.material.opacity = 0.9 * f;
    flame2.visible = f2 > 0.01;
    flame2.scale.set(1, Math.max(0.01, f2 * fl), 1);
    flame2Glow.material.opacity = 0.9 * f2;
    // inside glow
    chamberM.emissiveIntensity = 0.1 + 2.2 * burn * fl;
    chamberGlow.material.opacity = burn * 0.9;
    chamber.scale.setScalar(1 + 0.12 * burn * Math.sin(t * 30));
    pipeM.emissiveIntensity = burn * (0.6 + 0.4 * Math.sin(t * 12));
    // stage separation (lower stage drops back and tumbles)
    lower.position.set(0.15 * sep, -sep * 3.2, 0);
    lower.rotation.set(0, 0, tumble);
  };
  set(0);
  return { g, lower, upper, nozzle, set };
}

// ------------------------------------------------------------- launch site
export function buildLaunch() {
  const st = makeStage({ top: 0x6ab8ff, bot: 0xfff0d8, floor: 0x8fd08a, radius: 90, shadow: 12 });
  const { scene } = st;
  // sea and far hills
  add(scene, new THREE.PlaneGeometry(400, 160), std(0x3a9ae8, 0.25), [0, 0.02, -150], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  for (let i = 0; i < 6; i++) add(scene, new THREE.SphereGeometry(10 + (i % 3) * 4, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), std(i % 2 ? 0x6ab86a : 0x5aa85a, 0.9), [-70 + i * 28, -1, -80 - (i % 2) * 6], [0, 0, 0], [1.6, 0.6, 1], false);
  // road to the pad
  add(scene, new THREE.PlaneGeometry(3, 34), std(0xb4b0a6, 0.9), [-3, 0.015, -14], [-Math.PI / 2, 0, -0.1], [1, 1, 1], false).receiveShadow = true;
  // pad
  add(scene, new THREE.BoxGeometry(12, 1.2, 12), std(0xc8c4bc, 0.9), [PAD.x, 0.6, PAD.z]).receiveShadow = true;
  add(scene, new THREE.BoxGeometry(3.2, 1.25, 3.2), std(0x3a3a40, 0.9), [PAD.x, 0.62, PAD.z]);
  // launch tower: a red lattice
  const tower = new THREE.Group();
  tower.position.set(PAD.x - 3.2, 1.2, PAD.z);
  scene.add(tower);
  const tr = std(0xd83030, 0.6), tw = std(0xf0f0f0, 0.6);
  for (const [x, z] of [[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]]) add(tower, new THREE.BoxGeometry(0.16, 17, 0.16), tr, [x, 8.5, z]);
  for (let y = 0; y < 17; y += 1.4) {
    add(tower, new THREE.BoxGeometry(1.56, 0.1, 0.1), y % 2.8 < 1.4 ? tw : tr, [0, y, 0.7]);
    add(tower, new THREE.BoxGeometry(1.56, 0.1, 0.1), tr, [0, y, -0.7]);
    add(tower, new THREE.BoxGeometry(0.1, 0.1, 1.56), tr, [0.7, y, 0]);
    add(tower, new THREE.BoxGeometry(0.1, 0.1, 1.56), tw, [-0.7, y, 0]);
  }
  const arm = add(tower, new THREE.BoxGeometry(2.2, 0.25, 0.4), tr, [1.6, 11.5, 0]);
  void arm;
  // rocket
  const rocket = makeRocket();
  rocket.g.scale.setScalar(R_SCALE);
  scene.add(rocket.g);
  const exhaust = makeExhaust(scene, 90, 0.5);
  // ground smoke rolling out from the pad
  const smoke = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 3), std(0xdcdce2, 0.95), 40);
  smoke.frustumCulled = false;
  scene.add(smoke);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sv = V(1, 1, 1), pv = V(0, 0, 0);
  // railing in front of Affan (he looks out over it towards the pad)
  const rail = new THREE.Group();
  rail.position.set(A_LS.x, 0, A_LS.z - 1.0);
  scene.add(rail);
  const rm = std(0xffcf33, 0.5);
  add(rail, new THREE.CylinderGeometry(0.04, 0.04, 8, 8), rm, [0, 0.85, 0], [0, 0, Math.PI / 2]);
  add(rail, new THREE.CylinderGeometry(0.04, 0.04, 8, 8), rm, [0, 0.45, 0], [0, 0, Math.PI / 2]);
  for (let x = -4; x <= 4; x += 1) add(rail, new THREE.CylinderGeometry(0.05, 0.05, 0.9, 8), rm, [x, 0.45, 0]);
  // Affan
  const aff = makeAffan();
  scene.add(aff.root);
  aff.root.position.copy(A_LS);
  // palms
  for (const [x, z, s] of [[8, -6, 1], [11, -12, 1.2], [-12, -8, 1.1], [16, -26, 1.3], [-20, -24, 1.2]]) {
    const p = new THREE.Group();
    p.position.set(x, 0, z);
    p.scale.setScalar(s);
    scene.add(p);
    add(p, new THREE.CylinderGeometry(0.14, 0.22, 4, 8), std(0x9a6a3a, 0.8), [0, 2, 0], [0, 0, 0.06]);
    for (let i = 0; i < 6; i++) add(p, new THREE.BoxGeometry(2.4, 0.05, 0.5), std(0x3aa84a, 0.7), [Math.cos(i) * 1.0, 4.0, Math.sin(i) * 1.0], [0, -i, -0.45]);
  }
  // rocket state: h = height above the pad
  const set = (t, { h = 0, flame = 0, smokeK = 0 } = {}) => {
    rocket.g.position.set(PAD.x, 1.2 + h, PAD.z);
    rocket.set(t, { flame });
    exhaust.set(t, { from: V(PAD.x, 1.2 + h, PAD.z), dir: V(0, -1, 0), k: flame, len: Math.max(1.2, Math.min(h + 1.2, 12)), spread: 1.4, rate: 1.4, grow: 2.2 });
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2 + (i % 3) * 0.3;
      const u = Math.min(1, smokeK * (0.6 + (i % 5) * 0.12));
      const r = 2.5 + u * (9 + (i % 4) * 3);
      pv.set(PAD.x + Math.cos(a) * r, 1.0 + u * (0.4 + (i % 3) * 0.4), PAD.z + Math.sin(a) * r * 0.8);
      sv.setScalar(smokeK > 0 ? (0.5 + u * 1.9) * (0.7 + (i % 4) * 0.15) : 0.0001);
      m4.compose(pv, q, sv);
      smoke.setMatrixAt(i, m4);
    }
    smoke.instanceMatrix.needsUpdate = true;
  };
  set(0);
  return { ...st, aff, rocket, set, topOf: () => rocket.g.localToWorld(V(0, 10.6, 0)) };
}

// ------------------------------------------------------------- studio
export const S_ROCKET = V(-1.3, 0, 0);
const TABLE = 2.4;
export function buildStudio() {
  const st = makeStage({ top: 0x2a3a8a, bot: 0x9ac8ff, floor: 0xd8e2f0, radius: 8 });
  const { scene } = st;
  // an open launch table: a ring on four legs, so the gas can rush out below
  const tm = std(0x6a7080, 0.6);
  add(scene, new THREE.TorusGeometry(0.75, 0.1, 10, 40), tm, [S_ROCKET.x, TABLE - 0.1, S_ROCKET.z], [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    add(scene, new THREE.CylinderGeometry(0.07, 0.09, TABLE, 10), tm, [S_ROCKET.x + Math.cos(a) * 0.85, TABLE / 2, S_ROCKET.z + Math.sin(a) * 0.85]);
  }
  add(scene, new THREE.CircleGeometry(1.6, 40), std(0x4a4f5a, 0.9), [S_ROCKET.x, 0.01, S_ROCKET.z], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  const rocket = makeRocket({ cut: true });
  rocket.g.scale.setScalar(0.6);
  scene.add(rocket.g);
  const exhaust = makeExhaust(scene, 120, 0.14);
  const down = makeArrow(0xff7a1a);
  down.g.rotation.z = Math.PI;
  scene.add(down.g);
  const up = makeArrow(0x2fbf5f);
  scene.add(up.g);
  // balloon on the right
  const bal = makeBalloon(0xff4f9a, 0.42, 0);
  scene.add(bal.g);
  const puff = makeExhaust(scene, 40, 0.06);
  const set = (t, { h = 0, flame = 0, burn = 0, gas = 0, downK = 0, upK = 0, balK = 0, balT = 0 } = {}) => {
    const base = V(S_ROCKET.x, TABLE + h, S_ROCKET.z);
    rocket.g.position.copy(base);
    rocket.set(t, { flame, burn });
    exhaust.set(t, { from: base.clone(), dir: V(0, -1, 0), k: gas, len: TABLE + h + 0.2, spread: 1.6, rate: 2.2, grow: 2.5, smokeK: 0.2 });
    down.g.position.set(S_ROCKET.x + 1.25, base.y - 0.3, 0.3);
    down.g.scale.setScalar(0.4 + downK * 1.1);
    down.m.opacity = downK;
    up.g.position.set(S_ROCKET.x + 1.25, base.y + 4.0, 0.3);
    up.g.scale.setScalar(0.4 + upK * 1.1);
    up.m.opacity = upK;
    // balloon: sits on the right, then lets its air rush out downwards and zooms up
    const fly = Math.max(0, balT);
    const bx = 1.9 + 0.25 * Math.sin(fly * 9) * Math.min(1, fly), by = 3.4 + fly * fly * 2.6 + fly * 1.0;
    bal.g.position.set(bx, by, 0.4);
    bal.g.rotation.z = 0.25 * Math.sin(fly * 11) * Math.min(1, fly);
    bal.g.visible = balK > 0.01;
    bal.g.scale.setScalar(Math.max(0.01, balK) * (1 - 0.25 * Math.min(1, fly / 1.4)));
    puff.set(t, { from: V(bx, by, 0.4), dir: V(0, -1, 0), k: fly > 0 ? 1 : 0, len: 1.2, spread: 0.25, rate: 3, grow: 1.5, smokeK: 1 });
    puff.mesh.material.color.setHex(0xffffff);
  };
  set(0);
  return { ...st, rocket, set, nozzleAt: () => rocket.g.localToWorld(V(0, 0, 0)), tankAt: () => rocket.g.localToWorld(V(0, 4.5, 0)), noseAt: () => rocket.g.localToWorld(V(0, 10.6, 0)) };
}

// ------------------------------------------------------------- space
function spaceScene() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x03061a);
  const s1 = makeStars(1400, 300, 113);
  const s2 = makeStars(1400, 300, 213);
  s2.rotation.x = Math.PI;
  scene.add(s1, s2);
  scene.add(new THREE.AmbientLight(0x8a9aca, 1.1));
  scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x203050, 0.9));
  const sun = new THREE.DirectionalLight(0xfff4e0, 2.6);
  sun.position.set(-10, 14, 20);
  scene.add(sun);
  return { scene, stars: [s1, s2] };
}

export const EARTH_R = 3.0, ORBIT_R = 4.3;
export function buildOrbit() {
  const sp = spaceScene();
  const { scene } = sp;
  const earth = add(scene, new THREE.SphereGeometry(EARTH_R, 64, 40), new THREE.MeshStandardMaterial({ map: earthTex(), roughness: 0.8 }), [0, 0, 0], [-0.45, -1.9, 0], [1, 1, 1], false);
  add(scene, new THREE.SphereGeometry(EARTH_R * 1.05, 48, 32), new THREE.MeshBasicMaterial({ color: 0x6ab8ff, transparent: true, opacity: 0.18, side: THREE.BackSide, depthWrite: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const ringM = new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true, opacity: 0.25, depthWrite: false });
  add(scene, new THREE.TorusGeometry(ORBIT_R, 0.025, 8, 160), ringM, [0, 0, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  const rocket = makeRocket();
  rocket.lower.visible = false;
  rocket.g.scale.setScalar(0.09);
  scene.add(rocket.g);
  const trail = Array.from({ length: 14 }, (_, i) => {
    const s = glow(0x9ad8ff, 0.35 - i * 0.018, 0);
    scene.add(s);
    return s;
  });
  const pos = (a) => V(Math.cos(a) * ORBIT_R, 0, -Math.sin(a) * ORBIT_R);
  const set = (t, { a = 0, ring = 0.25, trailK = 0, spin = 0 } = {}) => {
    earth.rotation.y = -1.9 + spin;
    ringM.opacity = ring;
    const p = pos(a), tan = pos(a + 0.01).sub(p).normalize();
    rocket.g.position.copy(p);
    rocket.g.quaternion.setFromUnitVectors(V(0, 1, 0), tan);
    rocket.set(t, { flame2: 0.5 + 0.1 * Math.sin(t * 20) });
    trail.forEach((s, i) => {
      s.position.copy(pos(a - 0.06 * (i + 1)));
      s.material.opacity = trailK * (1 - i / trail.length) * 0.8;
    });
    sp.stars.forEach((s) => (s.material.uniforms.uTime.value = t));
  };
  set(0);
  return { scene, rocket, set, at: () => rocket.g.position.clone() };
}

export function buildStaging() {
  const sp = spaceScene();
  const { scene } = sp;
  // a big curved Earth far below
  add(scene, new THREE.SphereGeometry(60, 96, 64), new THREE.MeshStandardMaterial({ map: earthTex(), roughness: 0.85 }), [0, -66, -10], [0.4, 2.2, 0.2], [1, 1, 1], false);
  add(scene, new THREE.SphereGeometry(62, 96, 64), new THREE.MeshBasicMaterial({ color: 0x6ab8ff, transparent: true, opacity: 0.25, side: THREE.BackSide, depthWrite: false }), [0, -66, -10], [0, 0, 0], [1, 1, 1], false);
  const rocket = makeRocket();
  rocket.g.scale.setScalar(0.5);
  scene.add(rocket.g);
  const set = (t, { y = 0, flame = 0, flame2 = 0, sep = 0, tumble = 0 } = {}) => {
    rocket.g.position.set(0, y, 0);
    rocket.set(t, { flame, flame2, sep, tumble });
    sp.stars.forEach((s) => (s.material.uniforms.uTime.value = t));
  };
  set(0);
  return { scene, rocket, set, lowerAt: () => rocket.lower.localToWorld(V(0, 3, 0)), upperAt: () => rocket.upper.localToWorld(V(0, 7.5, 0)) };
}
