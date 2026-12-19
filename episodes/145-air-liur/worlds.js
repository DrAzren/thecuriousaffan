// Episode 145 sets:
//  - the Episode 038 kitchen (onion, knife and tears hidden) with Mama behind
//    the island holding a plate of hot fried chicken (ayam goreng); its smell
//    drifts to Affan's nose and a drop of drool (air liur) hangs at the
//    corner of his mouth; a drumstick for Affan to chew for the tip; a clear
//    1-litre bottle on the island that fills with saliva-blue water;
//  - the head cut-away: a big cartoon head in profile (facing right), cut
//    open to show the eye, the nose, a smiling pink brain, the mouth with
//    teeth and tongue, and three yellow salivary glands (kelenjar air liur)
//    with little ducts into the mouth; yellow nerves carry glowing messages
//    from the eye and nose to the brain and from the brain to the glands;
//    saliva drops come out of the ducts and pool on the tongue; a bite of
//    chicken in the mouth gets wet, softens and breaks into small bits;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { add, glow } from '../../shared/props.js';
import { std, makeStage, canvasTex } from '../../shared/epkit.js';
import { buildKitchen, ISLAND_TOP } from '../038-bawang-menangis/worlds.js';

export { ISLAND_TOP };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => 1 - Math.pow(1 - clamp(x), 3);
const lerp = (a, b, k) => a + (b - a) * k;

// ------------------------------------------------------------- props
// a fried chicken drumstick, about 0.3 long along +x (bone end at +x)
export function makeDrumstick(seed = 1) {
  const g = new THREE.Group();
  const geo = new THREE.SphereGeometry(0.1, 28, 20);
  const p = geo.attributes.position;
  const R = rng(seed * 31 + 7);
  const ph = [R() * 6, R() * 6, R() * 6];
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const n = 1 + 0.07 * Math.sin(x * 90 + ph[0]) * Math.sin(y * 80 + ph[1]) + 0.05 * Math.sin(z * 110 + ph[2]);
    // thicker at the meat end (-x), tapering to the bone
    const taperK = 1 - 0.35 * clamp((x + 0.1) / 0.2);
    p.setXYZ(i, x * 1.45 * n, y * n * taperK, z * n * taperK);
  }
  geo.computeVertexNormals();
  add(g, geo, std(0xd0802a, 0.75, { emissive: 0x5a2a00, emissiveIntensity: 0.15 }), [0, 0, 0]);
  const crumbM = std(0xe8a040, 0.9, { flatShading: true });
  for (let i = 0; i < 14; i++) {
    const a = R() * Math.PI * 2, xx = -0.11 + R() * 0.17;
    const rr = 0.095 * (1 - 0.3 * clamp((xx + 0.1) / 0.2));
    add(g, new THREE.IcosahedronGeometry(0.016 + R() * 0.012, 0), crumbM, [xx, Math.cos(a) * rr, Math.sin(a) * rr], [R(), R(), R()], [1, 1, 1], false);
  }
  const bone = std(0xfff6e6, 0.5);
  add(g, new THREE.CylinderGeometry(0.022, 0.026, 0.13, 12), bone, [0.18, 0, 0], [0, 0, Math.PI / 2]);
  add(g, new THREE.SphereGeometry(0.03, 12, 10), bone, [0.25, 0.018, 0]);
  add(g, new THREE.SphereGeometry(0.03, 12, 10), bone, [0.25, -0.018, 0]);
  return g;
}

function makePlate() {
  const g = new THREE.Group();
  add(g, new THREE.CylinderGeometry(0.26, 0.19, 0.035, 36), std(0xffffff, 0.3), [0, 0, 0]);
  add(g, new THREE.TorusGeometry(0.24, 0.014, 6, 36), std(0x3fa2ff, 0.4), [0, 0.02, 0], [Math.PI / 2, 0, 0]);
  // lettuce under the chicken
  for (let i = 0; i < 3; i++) add(g, new THREE.SphereGeometry(0.08, 14, 8), std(0x6ac84a, 0.6), [-0.12 + i * 0.12, 0.02, -0.08], [0, 0, 0], [1.3, 0.25, 0.9], false);
  [[-0.06, 0.06, 0.03, 0.3], [0.07, 0.07, -0.02, -0.4], [0.0, 0.1, -0.08, 1.4]].forEach(([x, y, z, ry], i) => {
    const d = makeDrumstick(i + 2);
    d.position.set(x, y, z);
    d.rotation.set(0, ry, 0.15);
    g.add(d);
  });
  return g;
}

