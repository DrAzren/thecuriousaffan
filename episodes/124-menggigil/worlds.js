// Episode 124 sets:
//  - the Episode 031 living room just after a bath: Affan with a striped blue
//    towel round his shoulders and water drops in his hair (dripping), and for
//    the tip a thick red knitted sweater with a roll neck and a beanie;
//  - the see-through body: a glassy kid-shaped body with a pink brain, yellow
//    nerves running down to red muscles in the arms, chest and legs; little
//    lightning sparks race from the brain to the muscles; the muscles quiver,
//    glow orange and send heat waves up; a thermometer climbs from blue to red;
//    snowflakes drift past while the body is cold;
//  - the muscle close-up: a see-through upper arm with its bone and a bundle of
//    red muscle fibres tied on with white tendons; the bundle squeezes short and
//    fat, then relaxes long and thin, very fast, as sparks arrive on its nerve;
//  - the skin close-up: a block of skin with little hairs that lie flat, then
//    stand up on tiny goosebumps and hold a warm orange layer of air against
//    the skin while blue cold air drifts over the top;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, gradientSky, canvasTex } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { buildLivingRoom } from '../031-geletek-diri-sendiri/worlds.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));
export const A_LR = V(0.6, 0, 0.6);

// stripes for the towel and knit ribs for the sweater
const towelTex = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#7fd0ff';
  g.fillRect(0, 0, w, h);
  for (const [y, c] of [[40, '#ffffff'], [70, '#ffd166'], [180, '#ffffff'], [210, '#ffd166']]) {
    g.fillStyle = c;
    g.fillRect(0, y, w, 16);
  }
  for (let i = 0; i < 900; i++) {
    g.fillStyle = 'rgba(255,255,255,0.18)';
    g.fillRect((i * 53) % w, (i * 97) % h, 2, 2);
  }
});
const knitTex = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#d8323f';
  g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 16) {
    g.fillStyle = 'rgba(0,0,0,0.12)';
    g.fillRect(x, 0, 3, h);
    g.fillStyle = 'rgba(255,255,255,0.08)';
    g.fillRect(x + 7, 0, 3, h);
  }
  g.fillStyle = '#fff1d6';
  for (const y of [96, 150]) g.fillRect(0, y, w, 14);
  g.fillStyle = '#ffd166';
  for (let x = 8; x < w; x += 32) {
    g.beginPath();
    g.moveTo(x, 118);
    g.lineTo(x + 10, 126);
    g.lineTo(x, 134);
    g.lineTo(x - 10, 126);
    g.fill();
  }
});
knitTex.wrapS = THREE.RepeatWrapping;
knitTex.repeat.set(3, 1);

