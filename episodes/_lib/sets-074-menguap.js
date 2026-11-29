// Sets from the retired Episode 074 (Kenapa Kita Menguap?, a repeat of Episode 027),
// kept because Episodes 077 and 082 reuse the evening room and the womb bubble.
// Episode 074 sets:
//  - the Episode 031 living room in the evening, with Affan;
//  - the brain stage: a pink brain that glows warm, a little fan, and cool
//    air (blue streaks) that cools it down to a fresh blue;
//  - the yawn line: Affan, Kakak, Mama and a friend standing in a row, each
//    yawning in turn;
//  - the womb bubble: a soft pink bubble with a tiny baby (Episode 071) inside;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { makeAffan, AFFAN } from '../../shared/affan.js';
import { add, glow } from '../../shared/props.js';
import { std, gradientSky, makeStage, recolor } from '../../shared/epkit.js';
import { buildLivingRoom, makeKakak } from '../031-geletek-diri-sendiri/worlds.js';
import { makeMama } from '../038-bawang-menangis/worlds.js';
import { makeBaby } from '../071-kelahiran-bayi/worlds.js';

export const A_STAND = new THREE.Vector3(0.6, 0, 0.6);

// ----------------------------------------------------------- living room
export function buildRoom() {
  const w = buildLivingRoom();
  w.kak.root.visible = false;
  // evening: warmer, dimmer light and a lamp glow
  w.scene.background = new THREE.Color(0xe8d4b8);
  w.key.intensity = 1.6;
  w.key.color.setHex(0xffd8a8);
  const lamp = new THREE.PointLight(0xffc880, 6, 10, 2);
  lamp.position.set(-3.5, 3.0, 0.5);
  w.scene.add(lamp);
  return w;
}

// ------------------------------------------------------------ the brain
function lumpy(rx, ry, rz, seed) {
  const g = new THREE.SphereGeometry(1, 96, 64);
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
export function buildBrainStage() {
  const st = makeStage({ top: 0x2a3a7a, bot: 0x101830, floor: null });
  const s = st.scene;
  const R = rng(74);
  for (let i = 0; i < 30; i++) {
    const b = glow([0x8fb8ff, 0xffb0d0, 0xffffff][i % 3], 0.6 + R() * 1.5, 0.3);
    b.position.set((R() - 0.5) * 18, -3 + R() * 14, -8 - R() * 6);
    s.add(b);
  }
  const brain = new THREE.Group();
  brain.position.set(0, 4, 0);
  s.add(brain);
  const mat = std(0xff9ab0, 0.55, { emissive: 0xff5030, emissiveIntensity: 0.0 });
  for (const sx of [-1, 1]) add(brain, lumpy(1.15, 1.25, 1.6, 74 + sx), mat, [sx * 1.05, 0, 0]);
  add(brain, lumpy(0.9, 0.55, 0.7, 77), std(0xf08aa0, 0.6), [0, -0.95, -1.0]);
  add(brain, new THREE.CylinderGeometry(0.28, 0.2, 1.2, 16), std(0xf0a0b0, 0.6), [0, -1.6, -0.5], [0.3, 0, 0]);
  const heat = glow(0xff6a30, 7, 0);
  heat.position.set(0, 4, 0.5);
  s.add(heat);
  const cool = glow(0x5fb8ff, 7, 0);
  cool.position.set(0, 4, 0.5);
  s.add(cool);
  // a little fan to the side
  const fan = new THREE.Group();
  fan.position.set(3.2, 6.6, 0.8);
  s.add(fan);
  add(fan, new THREE.TorusGeometry(0.9, 0.06, 8, 40), std(0xdfe4ef, 0.3), [0, 0, 0]);
  add(fan, new THREE.CylinderGeometry(0.16, 0.16, 0.2, 16), std(0x3fa2ff, 0.4), [0, 0, 0], [Math.PI / 2, 0, 0]);
  const blades = new THREE.Group();
  fan.add(blades);
  for (let i = 0; i < 3; i++) add(blades, new THREE.SphereGeometry(0.4, 16, 10), std(0x8fd0ff, 0.4, { emissive: 0x2a5a8a, emissiveIntensity: 0.3 }), [Math.cos((i / 3) * Math.PI * 2) * 0.45, Math.sin((i / 3) * Math.PI * 2) * 0.45, 0], [0, 0, (i / 3) * Math.PI * 2], [1.1, 0.4, 0.1]);
  fan.rotation.y = -0.5;
  // cool air streaks
  const streaks = Array.from({ length: 14 }, (_, i) => {
    const m = add(s, new THREE.CapsuleGeometry(0.05, 1.2, 4, 8), new THREE.MeshBasicMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0, depthWrite: false }), [0, 0, 0], [0, 0, Math.PI / 2], [1, 1, 1], false);
    m.userData = { y: 2.6 + R() * 3, z: (R() - 0.5) * 2, ph: R() };
    return m;
  });
  // a thermometer
  const thermo = new THREE.Group();
  thermo.position.set(-3.2, 4.0, 0.5);
  s.add(thermo);
  add(thermo, new THREE.CapsuleGeometry(0.28, 3.0, 8, 16), std(0xffffff, 0.2, { transparent: true, opacity: 0.6 }), [0, 0, 0]);
  add(thermo, new THREE.SphereGeometry(0.45, 20, 14), std(0xffffff, 0.2, { transparent: true, opacity: 0.6 }), [0, -1.8, 0]);
  const bulb = add(thermo, new THREE.SphereGeometry(0.36, 20, 14), std(0xff4d3a, 0.3, { emissive: 0xff2010, emissiveIntensity: 0.4 }), [0, -1.8, 0]);
  const col = add(thermo, new THREE.CylinderGeometry(0.14, 0.14, 1, 12), bulb.material, [0, 0, 0]);
  // warm: 0..1 (1 hot); air: streak strength 0..1
  function set(t, warm, air) {
    mat.emissiveIntensity = 0.45 * warm;
    mat.color.setHex(0xff9ab0).lerp(new THREE.Color(0xa8d8ff), 0.55 * (1 - warm));
    heat.material.opacity = 0.55 * warm;
    cool.material.opacity = 0.45 * (1 - warm) * air;
    blades.rotation.z = t * (2 + 14 * air);
    streaks.forEach((m, i) => {
      const u = m.userData;
      const ph = (t * 0.9 + u.ph) % 1;
      m.visible = air > 0.02;
      m.position.set(3.0 - ph * 5.2, u.y + 0.2 * Math.sin(t * 3 + i), u.z + 0.6);
      m.material.opacity = 0.8 * air * Math.sin(ph * Math.PI);
    });
    const h = 0.4 + 2.4 * warm;
    col.scale.y = h;
    col.position.y = -1.6 + h / 2;
    const c = new THREE.Color(0x3fa2ff).lerp(new THREE.Color(0xff4d3a), warm);
    bulb.material.color.copy(c);
    bulb.material.emissive.copy(c).multiplyScalar(0.5);
    brain.rotation.y = 0.35 * Math.sin(t * 0.6);
  }
  set(0, 1, 0);
  return { ...st, brain, fan, set };
}

