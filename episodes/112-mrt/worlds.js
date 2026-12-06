// Episode 112 sets:
//  - an MRT station: a long platform with a yellow safety line, pillars and a
//    roof, the track (two steel rails on sleepers and a third "power" rail);
//  - an MRT train of two cars (white body, red and blue stripes, dark window
//    band, sliding doors on the platform side, a rounded nose) on bogies
//    with steel wheels, a collector shoe touching the power rail and an
//    electric motor between the axles whose rotor spins;
//  - glowing dots of electricity that run along the power rail, up the shoe
//    and into the motor (or, when braking, back out again in green);
//  - Affan on the platform behind the yellow line;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, gradientSky } from '../../shared/epkit.js';
import { makeAffan } from '../../shared/affan.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const PLAT_Y = 0.95, EDGE_Z = 1.7, LINE_Z = 2.25;
export const A_ST = V(0, PLAT_Y, 3.0);
const CAR = 7.0, GAP = 0.35, GAUGE = 0.72, POWER_Z = -1.3;

function makeCar(front) {
  const g = new THREE.Group();
  const white = std(0xf4f6fa, 0.35);
  const body = add(g, new RoundedBoxGeometry(CAR, 2.6, 2.4, 4, 0.3), white, [0, 0.95 + 1.3, 0]);
  add(g, new THREE.BoxGeometry(CAR - 0.4, 0.75, 2.42), std(0x1a2a44, 0.15, { metalness: 0.3 }), [0, 2.55, 0]);
  add(g, new THREE.BoxGeometry(CAR - 0.2, 0.16, 2.43), std(0xe8303a, 0.4), [0, 1.85, 0]);
  add(g, new THREE.BoxGeometry(CAR - 0.2, 0.08, 2.43), std(0x2a5ae8, 0.4), [0, 1.66, 0]);
  if (front) {
    const nose = add(g, new THREE.SphereGeometry(1.3, 32, 20, 0, Math.PI), white, [CAR / 2 - 0.1, 2.2, 0], [0, Math.PI / 2, 0], [1, 1.0, 0.7]);
    add(g, new THREE.SphereGeometry(1.2, 32, 20, -0.9, 1.8, 0.55, 0.7), std(0x1a2a44, 0.1, { metalness: 0.3 }), [CAR / 2 - 0.05, 2.25, 0], [0, Math.PI / 2, 0], [1.02, 1.0, 0.72]);
    for (const s of [-1, 1]) add(g, new THREE.CircleGeometry(0.1, 16), new THREE.MeshBasicMaterial({ color: 0xfff6c0 }), [CAR / 2 + 0.72, 1.4, s * 0.75], [0, Math.PI / 2, 0], [1, 1, 1], false);
    nose.castShadow = true;
  }
  // doors on the platform (+z) side: pairs that slide apart
  const doors = [];
  const doorM = std(0xdfe4ec, 0.3);
  for (const dx of [-2.3, -0.75, 0.75, 2.3]) {
    for (const s of [-1, 1]) {
      const d = add(g, new THREE.BoxGeometry(0.42, 2.0, 0.06), doorM, [dx + s * 0.21, 2.0, 1.23]);
      add(d, new THREE.BoxGeometry(0.3, 0.7, 0.02), std(0x1a2a44, 0.15), [0, 0.45, 0.04], [0, 0, 0], [1, 1, 1], false);
      d.userData = { x0: dx + s * 0.21, s };
      doors.push(d);
    }
    add(g, new THREE.BoxGeometry(0.84, 2.0, 0.02), new THREE.MeshBasicMaterial({ color: 0xfff4d8 }), [dx, 2.0, 1.19], [0, 0, 0], [1, 1, 1], false);
  }
  // bogies
  const wheels = [], rotors = [], motors = [], shoes = [];
  const steel = std(0xa8b0bc, 0.25, { metalness: 0.7 });
  const dark = std(0x2a2e36, 0.6);
  for (const bx of [-CAR / 2 + 1.3, CAR / 2 - 1.3]) {
    const b = new THREE.Group();
    b.position.set(bx, 0, 0);
    g.add(b);
    add(b, new THREE.BoxGeometry(2.2, 0.2, 1.7), dark, [0, 0.72, 0]);
    for (const ax of [-0.75, 0.75]) {
      const w = new THREE.Group();
      w.position.set(ax, 0.42, 0);
      b.add(w);
      add(w, new THREE.CylinderGeometry(0.06, 0.06, 1.7, 10), steel, [0, 0, 0], [Math.PI / 2, 0, 0]);
      for (const s of [-1, 1]) {
        add(w, new THREE.CylinderGeometry(0.38, 0.38, 0.1, 28), steel, [0, 0, s * GAUGE], [Math.PI / 2, 0, 0]);
        add(w, new THREE.BoxGeometry(0.08, 0.66, 0.11), dark, [0, 0, s * GAUGE], [0, 0, 0], [1, 1, 1], false);
      }
      wheels.push(w);
    }
    // motor between the axles
    const m = new THREE.Group();
    m.position.set(0, 0.45, 0.2);
    b.add(m);
    const motorM = new THREE.MeshStandardMaterial({ color: 0x6a7484, roughness: 0.4, metalness: 0.5, emissive: 0xffb020, emissiveIntensity: 0 });
    add(m, new THREE.CylinderGeometry(0.26, 0.26, 0.8, 24), motorM, [0, 0, 0], [Math.PI / 2, 0, 0]);
    const rotor = new THREE.Group();
    rotor.position.z = -0.42;
    m.add(rotor);
    add(rotor, new THREE.CircleGeometry(0.24, 24), std(0xc87a3a, 0.4, { metalness: 0.5 }), [0, 0, 0], [0, Math.PI, 0], [1, 1, 1], false);
    for (let i = 0; i < 3; i++) add(rotor, new THREE.BoxGeometry(0.44, 0.05, 0.02), dark, [0, 0, -0.01], [0, 0, (i / 3) * Math.PI], [1, 1, 1], false);
    add(m, new THREE.CylinderGeometry(0.1, 0.1, 0.5, 12), std(0xc87a3a, 0.4, { metalness: 0.5 }), [0.4, -0.02, 0], [0, 0, Math.PI / 2]);
    rotors.push(rotor);
    motors.push(motorM);
    // collector shoe reaching the power rail
    const shoe = add(b, new THREE.BoxGeometry(0.5, 0.06, 0.2), std(0x3a3e46, 0.5), [0, 0.32, POWER_Z + 0.05]);
    add(b, new THREE.BoxGeometry(0.06, 0.4, 0.06), dark, [0, 0.5, POWER_Z + 0.3], [0.9, 0, 0]);
    shoes.push(shoe);
  }
  return { g, doors, wheels, rotors, motors, shoes };
}

