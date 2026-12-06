// Episode 106 sets:
//  - a coconut: a smooth green-brown husk; cut in half it shows the thick
//    fibre husk full of little air pockets, the hard dark shell, the white
//    flesh and the water inside; it can sprout a shoot and roots;
//  - the Episode 069 beach with Affan and a coconut bobbing in the waves;
//  - the float tank: sea water with a cut coconut riding high on the surface
//    and water dots that stop at the shell;
//  - the open sea and a far island: a coconut drifting for months, landing on
//    the sand and sprouting; an island ringed with coconut palms;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, gradientSky, makeStage } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { buildBeach, A_BEACH, SHORE_Z } from '../069-ombak-laut/worlds.js';

export { A_BEACH, SHORE_Z };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export function makeCoconut() {
  const root = new THREE.Group();
  const whole = new THREE.Group();
  root.add(whole);
  const huskM = std(0x8a9a3a, 0.7);
  add(whole, new THREE.SphereGeometry(1, 32, 22), huskM, [0, 0, 0], [0, 0, 0], [1, 1.15, 1]);
  for (let i = 0; i < 3; i++) add(whole, new THREE.TorusGeometry(1.0, 0.04, 6, 40, Math.PI), huskM, [0, 0, 0], [0, (i / 3) * Math.PI, Math.PI / 2], [1.15, 1, 1], false);
  add(whole, new THREE.SphereGeometry(0.12, 12, 8), std(0x5a4a2a, 0.8), [0, 1.12, 0]);
  // cut half facing +z
  const half = new THREE.Group();
  root.add(half);
  add(half, new THREE.SphereGeometry(1, 32, 22, 0, Math.PI * 2, 0, Math.PI / 2), huskM, [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1.15], false);
  const face = new THREE.Group();
  face.position.z = 0.002;
  half.add(face);
  const ring = (r0, r1, col, z) => add(face, new THREE.RingGeometry(r0, r1, 48), std(col, 0.7, { side: THREE.DoubleSide }), [0, 0, z], [0, 0, 0], [1, 1.15, 1], false);
  ring(0.6, 1.0, 0xc89a5a, 0.0);
  ring(0.52, 0.6, 0x4a2a14, 0.004);
  ring(0.42, 0.52, 0xfffaf0, 0.008);
  const water = add(face, new THREE.CircleGeometry(0.42, 40), new THREE.MeshStandardMaterial({ color: 0xbfe6ff, roughness: 0.1, transparent: true, opacity: 0.85 }), [0, 0, 0.01], [0, 0, 0], [1, 1.15, 1], false);
  // fibres and air pockets in the husk
  const R = rng(106);
  const pocketM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 });
  const pockets = [];
  for (let i = 0; i < 34; i++) {
    const a = R() * Math.PI * 2, r = 0.66 + R() * 0.3;
    const p = add(face, new THREE.CircleGeometry(0.035 + R() * 0.03, 10), pocketM, [Math.cos(a) * r, Math.sin(a) * r * 1.15, 0.012], [0, 0, a], [1.6, 1, 1], false);
    pockets.push(p);
  }
  const fibM = std(0x9a6a32, 0.8);
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    add(face, new THREE.PlaneGeometry(0.012, 0.36), fibM, [Math.cos(a) * 0.8, Math.sin(a) * 0.8 * 1.15, 0.011], [0, 0, a - Math.PI / 2], [1, 1, 1], false);
  }
  // sprout: leaves out of the top, roots out of the bottom
  const sprout = new THREE.Group();
  root.add(sprout);
  const leafM = std(0x4aa83a, 0.6, { side: THREE.DoubleSide });
  const leaves = [];
  for (let i = 0; i < 4; i++) {
    const l = new THREE.Group();
    l.position.set(0.2, 1.0, 0);
    l.rotation.y = (i / 4) * Math.PI * 2;
    sprout.add(l);
    add(l, new THREE.PlaneGeometry(0.25, 1.6), leafM, [0, 0.8, 0], [0, 0, 0.25], [1, 1, 1], false);
    leaves.push(l);
  }
  const rootM = std(0xe8d8b0, 0.7);
  const roots = [];
  for (let i = 0; i < 6; i++) {
    const r = add(sprout, new THREE.CylinderGeometry(0.03, 0.015, 1.0, 6), rootM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    r.userData.a = (i / 6) * Math.PI * 2;
    roots.push(r);
  }
  // cut 0/1; glowAir 0..1; grow 0..1 sprout
  const set = (t, { cut = 0, glowAir = 0, grow = 0 } = {}) => {
    whole.visible = !cut;
    half.visible = !!cut;
    pocketM.color.setRGB(1, 1, 1 - 0.6 * glowAir);
    pockets.forEach((p, i) => p.scale.setScalar(1 + 0.5 * glowAir * (0.5 + 0.5 * Math.sin(t * 5 + i))));
    sprout.visible = grow > 0.01;
    leaves.forEach((l) => l.scale.setScalar(Math.max(0.01, grow)));
    roots.forEach((r) => {
      const a = r.userData.a;
      r.scale.set(1, Math.max(0.01, grow), 1);
      r.position.set(Math.cos(a) * 0.5, -0.9 - 0.4 * grow, Math.sin(a) * 0.5);
      r.rotation.set(Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6);
    });
    water.visible = !!cut;
  };
  set(0);
  return { root, set };
}

