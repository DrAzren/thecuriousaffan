// Episode 140 sets:
//  - the Episode 085 cave (rock shell, stalactites, glowing crystals and
//    lanterns) with Affan standing in it; a mossy branch high up behind him
//    where a row of cute purple bats (Episode 085 bat, with little feet and
//    sleepy eyelids added) sleep upside down, wings folded; one more bat can
//    sit on the cave floor flapping hard, or hang from a low branch, let go,
//    drop and open its wings to fly;
//  - the foot close-up: a thick branch against a dark cave wall, a big
//    sleeping bat hanging below it; its two feet curl hooked claws (kuku)
//    round the branch and an orange tendon (urat) runs up each leg to the
//    toes; the tendon glows and the claws close tight to lock;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng, lerp } from '../../shared/core.js';
import { add, glow } from '../../shared/props.js';
import { std } from '../../shared/epkit.js';
import { makeBat, buildCave, A_CV } from '../085-gema/worlds.js';

export { A_CV };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const FUR = 0x8a78b8;

// ------------------------------------------------------------- a bat with feet and eyelids
// origin at the body centre; upright the feet are at the bottom (y = -0.5)
export function makeBat140(color = FUR) {
  const b = makeBat(color);
  const fur = std(color, 0.7, { emissive: 0x2a2048, emissiveIntensity: 0.6 });
  const dark = std(0x3a2a4a, 0.6);
  for (const s of [-1, 1]) {
    add(b.root, new THREE.CylinderGeometry(0.035, 0.035, 0.18, 8), dark, [s * 0.1, -0.42, 0]);
    for (const dz of [-0.04, 0.04]) add(b.root, new THREE.ConeGeometry(0.02, 0.07, 6), dark, [s * 0.1, -0.53, dz], [Math.PI, 0, 0]);
  }
  // eyelids: fur spheres over the eyes with a dark closed-eye line
  const lids = new THREE.Group();
  b.root.add(lids);
  for (const s of [-1, 1]) {
    add(lids, new THREE.SphereGeometry(0.085, 12, 10), fur, [s * 0.1, 0.42, 0.27], [0, 0, 0], [1, 1, 0.8], false);
    add(lids, new THREE.TorusGeometry(0.045, 0.012, 6, 12, Math.PI), new THREE.MeshBasicMaterial({ color: 0x1a1020 }), [s * 0.1, 0.41, 0.345], [0, 0, Math.PI], [1, 1, 1], false);
  }
  lids.visible = false;
  // wing pivots (from makeBat: the two groups after the body parts)
  const pivs = b.root.children.filter((c) => c.isGroup && c !== lids);
  // fold: 0 = open (flap), 1 = wrapped round the body
  const pose = (t, { flap = 1, fold = 0, sleep = false, dir = -1 } = {}) => {
    lids.visible = sleep;
    const a = Math.sin(t * 14) * 0.7 * flap * (1 - fold);
    pivs.forEach((p) => {
      const s = p.position.x > 0 ? 1 : -1;
      p.rotation.set(0, -s * 1.25 * fold, s * (a + dir * 1.35 * fold));
    });
  };
  pose(0);
  return { ...b, pose, lids };
}

