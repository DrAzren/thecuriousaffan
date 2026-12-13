// Episode 128 sets:
//  - the farm: a sunny meadow with a wooden fence, a red barn, trees, hills
//    and clouds, Affan by the fence and a cute low-poly cow behind it that
//    keeps chewing (its lower jaw goes side to side), with a pile of grass;
//  - the x-ray cow: the same cow seen from the side on a blue x-ray screen,
//    its body see-through, with the food pipe and the four stomach chambers
//    in four colours (1 big green, 2 orange, 3 blue, 4 purple); a green ball
//    of grass goes down into chamber 1, turns soft, then comes back up to the
//    mouth to be chewed again;
//  - the Episode 038 kitchen (Mama, onion, knife hidden) with a plate of nasi
//    and a spoon in front of Affan on his stool, for the tip;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { rng } from '../../shared/core.js';
import { add, glow, makeTree } from '../../shared/props.js';
import { std, gradientSky, makeStage } from '../../shared/epkit.js';
import { makeAffan } from '../../shared/affan.js';
import { buildKitchen, ISLAND_TOP, AFF_POS } from '../038-bawang-menangis/worlds.js';

export { AFF_POS, ISLAND_TOP };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));

// ------------------------------------------------------------- the cow
// stands on the ground at the origin, facing +z; about 2.1 tall, 2.6 long.
// xray: see-through body, with the food pipe and the four stomach chambers.
export const CHAMBER_COL = [0x4fcf4a, 0xff9a2a, 0x2f9bff, 0xa05aff];
export function makeCow({ xray = false } = {}) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const op = (m) => {
    if (!xray) return m;
    m.transparent = true;
    m.opacity = 0.32;
    m.depthWrite = false;
    m.color.lerp(new THREE.Color(0xdff0ff), 0.6);
    m.emissive = new THREE.Color(0x8ac8ff);
    m.emissiveIntensity = 0.45;
    return m;
  };
  const white = op(std(0xfaf5ec, 0.6));
  const patch = op(std(0x7a4a2a, 0.6));
  const pink = op(std(0xffa8b8, 0.5));
  const dark = op(std(0x3a2a22, 0.6));
  const horn = op(std(0xfff0c8, 0.4));
  const parts = [];
  const A = (parent, geo, mat, pos, rot, sc) => {
    const m = add(parent, geo, mat, pos, rot, sc, !xray);
    if (xray) m.renderOrder = 10;
    parts.push(m);
    return m;
  };
  // body
  A(body, new THREE.CapsuleGeometry(0.58, 1.3, 10, 24), white, [0, 1.25, 0], [Math.PI / 2, 0, 0], [1, 1, 0.95]);
  if (!xray) {
    const R = rng(128);
    for (let i = 0; i < 7; i++) {
      const a = R() * Math.PI * 2, z = (R() - 0.5) * 1.6;
      A(body, new THREE.SphereGeometry(0.28 + R() * 0.12, 16, 12), patch, [Math.cos(a) * 0.5, 1.25 + Math.sin(a) * 0.5, z], [0, 0, 0], [Math.abs(Math.cos(a)) * 0.4 + 0.25, Math.abs(Math.sin(a)) * 0.4 + 0.25, 1.1]);
    }
  }
  // legs and hooves
  for (const [x, z] of [[-0.3, 0.62], [0.3, 0.62], [-0.3, -0.62], [0.3, -0.62]]) {
    A(body, new THREE.CylinderGeometry(0.13, 0.12, 0.85, 12), white, [x, 0.5, z]);
    A(body, new THREE.CylinderGeometry(0.14, 0.15, 0.14, 12), dark, [x, 0.07, z]);
  }
  A(body, new THREE.SphereGeometry(0.17, 14, 10), pink, [0, 0.72, -0.45], [0, 0, 0], [1, 0.7, 1.1]);
  // tail
  const tail = new THREE.Group();
  tail.position.set(0, 1.6, -1.12);
  body.add(tail);
  A(tail, new THREE.CylinderGeometry(0.03, 0.03, 0.8, 6), white, [0, -0.4, -0.05], [0.12, 0, 0]);
  A(tail, new THREE.SphereGeometry(0.08, 10, 8), patch, [0, -0.82, -0.1], [0, 0, 0], [1, 1.6, 1]);
  // head
  const head = new THREE.Group();
  head.position.set(0, 1.62, 1.05);
  body.add(head);
  A(head, new THREE.SphereGeometry(0.42, 24, 18), white, [0, 0.08, 0.15], [0, 0, 0], [1, 1.05, 1.1]);
  A(head, new THREE.SphereGeometry(0.2, 14, 10), patch, [-0.22, 0.25, 0.25], [0, 0, 0], [1, 1, 0.8]);
  // muzzle (upper jaw) and the chewing lower jaw
  A(head, new THREE.SphereGeometry(0.3, 22, 16), pink, [0, -0.13, 0.48], [0, 0, 0], [1.1, 0.72, 0.85]);
  for (const s of [-1, 1]) A(head, new THREE.SphereGeometry(0.045, 10, 8), dark, [s * 0.1, -0.1, 0.73], [0, 0, 0], [1, 1.3, 0.6]);
  const jaw = new THREE.Group();
  jaw.position.set(0, -0.25, 0.3);
  head.add(jaw);
  A(jaw, new THREE.SphereGeometry(0.24, 20, 14), pink, [0, -0.04, 0.2], [0, 0, 0], [1.05, 0.55, 0.95]);
  // eyes
  for (const s of [-1, 1]) {
    A(head, new THREE.SphereGeometry(0.1, 14, 10), op(std(0xffffff, 0.3)), [s * 0.22, 0.2, 0.46], [0, 0, 0], [1, 1.1, 0.6]);
    A(head, new THREE.SphereGeometry(0.06, 12, 8), op(std(0x14100c, 0.3)), [s * 0.23, 0.2, 0.52], [0, 0, 0], [1, 1.1, 0.6]);
    A(head, new THREE.SphereGeometry(0.02, 8, 6), op(std(0xffffff, 0.2, { emissive: 0xffffff, emissiveIntensity: 0.6 })), [s * 0.21, 0.23, 0.56], [0, 0, 0], [1, 1, 1]);
  }
  // ears and horns
  const ears = [-1, 1].map((s) => {
    const e = new THREE.Group();
    e.position.set(s * 0.4, 0.2, 0.05);
    head.add(e);
    A(e, new THREE.SphereGeometry(0.16, 14, 10), white, [s * 0.14, 0, 0], [0, 0, s * 0.3], [1.3, 0.55, 0.35]);
    A(e, new THREE.SphereGeometry(0.1, 12, 8), pink, [s * 0.16, 0, 0.03], [0, 0, s * 0.3], [1.2, 0.45, 0.3]);
    e.userData.s = s;
    return e;
  });
  for (const s of [-1, 1]) A(head, new THREE.ConeGeometry(0.06, 0.2, 10), horn, [s * 0.2, 0.48, 0.05], [0, 0, -s * 0.5]);
  A(head, new THREE.SphereGeometry(0.1, 10, 8), patch, [0, 0.5, 0.12], [0, 0, 0], [1.4, 0.5, 1]);
  // collar and bell
  A(body, new THREE.TorusGeometry(0.42, 0.04, 8, 24), op(std(0xff4d5e, 0.5)), [0, 1.42, 0.92], [Math.PI / 2 - 0.5, 0, 0]);
  A(body, new THREE.SphereGeometry(0.09, 14, 10), op(std(0xffcf33, 0.3, { metalness: 0.4 })), [0, 1.0, 1.2]);

  // insides for the x-ray
  const insides = new THREE.Group();
  body.add(insides);
  const chambers = [];
  let pipe = null, curve = null;
  if (xray) {
    const C = [
      { p: V(0, 1.28, -0.38), s: V(0.36, 0.4, 0.6) },
      { p: V(0, 1.42, 0.42), s: V(0.21, 0.21, 0.21) },
      { p: V(0.04, 1.0, 0.52), s: V(0.2, 0.2, 0.2) },
      { p: V(0.08, 0.92, 0.0), s: V(0.17, 0.14, 0.34) },
    ];
    C.forEach((c, i) => {
      const m = std(CHAMBER_COL[i], 0.4, { emissive: CHAMBER_COL[i], emissiveIntensity: 0.25 });
      const mesh = add(insides, new THREE.SphereGeometry(1, 32, 20), m, [c.p.x, c.p.y, c.p.z], [0, 0, 0], [c.s.x, c.s.y, c.s.z], false);
      mesh.renderOrder = 2;
      chambers.push({ mesh, m, p: c.p.clone(), s: c.s.clone() });
    });
    // little pipes joining the chambers, and the gut leaving chamber 4
    const tubeM = std(0xff9ab0, 0.5);
    const tube = (pts, r) => add(insides, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, r, 8), tubeM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    tube([V(0, 1.4, 0.3), V(0, 1.2, 0.5), V(0.04, 1.05, 0.5)], 0.05);
    tube([V(0.04, 0.95, 0.45), V(0.08, 0.88, 0.3), V(0.08, 0.9, 0.15)], 0.05);
    tube([V(0.08, 0.92, -0.3), V(0.1, 0.82, -0.6), V(0.05, 0.95, -0.9)], 0.05);
    // the food pipe: mouth -> neck -> top of chamber 1
    curve = new THREE.CatmullRomCurve3([V(0, 1.38, 1.75), V(0, 1.5, 1.42), V(0, 1.6, 1.05), V(0, 1.62, 0.6), V(0, 1.6, 0.15), V(0, 1.45, -0.2)]);
    pipe = add(insides, new THREE.TubeGeometry(curve, 60, 0.07, 10), std(0xff7a9a, 0.4, { emissive: 0xff4a7a, emissiveIntensity: 0.2 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    pipe.renderOrder = 3;
  }
  const set = (t, { chew = 1, speed = 7, head: hd = 0 } = {}) => {
    const c = Math.sin(t * speed);
    jaw.rotation.set(0.1 + 0.1 * chew * (0.5 + 0.5 * Math.sin(t * speed * 2)), 0.22 * chew * c, 0);
    jaw.position.x = 0.05 * chew * c;
    head.rotation.set(0.1 * hd + 0.03 * chew * Math.sin(t * speed * 2), 0.04 * Math.sin(t * 0.7), 0.04 * chew * c);
    tail.rotation.z = 0.25 * Math.sin(t * 1.8);
    ears.forEach((e) => (e.rotation.z = e.userData.s * (0.15 + 0.12 * Math.max(0, Math.sin(t * 2.3 + e.userData.s)))));
  };
  set(0);
  const mouth = () => head.localToWorld(V(0, -0.2, 0.75));
  return { root, body, head, jaw, set, chambers, pipe, curve, insides, mouth, parts };
}

// ------------------------------------------------------------- farm
export const A_FARM = V(0.9, 0, 2.2);
export const COW_AT = V(-1.5, 0, -0.6);
function fence(scene, x0, x1, z) {
  const wood = std(0xc8925a, 0.8);
  for (let x = x0; x <= x1 + 0.01; x += 1.5) add(scene, new THREE.BoxGeometry(0.14, 1.2, 0.14), wood, [x, 0.6, z]);
  for (const y of [0.45, 0.9]) add(scene, new THREE.BoxGeometry(x1 - x0 + 0.4, 0.1, 0.06), wood, [(x0 + x1) / 2, y, z + 0.08]);
}
function cloud(scene, x, y, z, s) {
  const m = std(0xffffff, 0.9, { emissive: 0xffffff, emissiveIntensity: 0.2 });
  for (const [dx, dy, r] of [[0, 0, 1], [1.1, -0.2, 0.75], [-1.1, -0.25, 0.7], [0.5, 0.5, 0.7]]) add(scene, new THREE.SphereGeometry(r * s, 18, 12), m, [x + dx * s, y + dy * s, z], [0, 0, 0], [1, 0.8, 0.8], false);
}
export function buildFarm128() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x5aa8ec, 0xeaf6ff, -0.2, 0.6);
  scene.add(sky);
  scene.fog = new THREE.Fog(0xcfe8f4, 30, 90);
  scene.add(new THREE.HemisphereLight(0xf4fbff, 0x5a7a3a, 1.35));
  const key = new THREE.DirectionalLight(0xfff2dc, 2.2);
  key.position.set(6, 12, 9);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 50 });
  key.shadow.bias = -0.0005;
  scene.add(key);
  const R = rng(1281);
  const ground = add(scene, new THREE.CircleGeometry(120, 64), std(0x7ccc5a, 0.95), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  ground.receiveShadow = true;
  // grass tufts
  const tuft = new THREE.InstancedMesh(new THREE.ConeGeometry(0.06, 0.28, 5), std(0x5aae3a, 0.9), 500);
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < 500; i++) {
    m4.makeTranslation((R() - 0.5) * 24, 0.12, 4 - R() * 16);
    tuft.setMatrixAt(i, m4);
  }
  scene.add(tuft);
  // little flowers
  for (let i = 0; i < 40; i++) add(scene, new THREE.SphereGeometry(0.06, 8, 6), std([0xffffff, 0xffe04a, 0xff8ac0][i % 3], 0.6), [(R() - 0.5) * 20, 0.08, 4 - R() * 14], [0, 0, 0], [1, 0.6, 1], false);
  // rolling hills
  for (const [x, z, r, c] of [[-14, -30, 14, 0x6abf4a], [10, -34, 16, 0x5ab040], [30, -28, 12, 0x74c450], [-34, -24, 12, 0x5ab040]]) add(scene, new THREE.SphereGeometry(r, 32, 16), std(c, 0.95), [x, -r * 0.55, z], [0, 0, 0], [1.6, 1, 1], false);
  fence(scene, -7.5, 4.5, 0.6);
  // the red barn
  const barn = new THREE.Group();
  barn.position.set(-6.5, 0, -7.5);
  barn.rotation.y = 0.35;
  scene.add(barn);
  add(barn, new THREE.BoxGeometry(4.2, 3.2, 3.6), std(0xd8403a, 0.7), [0, 1.6, 0]);
  const roof = new THREE.Shape();
  roof.moveTo(-2.5, 0);
  roof.lineTo(0, 1.9);
  roof.lineTo(2.5, 0);
  roof.closePath();
  add(barn, new THREE.ExtrudeGeometry(roof, { depth: 4.0, bevelEnabled: false }), std(0x7a4a3a, 0.7), [0, 3.2, -2.0]);
  add(barn, new THREE.BoxGeometry(1.6, 2.0, 0.1), std(0xfaf0e0, 0.6), [0, 1.0, 1.82]);
  for (const s of [-1, 1]) add(barn, new THREE.BoxGeometry(0.1, 2.2, 0.12), std(0xd8403a, 0.6), [0, 1.0, 1.88], [0, 0, s * 0.62]);
  add(barn, new THREE.BoxGeometry(0.9, 0.9, 0.1), std(0xfaf0e0, 0.6), [0, 3.7, 1.82]);
  // trees
  for (const [x, z, s] of [[4.5, -6, 1.6], [7.5, -9, 2.0], [-11, -10, 2.2], [1.2, -12, 1.8], [10, -4, 1.5]]) {
    const tr = makeTree(R, { scale: s, toy: true, leaf: [0x3fa04a, 0x4ab050] });
    tr.position.set(x, 0, z);
    scene.add(tr);
  }
  cloud(scene, -6, 11, -26, 2.2);
  cloud(scene, 8, 13, -30, 2.6);
  cloud(scene, 18, 10, -24, 1.8);
  // the cow and her grass
  const cow = makeCow();
  cow.root.position.copy(COW_AT);
  cow.root.rotation.y = 0.55;
  scene.add(cow.root);
  const hay = new THREE.Group();
  hay.position.set(COW_AT.x + 0.9, 0, COW_AT.z + 1.2);
  scene.add(hay);
  for (let i = 0; i < 26; i++) add(hay, new THREE.ConeGeometry(0.05, 0.4 + R() * 0.2, 4), std([0x4ab83a, 0x6ac84a, 0x3a9a2a][i % 3], 0.8), [(R() - 0.5) * 0.6, 0.18, (R() - 0.5) * 0.4], [(R() - 0.5) * 0.8, 0, (R() - 0.5) * 0.8]);
  const aff = makeAffan();
  aff.root.scale.setScalar(0.55);
  aff.root.position.copy(A_FARM);
  scene.add(aff.root);
  const set = (t, { chew = 1 } = {}) => {
    cow.set(t, { chew });
    cow.root.updateMatrixWorld(true);
  };
  set(0);
  return { scene, sky, aff, cow, set };
}

