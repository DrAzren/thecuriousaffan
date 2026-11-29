// Sets from the retired Episode 085 (Macam Mana Kapal Boleh Terapung?, a repeat of
// Episode 003), kept because Episode 093 reuses the water tank.
// Episode 085 sets:
//  - the Episode 069 beach with Affan (holding an iron nail, later wearing a
//    life jacket) and a big cargo ship out at sea;
//  - the water tank on a table: an iron nail that sinks, a toy steel ship that
//    floats, a big bowl-shaped hull full of air, a water level that rises as
//    the hull pushes water aside, and a clay ball that becomes a clay boat;
//  - the balance (from Episode 072): the pushed-aside water vs. the ship;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { add } from '../../shared/props.js';
import { std, makeStage } from '../../shared/epkit.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';
import { buildBeach, A_BEACH, SHORE_Z } from '../069-ombak-laut/worlds.js';
import { makeBalance } from '../072-haiwan-terbesar-terkecil/worlds.js';

export { A_BEACH, SHORE_Z };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ------------------------------------------------------------------ a ship
// Bow towards +x, ~10 units long, waterline at y = 0.
export function makeShip() {
  const g = new THREE.Group();
  const prof = new THREE.Shape();
  prof.moveTo(-5, 1.6);
  prof.lineTo(-4.8, -0.9);
  prof.quadraticCurveTo(-4.5, -1.3, -3.8, -1.3);
  prof.lineTo(3.4, -1.3);
  prof.quadraticCurveTo(4.6, -1.2, 5.4, 1.8);
  prof.lineTo(-5, 1.6);
  const hullGeo = new THREE.ExtrudeGeometry(prof, { depth: 2.6, bevelEnabled: true, bevelSize: 0.15, bevelThickness: 0.15, bevelSegments: 3, curveSegments: 16 });
  hullGeo.translate(0, 0, -1.3);
  add(g, hullGeo, std(0x23305a, 0.5), [0, 0, 0]);
  // red bottom paint
  const bot = new THREE.Shape();
  bot.moveTo(-4.85, -0.3);
  bot.lineTo(-4.8, -0.9);
  bot.quadraticCurveTo(-4.5, -1.3, -3.8, -1.3);
  bot.lineTo(3.4, -1.3);
  bot.quadraticCurveTo(4.3, -1.25, 4.75, -0.3);
  bot.lineTo(-4.85, -0.3);
  const botGeo = new THREE.ExtrudeGeometry(bot, { depth: 2.75, bevelEnabled: true, bevelSize: 0.16, bevelThickness: 0.16, bevelSegments: 3, curveSegments: 16 });
  botGeo.translate(0, 0, -1.375);
  add(g, botGeo, std(0xd8403a, 0.5), [0, 0, 0], [0, 0, 0], [1.005, 1, 1], false);
  add(g, new THREE.BoxGeometry(9.6, 0.12, 2.5), std(0x8a6a4a, 0.7), [0.1, 1.62, 0]);
  // bridge
  const br = new THREE.Group();
  br.position.set(-3.6, 1.6, 0);
  g.add(br);
  add(br, new RoundedBoxGeometry(1.6, 2.0, 2.3, 3, 0.1), std(0xffffff, 0.5), [0, 1.0, 0]);
  for (let i = 0; i < 4; i++) add(br, new THREE.BoxGeometry(0.02, 0.28, 0.36), new THREE.MeshBasicMaterial({ color: 0x2a5aa0 }), [0.81, 1.5, -0.8 + i * 0.53], [0, 0, 0], [1, 1, 1], false);
  add(br, new THREE.CylinderGeometry(0.3, 0.35, 1.2, 16), std(0xff8a3d, 0.5), [-0.3, 2.5, 0]);
  add(br, new THREE.CylinderGeometry(0.31, 0.31, 0.2, 16), std(0x23305a, 0.5), [-0.3, 3.0, 0]);
  // containers
  const cols = [0xff5a5a, 0x3fa2ff, 0xffcf33, 0x5fc04a, 0xff8a3d, 0x7a5cf0];
  const R = rng(85);
  for (let i = 0; i < 6; i++) for (let k = 0; k < 2; k++) for (let h = 0; h < (i % 3 === 1 ? 2 : 1 + (k === 0 ? 1 : 0)); h++) {
    add(g, new RoundedBoxGeometry(1.1, 0.6, 1.05, 2, 0.04), std(cols[Math.floor(R() * cols.length)], 0.6), [-2.3 + i * 1.18, 1.98 + h * 0.62, -0.56 + k * 1.12]);
  }
  return g;
}

