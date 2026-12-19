// Episode 155 sets:
//  - makeFowl(): a toy chicken (facing +x) with wings on hinges that can fold
//    and flap, a chest muscle that can glow through the feathers, a body that
//    can grow fat, and rooster extras (tall comb, golden ruff, long arched
//    tail) for the red jungle fowl;
//  - the Episode 074 kampung yard (coop, fence, nest) with Affan and a brown
//    hen that flaps hard but only hops a little;
//  - the chicken stage: a big hen on a toy bathroom scale whose needle swings
//    into the red, a short wing next to a measuring line, a glowing chest
//    muscle with a draining energy bar and a quick flap-hop onto a wooden
//    fence; then a farm hen that grows bigger and heavier next to a smaller
//    hen and can no longer lift off;
//  - the Episode 119 jungle tree (parrots hidden) where a red jungle fowl
//    flaps from the ground up onto a branch;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, makeStage, canvasTex } from '../../shared/epkit.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';
import { buildYard, A_YARD } from '../074-telur-ayam/worlds.js';
import { buildJungleTree } from '../119-kakak-tua/worlds.js';

export { A_YARD };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));

// ------------------------------------------------------------- the chicken
export function makeFowl({ body: bc = 0xb8682a, chest: cc = 0xd88a3a, wing: wc = 0x9a5420, head: hc = 0xd88a3a, tail: tc = 0x5a3014, rooster = false } = {}) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const lift = new THREE.Group(); // everything above the legs (so legs stay on the ground)
  body.add(lift);
  const torso = new THREE.Group();
  torso.position.set(0, 0.7, 0);
  lift.add(torso);
  add(torso, new THREE.SphereGeometry(0.6, 28, 18), std(bc, 0.6), [0, 0, 0], [0, 0, 0.15], [1.25, 0.95, 0.95]);
  const chest = add(torso, new THREE.SphereGeometry(0.44, 20, 14), std(cc, 0.6), [0.34, -0.07, 0], [0, 0, 0], [1, 0.95, 0.88]);
  // glowing chest muscle (seen through the feathers)
  const muscleM = new THREE.MeshBasicMaterial({ color: 0xff3a4a, transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false });
  const muscle = add(torso, new THREE.SphereGeometry(0.3, 20, 14), muscleM, [0.38, -0.05, 0], [0, 0, -0.3], [0.9, 1.1, 1.2], false);
  muscle.renderOrder = 20;
  const muscleGlow = glow(0xff4a4a, 1.3, 0);
  muscleGlow.material.depthTest = false;
  muscleGlow.renderOrder = 21;
  muscleGlow.position.set(0.4, -0.05, 0.3);
  torso.add(muscleGlow);
  // tail
  if (rooster) {
    const tailM = std(tc, 0.3, { metalness: 0.3, emissive: 0x0a2a1a, emissiveIntensity: 0.3 });
    for (let i = 0; i < 6; i++) add(torso, new THREE.TorusGeometry(0.55 + i * 0.06, 0.05, 8, 20, Math.PI * 0.75), tailM, [-0.8, 0.3, (i - 2.5) * 0.06], [0, 0, 0.6 + i * 0.22], [1, 1, 0.6], false);
  } else {
    for (let i = 0; i < 4; i++) add(torso, new THREE.ConeGeometry(0.14, 0.6, 8), std(i % 2 ? 0x2a2a2a : tc, 0.5), [-0.72, 0.3 + i * 0.06, (i - 1.5) * 0.08], [0, 0, 0.9 + i * 0.12], [1, 1, 0.5]);
  }
  // wings on hinges at the shoulders: at rest they hang folded along the body
  const wingM = std(wc, 0.6);
  const tipM = std(rooster ? 0x1a3a2a : 0x5a2a10, 0.55);
  const wings = [1, -1].map((s) => {
    const hinge = new THREE.Group();
    hinge.position.set(0.05, 0.22, s * 0.46);
    torso.add(hinge);
    const w = new THREE.Group();
    hinge.add(w);
    add(w, new THREE.SphereGeometry(0.36, 18, 12), wingM, [-0.12, -0.26, s * 0.04], [0, 0, 0.35], [1.15, 1.05, 0.26]);
    for (let i = 0; i < 4; i++) add(w, new THREE.CapsuleGeometry(0.06, 0.32, 4, 8), tipM, [-0.32 - i * 0.07, -0.42 + i * 0.03, s * 0.04], [0, 0, 0.9 + i * 0.18], [1, 1, 0.5], false);
    return { hinge, w, s };
  });
  // neck + head
  const neck = new THREE.Group();
  neck.position.set(0.52, 0.32, 0);
  torso.add(neck);
  add(neck, new THREE.SphereGeometry(0.24, 16, 12), std(rooster ? 0xf0a030 : hc, 0.6), [0.02, 0.14, 0], [0, 0, -0.25], [0.9, 1.4, 0.95]);
  const head = new THREE.Group();
  head.position.set(0.1, 0.46, 0);
  neck.add(head);
  add(head, new THREE.SphereGeometry(0.25, 18, 12), std(rooster ? 0xf0a030 : hc, 0.6), [0, 0, 0]);
  const red = std(0xe0262a, 0.45);
  if (rooster) for (let i = 0; i < 5; i++) add(head, new THREE.SphereGeometry(0.075 + 0.02 * (2 - Math.abs(i - 2)), 10, 8), red, [-0.16 + i * 0.08, 0.22 + 0.06 * (2 - Math.abs(i - 2)), 0], [0, 0, 0], [1, 1.4, 0.5]);
  else for (let i = 0; i < 3; i++) add(head, new THREE.SphereGeometry(0.08, 10, 8), red, [-0.08 + i * 0.09, 0.25 - Math.abs(i - 1) * 0.03, 0]);
  add(head, new THREE.ConeGeometry(0.07, 0.18, 10), std(0xffc23a, 0.4), [0.29, -0.02, 0], [0, 0, -Math.PI / 2]);
  add(head, new THREE.SphereGeometry(0.06, 10, 8), red, [0.19, -0.17, 0], [0, 0, 0], [0.8, 1.4, 0.6]);
  for (const s of [-1, 1]) {
    add(head, new THREE.SphereGeometry(0.055, 10, 8), std(0xffffff, 0.3), [0.13, 0.06, s * 0.18], [0, 0, 0], [1, 1, 0.6], false);
    add(head, new THREE.SphereGeometry(0.032, 8, 6), std(0x101010, 0.3), [0.16, 0.06, s * 0.21], [0, 0, 0], [1, 1, 0.6], false);
  }
  // legs + feet
  const legs = new THREE.Group();
  body.add(legs);
  const legM = std(rooster ? 0x6a6a5a : 0xffb02a, 0.5);
  for (const s of [-1, 1]) {
    add(legs, new THREE.CylinderGeometry(0.04, 0.035, 0.36, 8), legM, [0.05, 0.18, s * 0.17]);
    for (const a of [-0.5, 0, 0.5]) add(legs, new THREE.BoxGeometry(0.2, 0.025, 0.04), legM, [0.12, 0.012, s * 0.17 + Math.sin(a) * 0.08], [0, -a, 0]);
  }
  // flap 0..1 (how open), beat: wing angle; fat: body grows wider; hop: legs tuck
  const set = (t, { flap = 0, beat = 0, fat = 1, muscleK = 0, tuck = 0, lean = 0, look = 0 } = {}) => {
    wings.forEach(({ hinge, s }) => {
      const open = flap * (0.75 + 0.55 * Math.sin(beat));
      hinge.rotation.set(-s * open * 1.6, 0, 0.25 * flap);
    });
    torso.scale.set(1 + 0.1 * (fat - 1), 1 + 0.25 * (fat - 1), 1 + 0.6 * (fat - 1));
    torso.position.y = 0.7 + 0.08 * (fat - 1);
    muscleM.opacity = 0.75 * muscleK;
    muscle.visible = muscleK > 0.01;
    muscle.scale.set(0.9 + 0.1 * muscleK * Math.sin(t * 12), 1.1, 1.2);
    muscleGlow.material.opacity = 0.8 * muscleK;
    legs.scale.y = 1 - 0.5 * tuck;
    lift.position.y = -0.1 * tuck;
    body.rotation.z = lean;
    neck.rotation.z = look;
  };
  set(0);
  return { root, body, torso, head, wings, set, chest: () => chest.getWorldPosition(V()), headPos: () => head.getWorldPosition(V()), wingTip: (i = 0) => wings[i].w.localToWorld(V(-0.22, -0.6, 0)), wingRoot: (i = 0) => wings[i].hinge.getWorldPosition(V()) };
}