// ------------------------------------------------------------- living room
export function buildRoom124() {
  const w = buildLivingRoom();
  w.kak.root.visible = false;
  const { torso, head, arms } = w.aff.parts;
  // towel round the shoulders, open at the front
  const towel = new THREE.Group();
  torso.add(towel);
  const tm = std(0xffffff, 0.95, { map: towelTex, side: THREE.DoubleSide });
  const gap = 0.8;
  add(towel, new THREE.CylinderGeometry(0.6, 0.63, 0.66, 36, 1, true, gap, Math.PI * 2 - gap * 2), tm, [0, 0.7, 0]);
  add(towel, new THREE.SphereGeometry(0.6, 36, 12, Math.PI / 2 + gap, Math.PI * 2 - gap * 2, 0, Math.PI / 2), tm, [0, 1.02, 0], [0, 0, 0], [1.2, 0.5, 0.98]);
  add(towel, new THREE.TorusGeometry(0.33, 0.08, 10, 28), std(0x7fd0ff, 0.95), [0, 1.1, -0.04], [Math.PI / 2 + 0.25, 0, 0]);
  const towelSh = [];
  for (const s of [-1, 1]) {
    add(towel, new THREE.BoxGeometry(0.22, 0.8, 0.07), tm, [s * 0.3, 0.68, 0.5], [0.22, 0, s * 0.06]);
    towelSh.push(add(arms[s < 0 ? 'R' : 'L'].shoulder, new THREE.SphereGeometry(0.2, 16, 12), tm, [0, 0.03, 0], [0, 0, 0], [1.0, 0.85, 1.0]));
  }
  // water drops sitting in the hair, and drips falling
  const dropM = new THREE.MeshPhysicalMaterial({ color: 0xd8f4ff, roughness: 0.02, transparent: true, opacity: 0.7, clearcoat: 1, emissive: 0x3a8ac0, emissiveIntensity: 0.35 });
  const hairDrops = [];
  const R = rng(124);
  for (let i = 0; i < 6; i++) {
    const a = -1.1 + (i / 5) * 2.2, el = 0.5 + R() * 0.35;
    const p = V(Math.sin(a) * Math.cos(el) * 0.92, Math.sin(el) * 0.92 + 0.05, Math.cos(a) * Math.cos(el) * 0.88);
    hairDrops.push(add(head, new THREE.SphereGeometry(0.035 + R() * 0.015, 12, 10), dropM, p.toArray(), [0, 0, 0], [1, 1.2, 1], false));
  }
  const drips = Array.from({ length: 4 }, () => add(w.scene, new THREE.SphereGeometry(0.035, 10, 8), dropM, [0, 0, 0], [0, 0, 0], [1, 1.4, 1], false));
  const dripFrom = [V(-0.75, 0.1, 0.35), V(0.8, 0.0, 0.3), V(-0.4, -0.55, 0.55), V(0.5, 0.45, 0.6)];
  // thick knitted sweater + beanie (for the tip)
  const sw = new THREE.Group();
  torso.add(sw);
  const km = std(0xffffff, 0.95, { map: knitTex });
  const kr = std(0xb82432, 0.95);
  add(sw, new THREE.CylinderGeometry(0.6, 0.64, 1.02, 36), km, [0, 0.48, 0]);
  add(sw, new THREE.SphereGeometry(0.6, 36, 14, 0, Math.PI * 2, 0, Math.PI / 2), km, [0, 0.97, 0], [0, 0, 0], [1.2, 0.5, 0.98]);
  add(sw, new THREE.TorusGeometry(0.62, 0.08, 10, 36), kr, [0, 0.0, 0], [Math.PI / 2, 0, 0]);
  add(sw, new THREE.CylinderGeometry(0.25, 0.27, 0.24, 24), kr, [0, 1.12, 0.02]);
  add(sw, new THREE.TorusGeometry(0.25, 0.07, 10, 24), kr, [0, 1.24, 0.02], [Math.PI / 2, 0, 0]);
  const sleeves = [];
  for (const s of ['L', 'R']) {
    const a = arms[s];
    sleeves.push(add(a.shoulder, new THREE.SphereGeometry(0.21, 16, 12), km, [0, 0, 0]));
    sleeves.push(add(a.shoulder, new THREE.CapsuleGeometry(0.19, 0.3, 6, 16), km, [0, -0.24, 0]));
    sleeves.push(add(a.elbow, new THREE.CapsuleGeometry(0.17, 0.26, 6, 16), km, [0, -0.19, 0]));
    sleeves.push(add(a.elbow, new THREE.TorusGeometry(0.16, 0.06, 8, 20), kr, [0, -0.36, 0], [Math.PI / 2, 0, 0]));
  }
  const beanie = new THREE.Group();
  head.add(beanie);
  add(beanie, new THREE.SphereGeometry(0.98, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), std(0x2f7bff, 0.9), [0, 0.5, -0.06], [0, 0, 0], [1, 0.8, 0.97]);
  add(beanie, new THREE.TorusGeometry(0.92, 0.12, 10, 40), std(0xffffff, 0.9), [0, 0.52, -0.06], [Math.PI / 2 - 0.12, 0, 0], [1, 0.97, 1]);
  add(beanie, new THREE.SphereGeometry(0.22, 16, 12), std(0xffd166, 0.95), [0, 1.3, -0.06]);
  const set = (t, { towelK = 0, wet = 0, sweater = 0 } = {}) => {
    towel.visible = towelK > 0;
    towelSh.forEach((m) => (m.visible = towelK > 0));
    hairDrops.forEach((d) => (d.visible = wet > 0));
    sw.visible = beanie.visible = sweater > 0;
    sleeves.forEach((m) => (m.visible = sweater > 0));
    w.aff.root.updateMatrixWorld(true);
    drips.forEach((d, i) => {
      const u = ((t * 0.9 + i * 0.27) % 1);
      d.visible = wet > 0 && u < 0.85;
      const p = head.localToWorld(dripFrom[i].clone());
      d.position.copy(p).add(V(0, -u * u * 1.6, 0));
    });
  };
  set(0);
  return { ...w, set, towel, sweater: sw };
}

