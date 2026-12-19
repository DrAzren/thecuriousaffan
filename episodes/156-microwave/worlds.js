// Episode 156 sets:
//  - the Episode 038 kitchen (onion, knife and Mama hidden) with a toy
//    microwave on the island: mint body, a door with a dark window that
//    swings open on 'Ting!', buttons and a little display, a light inside, a
//    turning glass plate and a bowl of rice that steams;
//  - the cutaway microwave: a big see-through microwave on a stage; the
//    box on the side (the part that makes the waves) sends out glowing,
//    wiggly microwave lines that bounce off the metal walls through the bowl
//    of rice; for the fact a plate with a gold metal rim crackles with small
//    sparks (shown as a warning);
//  - inside the food: a close-up world of water particles (one big red
//    oxygen ball with two white hydrogen balls) that wiggle faster and
//    faster, bump and rub against each other, and glow red and hot with heat
//    shimmer;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, makeStage, canvasTex } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';
import { buildKitchen, ISLAND_TOP } from '../038-bawang-menangis/worlds.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const RICE_W = new THREE.Color(0xfffaf0), RICE_H = new THREE.Color(0xffa860);
const clamp = (x) => Math.max(0, Math.min(1, x));

// ------------------------------------------------------------- rice bowl
function makeRiceBowl(r = 0.22) {
  const g = new THREE.Group();
  add(g, new THREE.SphereGeometry(r, 28, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), std(0xffffff, 0.3, { side: THREE.DoubleSide }), [0, r * 0.9, 0]);
  add(g, new THREE.TorusGeometry(r, r * 0.05, 8, 32), std(0x2f9bff, 0.4), [0, r * 0.9, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  add(g, new THREE.CylinderGeometry(r * 0.45, r * 0.5, r * 0.15, 20), std(0xffffff, 0.3), [0, r * 0.07, 0]);
  const riceM = std(0xfffaf0, 0.8, { emissive: 0xff6a1a, emissiveIntensity: 0 });
  const rice = add(g, new THREE.SphereGeometry(r * 0.95, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), riceM, [0, r * 0.82, 0], [0, 0, 0], [1, 0.55, 1]);
  // a few grains on top
  const R = rng(156);
  for (let i = 0; i < 14; i++) {
    const a = R() * Math.PI * 2, d = R() * r * 0.7;
    add(g, new THREE.CapsuleGeometry(r * 0.04, r * 0.09, 3, 6), riceM, [Math.cos(a) * d, r * 0.82 + r * 0.5 * Math.sqrt(1 - (d / r) ** 2) * 0.55, Math.sin(a) * d], [R() * 3, R() * 3, R() * 3], [1, 1, 1], false);
  }
  return { g, riceM, rice };
}
function makeSteam(parent, n, size) {
  return Array.from({ length: n }, (_, i) => {
    const s = glow(0xffffff, size, 0);
    s.material.blending = THREE.NormalBlending;
    s.userData.ph = i / n;
    parent.add(s);
    return s;
  });
}
function setSteam(steam, t, at, k, rise = 0.6, spread = 0.12) {
  steam.forEach((s, i) => {
    const u = (t * 0.45 + s.userData.ph) % 1;
    s.position.copy(at).add(V(Math.sin(i * 2.1 + t * 1.5) * spread * (0.4 + u), u * rise, Math.cos(i * 1.7) * spread * 0.5));
    s.material.opacity = 0.55 * k * Math.sin(Math.PI * u);
    s.visible = k > 0.01;
  });
}

// ------------------------------------------------------------- toy microwave (front +z)
function panelTex() {
  return canvasTex(128, 256, (g) => {
    g.fillStyle = '#dfe6ee';
    g.fillRect(0, 0, 128, 256);
    g.fillStyle = '#1a2a3a';
    g.fillRect(14, 16, 100, 44);
    g.fillStyle = '#5fe0a0';
    g.font = 'bold 30px sans-serif';
    g.textAlign = 'center';
    g.fillText('0:00', 64, 50);
    const cols = ['#ff8a3d', '#2f9bff', '#ffcf33', '#ff5c9a', '#7a5cf0', '#20b8a0'];
    for (let i = 0; i < 6; i++) {
      g.fillStyle = cols[i];
      g.beginPath();
      g.arc(38 + (i % 2) * 52, 96 + Math.floor(i / 2) * 44, 16, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = '#2fbf5f';
    g.beginPath();
    g.roundRect(20, 214, 88, 30, 12);
    g.fill();
  });
}
export function makeMicrowave(body = 0x7fd8c8) {
  const g = new THREE.Group();
  const W = 1.1, H = 0.64, D = 0.72;
  const bodyM = std(body, 0.4);
  // shell: top, bottom, back, sides (open front)
  add(g, new RoundedBoxGeometry(W, 0.06, D, 2, 0.02), bodyM, [0, H - 0.03, 0]);
  add(g, new RoundedBoxGeometry(W, 0.06, D, 2, 0.02), bodyM, [0, 0.03, 0]);
  add(g, new THREE.BoxGeometry(W, H, 0.04), bodyM, [0, H / 2, -D / 2 + 0.02]);
  add(g, new THREE.BoxGeometry(0.04, H, D), bodyM, [-W / 2 + 0.02, H / 2, 0]);
  add(g, new THREE.BoxGeometry(0.3, H, D), bodyM, [W / 2 - 0.15, H / 2, 0]);
  // inside walls (light grey) and light
  const inM = std(0xf2f0e8, 0.6, { emissive: 0xffd88a, emissiveIntensity: 0 });
  add(g, new THREE.BoxGeometry(W - 0.36, H - 0.14, 0.01), inM, [-0.13, H / 2, -D / 2 + 0.05], [0, 0, 0], [1, 1, 1], false);
  add(g, new THREE.BoxGeometry(W - 0.36, 0.01, D - 0.1), inM, [-0.13, 0.065, 0], [0, 0, 0], [1, 1, 1], false);
  const light = new THREE.PointLight(0xffd88a, 0, 1.5);
  light.position.set(-0.13, H - 0.12, 0);
  g.add(light);
  // control panel
  add(g, new THREE.PlaneGeometry(0.26, 0.56), new THREE.MeshBasicMaterial({ map: panelTex(), toneMapped: false }), [W / 2 - 0.15, H / 2, D / 2 + 0.002], [0, 0, 0], [1, 1, 1], false);
  // glass plate + bowl
  const plate = new THREE.Group();
  plate.position.set(-0.13, 0.08, 0);
  g.add(plate);
  add(plate, new THREE.CylinderGeometry(0.28, 0.28, 0.015, 32), new THREE.MeshStandardMaterial({ color: 0xe8f6ff, roughness: 0.05, transparent: true, opacity: 0.6 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const bowl = makeRiceBowl(0.16);
  bowl.g.position.y = 0.01;
  plate.add(bowl.g);
  // door on a hinge at the left edge
  const door = new THREE.Group();
  door.position.set(-W / 2, H / 2, D / 2);
  g.add(door);
  add(door, new RoundedBoxGeometry(W - 0.3, H - 0.02, 0.05, 2, 0.02), std(0xf6fbfa, 0.4), [(W - 0.3) / 2, 0, 0.025]);
  add(door, new THREE.PlaneGeometry(W - 0.5, H - 0.2), new THREE.MeshStandardMaterial({ color: 0x1a2430, roughness: 0.1, transparent: true, opacity: 0.55 }), [(W - 0.3) / 2, 0, 0.052], [0, 0, 0], [1, 1, 1], false);
  add(door, new THREE.BoxGeometry(0.04, H - 0.2, 0.05), std(0x9aa4b4, 0.3, { metalness: 0.5 }), [W - 0.36, 0, 0.08]);
  const steam = makeSteam(g, 8, 0.22);
  const set = (t, { open = 0, on = 0, spin = 0, steamK = 0, hot = 0 } = {}) => {
    door.rotation.y = -1.9 * open;
    inM.emissiveIntensity = 0.6 * on;
    light.intensity = 2.5 * on;
    plate.rotation.y = spin;
    bowl.riceM.emissiveIntensity = 0.35 * hot;
    setSteam(steam, t, plate.position.clone().add(V(0, 0.22, 0)), steamK, 0.5, 0.06);
  };
  set(0);
  return { g, set, bowlAt: () => bowl.g.getWorldPosition(V()), W, H, D };
}

// ------------------------------------------------------------- kitchen
export const A_KT = V(1.05, 0, 0.1);
export const MW_AT = V(-0.35, ISLAND_TOP, -0.85);
export function buildKitchen156() {
  const k = buildKitchen();
  for (const o of [k.onion, k.coldOnion, k.knife, k.shine, ...(k.pieces || []), ...(k.tears || [])]) if (o) o.visible = false;
  k.mama.root.visible = false;
  k.aff.root.scale.setScalar(0.62);
  const mw = makeMicrowave();
  mw.g.position.copy(MW_AT);
  mw.g.rotation.y = 0.3;
  mw.g.scale.setScalar(1.15);
  k.scene.add(mw.g);
  return { ...k, mw };
}

// ------------------------------------------------------------- wave beads
// a wiggly line of glowing beads between two points; set(t, k, phase)
function makeWave(parent, a, b, { n = 46, amp = 0.12, waves = 4, color = 0xc07cff, size = 0.1, depthTest = true } = {}) {
  const beads = Array.from({ length: n }, () => {
    const s = glow(color, size, 0);
    s.material.depthTest = depthTest;
    parent.add(s);
    return s;
  });
  const dir = b.clone().sub(a);
  const side = V(0, 1, 0).cross(dir).normalize();
  const up = dir.clone().cross(side).normalize();
  return (t, k, speed = 6, draw = 1) => beads.forEach((s, i) => {
    const u = i / (n - 1);
    const ph = u * waves * Math.PI * 2 - t * speed;
    s.position.copy(a).addScaledVector(dir, u).addScaledVector(up, Math.sin(ph) * amp);
    s.material.opacity = k * (u <= draw ? 0.95 : 0);
    s.visible = k > 0.01 && u <= draw;
  });
}

// ------------------------------------------------------------- cutaway microwave
export function buildCutaway() {
  const st = makeStage({ top: 0xd8c8ff, bot: 0xfff4f8, floor: 0xe8e0ff, radius: 10 });
  const s = st.scene;
  const S = 3.2; // scale of the big microwave
  const box = new THREE.Group();
  s.add(box);
  const W = 1.1 * S, H = 0.64 * S, D = 0.72 * S;
  const bodyM = std(0x7fd8c8, 0.4);
  const metal = std(0xd8dde4, 0.25, { metalness: 0.6 });
  add(box, new RoundedBoxGeometry(W, 0.12, D, 2, 0.04), bodyM, [0, H - 0.06, 0]);
  add(box, new RoundedBoxGeometry(W, 0.12, D, 2, 0.04), bodyM, [0, 0.06, 0]);
  add(box, new THREE.BoxGeometry(W, H, 0.08), metal, [0, H / 2, -D / 2 + 0.04]);
  add(box, new THREE.BoxGeometry(0.08, H, D), metal, [-W / 2 + 0.04, H / 2, 0]);
  // the side compartment with the wave maker
  const side = new THREE.Group();
  side.position.set(W / 2 - 0.5, 0, 0);
  box.add(side);
  add(side, new THREE.BoxGeometry(0.08, H, D), metal, [-0.5, H / 2, 0]);
  add(side, new THREE.BoxGeometry(0.9, H, D), new THREE.MeshStandardMaterial({ color: 0x7fd8c8, roughness: 0.4, transparent: true, opacity: 0.35 }), [0, H / 2, 0], [0, 0, 0], [1, 1, 1], false);
  const mag = add(side, new RoundedBoxGeometry(0.5, 0.5, 0.5, 3, 0.08), std(0xff8a3d, 0.4, { emissive: 0xff5a1a, emissiveIntensity: 0 }), [0, H * 0.62, 0]);
  for (let i = 0; i < 4; i++) add(side, new THREE.BoxGeometry(0.56, 0.03, 0.56), std(0x9aa4b4, 0.3, { metalness: 0.5 }), [0, H * 0.62 - 0.2 + i * 0.13, 0], [0, 0, 0], [1, 1, 1], false);
  const magGlow = glow(0xffa040, 1.0, 0);
  magGlow.position.set(W / 2 - 0.5, H * 0.62, 0.3);
  box.add(magGlow);
  // glass turntable + rice bowl
  const plate = new THREE.Group();
  plate.position.set(-0.45, 0.13, 0);
  box.add(plate);
  add(plate, new THREE.CylinderGeometry(0.9, 0.9, 0.04, 40), new THREE.MeshStandardMaterial({ color: 0xe8f6ff, roughness: 0.05, transparent: true, opacity: 0.6 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const bowl = makeRiceBowl(0.5);
  bowl.g.position.y = 0.02;
  plate.add(bowl.g);
  // the metal-rimmed plate (fact), with sparks round the gold rim
  const fancy = new THREE.Group();
  fancy.position.y = 0.04;
  plate.add(fancy);
  add(fancy, new THREE.CylinderGeometry(0.72, 0.6, 0.07, 40), std(0xffffff, 0.3), [0, 0.035, 0]);
  add(fancy, new THREE.TorusGeometry(0.66, 0.035, 8, 48), std(0xe8b830, 0.2, { metalness: 0.9, emissive: 0x6a4a00, emissiveIntensity: 0.3 }), [0, 0.075, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  add(fancy, new THREE.TorusGeometry(0.4, 0.02, 8, 40), std(0xe8b830, 0.2, { metalness: 0.9, emissive: 0x6a4a00, emissiveIntensity: 0.3 }), [0, 0.072, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  const sparks = Array.from({ length: 10 }, (_, i) => {
    const sp = glow(i % 2 ? 0xfff0a0 : 0x8ad8ff, 0.8, 0);
    sp.userData.a = (i / 10) * Math.PI * 2;
    fancy.add(sp);
    return sp;
  });
  fancy.visible = false;
  // microwaves bouncing between the walls, through the food
  const waves = [];
  const mk = (a, b, o) => waves.push(makeWave(box, a, b, o));
  const top = H * 0.62;
  mk(V(W / 2 - 1.0, top, 0.2), V(-W / 2 + 0.1, top - 0.3, 0.3), { amp: 0.14, waves: 5, size: 0.17 });
  mk(V(-W / 2 + 0.1, top - 0.3, 0.3), V(-0.2, 0.25, 0.5), { amp: 0.14, waves: 4, size: 0.17 });
  mk(V(-0.2, 0.25, 0.5), V(W / 2 - 1.0, H - 0.25, 0.1), { amp: 0.14, waves: 4, size: 0.17 });
  mk(V(W / 2 - 1.0, H * 0.45, -0.3), V(-W / 2 + 0.1, 0.5, -0.2), { amp: 0.12, waves: 5, size: 0.17 });
  const steam = makeSteam(box, 10, 0.6);
  const set = (t, { waveK = 0, draw = 1, hot = 0, steamK = 0, spin = 0, fancyK = 0, spark = 0, magK = 0 } = {}) => {
    mag.material.emissiveIntensity = 0.6 * magK * (0.7 + 0.3 * Math.sin(t * 20));
    magGlow.material.opacity = 0.8 * magK;
    plate.rotation.y = spin;
    bowl.g.visible = fancyK < 0.5;
    bowl.riceM.emissiveIntensity = 0.9 * hot;
    bowl.riceM.color.lerpColors(RICE_W, RICE_H, hot);
    fancy.visible = fancyK >= 0.5;
    waves.forEach((w, i) => w(t, waveK, 7, clamp(draw * 4 - i)));
    setSteam(steam, t, plate.position.clone().add(V(0, 0.6, 0)), steamK, 1.1, 0.25);
    sparks.forEach((sp, i) => {
      const on = spark > 0 && ((Math.floor(t * 9) + i * 3) % 3 === 0);
      const a = sp.userData.a + Math.floor(t * 9) * 0.7;
      sp.position.set(Math.cos(a) * 0.66, 0.12 + 0.05 * Math.sin(t * 40 + i), Math.sin(a) * 0.66);
      sp.material.opacity = on ? spark : 0;
      sp.scale.setScalar(0.55 + 0.35 * ((i * 7 + Math.floor(t * 9)) % 3));
    });
  };
  set(0);
  return { scene: s, sky: st.sky, box, set, bowlAt: () => bowl.g.getWorldPosition(V()).add(V(0, 0.4, 0)), magAt: () => mag.getWorldPosition(V()), rimAt: () => fancy.localToWorld(V(0.66, 0.08, 0)), plateAt: () => plate.getWorldPosition(V()), W, H, D };
}

// ------------------------------------------------------------- water particles
export function makeWater() {
  const g = new THREE.Group();
  const oM = std(0xff4d5e, 0.35, { emissive: 0xff2a00, emissiveIntensity: 0 });
  const hM = std(0xffffff, 0.35, { emissive: 0xff4a00, emissiveIntensity: 0 });
  add(g, new THREE.SphereGeometry(0.34, 22, 16), oM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  for (const sd of [-1, 1]) {
    const a = sd * 0.92;
    add(g, new THREE.SphereGeometry(0.2, 16, 12), hM, [Math.sin(a) * 0.38, Math.cos(a) * 0.38, 0.06], [0, 0, 0], [1, 1, 1], false);
  }
  return { g, oM, hM };
}
export function buildParticles() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xfff6e4);
  scene.fog = new THREE.Fog(0xfff6e4, 6, 16);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xe8d8c0, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 1.5);
  key.position.set(3, 5, 6);
  scene.add(key);
  // soft starch blobs in the background (inside the rice)
  const R = rng(1560);
  for (let i = 0; i < 22; i++) add(scene, new THREE.SphereGeometry(0.4 + R() * 0.7, 16, 12), std(0xfff0d8, 0.9), [(R() - 0.5) * 12, (R() - 0.5) * 9, -4 - R() * 5], [0, 0, 0], [1.4, 1, 1], false);
  const N = 14;
  const mols = Array.from({ length: N }, (_, i) => {
    const m = makeWater();
    m.home = V((R() - 0.5) * 3.4, (R() - 0.5) * 4.6, (R() - 0.5) * 1.6);
    m.ph = R() * 10;
    m.g.scale.setScalar(0.85);
    scene.add(m.g);
    return m;
  });
  // pairs of particles that bump and rub together
  for (let i = 0; i < 6; i++) mols[2 * i + 1].home.copy(mols[2 * i].home).add(V(0.95, 0.25, 0.1));
  // heat glows and rub flashes
  const heat = Array.from({ length: 8 }, () => {
    const s = glow(0xff6a2a, 1.6, 0);
    scene.add(s);
    return s;
  });
  const rubs = Array.from({ length: 6 }, () => {
    const s = glow(0xffe08a, 0.7, 0);
    scene.add(s);
    return s;
  });
  // microwaves passing through
  const w1 = makeWave(scene, V(-4, 1.6, 0.6), V(4, 1.6, 0.6), { n: 60, amp: 0.3, waves: 4, size: 0.22 });
  const w2 = makeWave(scene, V(-4, -1.4, 0.6), V(4, -1.4, 0.6), { n: 60, amp: 0.3, waves: 4, size: 0.22 });
  const set = (t, { wig = 0, hot = 0, rub = 0, waveK = 0 } = {}) => {
    mols.forEach((m, i) => {
      const f = 3 + 40 * wig;
      const a = 0.15 + 0.5 * wig;
      m.g.position.copy(m.home).add(V(0.15 * Math.sin(t * 0.7 + m.ph), 0.15 * Math.cos(t * 0.6 + m.ph), 0));
      m.g.position.x += 0.08 * wig * Math.sin(t * f * 0.9 + i);
      if (i < 12) m.g.position.x += (i % 2 ? -1 : 1) * rub * 0.16 * (0.5 + 0.5 * Math.sin(t * 18 + i));
      m.g.rotation.set(0.3 * Math.sin(m.ph), m.ph, m.ph + a * Math.sin(t * f + i * 1.3));
      m.oM.emissiveIntensity = 0.9 * hot;
      m.hM.emissiveIntensity = 0.6 * hot;
      m.hM.color.setHex(hot > 0.5 ? 0xffe0d0 : 0xffffff);
    });
    heat.forEach((s, i) => {
      const m = mols[(i * 5) % N];
      s.position.copy(m.g.position).add(V(0, 0, -0.3));
      s.material.opacity = 0.55 * hot * (0.7 + 0.3 * Math.sin(t * 6 + i));
    });
    rubs.forEach((s, i) => {
      const a = mols[i * 2], b = mols[i * 2 + 1];
      s.position.copy(a.g.position).lerp(b.g.position, 0.5).add(V(0, 0, 0.4));
      const flick = (Math.floor(t * 8 + i * 1.7) % 3) === 0 ? 1 : 0.15;
      s.material.opacity = rub * flick;
    });
    w1(t, waveK, 8);
    w2(t, waveK, 8);
  };
  set(0);
  return { scene, mols, set, molAt: (i) => mols[i].g.position.clone() };
}