// ------------------------------------------------------------- yard
export const HEN_Y = V(2.3, 0, 1.2);
export function buildYard155() {
  const w = buildYard();
  w.aff.root.scale.setScalar(0.55);
  const hen = makeFowl();
  hen.root.scale.setScalar(0.5);
  hen.root.position.copy(HEN_Y);
  hen.root.rotation.y = -2.2;
  w.scene.add(hen.root);
  // dust puffs where the hen lands
  const dust = Array.from({ length: 5 }, (_, i) => {
    const g = glow(0xe8d8b0, 0.35, 0);
    g.material.blending = THREE.NormalBlending;
    w.scene.add(g);
    return g;
  });
  // hop: 0..1 progress through one little hop
  const setHen = (t, { flap = 0, hop = 0 } = {}) => {
    const h = Math.sin(Math.PI * clamp(hop));
    hen.root.position.copy(HEN_Y).add(V(0, 0.38 * h, 0));
    hen.set(t, { flap, beat: t * 26, tuck: h, lean: -0.15 * h });
    dust.forEach((g, i) => {
      const a = (i / 5) * Math.PI * 2;
      const u = clamp((hop - 0.85) / 0.15);
      g.position.copy(HEN_Y).add(V(Math.cos(a) * (0.2 + 0.3 * u), 0.08, Math.sin(a) * (0.2 + 0.3 * u)));
      g.material.opacity = 0.6 * Math.sin(Math.PI * u) * (hop > 0.85 ? 1 : 0);
    });
  };
  setHen(0);
  return { ...w, flapHen: hen, setHen };
}

