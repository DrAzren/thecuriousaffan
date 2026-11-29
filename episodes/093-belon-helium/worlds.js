// Episode 093 sets:
//  - the Episode 053 park with Affan and a red balloon on a string (and a
//    second, mouth-blown balloon);
//  - the gas stage: a see-through balloon with a few light helium atoms,
//    surrounded by heavier air particles, and arrows of the push upwards;
//  - the Episode 085 water tank with a striped beach ball;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { add, glow } from '../../shared/props.js';
import { std, makeStage, canvasTex } from '../../shared/epkit.js';
import { buildPark53, A_PK } from '../053-siang-malam/worlds.js';
import { buildTank, TANK } from '../_lib/sets-085-kapal-terapung.js';

export { A_PK, TANK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// a balloon: the knot at the origin, the body above; string hangs below
export function makeBalloon(color = 0xff3a4a, r = 0.5, stringLen = 2.2) {
  const g = new THREE.Group();
  const m = new THREE.MeshPhysicalMaterial({ color, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.1 });
  const body = add(g, new THREE.SphereGeometry(r, 32, 24), m, [0, r * 1.15, 0], [0, 0, 0], [1, 1.18, 1]);
  add(g, new THREE.ConeGeometry(r * 0.16, r * 0.22, 12), m, [0, 0.02, 0], [Math.PI, 0, 0]);
  add(g, new THREE.SphereGeometry(r * 0.22, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 }), [-r * 0.35, r * 1.55, r * 0.6], [0, 0, 0], [0.6, 1, 0.4], false);
  const string = add(g, new THREE.CylinderGeometry(0.008, 0.008, 1, 6), std(0xffffff, 0.6), [0, -0.5, 0], [0, 0, 0], [1, 1, 1], false);
  const setString = (L) => {
    string.visible = L > 0.01;
    string.scale.y = Math.max(0.01, L);
    string.position.y = -L / 2;
  };
  setString(stringLen);
  return { g, body, mat: m, setString };
}

// ------------------------------------------------------------------ park
export function buildPark() {
  const w = buildPark53();
  w.ball.visible = false;
  const red = makeBalloon(0xff3a4a, 0.32, 1.3);
  w.scene.add(red.g);
  const blue = makeBalloon(0x3fa2ff, 0.32, 0);
  w.scene.add(blue.g);
  return { ...w, red, blue };
}

// ------------------------------------------------------------- gas stage
export function buildGas() {
  const st = makeStage({ top: 0xd8ecff, bot: 0xf8fdff, floor: null });
  const s = st.scene;
  const R = rng(93);
  const shell = add(s, new THREE.SphereGeometry(2.2, 40, 28), new THREE.MeshPhysicalMaterial({ color: 0xff5a6a, roughness: 0.2, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide }), [0, 2.6, 0], [0, 0, 0], [1, 1.18, 1], false);
  shell.renderOrder = 6;
  add(s, new THREE.ConeGeometry(0.3, 0.4, 16), std(0xff5a6a, 0.3), [0, -0.1, 0], [Math.PI, 0, 0]);
  add(s, new THREE.CylinderGeometry(0.02, 0.02, 3, 6), std(0xffffff, 0.6), [0, -1.8, 0]);
  // helium atoms: few, small, purple, bouncing inside
  const he = Array.from({ length: 9 }, () => {
    const m = add(s, new THREE.SphereGeometry(0.2, 16, 12), std(0xb07aff, 0.35, { emissive: 0x3a1a70, emissiveIntensity: 0.4 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { p: V((R() - 0.5) * 2.4, 2.6 + (R() - 0.5) * 2.8, (R() - 0.5) * 1.6), v: V(R() - 0.5, R() - 0.5, R() - 0.5).normalize(), ph: R() * 6 };
    return m;
  });
  // air particles: many, bigger, blue, outside the balloon
  const air = [];
  for (let i = 0; i < 90; i++) {
    const p = V((R() - 0.5) * 11, -4 + R() * 13, (R() - 0.5) * 4 - 1);
    const d = Math.hypot(p.x / 2.4, (p.y - 2.6) / 2.8, p.z / 2.4);
    if (d < 1.15) continue;
    const g = new THREE.Group();
    g.position.copy(p);
    s.add(g);
    const mm = std(0x3fa2ff, 0.4);
    add(g, new THREE.SphereGeometry(0.3, 14, 10), mm, [-0.22, 0, 0], [0, 0, 0], [1, 1, 1], false);
    add(g, new THREE.SphereGeometry(0.3, 14, 10), mm, [0.22, 0, 0], [0, 0, 0], [1, 1, 1], false);
    g.userData = { p: p.clone(), ph: R() * 6 };
    air.push(g);
  }
  const set = (t, { heOn = 1, airOn = 1, shellOn = 1 } = {}) => {
    shell.visible = shellOn > 0.01;
    he.forEach((m) => {
      const u = m.userData;
      m.visible = heOn > 0.01;
      m.position.copy(u.p).addScaledVector(u.v, 0.5 * Math.sin(t * 2.4 + u.ph));
      m.scale.setScalar(heOn);
    });
    air.forEach((g) => {
      const u = g.userData;
      g.visible = airOn > 0.01;
      g.position.copy(u.p).add(V(0.15 * Math.sin(t * 1.5 + u.ph), 0.15 * Math.cos(t * 1.2 + u.ph), 0));
      g.rotation.z = t * 0.5 + u.ph;
      g.scale.setScalar(airOn);
    });
  };
  set(0);
  return { ...st, set };
}

// -------------------------------------------------------- tank + beach ball
export function buildTank93() {
  const w = buildTank();
  w.nail.visible = w.toy.visible = w.bowl.visible = w.ball.visible = w.boat.visible = false;
  const tex = canvasTex(512, 256, (g, W, H) => {
    const cols = ['#ff5a5a', '#ffffff', '#3fa2ff', '#ffffff', '#ffcf33', '#ffffff'];
    cols.forEach((c, i) => {
      g.fillStyle = c;
      g.fillRect((i * W) / cols.length, 0, W / cols.length + 1, H);
    });
  });
  const ball = add(w.tank, new THREE.SphereGeometry(0.8, 32, 24), std(0xffffff, 0.35, { map: tex }), [0, 0, 0]);
  return { ...w, beach: ball };
}