// ------------------------------------------------------------ yawn line
export function buildYawnLine() {
  const st = makeStage({ top: 0xffe0b8, bot: 0xfff6e8, floor: 0xffd8a8, radius: 8 });
  const s = st.scene;
  const R = rng(741);
  for (let i = 0; i < 14; i++) {
    const b = glow([0xffd8a0, 0xffc0d0, 0xbfe6ff][i % 3], 2 + R() * 3, 0.3);
    b.position.set((R() - 0.5) * 20, 2 + R() * 10, -12 - R() * 6);
    s.add(b);
  }
  const aff = makeAffan();
  const kak = makeKakak();
  const mama = makeMama();
  const friend = makeAffan();
  recolor(friend.root, [[AFFAN.navy, 0x2f8a5a], [AFFAN.shirt, 0xffe08a], [AFFAN.peach, 0xffd84a], [AFFAN.pants, 0x3a3a5a]]);
  friend.parts.glasses.visible = false;
  const crew = [aff, kak, mama, friend];
  crew.forEach((c, i) => {
    c.root.scale.setScalar(i === 2 ? 1.05 : 0.85);
    c.root.position.set(-2.85 + i * 1.9, 0, i % 2 ? -0.4 : 0.3);
    s.add(c.root);
  });
  return { ...st, crew };
}

// ---------------------------------------------------------- womb bubble
export function buildWomb() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0xffd0e0, 0xfff0f6, -0.5, 0.8);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd0a0b0, 1.5));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(-3, 6, 8);
  scene.add(key);
  const R = rng(742);
  for (let i = 0; i < 22; i++) {
    const b = glow([0xffb0d0, 0xffffff, 0xffd8e8][i % 3], 0.8 + R() * 2, 0.35);
    b.position.set((R() - 0.5) * 16, -4 + R() * 14, -6 - R() * 6);
    scene.add(b);
  }
  const bub = add(scene, new THREE.SphereGeometry(2.6, 48, 32), new THREE.MeshStandardMaterial({ color: 0xff9ab8, roughness: 0.3, transparent: true, opacity: 0.35, emissive: 0xff7aa0, emissiveIntensity: 0.2, depthWrite: false }), [0, 2.6, 0], [0, 0, 0], [1, 1, 1], false);
  const rim = glow(0xff9ab8, 7.5, 0.4);
  rim.position.set(0, 2.6, -0.5);
  scene.add(rim);
  const baby = makeBaby({ wrap: 0xfff0a8, hat: 0xffc2d6, s: 1.4 });
  baby.position.set(0.3, 2.3, 0.2);
  baby.rotation.set(Math.PI / 2 - 0.2, 0, 0.3);
  scene.add(baby);
  // little hearts drifting
  const hearts = Array.from({ length: 6 }, (_, i) => {
    const h = glow(0xff5c9a, 0.6, 0.8);
    h.userData = { ph: i / 6, x: (R() - 0.5) * 4 };
    scene.add(h);
    return h;
  });
  function set(t, yawn) {
    baby.userData.breathe(t);
    const m = baby.userData.mouth;
    m.scale.set(1 + 1.2 * yawn, 1 + 2.5 * yawn, 1);
    baby.userData.lids.forEach((l) => l.scale.set(1, 1, 1));
    bub.scale.setScalar(1 + 0.02 * Math.sin(t * 2));
    hearts.forEach((h) => {
      const u = (t * 0.25 + h.userData.ph) % 1;
      h.position.set(h.userData.x, 0.5 + u * 5, 1.5);
      h.material.opacity = 0.7 * Math.sin(u * Math.PI);
    });
  }
  set(0, 0);
  return { scene, sky, baby, bub, set };
}