// ------------------------------------------------------------- the cave
export const PERCH = { y: 5.6, z: -7.0, r: 0.13 };
export const LOW = { x: 2.2, y: 4.0, z: -1.5 }; // the low branch the flying bat drops from
export const GROUND_BAT = V(1.6, 0, -1.0);
export function buildCave140() {
  const w = buildCave();
  const s = w.scene;
  w.bat.root.visible = false;
  w.waves.rings?.forEach?.((r) => (r.visible = false));
  const bark = std(0x6a4a30, 0.85);
  const moss = std(0x4a8a3a, 0.8);
  // high branch behind Affan
  add(s, new THREE.CylinderGeometry(PERCH.r, PERCH.r, 7, 10), bark, [0, PERCH.y, PERCH.z], [0, 0, Math.PI / 2]);
  for (let i = 0; i < 6; i++) add(s, new THREE.SphereGeometry(0.16, 8, 6), moss, [-3 + i * 1.2, PERCH.y + 0.1, PERCH.z], [0, 0, 0], [1.4, 0.5, 1]);
  // the low branch on the right
  add(s, new THREE.CylinderGeometry(0.11, 0.11, 3, 10), bark, [LOW.x, LOW.y, LOW.z], [0, 0, Math.PI / 2]);
  const R = rng(140);
  const sleepers = [-2.0, -1.0, 0, 1.0, 2.0].map((x, i) => {
    const b = makeBat140([FUR, 0x9a86c8, 0x7a68a8][i % 3]);
    b.root.scale.setScalar(0.85);
    b.root.rotation.z = Math.PI;
    b.root.position.set(x, PERCH.y - PERCH.r - 0.5 * 0.85, PERCH.z + 0.02);
    b.root.userData = { x, ph: R() * 6 };
    s.add(b.root);
    return b;
  });
  const flyer = makeBat140();
  s.add(flyer.root);
  const ground = makeBat140(0x9a86c8);
  s.add(ground.root);
  const set = (t, { sleepers: sv = 1, flyer: fl = null, ground: gr = null } = {}) => {
    sleepers.forEach((b, i) => {
      b.root.visible = sv > 0;
      b.root.rotation.set(0, 0.25 * Math.sin(i * 1.3), Math.PI + 0.06 * Math.sin(t * 1.1 + b.root.userData.ph));
      b.pose(t, { fold: 1, sleep: true });
    });
    flyer.root.visible = !!fl;
    if (fl) fl(flyer);
    ground.root.visible = !!gr;
    if (gr) gr(ground);
  };
  set(0);
  return { ...w, sleepers, flyer, ground, set };
}

