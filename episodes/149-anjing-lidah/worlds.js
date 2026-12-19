// Episode 149 sets:
//  - the Episode 052 park on a hot sunny day: Affan, sweaty, with a friendly
//    dog (the Episode 066 dog, rebuilt here with jointed legs) that pants with
//    its tongue out; sweat runs down Affan's face and little wisps rise off
//    him as it dries; a water bowl for the dog; a bone on the grass with a
//    wavy scent trail (Episode 133 scent puffs) that the dog sniffs along;
//  - the hot studio: a big close-up of the dog panting on a warm orange
//    stage; drops of water shine on its tongue, then dry up into white vapour
//    while wavy red heat lines float away and the warm glow behind it turns
//    cool blue;
//  - the paw: a big paw held up to show its pads, which get a few tiny drops
//    of sweat; then the dog trots over hot paving and leaves damp paw prints;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, makeStage, canvasTex } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { park, A_PK } from '../_lib/b3sets.js';
import { makeDrop } from '../066-kenapa-berpeluh/worlds.js';
import { makeScent } from '../133-bunga-wangi/worlds.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lerp = (a, b, k) => a + (b - a) * k;
const clamp = (x) => Math.max(0, Math.min(1, x));

// ------------------------------------------------------------- the dog
// Same look as the Episode 066 dog, with legs that swing from the hip, paw
// pads under the feet, a wet tongue with water drops, pant / walk / sniff.
export function makeDog149() {
  const root = new THREE.Group();
  const fur = std(0xd8a060, 0.8), light = std(0xf6dcb4, 0.8), dark = std(0x6a4022, 0.8);
  const padM = std(0x5a3a3e, 0.5);
  const body = new THREE.Group();
  root.add(body);
  add(body, new THREE.CapsuleGeometry(0.42, 0.9, 8, 16), fur, [0, 0.85, 0], [Math.PI / 2, 0, 0]);
  add(body, new THREE.SphereGeometry(0.36, 16, 12), light, [0, 0.72, 0.35], [0, 0, 0], [0.9, 0.8, 1.1]);
  const legs = [[-0.25, 0.45], [0.25, 0.45], [-0.25, -0.45], [0.25, -0.45]].map(([x, z]) => {
    const hip = new THREE.Group();
    hip.position.set(x, 0.62, z);
    body.add(hip);
    add(hip, new THREE.CylinderGeometry(0.11, 0.1, 0.6, 12), fur, [0, -0.3, 0]);
    add(hip, new THREE.SphereGeometry(0.13, 12, 8), light, [0, -0.57, 0.04], [0, 0, 0], [1, 0.6, 1.3]);
    add(hip, new THREE.SphereGeometry(0.075, 10, 8), padM, [0, -0.64, 0.04], [0, 0, 0], [1, 0.3, 1.2], false);
    return hip;
  });
  const tail = new THREE.Group();
  tail.position.set(0, 1.05, -0.8);
  body.add(tail);
  add(tail, new THREE.CapsuleGeometry(0.07, 0.4, 6, 10), fur, [0, 0.2, -0.08], [-0.5, 0, 0]);
  const head = new THREE.Group();
  head.position.set(0, 1.45, 0.75);
  body.add(head);
  add(head, new THREE.SphereGeometry(0.42, 24, 18), fur, [0, 0, 0], [1, 0.95, 0.95]);
  add(head, new THREE.SphereGeometry(0.24, 18, 12), light, [0, -0.12, 0.33], [0, 0, 0], [1.05, 0.8, 1.0]);
  const nose = add(head, new THREE.SphereGeometry(0.08, 12, 10), std(0x1a1210, 0.3), [0, -0.02, 0.56], [0, 0, 0], [1.2, 0.85, 0.9]);
  for (const sd of [-1, 1]) {
    add(head, new THREE.SphereGeometry(0.075, 14, 10), std(0x1a1210, 0.2), [sd * 0.17, 0.12, 0.35]);
    add(head, new THREE.SphereGeometry(0.025, 8, 6), std(0xffffff, 0.2), [sd * 0.17 + 0.02, 0.15, 0.41]);
    add(head, new THREE.SphereGeometry(0.22, 14, 10), dark, [sd * 0.36, 0.05, -0.05], [0, 0, sd * 0.35], [0.45, 1.1, 0.6]);
  }
  const mouth = add(head, new THREE.SphereGeometry(0.12, 14, 10), std(0x4a1418, 0.6), [0, -0.27, 0.36], [0, 0, 0], [1.1, 0.55, 0.6]);
  const tongue = new THREE.Group();
  tongue.position.set(0, -0.3, 0.42);
  head.add(tongue);
  add(tongue, new THREE.CapsuleGeometry(0.08, 0.16, 6, 10), std(0xff7a9a, 0.25, { emissive: 0x401020, emissiveIntensity: 0.2 }), [0, -0.12, 0.04], [0.35, 0, 0], [1.3, 1, 0.45]);
  // water drops on the tongue (shine, then dry up)
  const wetM = new THREE.MeshPhysicalMaterial({ color: 0xbfe8ff, roughness: 0.05, transparent: true, opacity: 0.85, clearcoat: 1, emissive: 0x2a6a9a, emissiveIntensity: 0.3 });
  const wet = [[-0.05, -0.08, 0.1], [0.05, -0.14, 0.1], [-0.02, -0.21, 0.085], [0.06, -0.04, 0.105], [-0.07, -0.17, 0.08]].map((p, i) => add(tongue, new THREE.SphereGeometry(0.022 + (i % 2) * 0.008, 12, 8), wetM, p, [0, 0, 0], [1, 1, 0.6], false));
  const tongueTip = () => tongue.localToWorld(V(0, -0.22, 0.1));
  // pant: k 0..1 tongue out; rate = pants per second-ish
  const pose = (t, { pant = 1, rate = 7, walk = 0, sniff = 0, wag = 1, wetK = 0, lean = 0, headDown = 0 } = {}) => {
    const b = Math.abs(Math.sin(t * rate));
    tongue.scale.set(1, Math.max(0.01, pant * (0.85 + 0.3 * b)), 1);
    mouth.scale.set(1.1, 0.55 + 0.25 * pant * b, 0.6);
    body.scale.set(1 + 0.035 * pant * b, 1 + 0.025 * pant * b, 1);
    tail.rotation.z = 0.5 * Math.sin(t * 9) * wag;
    head.rotation.set(-0.05 * pant * b + 0.35 * sniff + headDown + 0.04 * sniff * Math.sin(t * 22), 0, 0);
    nose.scale.set(1.2 + 0.15 * sniff * Math.abs(Math.sin(t * 22)), 0.85, 0.9);
    const w = Math.sin(t * 10) * walk;
    legs[0].rotation.x = 0.5 * w;
    legs[3].rotation.x = 0.5 * w;
    legs[1].rotation.x = -0.5 * w;
    legs[2].rotation.x = -0.5 * w;
    body.position.y = 0.04 * Math.abs(Math.sin(t * 10)) * walk;
    body.rotation.x = lean;
    wet.forEach((m, i) => {
      m.visible = wetK > 0.02;
      m.scale.setScalar(Math.max(0.01, wetK * (0.8 + 0.2 * Math.sin(t * 5 + i))));
    });
  };
  pose(0, { pant: 0 });
  return { root, body, head, tongue, tail, legs, nose, pose, tongueTip, noseAt: () => nose.getWorldPosition(V()) };
}