// ------------------------------------------------------------- see-through body
function lumpyBrain(rx, ry, rz, seed) {
  const g = new THREE.SphereGeometry(1, 72, 48);
  const p = g.attributes.position;
  const R = rng(seed);
  const ph = [R() * 6, R() * 6];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const n = Math.sin(9 * x + 2.2 * Math.sin(3 * y + ph[0])) * Math.sin(8 * y + 1.8 * Math.sin(2.6 * z + ph[1])) + 0.6 * Math.sin(11 * z + 1.3 * Math.sin(4 * x));
    const groove = 1 - 0.12 * Math.exp(-((x / 0.08) ** 2)) * (y > -0.2 ? 1 : 0);
    const r = (1 + 0.06 * n) * groove;
    p.setXYZ(i, x * rx * r, y * ry * r, z * rz * r);
  }
  g.computeVertexNormals();
  return g;
}
const flakeTex = canvasTex(128, 128, (g, w) => {
  g.strokeStyle = '#ffffff';
  g.lineWidth = 9;
  g.lineCap = 'round';
  g.translate(w / 2, w / 2);
  for (let i = 0; i < 6; i++) {
    g.rotate(Math.PI / 3);
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(0, -50);
    g.moveTo(0, -30);
    g.lineTo(-13, -42);
    g.moveTo(0, -30);
    g.lineTo(13, -42);
    g.stroke();
  }
});
// a yellow lightning bolt facing +z
export function makeBolt() {
  const sh = new THREE.Shape();
  [[0.05, 0.6], [0.36, 0.6], [0.14, 0.12], [0.38, 0.12], [-0.2, -0.62], [-0.02, -0.06], [-0.26, -0.06]].forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y)));
  sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.06, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 1 });
  const g = new THREE.Group();
  add(g, geo, new THREE.MeshBasicMaterial({ color: 0xffe14a }), [0, 0, 0.05], [0, 0, 0], [1, 1, 1], false);
  add(g, geo, new THREE.MeshBasicMaterial({ color: 0xff7a1a }), [0, 0, 0], [0, 0, 0], [1.25, 1.18, 1], false);
  g.renderOrder = 9;
  return g;
}
// a capsule between two points
function limb(parent, a, b, r, mat, shadow = false) {
  const len = a.distanceTo(b);
  const m = add(parent, new THREE.CapsuleGeometry(r, Math.max(0.01, len), 8, 20), mat, [0, 0, 0], [0, 0, 0], [1, 1, 1], shadow);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
  return m;
}
export const BRAIN = V(0, 5.45, 0.05);
export function buildBody124() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0xe8f6ff, 0x6ab8ff, -0.3, 0.7);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a9ac8, 1.5));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(3, 8, 10);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xdcecff, 0.6);
  fill.position.set(-6, 2, 6);
  scene.add(fill);
  // glassy body
  const skin = new THREE.MeshPhysicalMaterial({ color: 0xbfe6ff, roughness: 0.15, transparent: true, opacity: 0.3, depthWrite: false, clearcoat: 1, side: THREE.DoubleSide });
  const body = new THREE.Group();
  scene.add(body);
  const parts = [];
  parts.push(add(body, new THREE.SphereGeometry(1.15, 40, 30), skin, [0, 5.4, 0], [0, 0, 0], [1, 0.96, 0.95], false));
  parts.push(add(body, new THREE.CylinderGeometry(0.32, 0.36, 0.5, 20), skin, [0, 4.3, 0], [0, 0, 0], [1, 1, 1], false));
  parts.push(add(body, new THREE.CapsuleGeometry(0.88, 1.25, 10, 28), skin, [0, 3.05, 0], [0, 0, 0], [1, 1, 0.72], false));
  const J = {};
  for (const s of [-1, 1]) {
    const S = V(s * 1.05, 3.95, 0), E = V(s * 1.42, 2.75, 0.12), W = V(s * 1.6, 1.6, 0.35);
    const H = V(s * 0.45, 1.8, 0), Kn = V(s * 0.5, 0.75, 0.05), F = V(s * 0.52, -0.15, 0.05);
    J[s] = { S, E, W, H, Kn, F };
    parts.push(limb(body, S, E, 0.33, skin), limb(body, E, W, 0.28, skin), limb(body, H, Kn, 0.4, skin), limb(body, Kn, F, 0.33, skin));
    parts.push(add(body, new THREE.SphereGeometry(0.3, 16, 12), skin, W.clone().add(V(s * 0.05, -0.25, 0.05)).toArray(), [0, 0, 0], [1, 1.1, 0.9], false));
  }
  parts.forEach((m) => (m.renderOrder = 6));
  // brain
  const brainM = std(0xff9ec4, 0.45, { emissive: 0xff3a8a, emissiveIntensity: 0.15 });
  const brain = add(body, lumpyBrain(0.82, 0.62, 0.72, 124), brainM, BRAIN.toArray(), [0, 0, 0], [1, 1, 1], false);
  const brainGlow = glow(0xffe066, 3.2, 0);
  brainGlow.position.copy(BRAIN);
  body.add(brainGlow);
  // spinal cord
  const nerveM = std(0xffd23a, 0.4, { emissive: 0xffb000, emissiveIntensity: 0.35 });
  const spine = new THREE.CatmullRomCurve3([BRAIN.clone().add(V(0, -0.5, -0.2)), V(0, 4.3, -0.32), V(0, 3.2, -0.42), V(0, 2.0, -0.32)]);
  add(body, new THREE.TubeGeometry(spine, 40, 0.07, 8), nerveM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // muscles: [id, a, b, r]
  const muscleM = std(0xe8404e, 0.5, { emissive: 0x6a0a14, emissiveIntensity: 0.25 });
  const stripeM = std(0xff8a90, 0.5);
  const muscles = [];
  const mk = (a, b, r, from) => {
    const g = new THREE.Group();
    g.position.copy(a).add(b).multiplyScalar(0.5);
    g.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
    body.add(g);
    const len = a.distanceTo(b);
    add(g, new THREE.CapsuleGeometry(r, len, 8, 20), muscleM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    for (let i = 0; i < 3; i++) add(g, new THREE.TorusGeometry(r * 1.01, 0.012, 6, 24), stripeM, [0, (i - 1) * len * 0.3, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
    const mid = g.position.clone();
    const curve = new THREE.CatmullRomCurve3([BRAIN.clone().add(V(0, -0.5, -0.2)), V(0, 4.3, -0.32), from, mid.clone().lerp(from, 0.35), mid]);
    add(body, new THREE.TubeGeometry(curve, 60, 0.06, 6), nerveM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    muscles.push({ g, curve, mid, r });
  };
  for (const s of [-1, 1]) {
    const { S, E, W, H, Kn, F } = J[s];
    mk(S.clone().lerp(E, 0.2).add(V(0, 0, 0.12)), S.clone().lerp(E, 0.85).add(V(0, 0, 0.12)), 0.2, V(s * 0.6, 4.0, -0.25));
    mk(E.clone().lerp(W, 0.15).add(V(0, 0, 0.08)), E.clone().lerp(W, 0.75).add(V(0, 0, 0.08)), 0.16, V(s * 0.7, 3.9, -0.2));
    mk(V(s * 0.45, 3.85, 0.38), V(s * 0.38, 3.3, 0.42), 0.26, V(s * 0.2, 3.9, -0.2));
    mk(H.clone().lerp(Kn, 0.12).add(V(0, 0, 0.12)), H.clone().lerp(Kn, 0.85).add(V(0, 0, 0.12)), 0.25, V(s * 0.2, 2.0, -0.25));
    mk(Kn.clone().lerp(F, 0.15).add(V(0, 0, -0.08)), Kn.clone().lerp(F, 0.7).add(V(0, 0, -0.08)), 0.2, V(s * 0.35, 1.7, -0.25));
  }
  // lightning sparks
  const sparks = muscles.map(() => {
    const g = makeBolt();
    body.add(g);
    return g;
  });
  // heat waves rising from the muscles
  const waveM = new THREE.MeshBasicMaterial({ color: 0xff8a2a, transparent: true, opacity: 0, depthWrite: false });
  const wavePts = Array.from({ length: 30 }, (_, i) => V(0.16 * Math.sin((i / 29) * Math.PI * 4), (i / 29) * 1.1, 0));
  const waveGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(wavePts), 40, 0.065, 6);
  const waves = [];
  muscles.forEach((m, i) => {
    for (let k = 0; k < 1; k++) {
      const w = add(body, waveGeo, waveM.clone(), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
      w.renderOrder = 8;
      w.userData = { base: m.mid.clone().add(V(0, 0, 0.5)), ph: (i * 0.37 + k * 0.5) % 1 };
      waves.push(w);
    }
  });
  // thermometer
  const th = new THREE.Group();
  th.position.set(2.9, 1.4, 0.6);
  scene.add(th);
  const glassM = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.35, depthWrite: false });
  add(th, new THREE.CylinderGeometry(0.22, 0.22, 3.4, 24), glassM, [0, 1.7, 0], [0, 0, 0], [1, 1, 1], false).renderOrder = 7;
  add(th, new THREE.SphereGeometry(0.22, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), glassM, [0, 3.4, 0], [0, 0, 0], [1, 1, 1], false).renderOrder = 7;
  add(th, new THREE.BoxGeometry(0.9, 3.9, 0.08), std(0xffffff, 0.6), [0, 1.6, -0.3], [0, 0, 0], [1, 1, 1], false);
  for (let i = 0; i < 8; i++) add(th, new THREE.BoxGeometry(i % 2 ? 0.16 : 0.28, 0.04, 0.02), std(0x34405a, 0.6), [0.34, 0.5 + i * 0.38, -0.24], [0, 0, 0], [1, 1, 1], false);
  const fillM = std(0x3a8cff, 0.35, { emissive: 0x1a3a9a, emissiveIntensity: 0.4 });
  const bulb = add(th, new THREE.SphereGeometry(0.42, 28, 20), fillM, [0, -0.1, 0], [0, 0, 0], [1, 1, 1], false);
  const column = add(th, new THREE.CylinderGeometry(0.13, 0.13, 1, 16), fillM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // snowflakes
  const flakes = [];
  const R = rng(1240);
  for (let i = 0; i < 26; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: flakeTex, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }));
    const sz = 0.25 + R() * 0.3;
    s.scale.set(sz, sz, 1);
    s.userData = { x: (R() - 0.5) * 7, z: -1.5 + R() * 3, sp: 0.5 + R() * 0.6, ph: R() * 10 };
    scene.add(s);
    flakes.push(s);
  }
  const COLD_T = new THREE.Color(0xe8f6ff), COLD_B = new THREE.Color(0x6ab8ff), WARM_T = new THREE.Color(0xfff2dc), WARM_B = new THREE.Color(0xffa060);
  const SK_C = new THREE.Color(0xbfe6ff), SK_W = new THREE.Color(0xffd0b0);
  const M_C = new THREE.Color(0x6a0a14), M_W = new THREE.Color(0xff6a00);
  const F_C = new THREE.Color(0x3a8cff), F_W = new THREE.Color(0xff3a3a);
  // cold 0..1 (snow, blue), msg 0..1 sparks running, brainK glow, quiver 0..1, heat 0..1, temp 0..1, thermo 0/1
  const set = (t, { cold = 1, msg = 0, brainK = 0, quiver = 0, heat = 0, temp = 0, thermo = 0, hit = 0 } = {}) => {
    sky.material.uniforms.top.value.copy(COLD_T).lerp(WARM_T, heat);
    sky.material.uniforms.bot.value.copy(COLD_B).lerp(WARM_B, heat);
    skin.color.copy(SK_C).lerp(SK_W, heat);
    brainM.emissiveIntensity = 0.15 + 0.5 * brainK * (0.6 + 0.4 * Math.sin(t * 20));
    brainGlow.material.opacity = 0.7 * brainK;
    muscleM.emissive.copy(M_C).lerp(M_W, heat);
    muscleM.emissiveIntensity = 0.25 + 0.6 * heat + 0.4 * hit;
    muscles.forEach((m, i) => {
      const q = quiver * Math.sin(t * 38 + i * 1.7);
      m.g.scale.set(1 + 0.18 * q, 1 - 0.12 * q, 1 + 0.18 * q);
    });
    body.position.x = 0.025 * quiver * Math.sin(t * 53);
    sparks.forEach((s, i) => {
      const u = ((t * 0.9 + i * 0.137) % 1);
      s.visible = msg > 0.01;
      s.position.copy(muscles[i].curve.getPoint(u));
      s.scale.setScalar(0.8 * msg * (0.85 + 0.2 * Math.sin(t * 30 + i)));
      s.rotation.z = 0.3 * Math.sin(t * 9 + i);
    });
    waves.forEach((w) => {
      const u = ((t * 0.55 + w.userData.ph) % 1);
      w.position.copy(w.userData.base).add(V(0, u * 1.4, 0));
      w.material.opacity = heat * Math.sin(u * Math.PI) * 0.9;
      w.visible = heat > 0.01;
    });
    th.visible = thermo > 0;
    const h = 0.3 + 2.8 * temp;
    column.scale.y = h;
    column.position.y = 0.1 + h / 2;
    fillM.color.copy(F_C).lerp(F_W, temp);
    fillM.emissive.copy(F_C).lerp(F_W, temp).multiplyScalar(0.5);
    flakes.forEach((f) => {
      const u = f.userData;
      f.position.set(u.x + 0.3 * Math.sin(t + u.ph), 7.5 - ((t * u.sp + u.ph) % 8.5), u.z);
      f.material.opacity = cold * 0.9;
      f.material.rotation = t * 0.5 + u.ph;
      f.visible = cold > 0.01;
    });
    void bulb;
  };
  set(0);
  const arm = muscles[0].mid;
  return { scene, set, brain: () => BRAIN.clone(), arm: () => arm.clone().add(body.position), thermo: () => th.position.clone().add(V(0, 3.6, 0)), muscles };
}

