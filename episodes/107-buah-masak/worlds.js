// Episode 107 sets:
//  - a banana (a bent, slightly faceted lathe with a stem and a dark tip) whose
//    peel ripens from green to yellow with little brown freckles; a tomato and
//    a mango that ripen from green to red / orange;
//  - the Episode 038 kitchen (onion, knife and tears hidden) with Affan on his
//    stool and a green and a yellow banana on the counter;
//  - the fruit cell: a big soft cell full of white starch granules (kanji);
//    ethylene molecules puff in, the granules melt into pink sugar cubes and
//    the cell wall goes soft and wobbly;
//  - the ripening table: a banana, a tomato and a mango on a turntable, and a
//    fruit bowl where a ripe banana's gas ripens a green mango;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, makeStage } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';
import { buildKitchen, ISLAND_TOP, BOARD, AFF_POS } from '../038-bawang-menangis/worlds.js';

export { AFF_POS, ISLAND_TOP };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const C = (h) => new THREE.Color(h);
const mix3 = (a, b, c, k) => (k < 0.5 ? a.clone().lerp(b, k * 2) : b.clone().lerp(c, (k - 0.5) * 2));

// ------------------------------------------------------------- fruit
export function makeBanana(len = 1) {
  const root = new THREE.Group();
  const L = 1.0, Rb = 1.3;
  const pts = [];
  for (let i = 0; i <= 16; i++) {
    const u = i / 16;
    pts.push(new THREE.Vector2(0.005 + 0.12 * Math.pow(Math.sin(Math.PI * u), 0.55), u * L));
  }
  const g = new THREE.LatheGeometry(pts, 7);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i);
    const th = (y - L / 2) / Rb;
    p.setXYZ(i, Rb - (Rb - x) * Math.cos(th), L / 2 + (Rb - x) * Math.sin(th), p.getZ(i));
  }
  g.computeVertexNormals();
  const peel = new THREE.MeshStandardMaterial({ color: 0x6ab83a, roughness: 0.55, flatShading: true });
  const body = add(root, g, peel, [0, 0, 0], [0, 0, 0], [1, 1, 1]);
  const top = (y) => { const th = (y - L / 2) / Rb; return V(Rb - Rb * Math.cos(th), L / 2 + Rb * Math.sin(th), 0); };
  const tS = top(L), tB = top(0);
  const stemM = std(0x4a7a2a, 0.7);
  add(root, new THREE.CylinderGeometry(0.03, 0.04, 0.16, 8), stemM, [tS.x - 0.02, tS.y + 0.06, 0], [0, 0, 0.5]);
  add(root, new THREE.SphereGeometry(0.03, 8, 6), std(0x2a2018, 0.8), [tB.x, tB.y - 0.01, 0]);
  // brown freckles
  const R = rng(107);
  const spotM = new THREE.MeshStandardMaterial({ color: 0x5a3a18, roughness: 0.8, transparent: true, opacity: 0 });
  for (let i = 0; i < 16; i++) {
    const y = 0.15 + R() * 0.7, a = R() * Math.PI * 2;
    const r = 0.12 * Math.pow(Math.sin(Math.PI * y), 0.55);
    const th = (y - L / 2) / Rb;
    const lx = Math.cos(a) * r * 0.93, lz = Math.sin(a) * r * 0.93;
    add(root, new THREE.SphereGeometry(0.016 + R() * 0.01, 8, 6), spotM, [Rb - (Rb - lx) * Math.cos(th), L / 2 + (Rb - lx) * Math.sin(th), lz], [0, 0, 0], [1, 1, 1], false);
  }
  root.scale.setScalar(len);
  const G = C(0x5aa834), Y = C(0xffd83a), Yb = C(0xf2c230);
  const set = (ripe = 0) => {
    peel.color.copy(ripe < 0.7 ? G.clone().lerp(Y, Math.min(1, ripe / 0.7)) : Y.clone().lerp(Yb, (ripe - 0.7) / 0.3));
    spotM.opacity = Math.max(0, (ripe - 0.8) / 0.2);
  };
  set(0);
  return { root, set };
}