function bottleTex() {
  return canvasTex(512, 160, (g, w, h) => {
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#2f9bff';
    g.fillRect(0, 0, w, 18);
    g.fillRect(0, h - 18, w, 18);
    g.fillStyle = '#1c2752';
    g.font = '800 86px "Baloo 2", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('1 LITER', w / 2, h / 2 + 6);
  });
}

// ------------------------------------------------------------- kitchen
export const A_KT = V(1.3, 0, 0.15);
export const BOTTLE_AT = V(0.4, ISLAND_TOP, -0.5);
const BOT_H = 0.62, BOT_R = 0.13;
export function buildKitchen145() {
  const k = buildKitchen();
  for (const o of [k.onion, k.coldOnion, k.knife, k.shine, ...(k.pieces || []), ...(k.tears || [])]) if (o) o.visible = false;
  k.aff.root.scale.setScalar(0.6);
  const s = k.scene;
  const mama = k.mama;
  // the plate of fried chicken (follows Mama's hands)
  const plate = makePlate();
  s.add(plate);
  const steam = Array.from({ length: 7 }, (_, i) => {
    const gl = glow(0xffffff, 0.3, 0);
    gl.userData.ph = i / 7;
    s.add(gl);
    return gl;
  });
  // smell: warm coloured wisps drifting from the plate to Affan's nose
  const wisps = Array.from({ length: 20 }, (_, i) => {
    const m = add(s, new THREE.SphereGeometry(0.024, 10, 8), new THREE.MeshBasicMaterial({ color: [0xffb04a, 0xffd070, 0xff9a5a][i % 3], transparent: true, opacity: 0, depthWrite: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData.ph = i / 20;
    return m;
  });
  // drool at the corner of Affan's mouth (head-local)
  const droolM = new THREE.MeshPhysicalMaterial({ color: 0x9fe0ff, roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.85, emissive: 0x3a90d0, emissiveIntensity: 0.35 });
  const drool = new THREE.Group();
  drool.position.set(-0.1, -0.44, 0.74);
  k.aff.parts.head.add(drool);
  const strand = add(drool, new THREE.CylinderGeometry(0.012, 0.03, 1, 10), droolM, [0, -0.5, 0], [0, 0, 0], [1, 1, 1], false);
  const drop = add(drool, new THREE.SphereGeometry(0.065, 18, 14), droolM, [0, 0, 0], [0, 0, 0], [1, 1.25, 1], false);
  const shineD = add(drool, new THREE.SphereGeometry(0.015, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // a drumstick Affan holds and chews (tip)
  const stick = new THREE.Group();
  const stickD = makeDrumstick(9);
  stickD.position.set(-0.22, 0, 0);
  stick.add(stickD);
  stick.visible = false;
  s.add(stick);
  // the 1-litre bottle
  const bottle = new THREE.Group();
  bottle.position.copy(BOTTLE_AT);
  s.add(bottle);
  const pts = [];
  pts.push(new THREE.Vector2(0.001, 0));
  pts.push(new THREE.Vector2(BOT_R - 0.02, 0));
  pts.push(new THREE.Vector2(BOT_R, 0.02));
  pts.push(new THREE.Vector2(BOT_R, BOT_H * 0.7));
  for (let i = 1; i <= 8; i++) {
    const u = i / 8;
    pts.push(new THREE.Vector2(lerp(BOT_R, 0.045, Math.sin((u * Math.PI) / 2)), BOT_H * 0.7 + u * BOT_H * 0.18));
  }
  pts.push(new THREE.Vector2(0.045, BOT_H));
  const glassM = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.28, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false });
  const glass = add(bottle, new THREE.LatheGeometry(pts, 40), glassM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  glass.renderOrder = 4;
  add(bottle, new THREE.CylinderGeometry(0.052, 0.052, 0.07, 24), std(0x2f9bff, 0.4), [0, BOT_H + 0.03, 0]);
  const waterM = new THREE.MeshPhysicalMaterial({ color: 0x5ac8ff, roughness: 0.1, transparent: true, opacity: 0.8, clearcoat: 0.6, emissive: 0x1a70c0, emissiveIntensity: 0.25 });
  const water = add(bottle, new THREE.CylinderGeometry(BOT_R - 0.012, BOT_R - 0.012, 1, 36), waterM, [0, 0.5, 0], [0, 0, 0], [1, 1, 1], false);
  water.renderOrder = 2;
  const label = add(bottle, new THREE.CylinderGeometry(BOT_R + 0.004, BOT_R + 0.004, 0.13, 40, 1, true, -Math.PI / 2 - 0.9, 1.8), new THREE.MeshStandardMaterial({ map: bottleTex(), roughness: 0.6 }), [0, BOT_H * 0.4, 0], [0, 0, 0], [1, 1, 1], false);
  label.renderOrder = 5;
  bottle.visible = false;

  const set = (t, { smellK = 0, nose = null, droolK = 0, mamaOn = true, bottleK = 0, fill = 0, stickAt = null, stickRot = 0 } = {}) => {
    // Mama holds the plate out towards Affan
    mama.root.visible = mamaOn;
    mama.root.position.set(-0.1, 0, -1.98);
    mama.pose({ yaw: 0.4, blink: K_BLINK(t), smile: 1, lookX: 0.4, headYaw: 0.15, armL: { reach: [0.24, 0.98, 0.7], pole: [1, -0.6, -0.2], wx: -0.3 }, armR: { reach: [-0.24, 0.98, 0.7], pole: [-1, -0.6, -0.2], wx: -0.3 } });
    mama.root.updateMatrixWorld(true);
    const hl = mama.parts.arms.L.hand.getWorldPosition(V());
    const hr = mama.parts.arms.R.hand.getWorldPosition(V());
    plate.visible = mamaOn;
    plate.position.copy(hl).add(hr).multiplyScalar(0.5).add(V(0, 0.06, 0.02));
    plate.rotation.set(0, 0.4, 0);
    const top = plate.position.clone().add(V(0, 0.12, 0));
    steam.forEach((gl) => {
      const u = (t * 0.45 + gl.userData.ph) % 1;
      gl.position.copy(top).add(V(0.1 * Math.sin(t * 1.3 + gl.userData.ph * 9), u * 0.7, 0.05 * Math.cos(t + gl.userData.ph * 7)));
      gl.material.opacity = 0.45 * Math.sin(Math.PI * u) * (mamaOn ? 1 : 0);
    });
    wisps.forEach((m, i) => {
      const u = (t * 0.42 + m.userData.ph) % 1;
      const tgt = nose || top.clone().add(V(0.6, 0.4, 0.8));
      const p = top.clone().lerp(tgt, u);
      p.y += 0.25 * Math.sin(u * Math.PI);
      p.x += 0.07 * Math.sin(u * 9 + i) * (1 - u);
      p.z += 0.05 * Math.cos(u * 7 + i);
      m.position.copy(p);
      m.scale.setScalar(1 + 0.7 * Math.sin(u * Math.PI));
      m.material.opacity = 0.9 * smellK * Math.sin(u * Math.PI);
      m.visible = smellK > 0.01;
    });
    // drool: grows at the corner of the mouth, then stretches down
    drool.visible = droolK > 0.01;
    const grow = clamp(droolK * 2), hang = clamp(droolK * 2 - 1);
    const len = 0.02 + 0.22 * hang + 0.02 * Math.sin(t * 5) * hang;
    drop.position.set(0, -len, 0);
    drop.scale.set(grow, 1.25 * grow, grow);
    shineD.position.set(-0.02, -len + 0.02, 0.04);
    shineD.visible = grow > 0.5;
    strand.position.set(0, -len / 2, 0);
    strand.scale.set(Math.max(0.01, grow), len, Math.max(0.01, grow));
    // the bottle fills up
    bottle.visible = bottleK > 0.01;
    bottle.scale.setScalar(Math.max(0.01, 1.35 * ease(bottleK)));
    const fh = Math.max(0.002, fill) * BOT_H * 0.68;
    water.scale.set(1, fh, 1);
    water.position.y = 0.012 + fh / 2;
    // Affan's drumstick
    stick.visible = !!stickAt;
    if (stickAt) {
      stick.position.copy(stickAt);
      stick.rotation.set(0, 0.3, stickRot);
    }
  };
  let K_BLINK = () => 0;
  set(0);
  return { ...k, set, plate, stick, bottle, setBlink: (f) => { K_BLINK = f; }, platePos: () => plate.position.clone() };
}

// ------------------------------------------------------------- head cut-away
function lumpy(rx, ry, rz, seed) {
  const g = new THREE.SphereGeometry(1, 80, 56);
  const p = g.attributes.position;
  const R = rng(seed);
  const ph = [R() * 6, R() * 6, R() * 6];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const n = Math.sin(9 * x + 2.1 * Math.sin(3 * y + ph[0]) + ph[1]) * Math.sin(8 * y + 1.7 * Math.sin(2.6 * z + ph[2])) + 0.6 * Math.sin(11 * z + 1.3 * Math.sin(4 * x));
    const r = 1 + 0.05 * n;
    p.setXYZ(i, x * rx * r, y * ry * r, z * rz * r);
  }
  g.computeVertexNormals();
  return g;
}
const HEAD_PTS = [
  [-1.0, -4.4], [-1.1, -3.2], [-1.7, -2.2], [-2.6, -1.0], [-3.0, 0.6], [-2.6, 2.3], [-1.3, 3.3], [0.4, 3.55], [1.7, 3.0], [2.45, 2.0],
  [2.65, 1.05], [2.5, 0.55], [2.62, 0.05], [3.25, -0.62], [2.85, -0.95], [2.95, -1.28], [2.62, -1.5], [2.9, -1.78], [2.55, -2.12], [2.75, -2.6],
  [2.25, -3.0], [1.2, -3.1], [0.9, -4.4],
];
export const EYE = V(1.95, 0.55, 0.12);
export const NOSE = V(2.55, -0.45, 0.1);
export const BRAIN = V(-0.35, 1.7, 0.0);
export const MOUTH = V(1.75, -1.6, 0.1);
export const TONGUE = V(1.45, -1.85, 0.16);
export const GLANDS = [V(-0.75, -0.95, 0.12), V(0.55, -2.55, 0.12), V(1.55, -2.35, 0.14)];
const DUCT_END = [V(1.35, -1.32, 0.16), V(1.95, -2.0, 0.18), V(2.1, -1.98, 0.2)];
export function buildHead145() {
  const st = makeStage({ top: 0xcfe9ff, bot: 0xfff2f6, floor: null });
  const s = st.scene;
  const R = rng(1451);
  for (let i = 0; i < 22; i++) {
    const b = glow([0xffc0d8, 0xbfe0ff, 0xfff0a0][i % 3], 0.8 + R() * 1.6, 0.35);
    b.position.set((R() - 0.5) * 16, -6 + R() * 13, -6 - R() * 4);
    s.add(b);
  }
  const head = new THREE.Group();
  s.add(head);
  // the head profile, extruded backwards; the cut face is at z = 0
  const curve = new THREE.CatmullRomCurve3(HEAD_PTS.map(([x, y]) => V(x, y, 0)), false, 'centripetal');
  const sp = curve.getSpacedPoints(160);
  const shape = new THREE.Shape(sp.map((p) => new THREE.Vector2(p.x, p.y)));
  const cutM = std(0xffd9c4, 0.75), skinM = std(0xe8a57c, 0.6);
  add(head, new THREE.ExtrudeGeometry(shape, { depth: 2.4, bevelEnabled: false, curveSegments: 4 }), [cutM, skinM], [0, 0, -2.4]);
  // hair band over the top of the head
  const hairPts = sp.filter((p) => p.y > 0.4 && p.x < 2.0);
  const c0 = V(0.2, 0.2, 0);
  const outer = hairPts.map((p) => p.clone().sub(c0).multiplyScalar(1.05).add(c0));
  const inner = hairPts.map((p) => p.clone().sub(c0).multiplyScalar(0.86).add(c0)).reverse();
  const hs = new THREE.Shape([...outer, ...inner].map((p) => new THREE.Vector2(p.x, p.y)));
  add(head, new THREE.ExtrudeGeometry(hs, { depth: 2.5, bevelEnabled: false }), std(0x22160f, 0.6), [0, 0, -2.45]);
  // ear (behind the cut face, peeking out at the back)
  add(head, new THREE.SphereGeometry(0.55, 20, 14), skinM, [-1.4, -0.2, -1.2], [0, 0, 0], [0.7, 1, 0.4]);
  // brow and eye
  add(head, new THREE.CapsuleGeometry(0.08, 0.5, 6, 12), std(0x22160f, 0.6), [2.1, 1.2, 0.05], [0, 0, Math.PI / 2 + 0.2]);
  add(head, new THREE.SphereGeometry(0.42, 28, 20), std(0xffffff, 0.3), [EYE.x, EYE.y, 0], [0, 0, 0], [1, 1, 0.5]);
  add(head, new THREE.SphereGeometry(0.2, 20, 14), std(0x4b2a16, 0.3), [EYE.x + 0.28, EYE.y, 0.08], [0, 0, 0], [0.5, 1, 0.6]);
  add(head, new THREE.SphereGeometry(0.06, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }), [EYE.x + 0.36, EYE.y + 0.08, 0.15], [0, 0, 0], [1, 1, 1], false);
  // nose cavity
  add(head, new THREE.SphereGeometry(0.5, 20, 14), std(0xf6a0a8, 0.6), [NOSE.x - 0.45, NOSE.y + 0.05, 0], [0, 0, 0.3], [1.3, 0.38, 0.2], false);
  // mouth: dark cavity, teeth, tongue
  add(head, new THREE.SphereGeometry(1, 32, 16), std(0x7a1a2a, 0.8), [MOUTH.x, MOUTH.y, 0], [0, 0, 0], [1.05, 0.42, 0.12], false);
  add(head, new THREE.CapsuleGeometry(0.18, 1.4, 6, 12), std(0x7a1a2a, 0.8), [0.65, -2.6, 0], [0, 0, 0.35], [1, 1, 0.5], false);
  const toothM = std(0xffffff, 0.3);
  for (let i = 0; i < 3; i++) {
    add(head, new THREE.BoxGeometry(0.16, 0.18, 0.1), toothM, [2.5 - i * 0.18, -1.32, 0.1], [0, 0, 0], [1, 1, 1], false);
    add(head, new THREE.BoxGeometry(0.16, 0.16, 0.1), toothM, [2.48 - i * 0.18, -1.86, 0.1], [0, 0, 0], [1, 1, 1], false);
  }
  add(head, new THREE.SphereGeometry(1, 32, 16), std(0xf27a8e, 0.5), [TONGUE.x, TONGUE.y, 0.05], [0, 0, 0.08], [0.85, 0.26, 0.12], false);
  // the brain, with a cute face
  const brain = new THREE.Group();
  brain.position.copy(BRAIN);
  head.add(brain);
  const bmat = std(0xff9ab8, 0.5, { emissive: 0xff5090, emissiveIntensity: 0 });
  add(brain, lumpy(1.8, 1.2, 0.5, 145), bmat, [0, 0, 0]);
  for (const sx of [-1, 1]) {
    add(brain, new THREE.SphereGeometry(0.17, 16, 12), std(0xffffff, 0.3), [0.5 + sx * 0.35, 0.05, 0.5], [0, 0, 0], [1, 1.15, 0.5], false);
    add(brain, new THREE.SphereGeometry(0.095, 14, 10), std(0x1a1020, 0.3), [0.52 + sx * 0.35, 0.02, 0.58], [0, 0, 0], [1, 1.15, 0.5], false);
  }
  const smile = add(brain, new THREE.TorusGeometry(0.22, 0.05, 8, 24, Math.PI), std(0x8a2040, 0.5), [0.52, -0.35, 0.52], [0, 0, Math.PI], [1, 0.8, 1], false);
  const brainGlow = glow(0xff8ac8, 7, 0);
  brainGlow.position.copy(BRAIN).add(V(0, 0, 0.6));
  s.add(brainGlow);
  // salivary glands: bunches of little yellow balls
  const gM = GLANDS.map(() => std(0xffc84a, 0.45, { emissive: 0xff9a00, emissiveIntensity: 0 }));
  const gGlow = GLANDS.map((p, gi) => {
    const grp = new THREE.Group();
    grp.position.copy(p);
    head.add(grp);
    const n = gi === 0 ? 11 : 8, rr = gi === 0 ? 0.42 : 0.3;
    for (let i = 0; i < n; i++) {
      const a = i * 2.4, d = Math.sqrt((i + 0.5) / n) * rr;
      add(grp, new THREE.SphereGeometry(0.14 + R() * 0.05, 14, 10), gM[gi], [Math.cos(a) * d * 1.2, Math.sin(a) * d, 0.05 * R()], [0, 0, 0], [1, 1, 0.55], false);
    }
    const gl = glow(0xffe070, 1.6, 0);
    gl.position.copy(p).add(V(0, 0, 0.4));
    s.add(gl);
    return gl;
  });
  // ducts from each gland into the mouth
  const ductM = std(0xffe6a0, 0.5);
  const ducts = GLANDS.map((p, i) => {
    const mid = p.clone().lerp(DUCT_END[i], 0.5).add(V(0, i === 0 ? 0.15 : 0.12, 0));
    const c = new THREE.CatmullRomCurve3([p.clone(), mid, DUCT_END[i].clone()]);
    add(head, new THREE.TubeGeometry(c, 24, 0.05, 8), ductM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    return c;
  });
  // nerves: eye -> brain, nose -> brain, brain -> each gland
  const nerveM = std(0xffcf33, 0.4, { emissive: 0xffa000, emissiveIntensity: 0.35 });
  const mkNerve = (pts) => {
    const c = new THREE.CatmullRomCurve3(pts.map((p) => p.clone().setZ(0.22)));
    const m = add(head, new THREE.TubeGeometry(c, 80, 0.07, 8), nerveM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.geometry.setDrawRange(0, 0);
    const pulses = Array.from({ length: 3 }, (_, i) => {
      const g = glow(0xffffff, 0.9, 0);
      const c2 = add(s, new THREE.SphereGeometry(0.13, 14, 10), new THREE.MeshBasicMaterial({ color: 0xff5c9a }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
      s.add(g);
      return { g, c: c2, ph: i / 3 };
    });
    return { c, m, n: m.geometry.index.count, pulses };
  };
  const inN = [
    mkNerve([EYE.clone().add(V(-0.35, 0.1, 0)), V(1.1, 1.0, 0), V(0.75, 1.45, 0)]),
    mkNerve([NOSE.clone().add(V(-0.7, 0.05, 0)), V(1.15, 0.1, 0), V(0.5, 0.75, 0)]),
  ];
  const outN = GLANDS.map((p, i) => mkNerve([V(-0.3 + 0.45 * i, 0.6, 0), V(-0.4 + 0.6 * i, -0.5 - 0.3 * i, 0), p.clone().add(V(0, 0.3, 0))]));
  const runNerve = (nv, t, draw, send, speed = 0.8) => {
    nv.m.geometry.setDrawRange(0, Math.floor((nv.n * clamp(draw)) / 6) * 6);
    nv.m.visible = draw > 0.005;
    nv.pulses.forEach((p) => {
      const u = (t * speed + p.ph) % 1;
      const pos = nv.c.getPointAt(u).add(V(0, 0, 0.1));
      p.g.position.copy(pos);
      p.c.position.copy(pos);
      const k = send * Math.sin(Math.PI * Math.min(1, u * 1.1));
      p.g.material.opacity = 0.9 * k;
      p.c.visible = k > 0.05;
      p.c.scale.setScalar(Math.max(0.01, k));
    });
  };
  // saliva: drops out of the ducts and a pool on the tongue
  const salM = new THREE.MeshPhysicalMaterial({ color: 0x8fd8ff, roughness: 0.05, transparent: true, opacity: 0.85, clearcoat: 1, emissive: 0x2a80c0, emissiveIntensity: 0.3, depthWrite: false });
  const drops = Array.from({ length: 18 }, (_, i) => {
    const m = add(s, new THREE.SphereGeometry(0.09, 14, 10), salM, [0, 0, 0], [0, 0, 0], [1, 1.2, 1], false);
    m.userData = { d: i % 3, ph: ((i * 0.37) % 1) };
    m.renderOrder = 3;
    return m;
  });
  const pool = add(s, new THREE.SphereGeometry(1, 32, 16), salM, [TONGUE.x + 0.05, TONGUE.y + 0.17, 0.3], [0, 0, 0], [0.65, 0.1, 0.1], false);
  pool.renderOrder = 3;
  // a bite of chicken on the tongue that softens and breaks up
  const biteG = new THREE.Group();
  biteG.position.set(TONGUE.x + 0.2, TONGUE.y + 0.32, 0.35);
  s.add(biteG);
  const biteM = std(0xd8882e, 0.7, { emissive: 0x5a2a00, emissiveIntensity: 0.1 });
  const bite = add(biteG, new THREE.DodecahedronGeometry(0.3, 0), biteM, [0, 0, 0], [0.3, 0.5, 0.2], [1.2, 0.85, 0.5]);
  const bits = Array.from({ length: 9 }, (_, i) => add(biteG, new THREE.IcosahedronGeometry(0.07 + 0.02 * (i % 3), 0), biteM, [0, 0, 0], [i, i * 2, 0], [1, 1, 0.6], false));
  const sparks = Array.from({ length: 10 }, (_, i) => {
    const g = glow(0xfff2a0, 0.35, 0);
    g.userData.ph = i / 10;
    s.add(g);
    return g;
  });
  const col = new THREE.Color(), soft = new THREE.Color(0xf4c880), crisp = new THREE.Color(0xd8882e);
  // see: 0..1 eye+nose nerves draw; sendIn: pulses to brain; brainK: brain lights;
  // happy: brain smiles; out: brain->gland nerves draw; glandK: glands glow;
  // sal: saliva flows; poolK: saliva pool; biteK: bite in; wet, softK, split
  const set = (t, { see = 0, sendIn = 0, brainK = 0, happy = 0, out = 0, sendOut = 0, glandK = 0, sal = 0, poolK = 0, biteK = 0, wet = 0, softK = 0, split = 0 } = {}) => {
    inN.forEach((nv) => runNerve(nv, t, see, sendIn));
    outN.forEach((nv, i) => runNerve(nv, t + i * 0.2, out, sendOut, 0.9));
    bmat.emissiveIntensity = 0.45 * brainK;
    brainGlow.material.opacity = 0.45 * brainK;
    smile.scale.set(1 + 0.3 * happy, 0.8 + 0.5 * happy, 1);
    brain.rotation.z = 0.06 * happy * Math.sin(t * 9);
    brain.position.y = BRAIN.y + 0.08 * happy * Math.abs(Math.sin(t * 6));
    gM.forEach((m, i) => { m.emissiveIntensity = 0.55 * glandK * (0.75 + 0.25 * Math.sin(t * 8 + i)); });
    gGlow.forEach((g, i) => { g.material.opacity = 0.7 * glandK * (0.8 + 0.2 * Math.sin(t * 8 + i)); });
    drops.forEach((m) => {
      const u = (t * 0.9 + m.userData.ph) % 1;
      const c = ducts[m.userData.d];
      const end = DUCT_END[m.userData.d];
      let p;
      if (u < 0.55) p = c.getPointAt(0.35 + (u / 0.55) * 0.65);
      else p = end.clone().lerp(TONGUE.clone().add(V(0.1 * (m.userData.d - 1), 0.2, 0)), (u - 0.55) / 0.45);
      m.position.copy(p).setZ(0.32);
      const k = sal * Math.sin(Math.PI * Math.min(1, u * 1.05));
      m.visible = k > 0.03;
      m.scale.set(k, 1.2 * k, k);
    });
    pool.visible = poolK > 0.01;
    pool.scale.set(0.65 * (0.4 + 0.6 * poolK), 0.1 * (0.5 + 0.5 * poolK), 0.1);
    // the bite
    biteG.visible = biteK > 0.01;
    biteG.scale.setScalar(Math.max(0.01, ease(biteK)));
    col.copy(crisp).lerp(soft, softK);
    biteM.color.copy(col);
    const sq = softK * (1 - split) * Math.max(0, Math.sin(t * 6));
    bite.visible = split < 0.98;
    bite.scale.set(1.2 * (1 + 0.15 * sq) * (1 - 0.7 * split), 0.85 * (1 - 0.25 * softK) * (1 - 0.15 * sq) * (1 - 0.7 * split), 0.5);
    bite.rotation.set(0.3, 0.5, 0.2 + 0.4 * softK);
    bits.forEach((b, i) => {
      const a = (i / bits.length) * Math.PI * 2;
      const r = 0.12 + 0.3 * ease(split);
      b.visible = split > 0.02;
      b.position.set(Math.cos(a) * r * 1.3, Math.sin(a) * r * 0.45 + 0.03 * Math.sin(t * 4 + i), 0.05);
      b.scale.setScalar(Math.max(0.01, split) * (1 - 0.35 * split));
    });
    sparks.forEach((g) => {
      const u = (t * 0.7 + g.userData.ph) % 1;
      const a = g.userData.ph * 20;
      g.position.copy(biteG.position).add(V(Math.cos(a) * (0.25 + 0.3 * u), 0.15 + 0.5 * u, 0.2));
      g.material.opacity = 0.9 * wet * Math.sin(Math.PI * u) * biteK;
    });
    void wet;
  };
  set(0);
  return { ...st, set, head, brain: () => BRAIN.clone(), gland: (i) => GLANDS[i].clone(), bite: () => biteG.position.clone() };
}
