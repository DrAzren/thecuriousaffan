// Episode 109 sets:
//  - a soap bubble: a see-through sphere with a rainbow sheen at its rim (a
//    small shader); it can wobble into a lumpy blob or bulge towards a cube and
//    relax back into a perfect ball;
//  - bubble wands: a round one and a square one;
//  - the Episode 052 park with Affan and a cloud of bubbles drifting up;
//  - the bubble studio: one big bubble (air inside, a magnified piece of the
//    thin soap film), inward "squeeze" arrows, the square wand, and a ray of
//    light bouncing off the film into colours;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, makeStage } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { park, A_PK } from '../_lib/b3sets.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));

// ------------------------------------------------------------- bubble
const VS = `
uniform float uTime, uWob, uSq;
varying vec3 vN, vV, vP;
void main(){
  vec3 p = position;
  vec3 a = abs(normalize(p));
  float m = max(a.x, max(a.y, a.z));
  p = mix(p, p / m * 0.82, uSq);
  float lump = sin(p.x * 3.1 + uTime * 1.7) * sin(p.y * 2.3 - uTime * 1.3) + 0.6 * sin(p.z * 3.7 + uTime * 2.1);
  p *= 1.0 + uWob * 0.28 * lump;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vP = position;
  vN = normalize(mat3(modelMatrix) * normal);
  vV = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const FS = `