export function makeTomato(s = 1) {
  const root = new THREE.Group();
  const m = std(0x6ab83a, 0.35);
  add(root, new THREE.SphereGeometry(0.3, 28, 20), m, [0, 0.27, 0], [0, 0, 0], [1, 0.85, 1]);
  const leafM = std(0x2f7a2a, 0.7);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    add(root, new THREE.ConeGeometry(0.04, 0.16, 4), leafM, [Math.cos(a) * 0.06, 0.52, Math.sin(a) * 0.06], [Math.PI / 2 - 0.3, 0, 0], [1, 1, 0.4], false).rotation.set(Math.sin(a) * 1.3, 0, -Math.cos(a) * 1.3);
  }
  add(root, new THREE.CylinderGeometry(0.015, 0.02, 0.08, 6), leafM, [0, 0.56, 0]);
  root.scale.setScalar(s);
  const G = C(0x6ab83a), O = C(0xf09a30), Rr = C(0xe8302a);
  return { root, set: (k = 0) => m.color.copy(mix3(G, O, Rr, k)) };
}

export function makeMango(s = 1) {
  const root = new THREE.Group();
  const m = std(0x4aa03a, 0.4);
  add(root, new THREE.SphereGeometry(0.3, 28, 20), m, [0, 0.26, 0], [0, 0, 0.5], [1.35, 0.95, 0.85]);
  add(root, new THREE.CylinderGeometry(0.015, 0.02, 0.08, 6), std(0x4a3a20, 0.8), [-0.2, 0.52, 0], [0, 0, 0.5]);
  root.scale.setScalar(s);
  const G = C(0x4aa03a), Yl = C(0xf2d040), O = C(0xff8a1a);
  return { root, set: (k = 0) => m.color.copy(mix3(G, Yl, O, k)) };
}

// an ethylene molecule: two dark carbons, four little white hydrogens, a soft green glow
export function makeEthylene() {
  const g = new THREE.Group();
  const cM = std(0x3a4a40, 0.4), hM = std(0xffffff, 0.3);
  add(g, new THREE.SphereGeometry(0.1, 14, 10), cM, [-0.08, 0, 0], [0, 0, 0], [1, 1, 1], false);
  add(g, new THREE.SphereGeometry(0.1, 14, 10), cM, [0.08, 0, 0], [0, 0, 0], [1, 1, 1], false);
  for (const [x, y] of [[-0.2, 0.1], [-0.2, -0.1], [0.2, 0.1], [0.2, -0.1]]) add(g, new THREE.SphereGeometry(0.055, 10, 8), hM, [x, y, 0], [0, 0, 0], [1, 1, 1], false);
  const halo = glow(0x8af07a, 0.7);
  halo.scale.setScalar(0.7);
  g.add(halo);
  return g;
}

// lay a banana flat: its length along world x, its curve bowing towards -z (seen from +z)
const FLAT = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0, 0, -1), V(1, 0, 0), V(0, -1, 0)));
export function layFlat(b, x, y, z, yaw = 0, roll = 0) {
  const s = b.root.scale.x;
  b.root.quaternion.copy(new THREE.Quaternion().setFromEuler(new THREE.Euler(roll, yaw, 0)).multiply(FLAT));
  b.root.position.set(x - 0.5 * s, y + 0.1 * s, z);
}

// ------------------------------------------------------------- kitchen
export const FRUIT_AT = V(0.85, ISLAND_TOP, -0.6);
export function buildKitchen107() {
  const k = buildKitchen();
  for (const o of [k.onion, k.coldOnion, k.knife, k.shine, ...(k.pieces || []), ...(k.tears || [])]) if (o) o.visible = false;
  k.mama.root.visible = false;
  const s = k.scene;
  const rf = new THREE.DirectionalLight(0xfff2e6, 1.0);
  rf.position.set(-0.5, 3.0, -4.0);
  rf.target.position.set(1.75, 1.4, -0.35);
  s.add(rf, rf.target);
  // a plate with a green banana and a yellow banana
  const plate = new THREE.Group();
  plate.position.copy(FRUIT_AT);
  s.add(plate);
  add(plate, new THREE.CylinderGeometry(0.34, 0.26, 0.03, 32), std(0xffffff, 0.3), [0, 0.015, 0]);
  const green = makeBanana(0.6);
  layFlat(green, -0.05, 0.03, -0.12, 0.15);
  plate.add(green.root);
  const yellow = makeBanana(0.6);
  layFlat(yellow, 0.05, 0.03, 0.14, -0.1);
  plate.add(yellow.root);
  yellow.set(0.85);
  green.set(0);
  return { ...k, plate, green, yellow };
}

