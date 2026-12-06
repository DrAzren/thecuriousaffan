// Episode 096 sets:
//  - the Episode 031 living room, with a red drop on Affan's fingertip;
//  - the blood vessel: a see-through pink tube with red blood cells (dimpled
//    discs) flowing along, blue oxygen bubbles that hop on and turn them
//    bright red, and one big cell opened up to show its iron dots;
//  - the arm: a forearm with blue-looking veins under the skin and a cut-away
//    window that shows the blood inside is still red;
//  - the sea: the Episode 084 squid with a drop of blue blood;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glowTex } from '../../shared/props.js';
import { std, makeStage, gradientSky } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { buildLivingRoom } from '../031-geletek-diri-sendiri/worlds.js';
import { makeSquid } from '../084-dakwat-sotong/worlds.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const A_LR = V(0.6, 0, 0.6);

export function buildRoom96() {
  const w = buildLivingRoom();
  w.kak.root.visible = false;
  const drop = add(w.scene, new THREE.SphereGeometry(0.045, 14, 10), std(0xd8323a, 0.2, { emissive: 0x500808, emissiveIntensity: 0.3 }), [0, 0, 0], [0, 0, 0], [1, 1.2, 1], false);
  return { ...w, drop };
}

// a dimpled red blood cell
function makeCell(col = 0xc8282e) {
  const g = new THREE.Group();
  const m = std(col, 0.35, { emissive: col, emissiveIntensity: 0.12 });
  add(g, new THREE.TorusGeometry(0.32, 0.16, 14, 28), m, [0, 0, 0]);
  add(g, new THREE.CylinderGeometry(0.3, 0.3, 0.12, 24), m, [0, 0, 0], [Math.PI / 2, 0, 0]);
  g.userData.m = m;
  return g;
}

export function buildVessel() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x3a0a14);
  scene.add(new THREE.HemisphereLight(0xffe0e8, 0x501020, 1.4));
  const key = new THREE.DirectionalLight(0xfff0f0, 1.6);
  key.position.set(2, 6, 8);
  scene.add(key);
  const R = rng(96);
  // the tube we look into
  add(scene, new THREE.CylinderGeometry(3.2, 3.2, 60, 40, 1, true), std(0xd86078, 0.6, { side: THREE.BackSide }), [0, 0, 0], [0, 0, Math.PI / 2], [1, 1, 1], false);
  for (let i = 0; i < 30; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffb0c0, transparent: true, opacity: 0.25, depthWrite: false }));
    s.position.set(-28 + R() * 56, (R() - 0.5) * 5, -2.5 - R());
    s.scale.setScalar(1 + R() * 2);
    scene.add(s);
  }
  const cells = Array.from({ length: 34 }, () => {
    const c = makeCell(0x9a1e2a);
    c.userData.p = V(-20 + R() * 40, (R() - 0.5) * 4, (R() - 0.5) * 3);
    c.userData.r = V(R() * 6, R() * 6, R() * 6);
    c.userData.ox = R();
    scene.add(c);
    return c;
  });
  const oxM = new THREE.MeshStandardMaterial({ color: 0x6fd0ff, emissive: 0x2a7aff, emissiveIntensity: 0.5, roughness: 0.2 });
  const ox = Array.from({ length: 34 }, () => add(scene, new THREE.SphereGeometry(0.09, 10, 8), oxM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false));
  // a big cell opened to show iron inside
  const big = makeCell(0xd8323a);
  big.scale.setScalar(4.2);
  big.position.set(0, 0, 1.5);
  scene.add(big);
  const iron = new THREE.Group();
  big.add(iron);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    add(iron, new THREE.SphereGeometry(0.05, 12, 10), std(0xc8b070, 0.3, { metalness: 0.6, emissive: 0x6a5020, emissiveIntensity: 0.3 }), [Math.cos(a) * 0.32, Math.sin(a) * 0.32, 0.2]);
  }
  // flow: speed, oxy 0..1 (cells get oxygen and brighten), big 0..1
  const set = (t, { flow = 1, oxy = 0, bigK = 0 } = {}) => {
    cells.forEach((c, i) => {
      const u = c.userData;
      const x = ((u.p.x + t * 2.2 * flow + 20) % 40) - 20;
      c.position.set(x, u.p.y + 0.2 * Math.sin(t + i), u.p.z);
      c.rotation.set(u.r.x + t * 0.6, u.r.y + t * 0.4, u.r.z);
      const got = oxy > u.ox;
      c.userData.m.color.setHex(got ? 0xff2a2a : 0x9a1e2a);
      c.userData.m.emissive.setHex(got ? 0xff2a2a : 0x9a1e2a);
      c.visible = bigK < 0.98 || Math.abs(x) > 3;
      const o = ox[i];
      o.visible = got;
      o.position.copy(c.position).add(V(0.25, 0.25, 0.2));
    });
    big.visible = bigK > 0.01;
    big.scale.setScalar(4.2 * Math.max(0.001, bigK));
    big.rotation.set(0.2, 0.3 + t * 0.2, 0);
  };
  set(0);
  return { scene, cells, set, big };
}