export function buildStation() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x7ec8ff, 0xfff4e0, -0.2, 0.6);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xb0a090, 1.3));
  const key = new THREE.DirectionalLight(0xfff4e8, 2.2);
  key.position.set(-6, 12, 9);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14 });
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xdcecff, 0.7);
  fill.position.set(6, 4, 6);
  scene.add(fill);
  const under = new THREE.DirectionalLight(0xfff0e0, 1.1);
  under.position.set(2, 0.6, -8);
  scene.add(under);
  add(scene, new THREE.PlaneGeometry(200, 200), std(0xc8c0b0, 0.95), [0, -0.01, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false).receiveShadow = true;
  // track bed, sleepers, rails, power rail
  add(scene, new THREE.BoxGeometry(80, 0.06, 3.4), std(0x8a8478, 0.95), [0, 0.0, 0]);
  const sleeperG = new THREE.BoxGeometry(0.25, 0.08, 2.0);
  const sleepers = new THREE.InstancedMesh(sleeperG, std(0x6a5a4a, 0.9), 120);
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < 120; i++) sleepers.setMatrixAt(i, m4.makeTranslation(-40 + i * 0.68, 0.06, 0));
  scene.add(sleepers);
  const railM = std(0xb8bec8, 0.25, { metalness: 0.8 });
  for (const s of [-1, 1]) add(scene, new THREE.BoxGeometry(80, 0.1, 0.08), railM, [0, 0.13, s * GAUGE]);
  const powerM = new THREE.MeshStandardMaterial({ color: 0x8a6a3a, roughness: 0.5, metalness: 0.4, emissive: 0xffc030, emissiveIntensity: 0 });
  const power = add(scene, new THREE.BoxGeometry(80, 0.1, 0.12), powerM, [0, 0.25, POWER_Z]);
  for (let i = 0; i < 20; i++) add(scene, new THREE.BoxGeometry(0.1, 0.2, 0.1), std(0xeeeeee, 0.5), [-38 + i * 4, 0.12, POWER_Z]);
  // platform
  add(scene, new THREE.BoxGeometry(44, PLAT_Y, 5), std(0xd8d4cc, 0.8), [0, PLAT_Y / 2, EDGE_Z + 2.5]);
  add(scene, new THREE.BoxGeometry(44, 0.02, 0.3), std(0xffd21a, 0.5), [0, PLAT_Y + 0.01, LINE_Z]);
  add(scene, new THREE.BoxGeometry(44, 0.03, 0.12), std(0xf0f0f0, 0.5), [0, PLAT_Y + 0.01, EDGE_Z + 0.08]);
  for (let i = -5; i <= 5; i++) {
    add(scene, new THREE.CylinderGeometry(0.16, 0.16, 4.0, 12), std(0x9aa4b4, 0.4), [i * 4 + 2, PLAT_Y + 2.0, 6.2]);
  }
  add(scene, new THREE.BoxGeometry(44, 0.2, 6.2), std(0xf4f6fa, 0.5), [0, PLAT_Y + 4.1, 3.2]);
  for (let i = -4; i <= 4; i++) add(scene, new THREE.BoxGeometry(2.2, 0.5, 0.08), std(0x2a5ae8, 0.4), [i * 5 + 2, PLAT_Y + 3.6, 6.2]);
  // the train
  const train = new THREE.Group();
  scene.add(train);
  const cars = [makeCar(true), makeCar(false)];
  cars[0].g.position.x = 0;
  cars[1].g.position.x = -(CAR + GAP);
  cars.forEach((c) => train.add(c.g));
  const wheels = cars.flatMap((c) => c.wheels), rotors = cars.flatMap((c) => c.rotors), motors = cars.flatMap((c) => c.motors), doors = cars.flatMap((c) => c.doors);
  // electricity dots: along the power rail, up into the first motor
  const N = 26;
  const dotM = new THREE.MeshBasicMaterial({ color: 0xffe033 });
  const dots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.06, 10, 8), dotM, N);
  dots.frustumCulled = false;
  scene.add(dots);
  const halo = glow(0xffd23a, 1.4, 0);
  scene.add(halo);
  const spark = glow(0xffffff, 0.5, 0);
  scene.add(spark);
  // Affan on the platform
  const aff = makeAffan();
  aff.root.scale.setScalar(0.6);
  scene.add(aff.root);
  const motorAt = () => cars[0].g.children.length && train.localToWorld(V(CAR / 2 - 1.3, 0.45, 0.2));
  const shoeAt = () => train.localToWorld(V(CAR / 2 - 1.3, 0.32, POWER_Z + 0.05));
  const set = (t, { x = 0, spin = 0, rotor = 0, doorK = 0, power = 0, flow = 0, regen = 0, motorGlow = 0 } = {}) => {
    train.position.x = x;
    wheels.forEach((w) => (w.rotation.z = -spin));
    rotors.forEach((r) => (r.rotation.z = rotor));
    motors.forEach((m) => (m.emissiveIntensity = 0.6 * motorGlow));
    doors.forEach((d) => (d.position.x = d.userData.x0 + d.userData.s * 0.4 * doorK));
    powerM.emissiveIntensity = 0.7 * power;
    train.updateMatrixWorld(true);
    const S = shoeAt(), M = motorAt();
    const col = regen > 0 ? 0x4ad86a : 0xffe033;
    dotM.color.setHex(col);
    halo.material.color.setHex(col);
    const k = Math.max(flow, regen);
    for (let i = 0; i < N; i++) {
      let u = (i / N + t * 0.5) % 1;
      if (regen > 0) u = 1 - u;
      let p;
      if (u < 0.6) p = V(S.x - 5 + (u / 0.6) * 5, 0.32, POWER_Z);
      else if (u < 0.75) p = S.clone().lerp(V(S.x, 0.45, POWER_Z + 0.4), (u - 0.6) / 0.15);
      else p = V(S.x, 0.45, POWER_Z + 0.4).lerp(M, (u - 0.75) / 0.25);
      m4.makeScale(k, k, k).setPosition(p);
      dots.setMatrixAt(i, m4);
    }
    dots.instanceMatrix.needsUpdate = true;
    halo.position.copy(M);
    halo.material.opacity = 0.8 * motorGlow;
    spark.position.copy(S).add(V(0, -0.02, 0));
    spark.material.opacity = flow * (0.5 + 0.5 * Math.sin(t * 40));
  };
  set(0);
  return { scene, sky, aff, train, set, motorAt, shoeAt };
}
