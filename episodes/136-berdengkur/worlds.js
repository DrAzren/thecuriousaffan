// Episode 136 sets:
//  - the Episode 043 bedroom at night (lamp on), with a bigger bed; Atuk
//    (Episode 118, songkok off) sleeps on his back under the star blanket and
//    snores, and can roll over to sleep on his side; Affan stands by the bed;
//  - the throat cut-away: Atuk's head seen from the side and cut in half, with
//    white hair and moustache and a closed eye; the airway runs from the nose
//    down the throat to the windpipe, the tongue sits in the mouth and the soft
//    palate hangs at the back; the throat muscles (red walls) go soft and sag,
//    the airway narrows and the soft palate flaps as the air goes past;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, makeStage } from '../../shared/epkit.js';
import { buildBedroom, BED, MATTRESS_Y } from '../043-kenapa-mimpi/worlds.js';
import { makeAtuk, ATUK } from '../118-rambut-putih/worlds.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));
const lerp = (a, b, k) => a + (b - a) * k;

// ------------------------------------------------------------- bedroom
export const A_BR = V(1.5, 0, -0.1); // Affan stands beside the bed
export const BED136 = V(0.0, 0, -0.22);
const ATUK_S = 0.74;
export function buildBedroom136() {
  const w = buildBedroom();
  w.setTime(0.5);
  w.outer.position.set(0, 0, 0);
  w.outer.rotation.set(0, 0, 0);
  w.inner.rotation.set(0, 0, 0);
  // a grown-up bed for Atuk, headboard against the back wall
  w.bed.position.copy(BED136);
  w.bed.rotation.y = -Math.PI / 2;
  w.bed.scale.set(1.3, 1, 1.3);
  // the blanket pulled up to his chest
  w.blanket.position.set(0.3, 1.15, 0);
  w.blanket.scale.set(0.62, 3.0, 0.98);
  // a big pillow
  w.bed.children.forEach((c) => {
    if (c.position.x < -1.2 && c.position.x > -1.4 && c.position.y > 1.0) c.scale.set(1, 1.8, 1.4);
  });
  // a soft warm light on the faces
  const fill = new THREE.DirectionalLight(0xffe6cc, 1.3);
  fill.position.set(4, 6, 9);
  w.scene.add(fill);
  // Atuk lying down (head towards the wall): roll (about the bed's length) > lie
  const roll = new THREE.Group();
  const lie = new THREE.Group();
  roll.add(lie);
  w.scene.add(roll);
  const atuk = makeAtuk();
  atuk.root.scale.setScalar(ATUK_S);
  lie.add(atuk.root);
  // no songkok or glasses in bed
  atuk.parts.glasses.visible = false;
  atuk.parts.eyes.forEach((e) => (e.iris.visible = false));
  atuk.parts.head.traverse((o) => {
    if (o.isMesh && o.material && o.material.color) {
      const c = o.material.color.getHex();
      if (c === ATUK.songkok || c === 0x34343e) o.visible = false;
    }
  });
  const atukHead = () => atuk.parts.head.getWorldPosition(V());
  const mouth = () => atuk.parts.mouth.getWorldPosition(V());
  // side 0 = on his back, 1 = on his side facing +x
  const setAtuk = (t, { side = 0, snore = 0 } = {}) => {
    const breathe = Math.sin(t * 2.2);
    roll.position.set(BED136.x, MATTRESS_Y + lerp(0.3, 0.42, side), BED136.z + 0.6);
    roll.rotation.set(0, 0, (-Math.PI / 2) * side);
    lie.rotation.set(-Math.PI / 2, 0, 0);
    atuk.pose({
      yaw: 0, blink: 1, smile: 0.3, talk: snore * (0.45 + 0.35 * Math.max(0, Math.sin(t * 9))),
      headPitch: lerp(0.8, 0.15, side), headYaw: 0, headRoll: 0,
      armL: { reach: [0.6, 0.2, 0.2] }, armR: { reach: [-0.6, 0.2, 0.2] },
      legL: { x: -0.5 * side, knee: 0.9 * side }, legR: { x: -0.35 * side, knee: 0.7 * side },
    });
    atuk.parts.torso.scale.set(1, 1, 1 + 0.04 * breathe);
    w.blanket.scale.y = lerp(3.0, 3.4, side) + 0.06 * breathe;
    roll.updateMatrixWorld(true);
  };
  setAtuk(0);
  return { ...w, atuk, setAtuk, atukHead, mouth };
}