// ------------------------------------------------------------- the foot close-up
export const RB = 0.34; // branch radius
export const BAT_S = 2.0;
export function buildFoot() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x2a1c18);
  scene.fog = new THREE.Fog(0x2a1c18, 9, 22);
  scene.add(new THREE.HemisphereLight(0xffe8d0, 0x3a2a24, 1.5));
  const key = new THREE.DirectionalLight(0xfff0e0, 1.6);
  key.position.set(3, 5, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xb8a0ff, 0.9);
  rim.position.set(-4, 2, -3);
  scene.add(rim);
  // the rocky back wall
  const R = rng(1140);
  const rockM = std(0x6a4c3a, 0.95, { flatShading: true });
  for (let i = 0; i < 30; i++) add(scene, new THREE.IcosahedronGeometry(0.9 + R() * 0.9, 0), rockM, [(R() - 0.5) * 14, -5 + R() * 11, -4.5 - R() * 1.5], [R(), R(), R()], [1, 1, 1], false);
  for (let i = 0; i < 6; i++) {
    const c = [0x7ac8ff, 0xb98aff, 0x6fe8d0][i % 3];
    const gl = glow(c, 1.4, 0.35);
    gl.position.set((R() - 0.5) * 8, -3 + R() * 6, -3.5);
    scene.add(gl);
  }
  // the branch
  const bark = std(0x7a5236, 0.85);
  add(scene, new THREE.CylinderGeometry(RB, RB, 9, 16), bark, [0, 0, 0], [0, 0, Math.PI / 2]);
  for (let i = 0; i < 10; i++) add(scene, new THREE.TorusGeometry(RB + 0.005, 0.015, 4, 20, 2.2), std(0x5a3a24, 0.9), [-4 + i * 0.85 + R() * 0.3, 0, 0], [0, Math.PI / 2, R() * 6], [1, 1, 1], false);
  add(scene, new THREE.SphereGeometry(0.3, 8, 6), std(0x4a8a3a, 0.8), [-1.6, RB - 0.05, 0.05], [0, 0, 0], [1.6, 0.5, 1.1]);
  // the bat hanging below
  const bat = makeBat140();
  bat.root.scale.setScalar(BAT_S);
  bat.root.rotation.z = Math.PI;
  const hipY = -RB - 0.75;
  bat.root.position.set(0, hipY - 0.5 * BAT_S + 0.15, 0);
  scene.add(bat.root);
  // hide the small feet of the bat (the big feet below replace them)
  bat.root.children.forEach((c) => {
    if (c.isMesh && c.position.y < -0.38) c.visible = false;
  });
  // two big legs, each with a tendon and four hooked claws
  const legM = std(0x4a3a5a, 0.6);
  const clawM = std(0xf4ecd8, 0.35);
  const tendonM = std(0xff8a2d, 0.4, { emissive: 0xff6a00, emissiveIntensity: 0.2 });
  const claws = [];
  const tendons = [];
  for (const fx of [-0.32, 0.32]) {
    const top = V(fx, -RB - 0.02, 0.06), bot = V(fx * 0.55, hipY, 0.05);
    const leg = add(scene, new THREE.CylinderGeometry(0.07, 0.09, 1, 12), legM, [0, 0, 0]);
    leg.position.copy(top).add(bot).multiplyScalar(0.5);
    leg.scale.y = top.distanceTo(bot);
    leg.quaternion.setFromUnitVectors(V(0, 1, 0), top.clone().sub(bot).normalize());
    const ten = add(scene, new THREE.CylinderGeometry(0.034, 0.034, 1, 8), tendonM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    const tt = top.clone().add(V(0, 0, 0.07)), tb = bot.clone().add(V(0, 0, 0.08));
    ten.position.copy(tt).add(tb).multiplyScalar(0.5);
    ten.scale.y = tt.distanceTo(tb);
    ten.quaternion.setFromUnitVectors(V(0, 1, 0), tt.clone().sub(tb).normalize());
    tendons.push(ten);
    // foot pad under the branch
    add(scene, new THREE.SphereGeometry(0.12, 12, 10), legM, [fx, -RB - 0.04, 0.04], [0, 0, 0], [1.6, 0.7, 1.1]);
    for (const dx of [-0.1, 0, 0.1]) {
      // each claw: a torus arc round the branch axis, starting at the bottom
      const piv = new THREE.Group();
      piv.position.set(fx + dx, 0, 0);
      piv.rotation.y = -Math.PI / 2;
      scene.add(piv);
      const arc = new THREE.Mesh(new THREE.TorusGeometry(RB + 0.05, 0.045, 8, 24, 1), clawM);
      arc.rotation.z = -Math.PI / 2;
      piv.add(arc);
      const tip = add(piv, new THREE.ConeGeometry(0.045, 0.14, 8), clawM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
      // a tendon line on each toe
      const tl = new THREE.Mesh(new THREE.TorusGeometry(RB + 0.085, 0.01, 6, 16, 1), tendonM);
      tl.rotation.z = -Math.PI / 2;
      piv.add(tl);
      claws.push({ piv, arc, tip, tl });
    }
  }
  // grip 0 = claws resting half round; 1 = wrapped tight (locked)
  const set = (t, { grip = 0, glowK = 0, sleep = true, sway = 1 } = {}) => {
    const a = lerp(Math.PI * 0.55, Math.PI * 0.98, grip);
    claws.forEach(({ arc, tip, tl }) => {
      arc.geometry.dispose();
      arc.geometry = new THREE.TorusGeometry(RB + 0.05, 0.045, 8, 24, a);
      tl.visible = false;
      // tip at the end of the arc (local xy of the arc, rotated by -pi/2)
      const e = a - Math.PI / 2;
      tip.position.set(Math.cos(e) * (RB + 0.05), Math.sin(e) * (RB + 0.05), 0);
      tip.rotation.z = e;
    });
    tendonM.emissiveIntensity = 0.2 + 1.4 * glowK * (0.75 + 0.25 * Math.sin(t * 10));
    tendonM.color.setHex(0xff9a3d).lerp(new THREE.Color(0xffd23a), glowK);
    bat.root.rotation.set(0, 0, Math.PI + 0.03 * sway * Math.sin(t * 1.2));
    bat.pose(t, { fold: 1, sleep, dir: 1 });
  };
  set(0);
  return { scene, bat, set, clawAt: (i) => claws[i].piv.localToWorld(V(0, RB + 0.1, 0.0)), tendonAt: (i) => tendons[i].position.clone(), head: () => bat.root.localToWorld(V(0, 0.42, 0.3)) };
}
