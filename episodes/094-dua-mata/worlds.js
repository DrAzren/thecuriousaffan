// Episode 094 sets:
//  - the Episode 052 park with a striped ball for the catch;
//  - the eye stage: two big cartoon eyes side by side that both look at a red
//    ball, with a sight line from each eye; the ball slides near and far so
//    the two lines open and close (that angle is how the brain judges depth);
//  - the finger test: a big finger in front of a tree and a house, seen from
//    the left eye and then the right eye, so it "jumps";
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, makeTree } from '../../shared/props.js';
import { std, makeStage, gradientSky } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { park, makeBall, A_PK } from '../_lib/b3sets.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export function buildPark94() {
  const w = park();
  const ball = makeBall(0.22);
  w.scene.add(ball);
  return { ...w, ball };
}

function makeEye(iris = 0x6a4a2a) {
  const g = new THREE.Group();
  add(g, new THREE.SphereGeometry(0.9, 40, 28), std(0xffffff, 0.25), [0, 0, 0]);
  const look = new THREE.Group();
  g.add(look);
  add(look, new THREE.CircleGeometry(0.42, 40), std(iris, 0.4), [0, 0, 0.905], [0, 0, 0], [1, 1, 1], false);
  add(look, new THREE.CircleGeometry(0.2, 32), new THREE.MeshBasicMaterial({ color: 0x111111 }), [0, 0, 0.91], [0, 0, 0], [1, 1, 1], false);
  add(look, new THREE.CircleGeometry(0.07, 16), new THREE.MeshBasicMaterial({ color: 0xffffff }), [0.1, 0.1, 0.915], [0, 0, 0], [1, 1, 1], false);
  const lid = add(g, new THREE.SphereGeometry(0.93, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), std(0xe0a274, 0.6, { side: THREE.DoubleSide }), [0, 0, 0], [Math.PI / 2, 0, 0]);
  lid.visible = false;
  return { g, look, lid };
}

export const EYES_Y = 2.6;
export function buildEyes() {
  const st = makeStage({ top: 0xcfe8ff, bot: 0xfff6ea, floor: 0xd8eecf, radius: 9 });
  const L = makeEye(), R = makeEye();
  L.g.position.set(-1.25, EYES_Y, -3.0);
  R.g.position.set(1.25, EYES_Y, -3.0);
  st.scene.add(L.g, R.g);
  // a nose between them
  add(st.scene, new THREE.SphereGeometry(0.35, 20, 16), std(0xe0a274, 0.6), [0, EYES_Y - 0.9, -2.4], [0, 0, 0], [1, 1.2, 1]);
  const ball = makeBall(0.5);
  st.scene.add(ball);
  const lineM = [0xff8a3d, 0x2f9bff].map((c) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.85 }));
  const lines = lineM.map((m) => add(st.scene, new THREE.CylinderGeometry(0.04, 0.04, 1, 8), m, [0, 0, 0], [0, 0, 0], [1, 1, 1], false));
  const up = V(0, 1, 0);
  // z: ball distance in front of the eyes (towards -z); lineK 0..1; close: 'L' | 'R' | null
  const set = ({ z = 1.5, x = 0, lineK = 1, close = null } = {}) => {
    ball.position.set(x, EYES_Y, z);
    [L, R].forEach((e, i) => {
      const from = e.g.position.clone();
      e.look.quaternion.copy(new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), ball.position.clone().sub(from).normalize()));
      const shut = close === (i === 0 ? 'L' : 'R');
      e.lid.rotation.x = Math.PI / 2;
      e.lid.visible = shut;
      e.look.visible = !shut;
      const to = from.clone().lerp(ball.position, lineK);
      const ln = lines[i];
      ln.visible = lineK > 0.01 && !shut;
      ln.position.copy(from).add(to).multiplyScalar(0.5);
      ln.scale.set(1, Math.max(0.001, from.distanceTo(to)), 1);
      ln.quaternion.setFromUnitVectors(up, to.clone().sub(from).normalize());
    });
  };
  set();
  return { ...st, L, R, ball, set, lines };
}

// the finger test
export function buildFinger() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x7ab8f0, 0xf4fbff, -0.2, 0.6, 300);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x6a8a4a, 1.3));
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.0);
  sun.position.set(4, 10, 8);
  scene.add(sun);
  add(scene, new THREE.PlaneGeometry(200, 200), std(0x6fb85a, 0.95), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  const R = rng(94);
  const tr = makeTree(R, { scale: 2.6 });
  tr.position.set(-2.2, 0, -12);
  scene.add(tr);
  // a little house
  const house = new THREE.Group();
  house.position.set(2.6, 0, -13);
  scene.add(house);
  add(house, new THREE.BoxGeometry(3, 2.4, 2.4), std(0xfff0d0, 0.8), [0, 1.2, 0]);
  add(house, new THREE.ConeGeometry(2.4, 1.6, 4), std(0xe8503a, 0.7), [0, 3.2, 0], [0, Math.PI / 4, 0]);
  add(house, new THREE.BoxGeometry(0.7, 1.2, 0.1), std(0x8a5a3a, 0.7), [0, 0.6, 1.22]);
  // the finger, close to the eyes
  const finger = new THREE.Group();
  finger.position.set(0.05, 1.2, -2.2);
  finger.scale.setScalar(0.85);
  scene.add(finger);
  const skin = std(0xe0a274, 0.6);
  add(finger, new THREE.CapsuleGeometry(0.11, 0.7, 8, 16), skin, [0, 0, 0]);
  add(finger, new THREE.SphereGeometry(0.075, 12, 8), std(0xffd8c8, 0.4), [0, 0.38, 0.07], [0, 0, 0], [1, 1.2, 0.4]);
  add(finger, new THREE.SphereGeometry(0.32, 20, 16), skin, [0, -0.55, 0], [0, 0, 0], [1, 0.8, 0.8]);
  return { scene, sky, finger };
}