export function buildArm() {
  const st = makeStage({ top: 0xfff0e8, bot: 0xfff8f4, floor: null });
  const arm = new THREE.Group();
  st.scene.add(arm);
  const skin = new THREE.MeshStandardMaterial({ color: 0xe8b090, roughness: 0.6, transparent: true, opacity: 0.88 });
  add(arm, new THREE.CapsuleGeometry(1.0, 7, 12, 32), skin, [0, 0, 0], [0, 0, Math.PI / 2], [1, 1, 0.8]);
  const vein = std(0x5a7ad8, 0.5);
  const R = rng(961);
  for (let i = 0; i < 3; i++) {
    const pts = [];
    for (let k = 0; k <= 8; k++) pts.push(V(-3.6 + k * 0.9, -0.2 + i * 0.3 + 0.15 * Math.sin(k * 1.3 + i), 0.72));
    add(arm, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.07, 8, false), vein, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  }
  // cut-away window showing red blood inside a vein
  const win = new THREE.Group();
  win.position.set(0.4, 0.1, 0.8);
  arm.add(win);
  add(win, new THREE.CircleGeometry(0.75, 32), std(0xffe0e0, 0.6), [0, 0, 0.02], [0, 0, 0], [1, 1, 1], false);
  add(win, new THREE.CylinderGeometry(0.28, 0.28, 1.5, 20), std(0xd8323a, 0.3, { emissive: 0x500808, emissiveIntensity: 0.3 }), [0, 0, 0.1], [0, 0, Math.PI / 2], [1, 1, 0.4], false);
  add(win, new THREE.TorusGeometry(0.78, 0.06, 8, 40), std(0x17256b, 0.5), [0, 0, 0.03], [0, 0, 0], [1, 1, 1], false);
  const set = (k) => win.scale.setScalar(Math.max(0.001, k));
  set(0);
  return { ...st, arm, set };
}

export function buildSea96() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x0a3a6a, 0x3aa0d8, -0.4, 0.6, 300);
  scene.add(sky);
  scene.fog = new THREE.Fog(0x1a5a8a, 10, 40);
  scene.add(new THREE.HemisphereLight(0xbfe8ff, 0x0a2a4a, 1.4));
  const key = new THREE.DirectionalLight(0xffffff, 1.4);
  key.position.set(2, 10, 6);
  scene.add(key);
  add(scene, new THREE.PlaneGeometry(80, 80), std(0xe8d8a8, 0.9), [0, -3, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  const squid = makeSquid();
  squid.root.scale.setScalar(1.6);
  squid.root.position.set(-0.6, 0.6, 0);
  scene.add(squid.root);
  const drop = add(scene, new THREE.SphereGeometry(0.45, 24, 18), new THREE.MeshStandardMaterial({ color: 0x2f6bff, emissive: 0x1a3aaa, emissiveIntensity: 0.5, roughness: 0.15 }), [1.6, 2.0, 0.5], [0, 0, 0], [1, 1.25, 1], false);
  const rdrop = add(scene, new THREE.SphereGeometry(0.45, 24, 18), new THREE.MeshStandardMaterial({ color: 0xd8323a, emissive: 0x6a0a0a, emissiveIntensity: 0.4, roughness: 0.15 }), [-1.6, 2.0, 0.5], [0, 0, 0], [1, 1.25, 1], false);
  return { scene, sky, squid, drop, rdrop };
}