// ------------------------------------------------------------- a life jacket
function addVest(aff) {
  const v = new THREE.Group();
  aff.parts.torso.add(v);
  const m = std(0xff7a1a, 0.6, { emissive: 0x401000, emissiveIntensity: 0.2 });
  const gap = 0.32;
  add(v, new THREE.CylinderGeometry(0.62, 0.64, 0.82, 32, 1, false, gap, Math.PI * 2 - gap * 2), m, [0, 0.5, 0]);
  add(v, new THREE.CylinderGeometry(0.645, 0.645, 0.09, 32, 1, true, gap, Math.PI * 2 - gap * 2), std(0xf0f0f0, 0.3, { side: THREE.DoubleSide }), [0, 0.62, 0]);
  add(v, new THREE.CylinderGeometry(0.645, 0.645, 0.09, 32, 1, true, gap, Math.PI * 2 - gap * 2), std(0xf0f0f0, 0.3, { side: THREE.DoubleSide }), [0, 0.32, 0]);
  add(v, new THREE.TorusGeometry(0.5, 0.12, 10, 28), m, [0, 0.95, 0], [Math.PI / 2, 0, 0], [1.1, 0.95, 1]);
  for (const y of [0.4, 0.6]) add(v, new THREE.BoxGeometry(0.42, 0.05, 0.05), std(0x222a3a, 0.5), [0, y, 0.6], [0, 0, 0], [1, 1, 1], false);
  v.visible = false;
  return v;
}

// ------------------------------------------------------------------ beach
export function buildBeach85() {
  const w = buildBeach();
  w.mama.root.visible = false;
  const nail = new THREE.Group();
  add(nail, new THREE.CylinderGeometry(0.03, 0.03, 0.5, 10), std(0x9aa0aa, 0.3, { metalness: 0.7 }), [0, 0, 0]);
  add(nail, new THREE.CylinderGeometry(0.07, 0.07, 0.03, 14), std(0x9aa0aa, 0.3, { metalness: 0.7 }), [0, 0.25, 0]);
  add(nail, new THREE.ConeGeometry(0.03, 0.08, 10), std(0x9aa0aa, 0.3, { metalness: 0.7 }), [0, -0.29, 0], [Math.PI, 0, 0]);
  w.scene.add(nail);
  const ship = makeShip();
  ship.scale.setScalar(3.2);
  ship.position.set(-14, 0, SHORE_Z - 120);
  ship.rotation.y = -0.15;
  w.scene.add(ship);
  const vest = addVest(w.aff);
  return { ...w, nail, ship, vest };
}