// ------------------------------------------------------------- muscle close-up
export function buildMuscle124() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0xfff0f4, 0xff9ab8, -0.3, 0.7);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xa07080, 1.5));
  const key = new THREE.DirectionalLight(0xffffff, 1.7);
  key.position.set(2, 6, 8);
  scene.add(key);
  const arm = new THREE.Group();
  arm.rotation.z = 0.18;
  scene.add(arm);
  // see-through skin
  const skin = new THREE.MeshPhysicalMaterial({ color: 0xffd8c0, roughness: 0.2, transparent: true, opacity: 0.25, depthWrite: false, clearcoat: 1, side: THREE.DoubleSide });
  const sk = add(arm, new THREE.CapsuleGeometry(1.15, 4.6, 10, 32), skin, [0, 0, 0], [0, 0, Math.PI / 2], [1, 1, 0.85], false);
  sk.renderOrder = 6;
  // bone
  const boneM = std(0xfff6e0, 0.6);
  add(arm, new THREE.CylinderGeometry(0.22, 0.22, 4.8, 20), boneM, [0, -0.45, -0.1], [0, 0, Math.PI / 2], [1, 1, 1], false);
  for (const s of [-1, 1]) add(arm, new THREE.SphereGeometry(0.42, 20, 14), boneM, [s * 2.5, -0.45, -0.1], [0, 0, 0], [0.8, 1, 1], false);
  // muscle bundle (fibres along x)
  const bundle = new THREE.Group();
  bundle.position.set(0, 0.25, 0.1);
  arm.add(bundle);
  const fibM = std(0xe23a4a, 0.45, { emissive: 0x6a0a14, emissiveIntensity: 0.3 });
  const fibHi = std(0xff7a86, 0.45, { emissive: 0x6a0a14, emissiveIntensity: 0.2 });
  const fibres = [];
  const ring = [[0, 0], ...Array.from({ length: 6 }, (_, i) => [Math.cos((i / 6) * Math.PI * 2) * 0.36, Math.sin((i / 6) * Math.PI * 2) * 0.36])];
  ring.forEach(([y, z], i) => {
    const f = add(bundle, new THREE.CapsuleGeometry(0.2, 2.3, 8, 18), i % 2 ? fibHi : fibM, [0, y, z], [0, 0, Math.PI / 2], [1, 1, 1], false);
    fibres.push({ m: f, y, z });
  });
  const sheath = add(bundle, new THREE.CapsuleGeometry(0.6, 2.2, 10, 28), new THREE.MeshPhysicalMaterial({ color: 0xff9aa8, roughness: 0.3, transparent: true, opacity: 0.25, depthWrite: false }), [0, 0, 0], [0, 0, Math.PI / 2], [1, 1, 1], false);
  sheath.renderOrder = 5;
  // tendons from the bundle ends to the bone
  const tendM = std(0xffffff, 0.4);
  const tendons = [-1, 1].map((s) => ({ s, m: add(arm, new THREE.CylinderGeometry(0.09, 0.12, 1, 10), tendM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false) }));
  // nerve coming in from the top with sparks
  const nerveM = std(0xffd23a, 0.4, { emissive: 0xffb000, emissiveIntensity: 0.4 });
  const nerve = new THREE.CatmullRomCurve3([V(-0.6, 4.2, 0.3), V(-0.4, 2.6, 0.4), V(0.0, 1.3, 0.5), V(0.1, 0.85, 0.45)]);
  add(arm, new THREE.TubeGeometry(nerve, 40, 0.07, 8), nerveM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const sparks = [0, 1, 2].map(() => {
    const g = makeBolt();
    arm.add(g);
    return g;
  });
  const set = (t, { c = 0, msg = 0, shake = 0 } = {}) => {
    const L = 1 - 0.3 * c, Rr = 1 + 0.42 * c;
    fibres.forEach(({ m, y, z }) => {
      m.scale.set(Rr, L, Rr);
      m.position.set(0, y * (1 + 0.25 * c), z * (1 + 0.25 * c));
    });
    sheath.scale.set(Rr, L, Rr);
    const half = (2.3 / 2 + 0.2) * L;
    tendons.forEach(({ s, m }) => {
      const a = V(s * half, 0.25, 0.1), b = V(s * 2.35, -0.3, -0.1);
      m.position.copy(a).add(b).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
      m.scale.set(1, a.distanceTo(b), 1);
    });
    arm.position.set(0.04 * shake * Math.sin(t * 61), 0.04 * shake * Math.sin(t * 47 + 1), 0);
    sparks.forEach((s, i) => {
      const u = ((t * 1.6 + i / 3) % 1);
      s.visible = msg > 0.01;
      s.position.copy(nerve.getPoint(u)).add(V(0, 0, 0.15));
      s.scale.setScalar(0.7 * msg);
      s.rotation.z = -0.35 + 0.25 * Math.sin(t * 9 + i);
    });
  };
  set(0);
  return { scene, set, arm, top: () => arm.localToWorld(V(0, 1.0, 0.1)) };
}