uniform float uTime, uRich, uAlpha;
varying vec3 vN, vV, vP;
vec3 hue(float h){ return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); }
void main(){
  float f = 1.0 - abs(dot(normalize(vN), normalize(vV)));
  float swirl = 0.15 * sin(vP.y * 4.0 + uTime * 0.8) + 0.1 * sin(vP.x * 5.0 - uTime * 0.6);
  vec3 c = mix(vec3(1.0), hue(f * 1.4 + swirl + uTime * 0.05), 0.55 + 0.35 * uRich);
  float a = (0.05 + 0.12 * uRich) + pow(f, 2.2) * (0.75 + 0.2 * uRich);
  gl_FragColor = vec4(c, a * uAlpha);
  #include <colorspace_fragment>
}`;
export function makeBubble(r = 1) {
  const root = new THREE.Group();
  const mat = new THREE.ShaderMaterial({
    vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, side: THREE.FrontSide,
    uniforms: { uTime: { value: 0 }, uWob: { value: 0 }, uSq: { value: 0 }, uRich: { value: 0 }, uAlpha: { value: 1 } },
  });
  const ball = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), mat);
  ball.renderOrder = 8;
  root.add(ball);
  const hi = glow(0xffffff, 0.35, 0.9);
  hi.position.set(-0.45, 0.5, 0.75);
  root.add(hi);
  root.scale.setScalar(r);
  const set = (t, { wob = 0, sq = 0, rich = 0, alpha = 1 } = {}) => {
    const u = mat.uniforms;
    u.uTime.value = t;
    u.uWob.value = wob;
    u.uSq.value = sq;
    u.uRich.value = rich;
    u.uAlpha.value = alpha;
    hi.material.opacity = 0.9 * alpha;
  };
  return { root, set, mat };
}

export function makeWand(square = false) {
  const g = new THREE.Group();
  const m = std(square ? 0x2f9bff : 0xff4d8a, 0.4);
  add(g, new THREE.CylinderGeometry(0.03, 0.03, 0.9, 10), m, [0, -0.45, 0]);
  if (square) {
    add(g, new THREE.BoxGeometry(0.65, 0.05, 0.05), m, [0, 0, 0]);
    add(g, new THREE.BoxGeometry(0.05, 0.6, 0.05), m, [-0.3, 0.3, 0]);
    add(g, new THREE.BoxGeometry(0.05, 0.6, 0.05), m, [0.3, 0.3, 0]);
    add(g, new THREE.BoxGeometry(0.65, 0.05, 0.05), m, [0, 0.6, 0]);
  } else {
    add(g, new THREE.TorusGeometry(0.3, 0.035, 10, 40), m, [0, 0.3, 0]);
  }
  return g;
}

// ------------------------------------------------------------- park
export function buildPark109() {
  const w = park();
  const wand = makeWand(false);
  wand.scale.setScalar(0.35);
  w.scene.add(wand);
  const R = rng(109);
  const bubbles = Array.from({ length: 14 }, (_, i) => {
    const b = makeBubble(0.08 + R() * 0.12);
    b.root.userData = { t0: i * 0.35, dx: 0.4 + R() * 0.9, dz: (R() - 0.5) * 1.2, rise: 0.25 + R() * 0.3, ph: R() * 6, r: b.root.scale.x };
    w.scene.add(b.root);
    return b;
  });
  // bubbles leave the wand ring at `from` and drift up and away
  const setBubbles = (t, from, k = 1) => {
    bubbles.forEach((b) => {
      const d = b.root.userData;
      const age = ((t - d.t0) % 5 + 5) % 5;
      const s = Math.min(1, age * 3) * k;
      b.root.visible = s > 0.01;
      b.root.position.set(from.x + d.dx * age * 0.55 + 0.1 * Math.sin(t + d.ph), from.y + d.rise * age + 0.08 * Math.sin(t * 1.5 + d.ph), from.z + d.dz * age * 0.4);
      b.root.scale.setScalar(d.r * s);
      b.set(t, { alpha: 1 });
    });
  };
  return { ...w, wand, bubbles, setBubbles };
}

// ------------------------------------------------------------- studio
export function buildStudio() {
  const st = makeStage({ top: 0x6ab8ff, bot: 0x1a4a9a, floor: null });
  st.scene.background = new THREE.Color(0x2a5ab0);
  const big = makeBubble(1.5);
  st.scene.add(big.root);
  // "udara" puffs inside
  const air = Array.from({ length: 7 }, (_, i) => {
    const s = glow(0xffffff, 0.4, 0);
    s.userData.ph = i * 0.9;
    big.root.add(s);
    return s;
  });
  // a magnified piece of the film: soap / water / soap
  const film = new THREE.Group();
  st.scene.add(film);
  add(film, new THREE.BoxGeometry(1.6, 0.14, 0.6), std(0xffe066, 0.4), [0, 0.18, 0]);
  add(film, new THREE.BoxGeometry(1.6, 0.22, 0.6), new THREE.MeshStandardMaterial({ color: 0x6ac8ff, roughness: 0.1, transparent: true, opacity: 0.85 }), [0, 0, 0]);
  add(film, new THREE.BoxGeometry(1.6, 0.14, 0.6), std(0xffe066, 0.4), [0, -0.18, 0]);
  film.rotation.set(0.35, -0.3, 0.1);
  const ringL = add(st.scene, new THREE.RingGeometry(0.2, 0.25, 32), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // squeeze arrows round the bubble, pointing inwards
  const arrows = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2;
    const g = new THREE.Group();
    const m = new THREE.MeshBasicMaterial({ color: 0xffcf33, transparent: true, opacity: 0 });
    add(g, new THREE.ConeGeometry(0.14, 0.3, 16), m, [0, -0.15, 0], [Math.PI, 0, 0], [1, 1, 1], false);
    add(g, new THREE.CylinderGeometry(0.05, 0.05, 0.4, 8), m, [0, 0.2, 0], [0, 0, 0], [1, 1, 1], false);
    g.userData = { a, m };
    st.scene.add(g);
    return g;
  });
  const sqWand = makeWand(true);
  sqWand.scale.setScalar(2.2);
  st.scene.add(sqWand);
  // light: a sun, an incoming ray and a fan of reflected colours
  const sun = glow(0xfff2a0, 2.2, 0);
  sun.position.set(-2.2, 3.2, 0.5);
  st.scene.add(sun);
  const rayM = new THREE.MeshBasicMaterial({ color: 0xfff2a0, transparent: true, opacity: 0 });
  const ray = add(st.scene, new THREE.CylinderGeometry(0.04, 0.04, 1, 8), rayM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const fan = [0xff4d5e, 0xff9a2a, 0xffe033, 0x4ad86a, 0x2f9bff, 0x9a5aff].map((c, i) => add(st.scene, new THREE.CylinderGeometry(0.03, 0.03, 1, 8), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false));
  const beam = (m, a, b) => {
    const d = b.clone().sub(a);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.scale.set(1, d.length(), 1);
    m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
  };
  const set = (t, { airK = 0, filmK = 0, wob = 0, sq = 0, squeeze = 0, wandK = 0, rich = 0, light = 0, bubbleY = 0, bubbleS = 1 } = {}) => {
    big.root.position.set(0, bubbleY + 0.05 * Math.sin(t * 1.2), 0);
    big.root.scale.setScalar(1.5 * bubbleS);
    big.set(t, { wob, sq, rich, alpha: bubbleS > 0.02 ? 1 : 0 });
    big.root.visible = bubbleS > 0.02;
    air.forEach((s, i) => {
      const ph = s.userData.ph;
      s.position.set(0.45 * Math.sin(t * 0.7 + ph), 0.45 * Math.cos(t * 0.6 + ph * 1.3), 0.2 * Math.sin(ph));
      s.material.opacity = 0.5 * airK;
    });
    film.visible = filmK > 0.01;
    film.scale.setScalar(filmK);
    const edge = V(1, -1, 0).multiplyScalar(1.5 * bubbleS / Math.SQRT2);
    film.position.set(0.2, -2.35, 0.8);
    ringL.position.copy(edge).add(V(0, 0, 0.9));
    ringL.material.opacity = filmK;
    ringL.scale.setScalar(1 + 0.2 * Math.sin(t * 4));
    arrows.forEach((g) => {
      const { a, m } = g.userData;
      const r = 1.5 * bubbleS + 0.65 - 0.2 * Math.abs(Math.sin(t * 3));
      g.position.set(Math.cos(a) * r, bubbleY + Math.sin(a) * r, 0.3);
      g.rotation.z = a - Math.PI / 2;
      g.children.forEach((c) => (c.material = m));
      m.opacity = squeeze;
      g.visible = squeeze > 0.01;
    });
    sqWand.visible = wandK > 0.01;
    sqWand.position.set(0, -0.66 + lerpN(-3, 0, wandK), 0.05);
    sun.material.opacity = light;
    const hit = V(-0.95, 0.95, 0.9);
    beam(ray, sun.position.clone(), hit);
    rayM.opacity = light * 0.9;
    fan.forEach((f, i) => {
      beam(f, hit, hit.clone().add(V(-0.6 - i * 0.12 + 2.2, 1.6 - i * 0.22, 0.3).multiplyScalar(light)));
      f.material.opacity = light;
      f.visible = light > 0.02;
    });
    ray.visible = light > 0.02;
  };
  set(0);
  return { ...st, set, big };
}
const lerpN = (a, b, k) => a + (b - a) * k;