export function buildBeach106() {
  const w = buildBeach();
  w.mama.root.visible = false;
  const nut = makeCoconut();
  nut.root.scale.setScalar(0.8);
  w.scene.add(nut.root);
  return { ...w, nut };
}

// water tank with a cut coconut floating and water dots stopping at the shell
export function buildTank() {
  const st = makeStage({ top: 0xe8f6ff, bot: 0xa8d8f0, floor: null });
  st.scene.background = new THREE.Color(0xd8eef8);
  const water = add(st.scene, new THREE.BoxGeometry(8, 4, 2), new THREE.MeshPhysicalMaterial({ color: 0x3a9ad8, roughness: 0.1, transparent: true, opacity: 0.45, depthWrite: false }), [0, -2.0, -1.2], [0, 0, 0], [1, 1, 1], false);
  water.renderOrder = 7;
  const surf = add(st.scene, new THREE.PlaneGeometry(8, 0.05), new THREE.MeshBasicMaterial({ color: 0xffffff }), [0, 0, 0.1], [0, 0, 0], [1, 1, 1], false);
  const nut = makeCoconut();
  st.scene.add(nut.root);
  const stone = add(st.scene, new THREE.DodecahedronGeometry(0.5, 0), std(0x7a7a80, 0.9, { flatShading: true }), [2.6, 0, 0], [0.3, 0.4, 0]);
  const dotM = new THREE.MeshBasicMaterial({ color: 0x1a6ac8 });
  const dots = Array.from({ length: 18 }, () => add(st.scene, new THREE.SphereGeometry(0.06, 8, 6), dotM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false));
  const shield = add(st.scene, new THREE.RingGeometry(0.58, 0.66, 48), new THREE.MeshBasicMaterial({ color: 0xffcf33, transparent: true, opacity: 0, depthWrite: false }), [0, 0, 0.06], [0, 0, 0], [1, 1.15, 1], false);
  shield.renderOrder = 10;
  const set = (t, { drop = 1, stoneK = 0, push = 0, shieldK = 0 } = {}) => {
    const bob = 0.05 * Math.sin(t * 2);
    const y = lerp3(1.6, 0.35, drop) + bob;
    nut.root.position.set(0, y, 0.05);
    nut.root.rotation.z = 0.06 * Math.sin(t * 1.4);
    nut.set(t, { cut: 1, glowAir: 0.4 });
    surf.position.y = 0.05 * Math.sin(t * 2.3);
    stone.visible = stoneK > 0;
    stone.position.set(2.6, lerp3(1.6, -3.4, stoneK), 0);
    dots.forEach((d, i) => {
      d.visible = push > 0;
      const a = -Math.PI * (0.15 + 0.7 * (i / dots.length));
      const u = (t * 0.6 + (i * 0.37) % 1) % 1;
      const r = 2.2 - 1.55 * u;
      d.position.set(Math.cos(a) * r, y + Math.sin(a) * r * 1.15, 0.2);
    });
    shield.position.set(0, y, 0.06);
    shield.material.opacity = 0.9 * shieldK * (0.6 + 0.4 * Math.sin(t * 6));
  };
  const lerp3 = (a, b, k) => a + (b - a) * k;
  set(0);
  return { ...st, set, nut };
}