// ------------------------------------------------------------- throat cut-away
// 2D profile (facing +x) of Atuk's head and neck, extruded; front cap = the cut.
function headShape() {
  const s = new THREE.Shape();
  s.moveTo(-1.0, -7.4);
  s.lineTo(-1.05, -2.2);
  s.bezierCurveTo(-1.1, -1.6, -2.1, -1.2, -2.2, 0.2);
  s.bezierCurveTo(-2.3, 1.8, -1.0, 2.7, 0.2, 2.6);
  s.bezierCurveTo(1.2, 2.5, 1.7, 1.8, 1.75, 1.0);
  s.bezierCurveTo(1.78, 0.75, 1.62, 0.65, 1.68, 0.5);
  s.lineTo(2.25, -0.22);
  s.bezierCurveTo(2.32, -0.38, 2.05, -0.45, 1.82, -0.42);
  s.bezierCurveTo(1.92, -0.58, 1.94, -0.72, 1.86, -0.8);
  s.lineTo(1.76, -0.86);
  s.bezierCurveTo(1.92, -0.95, 1.92, -1.1, 1.8, -1.16);
  s.bezierCurveTo(1.62, -1.26, 1.86, -1.62, 1.6, -1.86);
  s.bezierCurveTo(1.2, -2.05, 0.72, -1.95, 0.56, -2.1);
  s.lineTo(0.6, -7.4);
  s.closePath();
  return s;
}
// a flat ribbon along a centreline with a half-width per point; update() moves it
function makeRibbon(pts, mat, z, segs = 80) {
  const curve = new THREE.CatmullRomCurve3(pts.map(([x, y]) => V(x, y, 0)));
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array((segs + 1) * 2 * 3);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const idx = [];
  for (let i = 0; i < segs; i++) {
    const a = i * 2;
    idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  geo.setIndex(idx);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.z = z;
  const update = (wFn) => {
    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const p = curve.getPointAt(u);
      const tg = curve.getTangentAt(u);
      const n = V(-tg.y, tg.x, 0);
      const w = wFn(u);
      pos.set([p.x + n.x * w, p.y + n.y * w, 0, p.x - n.x * w, p.y - n.y * w, 0], i * 6);
    }
    geo.attributes.position.needsUpdate = true;
    geo.computeBoundingSphere();
  };
  return { mesh, curve, update };
}