// ------------------------------------------------------------- the tank
export const TANK = { w: 5.6, h: 5, d: 3.0, y: 1.0 }; // inner size; bottom at y
export function buildTank() {
  const st = makeStage({ top: 0xcfeaff, bot: 0xfff6e8, floor: 0xd8a070, radius: 10 });
  const s = st.scene;
  // table top
  add(s, new RoundedBoxGeometry(13, 1.0, 6, 3, 0.15), std(0xc98a4a, 0.6), [0, 0.5, 0]);
  const T = new THREE.Group();
  T.position.set(0, TANK.y, 0);
  s.add(T);
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xe8f6ff, roughness: 0.05, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide });
  add(T, new THREE.BoxGeometry(TANK.w + 0.2, TANK.h, TANK.d + 0.2), glass, [0, TANK.h / 2, 0], [0, 0, 0], [1, 1, 1], false).renderOrder = 8;
  add(T, new THREE.BoxGeometry(TANK.w + 0.3, 0.12, TANK.d + 0.3), std(0x2a2f3a, 0.5), [0, 0.06, 0]);
  const waterM = new THREE.MeshPhysicalMaterial({ color: 0x4ab0f0, roughness: 0.1, transparent: true, opacity: 0.45, depthWrite: false });
  const water = add(T, new THREE.BoxGeometry(TANK.w, 1, TANK.d), waterM, [0, 0.5, 0], [0, 0, 0], [1, 1, 1], false);
  water.renderOrder = 7;
  const surf = add(T, new THREE.PlaneGeometry(TANK.w, TANK.d), new THREE.MeshBasicMaterial({ color: 0xbfe8ff, transparent: true, opacity: 0.5, depthWrite: false }), [0, 1, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  surf.renderOrder = 9;
  // level marker line on the glass
  const mark = add(T, new THREE.BoxGeometry(0.5, 0.05, 0.02), new THREE.MeshBasicMaterial({ color: 0xff5a5a }), [TANK.w / 2 - 0.4, 2.6, TANK.d / 2 + 0.12], [0, 0, 0], [1, 1, 1], false);
  const setLevel = (h) => {
    water.scale.y = h;
    water.position.y = h / 2;
    surf.position.y = h;
  };
  setLevel(2.6);
  // nail (big, for the tank)
  const nail = new THREE.Group();
  const iron = std(0x8a929e, 0.3, { metalness: 0.7 });
  add(nail, new THREE.CylinderGeometry(0.08, 0.08, 1.3, 12), iron, [0, 0, 0]);
  add(nail, new THREE.CylinderGeometry(0.2, 0.2, 0.06, 16), iron, [0, 0.66, 0]);
  add(nail, new THREE.ConeGeometry(0.08, 0.2, 12), iron, [0, -0.75, 0], [Math.PI, 0, 0]);
  nail.scale.setScalar(1.5);
  T.add(nail);
  // toy ship
  const toy = makeShip();
  toy.scale.setScalar(0.3);
  T.add(toy);
  // the bowl hull, cut open so we see the air inside
  const bowl = new THREE.Group();
  T.add(bowl);
  const pts = [];
  for (let i = 0; i <= 16; i++) {
    const a = (i / 16) * Math.PI / 2;
    pts.push(new THREE.Vector2(Math.sin(a) * 2.2 + 0.001, -Math.cos(a) * 1.2));
  }
  add(bowl, new THREE.LatheGeometry(pts, 48), std(0x23305a, 0.45, { side: THREE.DoubleSide }), [0, 0, 0], [0, 0, 0], [1, 1, 0.62]);
  add(bowl, new THREE.TorusGeometry(2.2, 0.08, 10, 48), std(0xd8403a, 0.5), [0, 0, 0], [Math.PI / 2, 0, 0], [1, 0.62, 1], false);
  const air = add(bowl, new THREE.SphereGeometry(2.12, 40, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xdff6ff, transparent: true, opacity: 0.0, depthWrite: false, side: THREE.DoubleSide }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  air.scale.set(1, 1.12 / 2.12, 0.62);
  // clay ball and clay boat
  const clayM = std(0xff7ab8, 0.7);
  const ball = add(T, new THREE.SphereGeometry(0.6, 28, 18), clayM, [0, 0, 0]);
  const cpts = [];
  for (let i = 0; i <= 12; i++) {
    const a = (i / 12) * Math.PI / 2;
    cpts.push(new THREE.Vector2(Math.sin(a) * 1.3 + 0.001, -Math.cos(a) * 0.55));
  }
  const boat = add(T, new THREE.LatheGeometry(cpts, 40), std(0xff7ab8, 0.7, { side: THREE.DoubleSide }), [0, 0, 0], [0, 0, 0], [1.4, 1, 0.8]);
  // bubbles (when things go under)
  return { ...st, tank: T, water, surf, mark, setLevel, nail, toy, bowl, air, ball, boat };
}

// ---------------------------------------------------------------- balance
export function buildScale85() {
  const st = makeStage({ top: 0xd8ecff, bot: 0xfff6e8, floor: 0xbfe8c8, radius: 10 });
  const bal = makeBalance(7, 1.6, 6, 0xff8a3d);
  st.scene.add(bal);
  const waterBlock = add(st.scene, new RoundedBoxGeometry(1.8, 1.3, 1.5, 3, 0.2), new THREE.MeshPhysicalMaterial({ color: 0x4ab0f0, roughness: 0.1, transparent: true, opacity: 0.75 }), [0, 0, 0]);
  const ship = makeShip();
  ship.scale.setScalar(0.28);
  st.scene.add(ship);
  return { ...st, bal, waterBlock, ship };
}
