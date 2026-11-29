// Episode 092 sets:
//  - the Episode 071 nursery with Affan, Mama and the baby in its cot;
//  - the womb diagram: a soft pink bubble with a baby, the placenta (uri) on
//    the wall and the umbilical cord (tali pusat) between them; yellow food
//    and blue oxygen dots flow down the cord like a pipe. After birth the
//    bubble fades, the baby breathes and drinks milk, scissors snip the cord
//    and the little stub becomes the belly button;
//  - the pets stage: a cat and a dog whose tiny belly buttons hide under fur;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { add, glow } from '../../shared/props.js';
import { std, gradientSky, makeStage } from '../../shared/epkit.js';
import { buildNursery, makeBaby, A_NUR, MAMA_NUR, COT } from '../071-kelahiran-bayi/worlds.js';
import { makeDog } from '../066-kenapa-berpeluh/worlds.js';
import { makeCat } from '../../shared/cat.js';

export { buildNursery, A_NUR, MAMA_NUR, COT };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ------------------------------------------------------------------ womb
export function buildWomb92() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0xffd0e0, 0xfff0f6, -0.5, 0.8);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd0a0b0, 1.5));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(-3, 6, 8);
  scene.add(key);
  const R = rng(920);
  for (let i = 0; i < 22; i++) {
    const b = glow([0xffb0d0, 0xffffff, 0xffd8e8][i % 3], 0.8 + R() * 2, 0.35);
    b.position.set((R() - 0.5) * 16, -4 + R() * 14, -6 - R() * 6);
    scene.add(b);
  }
  const bubM = new THREE.MeshStandardMaterial({ color: 0xff9ab8, roughness: 0.3, transparent: true, opacity: 0.35, emissive: 0xff7aa0, emissiveIntensity: 0.2, depthWrite: false });
  const bub = add(scene, new THREE.SphereGeometry(2.8, 48, 32), bubM, [0, 2.7, 0], [0, 0, 0], [1, 1, 1], false);
  const rim = glow(0xff9ab8, 8, 0.4);
  rim.position.set(0, 2.7, -0.6);
  scene.add(rim);
  const baby = makeBaby({ wrap: 0xfff0a8, hat: 0xffc2d6, s: 1.5 });
  baby.position.set(-0.4, 2.0, 0.3);
  baby.rotation.set(Math.PI / 2 - 0.2, 0, 0.35);
  scene.add(baby);
  baby.updateMatrixWorld(true);
  const navel = baby.localToWorld(V(0.36, 0.24, 0));
  // placenta (uri) on the womb wall
  const PLAC = V(1.55, 4.15, -0.5);
  const plac = add(scene, new THREE.SphereGeometry(0.75, 24, 16), std(0xd8506a, 0.5, { emissive: 0x6a1020, emissiveIntensity: 0.3 }), PLAC.toArray(), [0, 0, 0], [1, 1, 0.35]);
  plac.lookAt(0, 2.7, 0);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    add(plac, new THREE.CylinderGeometry(0.03, 0.03, 0.6, 6), std(0xa02a40, 0.5), [Math.cos(a) * 0.35, Math.sin(a) * 0.35, 0.9], [0, 0, a + Math.PI / 2], [1, 1, 1], false);
  }
  // the cord
  const curve = new THREE.CatmullRomCurve3([
    navel.clone(),
    navel.clone().add(V(0.5, 0.25, 0.35)),
    V(0.55, 3.05, 0.55),
    V(0.45, 3.7, 0.2),
    V(1.05, 3.95, -0.1),
    PLAC.clone().add(V(-0.35, -0.15, 0.2)),
  ]);
  const cordM = std(0xf2c0b0, 0.4, { emissive: 0x6a2a20, emissiveIntensity: 0.15, transparent: true });
  const cord = add(scene, new THREE.TubeGeometry(curve, 120, 0.085, 12, false), cordM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // a short stub that stays on the belly after the cut, then becomes the belly button
  const stub = add(scene, new THREE.SphereGeometry(0.1, 14, 10), std(0xf2c0b0, 0.4), navel.toArray(), [0, 0, 0], [1, 1, 1], false);
  const button = add(scene, new THREE.TorusGeometry(0.07, 0.03, 8, 20), std(0xd88a70, 0.5), navel.toArray(), [0, 0, 0], [1, 1, 1], false);
  button.lookAt(navel.clone().add(V(0.1, 0.5, 1)));
  // food (yellow) and oxygen (blue) dots
  const dots = Array.from({ length: 12 }, (_, i) => add(scene, new THREE.SphereGeometry(0.09, 12, 10), new THREE.MeshBasicMaterial({ color: i % 2 ? 0x3fa2ff : 0xffcf33 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false));
  // scissors
  const sc = new THREE.Group();
  scene.add(sc);
  const steel = std(0xd8dde6, 0.25, { metalness: 0.7 });
  const handle = std(0xff8a3d, 0.5);
  const blades = [1, -1].map((s) => {
    const g = new THREE.Group();
    sc.add(g);
    add(g, new THREE.BoxGeometry(0.06, 0.75, 0.03), steel, [0, 0.38, 0]);
    add(g, new THREE.TorusGeometry(0.13, 0.04, 8, 18), handle, [s * 0.1, -0.2, 0]);
    return { g, s };
  });
  sc.visible = false;
  // breath puffs and a milk bottle
  const puffs = Array.from({ length: 4 }, () => add(scene, new THREE.SphereGeometry(0.12, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false));
  const bottle = new THREE.Group();
  scene.add(bottle);
  add(bottle, new THREE.CylinderGeometry(0.16, 0.16, 0.55, 18), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2, transparent: true, opacity: 0.85 }), [0, 0, 0]);
  add(bottle, new THREE.CylinderGeometry(0.165, 0.165, 0.12, 18), std(0x7ac8ff, 0.4), [0, 0.3, 0]);
  add(bottle, new THREE.ConeGeometry(0.07, 0.18, 12), std(0xffd0a0, 0.5), [0, 0.45, 0]);
  bottle.visible = false;
  const headW = () => baby.userData.head.getWorldPosition(V());
  // flow 0..1 (dots on), born 0..1 (bubble fades), cut 0..1 (snip), stubK 0..1 (stub -> button),
  // breathe 0..1, milk 0..1
  const set = (t, { flow = 0, born = 0, cut = 0, stubK = 0, breathe = 0, milk = 0 } = {}) => {
    baby.userData.breathe(t);
    bubM.opacity = 0.35 * (1 - born);
    rim.material.opacity = 0.4 * (1 - born);
    bub.visible = born < 0.99;
    const gone = THREE.MathUtils.clamp((cut - 0.6) / 0.4, 0, 1);
    cord.visible = gone < 0.99;
    cordM.opacity = 1 - gone;
    plac.visible = gone < 0.99;
    plac.material.transparent = true;
    plac.material.opacity = 1 - gone;
    stub.visible = cut > 0.55 && stubK < 0.98;
    stub.scale.setScalar(1 - 0.8 * stubK);
    button.visible = stubK > 0.3;
    button.scale.setScalar(Math.min(1, (stubK - 0.3) / 0.5 + 0.01));
    dots.forEach((d, i) => {
      d.visible = flow > 0 && cut < 0.3;
      const u = 1 - ((t * 0.22 + i / dots.length) % 1);
      d.position.copy(curve.getPointAt(u));
      d.scale.setScalar(flow);
    });
    sc.visible = cut > 0 && cut < 0.75;
    if (sc.visible) {
      const p = curve.getPointAt(0.12);
      sc.position.copy(p).add(V(0.05, -0.32, 0.45));
      sc.rotation.set(0.3, 0, 0.5);
      const open = 0.45 * (1 - Math.min(1, cut / 0.5));
      blades.forEach(({ g, s }) => (g.rotation.z = s * open));
    }
    const h = headW();
    puffs.forEach((p, i) => {
      const u = (t * 0.7 + i / puffs.length) % 1;
      p.visible = breathe > 0;
      p.position.copy(h).add(V(-0.35 - u * 0.6, 0.15 + u * 0.4, 0.35));
      p.material.opacity = 0.7 * breathe * Math.sin(u * Math.PI);
      p.scale.setScalar(0.6 + u);
    });
    bottle.visible = milk > 0;
    bottle.position.copy(h).add(V(-0.75 + 0.25 * milk, 0.15, 0.55));
    bottle.rotation.set(0, 0, -1.2);
  };
  set(0);
  return { scene, sky, baby, plac, curve, navel, set, PLAC };
}

// ------------------------------------------------------------------ pets
export function buildPets() {
  const st = makeStage({ top: 0xffe8f0, bot: 0xfff8f0, floor: 0xffd8b0, radius: 6 });
  const cat = makeCat();
  cat.root.position.set(-1.3, 0, 0.2);
  cat.root.rotation.y = 0.5;
  st.scene.add(cat.root);
  const dog = makeDog();
  dog.root.position.set(1.4, 0, 0);
  dog.root.rotation.y = -0.5;
  dog.root.scale.setScalar(1.25);
  st.scene.add(dog.root);
  return { ...st, cat, dog };
}