// ------------------------------------------------------------- fruit cell
export function buildCell() {
  const st = makeStage({ top: 0xfff6d8, bot: 0xffe08a, floor: null });
  st.scene.background = new THREE.Color(0xffeeb8);
  const R = rng(1070);
  // neighbouring cells behind
  const wallM = new THREE.MeshStandardMaterial({ color: 0xfff2c0, roughness: 0.5, transparent: true, opacity: 0.55 });
  const edgeM = std(0xe8b84a, 0.6);
  const cellG = new RoundedBoxGeometry(3.0, 3.8, 0.6, 6, 0.6);
  const cells = [];
  for (const [x, y, z] of [[0, 0, 0], [-3.2, 0.6, -0.8], [3.2, -0.5, -0.8], [-3.2, -3.4, -0.8], [3.2, 3.5, -0.8], [0, 4.1, -0.6], [0, -4.1, -0.6]]) {
    const c = new THREE.Group();
    c.position.set(x, y, z);
    add(c, cellG, wallM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    const rim = add(c, new THREE.TorusGeometry(1, 0.05, 6, 48), edgeM, [0, 0, 0.32], [0, 0, 0], [1.45, 1.85, 1], false);
    c.userData.rim = rim;
    st.scene.add(c);
    cells.push(c);
  }
  const main = cells[0];
  // starch granules: white ovals with faint growth rings
  const granM = std(0xffffff, 0.35);
  const ringM = new THREE.MeshBasicMaterial({ color: 0xd8d0c0 });
  const grans = [];
  for (let i = 0; i < 9; i++) {
    const g = new THREE.Group();
    const x = ((i % 3) - 1) * 0.85 + (R() - 0.5) * 0.2, y = (Math.floor(i / 3) - 1) * 1.05 + (R() - 0.5) * 0.2;
    g.position.set(x, y, 0.35);
    add(g, new THREE.SphereGeometry(0.3, 20, 14), granM, [0, 0, 0], [0, 0, R()], [1.15, 0.85, 0.5], false);
    for (const r of [0.12, 0.2]) add(g, new THREE.TorusGeometry(r, 0.008, 4, 24), ringM, [0, 0, 0.15], [0, 0, 0], [1.15, 0.85, 1], false);
    main.add(g);
    grans.push(g);
  }
  // sugar cubes that appear where the granules were
  const sugM = new THREE.MeshStandardMaterial({ color: 0xff8ac8, roughness: 0.3, emissive: 0xff4a9a, emissiveIntensity: 0.35 });
  const sugars = [];
  for (let i = 0; i < 27; i++) {
    const b = add(main, new THREE.BoxGeometry(0.16, 0.16, 0.16), sugM, [0, 0, 0.4], [R(), R(), R()], [1, 1, 1], false);
    b.userData.home = grans[i % 9].position.clone().add(V((R() - 0.5) * 0.5, (R() - 0.5) * 0.5, 0.05));
    b.userData.ph = R() * 6;
    sugars.push(b);
  }
  // ethylene molecules floating in from the left
  const gas = Array.from({ length: 10 }, (_, i) => {
    const m = makeEthylene();
    m.userData.ph = R() * 6;
    m.userData.y = -1.6 + (i / 9) * 3.2;
    st.scene.add(m);
    return m;
  });
  const set = (t, { gasK = 0, convert = 0, soft = 0 } = {}) => {
    gas.forEach((m, i) => {
      const u = Math.max(0, Math.min(1.4, gasK * 1.6 - i * 0.06));
      m.visible = gasK > 0;
      m.position.set(-2.4 + u * 2.4 + 0.2 * Math.sin(t * 1.3 + m.userData.ph), m.userData.y + 0.15 * Math.sin(t * 1.7 + m.userData.ph), 0.9);
      m.rotation.set(t * 0.8 + i, t * 0.6, t * 0.4 + i);
    });
    grans.forEach((g, i) => {
      const k = Math.max(0, Math.min(1, convert * 1.5 - (i % 3) * 0.2));
      g.scale.setScalar(Math.max(0.001, 1 - k));
      g.rotation.z = 0.1 * Math.sin(t + i);
    });
    sugars.forEach((b, i) => {
      const k = Math.max(0, Math.min(1, convert * 1.5 - (i % 3) * 0.2 - 0.1));
      b.visible = k > 0.01;
      b.scale.setScalar(k);
      const h = b.userData.home;
      b.position.set(h.x + 0.08 * Math.sin(t * 1.5 + b.userData.ph), h.y + 0.08 * Math.cos(t * 1.3 + b.userData.ph), 0.4);
      b.rotation.set(t * 0.5 + b.userData.ph, t * 0.7, 0);
    });
    cells.forEach((c, i) => {
      const w = soft * 0.06;
      c.scale.set(1 + w * Math.sin(t * 3 + i), 1 + w * Math.cos(t * 2.6 + i), 1);
      c.userData.rim.material.color.setHex(soft > 0.5 ? 0xf0c860 : 0xe8b84a);
    });
    wallM.opacity = 0.55 - 0.2 * soft;
  };
  set(0);
  return { ...st, set, main };
}

// ------------------------------------------------------------- ripening table
export function buildTable() {
  const st = makeStage({ top: 0xfff4ea, bot: 0xffd8b0, floor: 0xf8e8d8, radius: 7 });
  const turn = new THREE.Group();
  st.scene.add(turn);
  add(turn, new THREE.CylinderGeometry(1.9, 2.0, 0.16, 48), std(0xffffff, 0.3), [0, 0.08, 0]);
  const banana = makeBanana(1.15);
  layFlat(banana, -0.7, 0.16, 0.8, -0.5);
  turn.add(banana.root);
  const tomato = makeTomato(1.3);
  tomato.root.position.set(0.25, 0.16, 0.85);
  turn.add(tomato.root);
  const mango = makeMango(1.4);
  mango.root.position.set(0.55, 0.16, -0.35);
  turn.add(mango.root);
  // the fruit bowl for the "tahu tak" demo
  const bowl = new THREE.Group();
  bowl.position.set(0, 0, 0);
  st.scene.add(bowl);
  const bowlM = std(0x7ac8e8, 0.35, { side: THREE.DoubleSide });
  add(bowl, new THREE.SphereGeometry(1.3, 40, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), bowlM, [0, 0.95, 0], [0, 0, 0], [1, 0.6, 1]);
  add(bowl, new THREE.CylinderGeometry(0.5, 0.6, 0.15, 32), bowlM, [0, 0.08, 0]);
  const bBan = makeBanana(1.5);
  layFlat(bBan, -0.45, 0.62, 0.3, 0.3, 0.35);
  bowl.add(bBan.root);
  bBan.set(0.95);
  const bMan = [0, 1].map((i) => {
    const m = makeMango(1.15);
    m.root.position.set(0.25 + i * 0.4, 0.62 + i * 0.05, -0.15 + i * 0.35);
    m.root.rotation.y = 0.4 + i;
    bowl.add(m.root);
    return m;
  });
  const gas = Array.from({ length: 9 }, (_, i) => {
    const m = makeEthylene();
    m.scale.setScalar(0.8);
    m.userData.ph = i * 0.71;
    st.scene.add(m);
    return m;
  });
  const set = (t, { mode = 'turn', k = 0, spin = 0, gasK = 0 } = {}) => {
    turn.visible = mode === 'turn';
    bowl.visible = mode === 'bowl';
    turn.rotation.y = spin;
    banana.set(k);
    tomato.set(k);
    mango.set(k);
    bMan.forEach((m) => m.set(k));
    gas.forEach((m, i) => {
      m.visible = mode === 'bowl' && gasK > 0;
      const u = ((t * 0.35 + i / gas.length) % 1);
      const x = -0.7 + u * 1.5, y = 1.6 + Math.sin(u * Math.PI) * 0.9 + 0.1 * Math.sin(t * 2 + i);
      m.position.set(x, y, 0.2 + 0.4 * Math.sin(i * 1.7));
      m.rotation.set(t + i, t * 0.7, i);
      m.scale.setScalar(0.8 * Math.min(1, gasK * 3) * Math.sin(Math.PI * Math.min(1, u * 1.05)));
    });
  };
  set(0);
  return { ...st, set, turn, bowl };
}
