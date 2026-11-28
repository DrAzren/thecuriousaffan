// Episode 088 sets:
//  - the Episode 053 park by day, with a bright sun in the sky that Affan
//    reaches for;
//  - space: the Sun at the top, the Earth far below, a little aeroplane that
//    sets off for the Sun, a pulse of sunlight racing to the Earth, and a
//    see-through Sun packed with tiny Earths;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { add, glow, makeStars } from '../../shared/props.js';
import { buildPark53, A_PK, earthTex } from '../053-siang-malam/worlds.js';
import { makePlane } from '../048-kapal-terbang/worlds.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const SUN_SKY = V(A_PK.x - 10, 30, A_PK.z - 45);

// ------------------------------------------------------------------ park
export function buildPark() {
  const w = buildPark53();
  w.ball.visible = false;
  const sun = new THREE.Group();
  sun.position.copy(SUN_SKY);
  w.scene.add(sun);
  add(sun, new THREE.SphereGeometry(2.2, 32, 20), new THREE.MeshBasicMaterial({ color: 0xfff2a0, fog: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const g1 = glow(0xffe27a, 16, 0.9);
  g1.material.fog = false;
  sun.add(g1);
  const g2 = glow(0xfff8d8, 7, 1);
  g2.material.fog = false;
  sun.add(g2);
  return { ...w, sunSky: sun };
}

// ------------------------------------------------------------------ space
export const SUN = V(0, 11, -2), SUN_R = 5.2, EARTH = V(0, -5.5, 0), EARTH_R = 0.9;
export function buildSpace() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x03050f);
  scene.add(makeStars(1400, 300, 88));
  scene.add(new THREE.AmbientLight(0x6a7aaa, 0.9));
  const light = new THREE.DirectionalLight(0xfff4e0, 2.6);
  light.position.copy(SUN);
  light.target.position.copy(EARTH);
  scene.add(light, light.target);
  // the sun: solid, then see-through with tiny Earths inside
  const sunM = new THREE.MeshBasicMaterial({ color: 0xffc83a, transparent: true, opacity: 1 });
  const sun = add(scene, new THREE.SphereGeometry(SUN_R, 48, 32), sunM, SUN.toArray(), [0, 0, 0], [1, 1, 1], false);
  const corona = glow(0xffa83a, SUN_R * 4.2, 0.9);
  corona.position.copy(SUN);
  scene.add(corona);
  const R = rng(88);
  const spots = [];
  for (let i = 0; i < 14; i++) {
    const d = V(R() - 0.5, R() - 0.5, R() * 0.6 + 0.4).normalize();
    const m = add(scene, new THREE.SphereGeometry(0.5 + R() * 0.7, 14, 10), new THREE.MeshBasicMaterial({ color: [0xff9a2a, 0xffe27a][i % 2], transparent: true, opacity: 0.8 }), SUN.clone().addScaledVector(d, SUN_R * 0.93).toArray(), [0, 0, 0], [1, 1, 0.4], false);
    m.lookAt(SUN);
    spots.push(m);
  }
  const tinyM = new THREE.MeshStandardMaterial({ color: 0x3f8ae0, roughness: 0.6, emissive: 0x1a3a6a, emissiveIntensity: 0.6 });
  const tiny = new THREE.InstancedMesh(new THREE.SphereGeometry(0.22, 10, 8), tinyM, 600);
  const m4 = new THREE.Matrix4();
  let n = 0;
  for (let i = 0; i < 4000 && n < 600; i++) {
    const p = V((R() - 0.5) * 2, (R() - 0.5) * 2, (R() - 0.5) * 2).multiplyScalar(SUN_R * 0.92);
    if (p.length() > SUN_R * 0.9) continue;
    m4.makeTranslation(SUN.x + p.x, SUN.y + p.y, SUN.z + p.z);
    tiny.setMatrixAt(n++, m4);
  }
  tiny.count = n;
  tiny.visible = false;
  scene.add(tiny);
  // the Earth
  const earth = new THREE.Group();
  earth.position.copy(EARTH);
  earth.rotation.z = -0.41;
  scene.add(earth);
  const spin = add(earth, new THREE.SphereGeometry(EARTH_R, 48, 32), new THREE.MeshStandardMaterial({ map: earthTex(), roughness: 0.8, emissive: 0x0a1a3a, emissiveIntensity: 0.4 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  add(earth, new THREE.SphereGeometry(EARTH_R * 1.08, 32, 20), new THREE.MeshBasicMaterial({ color: 0x6ab8ff, transparent: true, opacity: 0.18, side: THREE.BackSide, depthWrite: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // a little Earth for the size comparison
  const mini = add(scene, new THREE.SphereGeometry(0.22, 24, 16), new THREE.MeshStandardMaterial({ map: earthTex(), roughness: 0.8, emissive: 0x1a3a6a, emissiveIntensity: 0.7 }), [SUN.x + SUN_R + 1.4, SUN.y - 2, SUN.z + 1], [0, 0, 0], [1, 1, 1], false);
  mini.visible = false;
  // aeroplane
  const plane = makePlane();
  plane.root.scale.setScalar(0.32);
  plane.root.visible = false;
  scene.add(plane.root);
  // a pulse of light
  const pulse = new THREE.Group();
  pulse.visible = false;
  scene.add(pulse);
  pulse.add(glow(0xffffff, 4, 1));
  const streak = add(pulse, new THREE.CylinderGeometry(0.3, 0.04, 6, 12), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 }), [0, 3, 0], [0, 0, 0], [1, 1, 1], false);
  return { scene, sun, sunM, spots, corona, tiny, earth, spin, mini, plane, pulse, streak };
}