// ------------------------------------------------------------- skin close-up
export const SKIN_TOP = 0.0;
export function buildSkin124() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0xeaf6ff, 0x8ac8ff, -0.3, 0.7);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xa08070, 1.5));
  const key = new THREE.DirectionalLight(0xfff4e8, 1.8);
  key.position.set(-3, 8, 6);
  scene.add(key);
  const WX = 4.2, WZ = 3.0;
  const skinM = std(0xe8a57c, 0.6, { emissive: 0x3a1608, emissiveIntensity: 0.15 });
  add(scene, new THREE.BoxGeometry(WX, 0.3, WZ), skinM, [0, -0.15, 0], [0, 0, 0], [1, 1, 1], false);
  add(scene, new THREE.BoxGeometry(WX, 1.4, WZ), std(0xf4a8a8, 0.7), [0, -1.0, 0], [0, 0, 0], [1, 1, 1], false);
  add(scene, new THREE.BoxGeometry(WX, 0.6, WZ), std(0xfff0c8, 0.8), [0, -2.0, 0], [0, 0, 0], [1, 1, 1], false);
  // hairs on little bumps
  const hairM = std(0x5a3a24, 0.6);
  const bumpM = std(0xe39a70, 0.6, { emissive: 0x3a1608, emissiveIntensity: 0.15 });
  const hairs = [];
  const R = rng(1241);
  for (let ix = 0; ix < 5; ix++) for (let iz = 0; iz < 4; iz++) {
    const x = -WX / 2 + 0.5 + ix * ((WX - 1.0) / 4) + (R() - 0.5) * 0.2, z = -WZ / 2 + 0.45 + iz * ((WZ - 0.9) / 3) + (R() - 0.5) * 0.2;
    const bump = add(scene, new THREE.SphereGeometry(0.2, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), bumpM, [x, 0, z], [0, 0, 0], [1, 0.05, 1], false);
    const piv = new THREE.Group();
    piv.position.set(x, 0, z);
    piv.rotation.y = 0.3 + (R() - 0.5) * 0.5;
    scene.add(piv);
    const tilt = new THREE.Group();
    piv.add(tilt);
    const len = 0.85 + R() * 0.25;
    add(tilt, new THREE.CylinderGeometry(0.028, 0.042, len, 8), hairM, [0, len / 2, 0], [0, 0, 0], [1, 1, 1], false);
    hairs.push({ bump, tilt, piv, len });
  }
  // the warm air layer held by the hairs
  const warmM = new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0, depthWrite: false });
  const warm = add(scene, new THREE.BoxGeometry(WX - 0.02, 1, WZ - 0.02), warmM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  warm.renderOrder = 5;
  const warmDots = Array.from({ length: 22 }, (_, i) => {
    const s = glow(0xff8a20, 0.35, 0);
    s.userData = { x: (R() - 0.5) * (WX - 0.4), z: (R() - 0.5) * (WZ - 0.4), ph: R() * 6, f: 0.6 + R() };
    scene.add(s);
    return s;
  });
  // cold air drifting over the top
  const coldDots = Array.from({ length: 18 }, () => {
    const s = glow(0x4aa8ff, 0.5, 0);
    s.userData = { y: 1.3 + R() * 1.0, z: (R() - 0.5) * WZ, sp: 0.8 + R() * 0.6, ph: R() * 10 };
    scene.add(s);
    return s;
  });
  // up 0..1 hairs standing; warmK 0..1 warm layer; cold 0..1
  const set = (t, { up = 0, warmK = 0, cold = 1 } = {}) => {
    hairs.forEach((h, i) => {
      const k = clamp(up * 1.25 - (i % 5) * 0.06);
      h.tilt.rotation.z = -1.35 + 1.2 * k + 0.04 * Math.sin(t * 2 + i);
      h.bump.scale.set(1, 0.05 + 0.75 * k, 1);
      h.piv.position.y = 0.12 * k;
    });
    const H = 0.05 + 0.75 * warmK;
    warm.scale.y = H;
    warm.position.y = H / 2;
    warmM.opacity = 0.28 * warmK;
    warm.visible = warmK > 0.01;
    warmDots.forEach((s) => {
      const u = s.userData;
      s.position.set(u.x + 0.15 * Math.sin(t * u.f + u.ph), H * (0.5 + 0.35 * Math.sin(t * u.f * 1.3 + u.ph)), u.z);
      s.material.opacity = 0.85 * warmK;
      s.visible = warmK > 0.01;
    });
    coldDots.forEach((s) => {
      const u = s.userData;
      const x = ((t * u.sp + u.ph) % 6) - 3;
      s.position.set(x, u.y + Math.max(0, H - 0.4) + 0.1 * Math.sin(t * 2 + u.ph), u.z);
      s.material.opacity = 0.75 * cold * Math.sin(((x + 3) / 6) * Math.PI);
      s.visible = cold > 0.01;
    });
  };
  set(0);
  return { scene, set };
}