// ------------------------------------------------------------- park
const HEAD_DROPS = [[-1, 0.5, 0.0], [1, 0.46, 0.33], [-1, 0.42, 0.55], [1, 0.52, 0.8]];
function headPath(s, x0, u) {
  const sz = (x, y) => 0.79 * Math.sqrt(Math.max(0.02, 1 - (x / 0.85) ** 2 - (y / 0.833) ** 2)) + 0.05;
  let x, y;
  if (u < 0.2) {
    x = s * x0;
    y = 0.3;
  } else if (u < 0.5) {
    const k = (u - 0.2) / 0.3;
    x = s * lerp(x0, 0.66, k);
    y = lerp(0.3, 0.2, k);
  } else {
    const k = (u - 0.5) / 0.5;
    x = s * lerp(0.66, 0.62, k);
    y = lerp(0.2, -0.5, k);
  }
  return V(x, y, sz(x, y));
}
function makeBone() {
  const g = new THREE.Group();
  const m = std(0xfff4e0, 0.6);
  add(g, new THREE.CylinderGeometry(0.06, 0.06, 0.5, 12), m, [0, 0, 0], [0, 0, Math.PI / 2]);
  for (const s of [-1, 1]) for (const z of [-0.06, 0.06]) add(g, new THREE.SphereGeometry(0.085, 12, 10), m, [s * 0.27, 0, z]);
  return g;
}
export const DOG_AT = A_PK.clone().add(V(-1.45, 0, 0.7));
export const BOWL_AT = A_PK.clone().add(V(-0.75, 0, 1.75));
export const BONE_AT = A_PK.clone().add(V(-4.2, 0.08, 3.6));
export function buildPark149() {
  const w = park();
  const { scene } = w;
  // hot sun in the sky
  const sun = new THREE.Group();
  sun.position.copy(A_PK).add(V(-35, 55, -110));
  scene.add(sun);
  add(sun, new THREE.SphereGeometry(6, 24, 16), new THREE.MeshBasicMaterial({ color: 0xfff2a0, fog: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  sun.add(glow(0xffe27a, 50, 0.9));
  // sweat on Affan
  const head = w.aff.parts.head;
  const drops = HEAD_DROPS.map(() => {
    const d = makeDrop(0.2);
    d.castShadow = false;
    head.add(d);
    return d;
  });
  // wisps rising off Affan as the sweat dries
  const wisps = Array.from({ length: 6 }, () => {
    const s = glow(0xffffff, 0.5, 0.6);
    s.material.blending = THREE.NormalBlending;
    scene.add(s);
    return s;
  });
  // the dog, its water bowl and a bone
  const dog = makeDog149();
  dog.root.position.copy(DOG_AT);
  dog.root.scale.setScalar(0.85);
  dog.root.rotation.y = 0.55;
  scene.add(dog.root);
  const bowl = new THREE.Group();
  bowl.position.copy(BOWL_AT);
  scene.add(bowl);
  add(bowl, new THREE.CylinderGeometry(0.34, 0.26, 0.18, 28, 1, true), std(0x2f9bff, 0.4, { side: THREE.DoubleSide }), [0, 0.09, 0]);
  add(bowl, new THREE.TorusGeometry(0.34, 0.035, 10, 32), std(0x2f9bff, 0.4), [0, 0.18, 0], [Math.PI / 2, 0, 0]);
  add(bowl, new THREE.CircleGeometry(0.31, 28), std(0x7ad0ff, 0.05, { emissive: 0x1a5a90, emissiveIntensity: 0.35 }), [0, 0.14, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  const bone = makeBone();
  bone.position.copy(BONE_AT);
  bone.rotation.y = 0.6;
  scene.add(bone);
  const scent = makeScent(scene, { n: 22, waves: 5, size: 0.07, len: 0.6, thick: 0.025 });
  // a big drop of sweat by the dog ("can't sweat like us")
  const bigDrop = makeDrop(0.5);
  scene.add(bigDrop);
  const set = (t, { sweat = 0, wispK = 0, dog: dp = {}, dogAt = null, dogYaw = 0.55, scentK = 0, dropK = 0 } = {}) => {
    drops.forEach((d, i) => {
      const [s, x0, ph] = HEAD_DROPS[i];
      const u = (t * 0.42 + ph) % 1;
      d.visible = sweat > 0.02;
      d.position.copy(headPath(s, x0, u));
      const grow = Math.min(1, u / 0.12) * (u > 0.92 ? (1 - u) / 0.08 : 1);
      d.scale.setScalar(Math.max(0.001, 0.2 * sweat * grow));
      d.rotation.z = u > 0.2 && u < 0.5 ? s * 1.1 : 0;
    });
    const h = head.getWorldPosition(V());
    wisps.forEach((s, i) => {
      const u = (t * 0.5 + i / wisps.length) % 1;
      s.visible = wispK > 0.01;
      s.position.copy(h).add(V(Math.sin(i * 2.4) * 0.6 + 0.1 * Math.sin(t * 2 + i), 0.5 + u * 1.3, 0.3));
      s.scale.setScalar(0.4 + 0.6 * u);
      s.material.opacity = wispK * 0.8 * Math.sin(u * Math.PI);
    });
    dog.root.position.copy(dogAt || DOG_AT);
    dog.root.rotation.y = dogYaw;
    dog.pose(t, dp);
    dog.root.updateMatrixWorld(true);
    const dh = dog.head.getWorldPosition(V());
    bigDrop.visible = dropK > 0.01;
    bigDrop.position.copy(dh).add(V(0.05, 0.6 + 0.05 * Math.sin(t * 2), 0.3));
    bigDrop.scale.setScalar(Math.max(0.01, 0.5 * dropK));
    scent.set(t, { from: BONE_AT.clone().add(V(0, 0.15, 0)), to: dog.noseAt(), k: scentK, amp: 0.18, rate: 0.5, opacity: 0.9 });
  };
  set(0);
  return { ...w, set, dog, bowl, bone, bigDrop, dogHead: () => dog.head.getWorldPosition(V()) };
}

// ------------------------------------------------------------- hot studio
export function buildDogStudio() {
  const st = makeStage({ top: 0xfff0d8, bot: 0xffb070, floor: null });
  const { scene } = st;
  const dog = makeDog149();
  dog.root.scale.setScalar(1.4);
  dog.root.rotation.y = 0.35;
  scene.add(dog.root);
  const warm = glow(0xff7a2a, 9, 0.9);
  warm.position.set(0.3, 1.8, -1.5);
  scene.add(warm);
  // vapour wisps from the tongue
  const vap = Array.from({ length: 10 }, () => {
    const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, transparent: true, opacity: 0, depthWrite: false, emissive: 0xc8dcf0, emissiveIntensity: 0.4 });
    return add(scene, new THREE.SphereGeometry(0.16, 16, 12), m, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  });
  // wavy heat lines that float away
  const pts = [];
  for (let i = 0; i <= 30; i++) {
    const u = i / 30;
    pts.push(V(0.09 * Math.sin(u * Math.PI * 4), u * 0.8, 0));
  }
  const waveGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.045, 8, false);
  const heat = Array.from({ length: 6 }, (_, i) => {
    const m = new THREE.MeshBasicMaterial({ color: (i >> 1) % 2 ? 0xff4d3a : 0xff8a1a, transparent: true, opacity: 0, depthWrite: false });
    const mesh = add(scene, waveGeo, m, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    return { mesh, m };
  });
  const cWarm = new THREE.Color(0xff7a2a), cCool = new THREE.Color(0x6fc8ff);
  const set = (t, { dog: dp = {}, vapK = 0, heatK = 0, cool = 0 } = {}) => {
    dog.pose(t, dp);
    dog.root.updateMatrixWorld(true);
    const tip = dog.tongueTip();
    vap.forEach((s, i) => {
      const u = (t * 0.6 + i / vap.length) % 1;
      s.visible = vapK > 0.01;
      s.position.copy(tip).add(V((i % 2 ? 1 : -1) * (0.25 + 0.55 * u) + 0.05 * Math.sin(i * 2.1 + t), 0.05 + u * 1.3, 0.5));
      s.scale.setScalar(0.35 + 0.55 * u);
      s.material.opacity = vapK * 0.7 * Math.min(1, 1.5 * Math.sin(u * Math.PI));
    });
    const hc = dog.head.getWorldPosition(V());
    heat.forEach((o, i) => {
      const u = (t * 0.45 + i / heat.length) % 1;
      const side = i % 2 ? 1 : -1;
      o.mesh.visible = heatK > 0.01;
      o.mesh.position.copy(hc).add(V(side * (0.78 + 0.15 * u), -0.9 + 1.5 * u, 0.4));
      o.mesh.rotation.z = -side * 0.2;
      o.mesh.scale.setScalar(0.7 + 0.3 * u);
      o.m.opacity = heatK * Math.min(1, 1.6 * Math.sin(u * Math.PI));
    });
    warm.material.color.copy(cWarm).lerp(cCool, cool);
    warm.material.opacity = 0.8 - 0.25 * cool;
  };
  set(0);
  return { scene, sky: st.sky, set, dog, tip: () => dog.tongueTip(), head: () => dog.head.getWorldPosition(V()) };
}

// ------------------------------------------------------------- paw and paving
function pavingTex() {
  return canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#e8d8c0';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#c8b49a';
    g.lineWidth = 6;
    for (let i = 0; i <= 4; i++) {
      g.beginPath();
      g.moveTo(0, (i * h) / 4);
      g.lineTo(w, (i * h) / 4);
      g.stroke();
      for (let k = 0; k < 4; k++) {
        const x = ((k + (i % 2) * 0.5) * w) / 4;
        g.beginPath();
        g.moveTo(x, (i * h) / 4);
        g.lineTo(x, ((i + 1) * h) / 4);
        g.stroke();
      }
    }
  });
}
export const PAW_AT = V(0, 1.6, 30);
export const BONE_X = 2.5;
export function buildPaw() {
  const st = makeStage({ top: 0xfff4e0, bot: 0xf0c890, floor: null });
  const { scene } = st;
  // the paving the dog trots over
  const tex = pavingTex();
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  const ground = add(scene, new THREE.PlaneGeometry(24, 24), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  ground.receiveShadow = true;
  const dog = makeDog149();
  dog.root.scale.setScalar(0.9);
  dog.root.rotation.y = Math.PI / 2;
  dog.root.traverse((o) => (o.castShadow = true));
  scene.add(dog.root);
  // damp paw prints: main pad + four toes, two rows
  const printM = new THREE.MeshBasicMaterial({ color: 0x5a4a3a, transparent: true, opacity: 0, depthWrite: false });
  const printGeo = new THREE.CircleGeometry(1, 20);
  const prints = [];
  for (let i = 0; i < 14; i++) {
    const g = new THREE.Group();
    const side = i % 2 ? 1 : -1;
    g.position.set(-4.2 + i * 0.55, 0.01, side * 0.22);
    g.rotation.set(-Math.PI / 2, 0, -Math.PI / 2);
    g.scale.setScalar(1.5);
    const m = printM.clone();
    add(g, printGeo, m, [0, -0.02, 0], [0, 0, 0], [0.085, 0.07, 1], false);
    for (const [x, y] of [[-0.075, 0.075], [-0.028, 0.105], [0.028, 0.105], [0.075, 0.075]]) add(g, printGeo, m, [x, y, 0], [0, 0, 0], [0.032, 0.038, 1], false);
    scene.add(g);
    prints.push({ g, m, x: g.position.x });
  }
  // a bone and its scent trail (the fact)
  const bone = makeBone();
  bone.position.set(BONE_X, 0.09, 0.25);
  bone.rotation.y = 0.5;
  scene.add(bone);
  const scent = makeScent(scene, { n: 22, waves: 5, size: 0.07, len: 0.6, thick: 0.025 });
  // the big paw, pads to camera
  const paw = new THREE.Group();
  paw.position.copy(PAW_AT);
  scene.add(paw);
  const fur = std(0xd8a060, 0.8), light = std(0xf6dcb4, 0.8);
  const padM = std(0x5a3a3e, 0.35, { emissive: 0x1a0808, emissiveIntensity: 0.2 });
  add(paw, new THREE.CylinderGeometry(0.62, 0.7, 2.2, 24), fur, [0, -1.4, -0.3], [0.15, 0, 0], [1, 1, 1], false);
  add(paw, new THREE.SphereGeometry(0.85, 32, 24), light, [0, 0, 0], [0, 0, 0], [1, 1.05, 0.75], false);
  const pads = [];
  const beanM = std(0xf08aa0, 0.35, { emissive: 0x401018, emissiveIntensity: 0.2 });
  for (const [x, y, r] of [[0, -0.22, 0.24], [-0.2, -0.34, 0.2], [0.2, -0.34, 0.2]]) pads.push(add(paw, new THREE.SphereGeometry(r, 24, 16), beanM, [x, y, 0.56], [0, 0, 0], [1.15, 0.95, 0.4], false));
  for (const [x, y] of [[-0.5, 0.2], [-0.18, 0.42], [0.18, 0.42], [0.5, 0.2]]) {
    add(paw, new THREE.SphereGeometry(0.27, 18, 12), light, [x * 1.05, y + 0.06, 0.3 - Math.abs(x) * 0.2], [0, 0, 0], [0.9, 1.0, 0.8], false);
    pads.push(add(paw, new THREE.SphereGeometry(0.14, 18, 12), beanM, [x, y, 0.56 - Math.abs(x) * 0.22], [0, 0, -x * 0.6], [0.9, 1.05, 0.4], false));
  }
  const R = rng(149);
  const sweat = Array.from({ length: 12 }, (_, i) => {
    const pad = pads[i % pads.length];
    const d = makeDrop(0.08);
    paw.add(d);
    const r = i % pads.length === 0 ? 0.25 : 0.08;
    d.position.copy(pad.position).add(V((R() - 0.5) * r * 1.6, (R() - 0.5) * r, 0.14));
    d.userData.ph = R();
    return d;
  });
  const set = (t, { x = 0, walk = 0, printT = null, sweatK = 0, pawK = 1, boneK = 0, scentK = 0, sniff = 0 } = {}) => {
    dog.root.position.set(x, 0, 0);
    dog.pose(t, { pant: sniff > 0 ? 0.3 : 1, walk, wag: 1, sniff, rate: sniff > 0 ? 5 : 7 });
    dog.root.updateMatrixWorld(true);
    bone.visible = boneK > 0.01;
    scent.set(t, { from: bone.position.clone().add(V(0, 0.1, 0)), to: dog.noseAt(), k: scentK, amp: 0.15, rate: 0.5, opacity: 0.9 });
    prints.forEach((p) => {
      const on = printT !== null && x - 0.6 > p.x;
      const age = on ? (x - 0.6 - p.x) / 1.2 : 0;
      p.m.opacity = on ? 0.75 * Math.max(0.35, 1 - age * 0.15) * Math.min(1, age * 4) : 0;
    });
    paw.visible = pawK > 0.01;
    paw.rotation.set(0.05 * Math.sin(t * 1.3), 0.15 * Math.sin(t * 0.9), 0.04 * Math.sin(t * 1.1));
    pads.forEach((p) => (p.material.roughness = lerp(0.6, 0.15, sweatK)));
    sweat.forEach((d, i) => {
      const s = clamp(sweatK * 1.5 - (i / sweat.length) * 0.5);
      d.visible = s > 0.02;
      d.scale.setScalar(Math.max(0.001, 0.08 * s * (0.85 + 0.15 * Math.sin(t * 3 + i))));
    });
  };
  set(0);
  return { scene, sky: st.sky, set, dog, paw, bone, pad: () => paw.localToWorld(V(0, -0.2, 0.6)), dogAt: () => dog.root.position.clone() };
}