// ------------------------------------------------------------- x-ray
export function buildXray128() {
  const st = makeStage({ top: 0x0e2350, bot: 0x2a5aa0, floor: null });
  const s = st.scene;
  // a soft grid like an x-ray screen
  const grid = new THREE.GridHelper(30, 30, 0xbfe0ff, 0xbfe0ff);
  grid.rotation.x = Math.PI / 2;
  grid.position.set(0, 1, -3);
  grid.material.transparent = true;
  grid.material.opacity = 0.25;
  s.add(grid);
  const cow = makeCow({ xray: true });
  cow.root.rotation.y = Math.PI / 2; // head to +x
  s.add(cow.root);
  // the grass ball
  const ball = new THREE.Group();
  s.add(ball);
  const ballM = std(0x3aa82a, 0.6, { emissive: 0x2a8a1a, emissiveIntensity: 0.35 });
  const ballMesh = add(ball, new THREE.IcosahedronGeometry(0.12, 1), ballM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  for (let i = 0; i < 6; i++) add(ball, new THREE.ConeGeometry(0.02, 0.14, 4), ballM, [Math.cos(i) * 0.08, Math.sin(i * 1.7) * 0.08, Math.sin(i) * 0.08], [i, i * 2, 0], [1, 1, 1], false);
  ball.renderOrder = 20;
  ball.traverse((o) => (o.renderOrder = 20));
  const halo = glow(0x9aff7a, 0.7, 0);
  s.add(halo);
  // little bubbles churning in chamber 1
  const churn = Array.from({ length: 10 }, (_, i) => {
    const g = glow(0xc8ff9a, 0.25, 0);
    g.userData.ph = i / 10;
    s.add(g);
    return g;
  });
  const soft = new THREE.Color(0x9ad87a), hard = new THREE.Color(0x3aa82a);
  // reveal 0..4 chambers shown; along -1 off else 0..1 position on the pipe
  // (1 = inside chamber 1); softK 0..1; lit chamber index to glow
  const set = (t, { reveal = 4, along = -1, softK = 0, lit = -1, chew = 0, pipeK = 1 } = {}) => {
    cow.set(t, { chew, speed: 8 });
    cow.root.updateMatrixWorld(true);
    cow.chambers.forEach((c, i) => {
      const k = clamp(reveal - i);
      c.mesh.visible = k > 0.01;
      const wob = i === 0 ? 1 + 0.04 * softK * Math.sin(t * 6) : 1;
      c.mesh.scale.set(c.s.x * k * wob, c.s.y * k / wob, c.s.z * k * wob);
      c.m.emissiveIntensity = 0.25 + (lit === i ? 0.45 + 0.15 * Math.sin(t * 6) : 0);
    });
    cow.pipe.visible = pipeK > 0.01;
    ball.visible = along >= 0;
    halo.material.opacity = along >= 0 ? 0.6 : 0;
    if (along >= 0) {
      let p;
      if (along <= 1) p = cow.body.localToWorld(cow.curve.getPointAt(clamp(along)));
      else p = cow.body.localToWorld(V(0, 1.28, -0.38));
      // once in chamber 1, it sinks into the middle
      if (along >= 1) p = cow.body.localToWorld(V(0.05, 1.25, -0.3).add(V(0, 0.03 * Math.sin(t * 3), 0.05 * Math.sin(t * 2))));
      ball.position.copy(p);
      ball.rotation.set(t * 1.5, t, 0);
      const sc = 1 + 0.35 * softK;
      ballMesh.scale.set(sc * (1 + 0.1 * softK * Math.sin(t * 7)), sc * (1 - 0.1 * softK * Math.sin(t * 7)), sc);
      ballM.color.copy(hard).lerp(soft, softK);
      halo.position.copy(p);
    }
    churn.forEach((g) => {
      const u = (t * 0.6 + g.userData.ph) % 1;
      const a = g.userData.ph * 6.28;
      g.position.copy(cow.body.localToWorld(V(0.2, 1.0 + u * 0.6, -0.38 + 0.35 * Math.cos(a + t))));
      g.material.opacity = 0.8 * softK * Math.sin(u * Math.PI);
    });
  };
  set(0);
  const chamberAt = (i) => cow.body.localToWorld(cow.chambers[i].p.clone());
  return { ...st, cow, set, chamberAt, ballAt: () => ball.position.clone() };
}

// ------------------------------------------------------------- kitchen (tip)
export const PLATE_AT = V(1.3, ISLAND_TOP, -0.62);
export function buildKitchen128() {
  const k = buildKitchen();
  for (const o of [k.onion, k.coldOnion, k.knife, k.shine, ...(k.pieces || []), ...(k.tears || [])]) if (o) o.visible = false;
  k.mama.root.visible = false;
  const s = k.scene;
  const rf = new THREE.DirectionalLight(0xfff2e6, 1.0);
  rf.position.set(-0.5, 3.0, -4.0);
  rf.target.position.set(1.75, 1.4, -0.35);
  s.add(rf, rf.target);
  const plate = new THREE.Group();
  plate.position.copy(PLATE_AT);
  s.add(plate);
  add(plate, new THREE.CylinderGeometry(0.26, 0.2, 0.04, 32), std(0xffffff, 0.3), [0, 0.02, 0]);
  add(plate, new THREE.SphereGeometry(0.13, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), std(0xfffaf0, 0.8), [-0.03, 0.04, 0], [0, 0, 0], [1, 0.7, 1]);
  add(plate, new THREE.SphereGeometry(0.05, 12, 8), std(0xffcf33, 0.5), [0.12, 0.06, 0.06], [0, 0, 0], [1, 0.5, 1]);
  add(plate, new THREE.SphereGeometry(0.035, 12, 8), std(0x4ab84a, 0.5), [0.1, 0.06, -0.08], [0, 0, 0], [1.6, 0.4, 0.8]);
  add(plate, new RoundedBoxGeometry(0.12, 0.05, 0.04, 2, 0.015), std(0xe84a3a, 0.5), [0.1, 0.07, -0.0]);
  // a glass of water
  add(s, new THREE.CylinderGeometry(0.07, 0.06, 0.22, 18), new THREE.MeshStandardMaterial({ color: 0x9fd8ff, roughness: 0.05, transparent: true, opacity: 0.5 }), [PLATE_AT.x - 0.4, ISLAND_TOP + 0.11, PLATE_AT.z - 0.1]);
  return { ...k };
}