// ------------------------------------------------------------- stage props
function dialTex() {
  return canvasTex(256, 256, (g) => {
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(128, 128, 124, 0, Math.PI * 2);
    g.fill();
    const seg = [['#5fd07a', Math.PI * 1.0, Math.PI * 1.4], ['#ffd23a', Math.PI * 1.4, Math.PI * 1.7], ['#ff4d5e', Math.PI * 1.7, Math.PI * 2.0]];
    for (const [c, a, b] of seg) {
      g.strokeStyle = c;
      g.lineWidth = 30;
      g.beginPath();
      g.arc(128, 150, 90, a, b);
      g.stroke();
    }
    g.fillStyle = '#333';
    g.beginPath();
    g.arc(128, 150, 12, 0, Math.PI * 2);
    g.fill();
  });
}
function makeScale() {
  const g = new THREE.Group();
  add(g, new RoundedBoxGeometry(2.2, 0.22, 1.5, 3, 0.08), std(0xf4f5f8, 0.4), [0, 0.11, 0]);
  add(g, new RoundedBoxGeometry(1.9, 0.04, 1.25, 2, 0.02), std(0xcfd6e0, 0.5), [0, 0.23, 0]);
  const dial = new THREE.Group();
  dial.position.set(1.45, 0.55, 0.45);
  dial.scale.setScalar(0.75);
  g.add(dial);
  add(dial, new THREE.CylinderGeometry(0.5, 0.5, 0.1, 32), std(0x2f9bff, 0.4), [0, 0, 0], [Math.PI / 2, 0, 0]);
  add(dial, new THREE.CircleGeometry(0.42, 32), new THREE.MeshBasicMaterial({ map: dialTex(), toneMapped: false }), [0, 0, 0.055], [0, 0, 0], [1, 1, 1], false);
  add(g, new THREE.BoxGeometry(0.1, 0.4, 0.08), std(0x2f9bff, 0.4), [1.45, 0.25, 0.4]);
  const needle = new THREE.Group();
  needle.position.set(0, -0.09, 0.07);
  dial.add(needle);
  add(needle, new THREE.BoxGeometry(0.03, 0.32, 0.01), new THREE.MeshBasicMaterial({ color: 0x222222 }), [0, 0.16, 0], [0, 0, 0], [1, 1, 1], false);
  return { g, needle, dial };
}
function makeFence(n = 4) {
  const g = new THREE.Group();
  const wood = std(0xb08050, 0.8);
  for (let i = 0; i < n; i++) add(g, new THREE.BoxGeometry(0.14, 1.8, 0.18), wood, [-1.5 + i * 1.0, 0.9, 0]);
  for (const y of [0.6, 1.5]) add(g, new THREE.BoxGeometry(n * 1.0 + 0.2, 0.14, 0.12), wood, [-1.5 + (n - 1) * 0.5, y, 0.0]);
  return g;
}