function makePalm(R, s = 1) {
  const g = new THREE.Group();
  const trunk = std(0x8a6a48, 0.9);
  const lean = (R() - 0.5) * 0.5;
  for (let i = 0; i < 8; i++) add(g, new THREE.CylinderGeometry(0.16, 0.19, 0.8, 8), trunk, [Math.sin(i * 0.2) * 0.3 + lean * i * 0.2, 0.4 + i * 0.78, 0], [0, 0, -0.06 - lean * 0.2]);
  const lm = std(0x3f9a3a, 0.7, { side: THREE.DoubleSide });
  for (let k = 0; k < 7; k++) {
    const p = new THREE.Group();
    p.position.set(0.6 + lean * 1.6, 6.3, 0);
    p.rotation.y = (k / 7) * Math.PI * 2;
    g.add(p);
    add(p, new THREE.PlaneGeometry(2.6, 0.45), lm, [1.2, -0.25, 0], [Math.PI / 2, 0, -0.35], [1, 1, 1], false);
  }
  for (let k = 0; k < 3; k++) add(g, new THREE.SphereGeometry(0.2, 12, 8), std(0x7a8a2a, 0.7), [0.6 + lean * 1.6 + Math.cos(k * 2) * 0.2, 6.0, Math.sin(k * 2) * 0.2]);
  g.scale.setScalar(s);
  return g;
}

// the open sea and a round island ringed with palms
export function buildIsland() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x3d86e0, 0xdff0ff, -0.1, 0.5, 400);
  scene.add(sky);
  scene.fog = new THREE.Fog(0xcfe8ff, 60, 260);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x5a8aa0, 1.3));
  const sun = new THREE.DirectionalLight(0xfff2dc, 2.2);
  sun.position.set(10, 20, 12);
  scene.add(sun);
  const seaGeo = new THREE.PlaneGeometry(600, 600, 120, 120);
  seaGeo.rotateX(-Math.PI / 2);
  const sea = add(scene, seaGeo, std(0x2a9ad8, 0.2, { emissive: 0x0a3a6a, emissiveIntensity: 0.25, metalness: 0.15 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const base = seaGeo.attributes.position.array.slice();
  const update = (t) => {
    const p = seaGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = base[i * 3], z = base[i * 3 + 2];
      p.setY(i, 0.25 * Math.sin(z * 0.25 - t * 1.6) + 0.12 * Math.sin(x * 0.3 + t));
    }
    p.needsUpdate = true;
    seaGeo.computeVertexNormals();
  };
  const ISL = V(0, 0, -40);
  add(scene, new THREE.CylinderGeometry(14, 16, 1.2, 48), std(0xf0d8a0, 0.95), [ISL.x, -0.2, ISL.z]);
  add(scene, new THREE.SphereGeometry(10, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), std(0x3f8a3a, 0.9), [ISL.x, 0, ISL.z - 1], [0, 0, 0], [1, 0.35, 1], false);
  const R = rng(1060);
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2 + R() * 0.2;
    const p = makePalm(R, 0.9 + R() * 0.3);
    p.position.set(ISL.x + Math.cos(a) * 12.5, 0.3, ISL.z + Math.sin(a) * 12.5);
    p.rotation.y = -a + Math.PI / 2;
    scene.add(p);
  }
  const nut = makeCoconut();
  nut.root.scale.setScalar(0.5);
  scene.add(nut.root);
  return { scene, sky, update, nut, ISL };
}