export const D = 1.2; // extrusion depth: the cut face is at z = D
const AIR = [[1.98, -0.36], [1.45, -0.2], [0.7, -0.14], [0.05, -0.26], [-0.42, -0.62], [-0.58, -1.25], [-0.58, -2.0], [-0.54, -3.0], [-0.5, -4.5], [-0.48, -7.3]];
// the throat part of the airway (u along the curve)
const TH0 = 0.25, TH1 = 0.47;
export function buildThroat() {
  const st = makeStage({ top: 0x2a3a8a, bot: 0x8a7ae0, floor: null });
  const { scene } = st;
  const root = new THREE.Group();
  scene.add(root);
  const shape = headShape();
  const tissue = std(0xf6b0a0, 0.75, { emissive: 0x3a1010, emissiveIntensity: 0.15 });
  const skin = std(0xe8a57c, 0.55, { emissive: 0x3a1608, emissiveIntensity: 0.18 });
  add(root, new THREE.ExtrudeGeometry(shape, { depth: D, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 3, curveSegments: 48 }), [tissue, skin], [0, 0, 0]);
  // white hair along the crown and the back of the head
  const outline = shape.getSpacedPoints(400);
  const hairPts = [];
  const N = outline.length - 1;
  for (let i = 0; i < N; i++) {
    const p = outline[i];
    const inHair = (p.y > 1.35 && p.x < 1.45) || (p.x < -1.35 && p.y > -0.9);
    if (!inHair) continue;
    const q = outline[(i + 1) % N], r = outline[(i - 1 + N) % N];
    const tg = V(q.x - r.x, q.y - r.y, 0).normalize();
    hairPts.push({ p, n: V(tg.y, -tg.x, 0) });
  }
  const hs = new THREE.Shape();
  hairPts.forEach(({ p, n }, i) => (i ? hs.lineTo(p.x + n.x * 0.26, p.y + n.y * 0.26) : hs.moveTo(p.x + n.x * 0.26, p.y + n.y * 0.26)));
  for (let i = hairPts.length - 1; i >= 0; i--) hs.lineTo(hairPts[i].p.x - hairPts[i].n.x * 0.1, hairPts[i].p.y - hairPts[i].n.y * 0.1);
  const hairM = std(0xf4f4f0, 0.8, { emissive: 0x303030, emissiveIntensity: 0.3 });
  add(root, new THREE.ExtrudeGeometry(hs, { depth: D + 0.2, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 2 }), hairM, [0, 0, -0.1]);
  // brain area (soft) and the closed sleeping eye with a white brow
  add(root, new THREE.CircleGeometry(1, 40), std(0xffc8c0, 0.8), [-0.35, 1.15, D + 0.07], [0, 0, 0], [1.45, 1.0, 1], false);
  const lineM = std(0x5a2a20, 0.5);
  add(root, new THREE.TorusGeometry(0.2, 0.035, 8, 20, Math.PI), lineM, [1.3, 0.62, D + 0.09], [0, 0, Math.PI], [1, 0.7, 1], false);
  for (const a of [-0.5, 0, 0.5]) add(root, new THREE.CapsuleGeometry(0.018, 0.08, 3, 6), lineM, [1.3 + Math.sin(a) * 0.2, 0.62 - Math.cos(a) * 0.14 - 0.04, D + 0.09], [0, 0, a], [1, 1, 1], false);
  add(root, new THREE.CapsuleGeometry(0.06, 0.32, 4, 10), hairM, [1.3, 0.98, D + 0.09], [0, 0, Math.PI / 2 - 0.15], [1, 1, 1], false);
  // white moustache under the nose
  add(root, new THREE.SphereGeometry(1, 20, 14), hairM, [1.9, -0.55, D * 0.5], [0, 0, -0.25], [0.24, 0.1, D * 0.55]);
  // teeth and the hard palate
  const toothM = std(0xffffff, 0.4);
  add(root, new THREE.BoxGeometry(0.14, 0.2, 0.02), toothM, [1.66, -0.72, D + 0.08], [0, 0, 0], [1, 1, 1], false);
  add(root, new THREE.BoxGeometry(0.14, 0.18, 0.02), toothM, [1.64, -1.02, D + 0.08], [0, 0, 0], [1, 1, 1], false);
  add(root, new THREE.BoxGeometry(1.5, 0.08, 0.02), std(0xfff2e8, 0.6), [0.9, -0.44, D + 0.085], [0, 0, 0.02], [1, 1, 1], false);
  // airway: red throat wall under a pale air channel
  const wallM = new THREE.MeshBasicMaterial({ color: 0xd8424f, side: THREE.DoubleSide });
  const WALL0 = new THREE.Color(0xd8424f), WALL1 = new THREE.Color(0xff2a3a);
  const airM = new THREE.MeshBasicMaterial({ color: 0xe6f6ff, side: THREE.DoubleSide });
  const mucM = new THREE.MeshBasicMaterial({ color: 0xf2a0a0, side: THREE.DoubleSide });
  const muc = makeRibbon(AIR, mucM, D + 0.1);
  const wall = makeRibbon(AIR, wallM, D + 0.11);
  const air = makeRibbon(AIR, airM, D + 0.12);
  root.add(muc.mesh, wall.mesh, air.mesh);
  const base = (u) => (u < 0.04 ? lerp(0.07, 0.12, u / 0.04) : u < 0.21 ? 0.15 : lerp(0.15, 0.22, clamp((u - 0.21) / 0.06)));
  const inThroat = (u) => clamp((u - TH0) / 0.045) * clamp((TH1 - u) / 0.045);
  // tongue (moves back as the muscles relax)
  const tg = new THREE.Shape();
  tg.moveTo(1.52, -0.98);
  tg.bezierCurveTo(1.45, -0.7, 1.0, -0.55, 0.45, -0.58);
  tg.bezierCurveTo(-0.05, -0.6, -0.28, -0.85, -0.3, -1.2);
  tg.bezierCurveTo(-0.32, -1.5, -0.2, -1.75, 0.2, -1.8);
  tg.bezierCurveTo(0.8, -1.82, 1.3, -1.5, 1.52, -0.98);
  const tongue = add(root, new THREE.ShapeGeometry(tg, 32), std(0xff6b7a, 0.5, { emissive: 0x5a0a18, emissiveIntensity: 0.2 }), [0, 0, D + 0.13], [0, 0, 0], [1, 1, 1], false);
  // soft palate + uvula, hinged at the back of the hard palate
  const flap = new THREE.Group();
  flap.position.set(0.18, -0.44, D + 0.14);
  root.add(flap);
  const flapM = std(0xff8f9a, 0.5, { emissive: 0x5a0a18, emissiveIntensity: 0.25 });
  const fl = new THREE.Shape();
  fl.moveTo(0.05, 0.05);
  fl.bezierCurveTo(-0.15, 0.06, -0.45, -0.05, -0.55, -0.28);
  fl.bezierCurveTo(-0.6, -0.42, -0.48, -0.46, -0.42, -0.36);
  fl.bezierCurveTo(-0.3, -0.2, -0.1, -0.1, 0.05, -0.1);
  add(flap, new THREE.ShapeGeometry(fl, 24), flapM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // air bits flowing through
  const bitM = new THREE.MeshBasicMaterial({ color: 0x6ac8ff });
  const bits = Array.from({ length: 20 }, () => add(root, new THREE.CircleGeometry(0.055, 14), bitM, [0, 0, D + 0.15], [0, 0, 0], [1, 1, 1], false));
  const throatGlow = glow(0xff5a6a, 2.2, 0);
  throatGlow.position.set(-0.55, -1.25, D + 0.3);
  root.add(throatGlow);
  // narrow 0..1: the throat closes in; soft 0..1: walls sag and glow;
  // flutter 0..1: the soft palate flaps; flow: air bits on/off
  const set = (t, { narrow = 0, soft = 0, flutter = 0, flow = 1, glowK = 0 } = {}) => {
    const sag = (u) => 0.025 * soft * Math.sin(t * 2.5 + u * 30);
    const close = (u) => inThroat(u) * (0.12 * soft + 0.78 * narrow) * (1 + 0.12 * flutter * Math.sin(t * 70 + u * 40));
    const aw = (u) => Math.max(0.015, base(u) * (1 - close(u)) + sag(u) * inThroat(u));
    air.update(aw);
    wall.update((u) => aw(u) + 0.03 + 0.16 * inThroat(u) * (0.6 + 0.4 * soft));
    muc.update((u) => aw(u) + 0.07 + 0.1 * inThroat(u) * (0.6 + 0.4 * soft));
    wall.mesh.visible = true;
    wallM.color.copy(WALL0).lerp(WALL1, glowK * (0.6 + 0.4 * Math.sin(t * 6)));
    tongue.position.x = -0.1 * narrow - 0.04 * soft;
    tongue.position.y = -0.03 * soft;
    flap.rotation.z = 0.45 + 0.1 * soft + 0.1 * narrow + flutter * 0.28 * Math.sin(t * 62);
    flap.position.x = 0.18;
    bits.forEach((b, i) => {
      const u = (t * 0.11 + i / bits.length) % 1;
      const p = air.curve.getPointAt(u);
      const wob = inThroat(u) * flutter * 0.03 * Math.sin(t * 60 + i);
      b.position.set(p.x + wob, p.y, D + 0.15);
      const sq = 1 - 0.5 * inThroat(u) * narrow;
      b.scale.set(sq, 1, 1);
      b.visible = flow > 0 && u > 0.01 && u < 0.98;
    });
    throatGlow.material.opacity = 0.6 * glowK;
  };
  set(0);
  const P = (x, y) => root.localToWorld(V(x, y, D + 0.15));
  return { scene, root, set, throat: () => P(-0.58, -1.3), flapTip: () => flap.localToWorld(V(-0.5, -0.4, 0)), nose: () => P(2.2, -0.3), mouth: () => P(1.85, -0.85), airTop: () => P(0.7, -0.14) };
}