export const HEN_S = V(-0.9, 0, 0); // the big hen on the stage
export const FENCE_X = 1.0, FENCE_TOP = 1.57;
export function buildStage155() {
  const st = makeStage({ top: 0x9fd8ff, bot: 0xfff4e0, floor: 0xa8dc88, radius: 10 });
  const s = st.scene;
  const hen = makeFowl();
  s.add(hen.root);
  const scale = makeScale();
  scale.g.position.set(HEN_S.x, 0, 0);
  scale.g.visible = false;
  s.add(scale.g);
  const fence = makeFence(4);
  fence.position.set(FENCE_X, 0, 0);
  fence.visible = false;
  s.add(fence);
  // the second, smaller hen (for the size comparison)
  const small = makeFowl();
  small.root.visible = false;
  s.add(small.root);
  // heavy arrow
  const arrowM = new THREE.MeshBasicMaterial({ color: 0xff4d5e, transparent: true, opacity: 0, depthWrite: false });
  const arrow = new THREE.Group();
  add(arrow, new THREE.CylinderGeometry(0.1, 0.1, 0.7, 12), arrowM, [0, 0.35, 0], [0, 0, 0], [1, 1, 1], false);
  add(arrow, new THREE.ConeGeometry(0.24, 0.4, 16), arrowM, [0, -0.15, 0], [Math.PI, 0, 0], [1, 1, 1], false);
  arrow.renderOrder = 15;
  s.add(arrow);
  // dust where the hens land
  const dust = Array.from({ length: 6 }, () => {
    const g = glow(0xe8d8b0, 0.6, 0);
    g.material.blending = THREE.NormalBlending;
    s.add(g);
    return g;
  });
  const puff = (at, u) => dust.forEach((g, i) => {
    const a = (i / dust.length) * Math.PI * 2;
    g.position.copy(at).add(V(Math.cos(a) * (0.3 + 0.6 * u), 0.12 + 0.1 * u, Math.sin(a) * (0.3 + 0.6 * u)));
    g.material.opacity = 0.7 * Math.sin(Math.PI * clamp(u));
    g.visible = u > 0 && u < 1;
  });
  // modes: 'scale' (hen on the scale), 'fence' (jump onto the fence), 'grow' (two hens)
  const set = (t, { mode = 'scale', flap = 0, weigh = 0, arrowK = 0, muscleK = 0, jump = 0, grow = 0, lift = 0, smallK = 0, yaw = 0.35, beat = null } = {}) => {
    scale.g.visible = mode === 'scale';
    fence.visible = mode === 'fence';
    small.root.visible = mode === 'grow' && smallK > 0.01;
    let p = HEN_S.clone();
    let beatSpeed = 26, tuck = 0, lean = 0;
    if (mode === 'scale') {
      p.y = 0.25;
      scale.needle.rotation.z = Math.PI * 0.42 - weigh * Math.PI * 0.78 + 0.03 * weigh * Math.sin(t * 9);
    } else if (mode === 'fence') {
      // hop from the ground onto the top rail of the fence
      const u = clamp(jump);
      const a = V(0.2, 0, 1.7), b = V(FENCE_X + 0.3, FENCE_TOP + 0.07, 0.0);
      p = a.clone().lerp(b, u);
      p.y += 1.2 * Math.sin(Math.PI * u);
      tuck = Math.sin(Math.PI * u);
      lean = -0.25 * Math.sin(Math.PI * u);
      puff(a, clamp((u - 0.0) / 0.25) * (u > 0 ? 1 : 0) * (u < 0.25 ? 1 : 0));
    } else if (mode === 'grow') {
      p = V(0.8, 0, 0);
      p.y += lift;
      small.root.position.set(-1.8, 0, 0.3);
      small.root.rotation.y = -0.3;
      small.root.scale.setScalar(Math.max(0.01, smallK));
      small.set(t, {});
    }
    if (mode !== 'fence') puff(V(0, -9, 0), 0);
    hen.root.position.copy(p);
    hen.root.rotation.y = yaw;
    const fat = mode === 'grow' ? 1 + 0.55 * grow : 1;
    hen.root.scale.setScalar(mode === 'grow' ? 1 + 0.45 * grow : 1);
    hen.set(t, { flap, beat: beat ?? t * beatSpeed, muscleK, tuck, lean, fat });
    hen.root.updateMatrixWorld(true);
    arrow.position.copy(hen.root.localToWorld(V(-0.25, 1.45, 0))).add(V(0, 0.35, 0));
    arrow.scale.setScalar(0.8 + 0.4 * arrowK);
    arrowM.opacity = arrowK;
    arrow.visible = arrowK > 0.01;
  };
  set(0);
  return { scene: s, sky: st.sky, hen, small, scale, fence, set, dial: () => scale.dial.getWorldPosition(V()) };
}

