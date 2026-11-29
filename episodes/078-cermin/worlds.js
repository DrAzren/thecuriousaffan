// Episode 078 sets:
//  - the Episode 031 living room with a tall standing mirror (a real
//    reflection, three.js Reflector) facing Affan, and a sheet of paper with
//    his name for the writing test;
//  - the road: an ambulance whose bonnet says AMBULANS back to front, and a
//    small car in front of it with a rear-view mirror;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { rng } from '../../shared/core.js';
import { add, glow, makeTree } from '../../shared/props.js';
import { std, gradientSky, canvasTex } from '../../shared/epkit.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';
import { buildLivingRoom } from '../031-geletek-diri-sendiri/worlds.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const MIRROR = V(-1.6, 0, 0.6); // mirror stands here, facing +x
export const A_M = V(0.9, 0, 0.6); // Affan stands here, facing the mirror (-x)

function textTex(text, w, h, flip = false, bg = '#ffffff', fg = '#17256b', size = 120) {
  return canvasTex(w, h, (g) => {
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    g.save();
    if (flip) {
      g.translate(w, 0);
      g.scale(-1, 1);
    }
    g.font = `800 ${size}px sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = fg;
    g.fillText(text, w / 2, h / 2 + 6);
    g.restore();
  });
}

// --------------------------------------------------------------- mirror room
export function buildRoom() {
  const w = buildLivingRoom();
  w.kak.root.visible = false;
  const s = w.scene;
  // standing mirror with a wooden frame
  const m = new THREE.Group();
  m.position.copy(MIRROR);
  m.rotation.y = Math.PI / 2;
  s.add(m);
  const W = 3.0, H = 4.2;
  const glass = new Reflector(new THREE.PlaneGeometry(W, H), { textureWidth: 1536, textureHeight: 2048, color: 0xe4eef4 });
  glass.position.set(0, H / 2 + 0.25, 0.01);
  m.add(glass);
  const wood = std(0xb07a48, 0.6);
  add(m, new RoundedBoxGeometry(W + 0.3, 0.18, 0.18, 2, 0.05), wood, [0, H + 0.34, 0]);
  add(m, new RoundedBoxGeometry(W + 0.3, 0.18, 0.18, 2, 0.05), wood, [0, 0.16, 0]);
  for (const sx of [-1, 1]) add(m, new RoundedBoxGeometry(0.18, H + 0.36, 0.18, 2, 0.05), wood, [sx * (W / 2 + 0.06), H / 2 + 0.25, 0]);
  add(m, new THREE.BoxGeometry(W + 0.3, 0.06, 0.06), wood, [0, H + 0.34, -0.12]);
  // sheet of paper with Affan's name
  const paper = new THREE.Group();
  add(paper, new THREE.PlaneGeometry(0.9, 0.42), new THREE.MeshStandardMaterial({ map: textTex('AFFAN', 512, 240, false, '#ffffff', '#e8402a', 150), roughness: 0.8, side: THREE.FrontSide }), [0, 0, 0.002], [0, 0, 0], [1, 1, 1], false);
  add(paper, new THREE.PlaneGeometry(0.9, 0.42), std(0xf4f4f4, 0.8), [0, 0, -0.002], [0, Math.PI, 0], [1, 1, 1], false);
  paper.visible = false;
  s.add(paper);
  // a hand-drawn ray: dots that travel Affan -> mirror -> eye
  const rayMat = new THREE.MeshBasicMaterial({ color: 0xffcf33 });
  const rays = Array.from({ length: 12 }, () => add(s, new THREE.SphereGeometry(0.085, 12, 10), rayMat, [0, 0, 0], [0, 0, 0], [1, 1, 1], false));
  return { ...w, mirror: m, glass, paper, rays };
}

// ------------------------------------------------------------------ road
export function buildRoad() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x7ac0f4, 0xf0f8ff, -0.2, 0.6, 300);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8a7a, 1.3));
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.0);
  sun.position.set(6, 12, 8);
  scene.add(sun);
  const R = rng(78);
  add(scene, new THREE.PlaneGeometry(200, 200), std(0x8ac05a, 0.95), [0, -0.01, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  add(scene, new THREE.PlaneGeometry(7, 200), std(0x5a5f6a, 0.9), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  for (let i = 0; i < 30; i++) add(scene, new THREE.PlaneGeometry(0.18, 1.4), std(0xffffff, 0.6), [0, 0.01, 40 - i * 3.2], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  for (let i = 0; i < 16; i++) {
    const tr = makeTree(R, { scale: 1.2 + R() * 0.6 });
    tr.position.set((i % 2 ? 1 : -1) * (5 + R() * 3), 0, 30 - i * 5);
    scene.add(tr);
  }
  // ambulance driving towards -z (front faces -z)
  const amb = new THREE.Group();
  amb.position.set(0.9, 0, 6);
  scene.add(amb);
  const white = std(0xffffff, 0.4);
  add(amb, new RoundedBoxGeometry(2.0, 2.0, 4.0, 3, 0.12), white, [0, 1.3, 0.4]);
  add(amb, new RoundedBoxGeometry(2.0, 1.3, 1.3, 3, 0.12), white, [0, 0.95, -2.1]);
  add(amb, new THREE.BoxGeometry(2.02, 0.28, 5.3), std(0xe8282a, 0.4), [0, 1.05, -0.25]);
  add(amb, new THREE.BoxGeometry(1.7, 0.6, 0.05), new THREE.MeshStandardMaterial({ color: 0x3a5a7a, roughness: 0.1, metalness: 0.4 }), [0, 1.55, -1.42]);
  const bonnet = add(amb, new THREE.PlaneGeometry(1.8, 0.45), new THREE.MeshBasicMaterial({ map: textTex('AMBULANS', 1024, 256, true, '#ffffff', '#e8282a', 150) }), [0, 0.72, -2.93], [0, Math.PI, 0], [1, 1, 1], false);
  const light = add(amb, new THREE.BoxGeometry(0.9, 0.18, 0.3), std(0x3a7aff, 0.3, { emissive: 0x2050ff, emissiveIntensity: 0.6 }), [0, 2.4, -1.2]);
  const flash = glow(0x5a8aff, 2.2, 0);
  flash.position.set(0, 2.5, -1.2);
  amb.add(flash);
  for (const [x, z] of [[-1, -1.8], [1, -1.8], [-1, 1.6], [1, 1.6]]) add(amb, new THREE.CylinderGeometry(0.42, 0.42, 0.3, 16), std(0x22262e, 0.6), [x, 0.42, z], [0, 0, Math.PI / 2]);
  // a small car in front, with its rear-view mirror
  const car = new THREE.Group();
  car.position.set(0.9, 0, -4.4);
  scene.add(car);
  add(car, new RoundedBoxGeometry(1.8, 0.9, 3.6, 3, 0.2), std(0xffcf33, 0.4), [0, 0.75, 0]);
  add(car, new RoundedBoxGeometry(1.6, 0.8, 1.8, 3, 0.2), std(0xffcf33, 0.4), [0, 1.5, 0.2]);
  add(car, new THREE.BoxGeometry(1.5, 0.55, 0.05), new THREE.MeshStandardMaterial({ color: 0x3a5a7a, roughness: 0.1, metalness: 0.4 }), [0, 1.55, 1.12]);
  for (const [x, z] of [[-0.9, -1.2], [0.9, -1.2], [-0.9, 1.2], [0.9, 1.2]]) add(car, new THREE.CylinderGeometry(0.35, 0.35, 0.25, 16), std(0x22262e, 0.6), [x, 0.35, z], [0, 0, Math.PI / 2]);
  const set = (t, k = 1) => {
    flash.material.opacity = 0.9 * k * (Math.sin(t * 12) > 0 ? 1 : 0.15);
    light.material.emissiveIntensity = 0.3 + 0.9 * (Math.sin(t * 12) > 0 ? 1 : 0);
    amb.position.z = 6 - t * 0.0;
  };
  set(0);
  return { scene, sky, amb, car, bonnet, set };
}