// ------------------------------------------------------------- jungle
export const JF_A = V(-1.6, 0, 1.4), JF_B = V(-0.6, 3.12, 0.05);
export function buildJungle155() {
  const w = buildJungleTree();
  w.flock.forEach((p) => (p.root.visible = false));
  const jf = makeFowl({ body: 0x8a2a12, chest: 0x2a1a10, wing: 0xa8441a, head: 0xf0a030, tail: 0x1a3a2a, rooster: true });
  jf.root.scale.setScalar(0.55);
  w.scene.add(jf.root);
  const hen = makeFowl({ body: 0x8a6a4a, chest: 0x9a7a5a, wing: 0x6a4a2a, head: 0x9a7a5a, tail: 0x3a2a1a });
  hen.root.scale.setScalar(0.45);
  hen.root.position.set(0.9, 0, 1.6);
  hen.root.rotation.y = 2.4;
  w.scene.add(hen.root);
  // fly 0..1: ground -> branch
  const set = (t, { fly = 0 } = {}) => {
    const u = clamp(fly);
    const e = u * u * (3 - 2 * u);
    const p = JF_A.clone().lerp(JF_B, e);
    p.y += 0.6 * Math.sin(Math.PI * u);
    jf.root.position.copy(p);
    jf.root.rotation.y = 0.9 - 0.9 * e;
    const flying = u > 0 && u < 1;
    jf.set(t, { flap: flying ? 1 : 0, beat: t * 24, tuck: flying ? 1 : 0, lean: flying ? 0.35 * Math.sin(Math.PI * u) : 0 });
    hen.set(t, { look: 0.15 * Math.sin(t * 2) });
  };
  set(0);
  return { ...w, jf, set, at: () => jf.root.position.clone() };
}
