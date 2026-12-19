// Episode 151 sets:
//  - the Episode 031 living room on a hot day: Affan sits on the teal sofa
//    (sweat drops on his forehead) with a toy-like standing fan in front of him
//    (white pole and base with buttons, blue blades in a white cage, yellow cap);
//    blue wind streaks blow from the fan over Affan; a thin orange layer of warm
//    air glows round his body (a soft orange rim over every body part plus warm
//    dots hugging the skin) that the wind blows away; a wall thermometer whose
//    red line stays at the same mark while the fan spins;
//  - the skin close-up: a block of skin with little sweat drops on top; blue
//    wind streams across, the drops shrink as they evaporate and rise as white
//    vapour wisps that carry small orange heat dots away from the skin, and the
//    warm skin turns from glowing red-orange back to its normal colour;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glowTex } from '../../shared/props.js';
import { std, gradientSky } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { buildLivingRoom } from '../031-geletek-diri-sendiri/worlds.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));
export const A_SOFA = V(-1.4, 0.16, -1.9); // Affan on the sofa
export const FAN_AT = V(0.45, 0, -0.3);
export const THERMO_AT = V(0.4, 4.4, -4.1);

// a soft dot sprite that also reads on a light background
const dot = (color, size, opacity = 1) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity, depthWrite: false }));
  s.scale.set(size, size, 1);
  return s;
};

// rim-glow material: strong at the silhouette, faint over the middle
function rimMat(color) {
  return new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(color) }, uOp: { value: 0 } },
    vertexShader: `varying vec3 vN; varying vec3 vV;
      void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform vec3 uColor; uniform float uOp; varying vec3 vN; varying vec3 vV;
      void main(){ float f = 1.0 - abs(dot(normalize(vN), normalize(vV))); f = pow(f, 2.2); gl_FragColor = vec4(uColor, f * uOp); }`,
    transparent: true, depthWrite: false,
  });
}

// ------------------------------------------------------------- standing fan
// origin on the floor; the head looks along its local +z; set(t, { spin, tiltTo })
export function makeFan() {
  const root = new THREE.Group();
  const white = std(0xf6f7fb, 0.4);
  const blue = std(0x2f9bff, 0.35);
  add(root, new THREE.CylinderGeometry(0.5, 0.56, 0.12, 36), white, [0, 0.06, 0]);
  add(root, new THREE.CylinderGeometry(0.42, 0.5, 0.06, 36), blue, [0, 0.15, 0]);
  [[0xff4d5e, -0.14], [0x2fbf5f, 0], [0xffcf33, 0.14]].forEach(([c, x]) => add(root, new THREE.CylinderGeometry(0.05, 0.05, 0.05, 16), std(c, 0.4, { emissive: c, emissiveIntensity: 0.25 }), [x, 0.2, 0.3]));
  add(root, new THREE.CylinderGeometry(0.06, 0.07, 1.55, 16), white, [0, 0.95, 0]);
  add(root, new THREE.TorusGeometry(0.075, 0.025, 8, 20), blue, [0, 1.25, 0], [Math.PI / 2, 0, 0]);
  const head = new THREE.Group();
  head.position.set(0, 1.78, 0);
  root.add(head);
  add(head, new THREE.SphereGeometry(0.11, 16, 12), white, [0, -0.06, 0]);
  add(head, new THREE.CapsuleGeometry(0.17, 0.3, 8, 20), std(0x7ac8ff, 0.35), [0, 0, -0.32], [Math.PI / 2, 0, 0]);
  add(head, new THREE.CylinderGeometry(0.07, 0.07, 0.12, 12), white, [0, 0, -0.06], [Math.PI / 2, 0, 0]);
  // cage: rings + spokes, front and back
  const cageM = std(0xffffff, 0.35, { emissive: 0x404040, emissiveIntensity: 0.2 });
  for (const z of [0.02, 0.26]) {
    for (const r of [0.3, 0.52]) add(head, new THREE.TorusGeometry(r, 0.012, 6, 48), cageM, [0, 0, z], [0, 0, 0], [1, 1, 1], false);
  }
  add(head, new THREE.TorusGeometry(0.62, 0.03, 8, 56), cageM, [0, 0, 0.14], [0, 0, 0], [1, 1, 1], false);
  add(head, new THREE.CylinderGeometry(0.62, 0.62, 0.24, 56, 1, true), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false }), [0, 0, 0.14], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    for (const z of [0.02, 0.26]) add(head, new THREE.BoxGeometry(0.012, 0.6, 0.012), cageM, [Math.cos(a) * 0.31, Math.sin(a) * 0.31, z], [0, 0, a + Math.PI / 2], [1, 1, 1], false);
  }
  add(head, new THREE.CircleGeometry(0.1, 24), std(0xffcf33, 0.4, { emissive: 0x6a5000, emissiveIntensity: 0.3 }), [0, 0, 0.275], [0, 0, 0], [1, 1, 1], false);
  // blades
  const blades = new THREE.Group();
  blades.position.set(0, 0, 0.14);
  head.add(blades);
  add(blades, new THREE.CylinderGeometry(0.09, 0.09, 0.1, 20), blue, [0, 0, 0], [Math.PI / 2, 0, 0]);
  const bladeM = std(0x3fa2ff, 0.3, { transparent: true, opacity: 0.88, side: THREE.DoubleSide, emissive: 0x0a3a80, emissiveIntensity: 0.3 });
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const b = add(blades, new THREE.SphereGeometry(0.24, 20, 12), bladeM, [Math.cos(a) * 0.27, Math.sin(a) * 0.27, 0], [0.35, 0, a], [1, 0.55, 0.08], false);
    void b;
  }
  // motion blur disc for a fast spin
  const blurM = new THREE.MeshBasicMaterial({ color: 0x8ac8ff, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  add(blades, new THREE.RingGeometry(0.1, 0.52, 48), blurM, [0, 0, 0.02], [0, 0, 0], [1, 1, 1], false);
  const set = (t, { spin = 0, phase = 0, aim = null } = {}) => {
    blades.rotation.z = -phase;
    blurM.opacity = 0.35 * clamp(spin);
    if (aim) {
      root.updateMatrixWorld(true);
      head.lookAt(aim);
    }
  };
  const face = () => head.localToWorld(V(0, 0, 0.3));
  const dir = () => head.localToWorld(V(0, 0, 1)).sub(head.localToWorld(V(0, 0, 0))).normalize();
  return { root, head, set, face, dir, headPos: () => head.getWorldPosition(V()) };
}

// ------------------------------------------------------------- wind streaks
// N lines that start at the fan's face and blow past a target; dashes move along
function makeWind(scene, n = 9, dashes = 4, color = 0x3fa2ff) {
  const R = rng(151);
  const lines = Array.from({ length: n }, (_, i) => ({ a: (i / n) * Math.PI * 2 + R() * 0.4, r: 0.12 + R() * 0.38, sp: 0.55 + R() * 0.3, ph: R(), bend: (R() - 0.5) * 0.6 }));
  const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, depthWrite: false });
  const meshes = [];
  for (let i = 0; i < n * dashes; i++) {
    const d = add(scene, new THREE.CapsuleGeometry(0.05, 0.6, 4, 8), m.clone(), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    d.renderOrder = 6;
    meshes.push(d);
  }
  const up = V(0, 1, 0);
  const tmp = V(), tmp2 = V();
  // from: fan face, dir: fan axis, len: how far, k: strength 0..1
  const set = (t, { from, dir, len = 4, k = 0, spread = 1.4 } = {}) => {
    const side = V().crossVectors(dir, up).normalize();
    const upv = V().crossVectors(side, dir).normalize();
    meshes.forEach((d, j) => {
      const L = lines[j % n];
      const u = ((t * L.sp + L.ph + Math.floor(j / n) / dashes) % 1);
      const s = u * len;
      const off = L.r * (1 + spread * u);
      const p = tmp.copy(from).addScaledVector(dir, s)
        .addScaledVector(side, Math.cos(L.a) * off + L.bend * u * u)
        .addScaledVector(upv, Math.sin(L.a) * off * 0.8);
      d.position.copy(p);
      const p2 = tmp2.copy(from).addScaledVector(dir, s + 0.05).addScaledVector(side, Math.cos(L.a) * L.r * (1 + spread * (u + 0.012)) + L.bend * (u + 0.012) ** 2).addScaledVector(upv, Math.sin(L.a) * L.r * (1 + spread * (u + 0.012)) * 0.8);
      d.quaternion.setFromUnitVectors(up, p2.sub(p).normalize());
      d.material.opacity = 0.8 * k * Math.sin(u * Math.PI) ** 0.7;
      d.visible = k > 0.01;
      d.scale.set(1, 0.6 + 0.6 * k, 1);
    });
  };
  return { set };
}

// ------------------------------------------------------------- thermometer
function makeThermo() {
  const g = new THREE.Group();
  add(g, new THREE.BoxGeometry(0.46, 1.7, 0.06), std(0xffffff, 0.5), [0, 0, 0]);
  add(g, new THREE.BoxGeometry(0.5, 1.74, 0.04), std(0x2f9bff, 0.5), [0, 0, -0.02]);
  const glass = new THREE.MeshStandardMaterial({ color: 0xeaf6ff, roughness: 0.1, transparent: true, opacity: 0.6 });
  add(g, new THREE.CylinderGeometry(0.055, 0.055, 1.25, 16), glass, [0, 0.08, 0.07], [0, 0, 0], [1, 1, 1], false);
  const red = std(0xff3a3a, 0.4, { emissive: 0x801010, emissiveIntensity: 0.4 });
  add(g, new THREE.SphereGeometry(0.11, 20, 14), red, [0, -0.62, 0.07]);
  const col = add(g, new THREE.CylinderGeometry(0.035, 0.035, 1, 12), red, [0, 0, 0.07], [0, 0, 0], [1, 1, 1], false);
  for (let i = 0; i < 9; i++) add(g, new THREE.BoxGeometry(i % 2 ? 0.07 : 0.12, 0.014, 0.01), std(0x334466, 0.6), [0.13 + (i % 2 ? 0 : 0.025), -0.42 + i * 0.12, 0.04], [0, 0, 0], [1, 1, 1], false);
  // the level mark the red line stays at
  const mark = add(g, new THREE.BoxGeometry(0.3, 0.02, 0.012), std(0xffcf33, 0.4, { emissive: 0x806000, emissiveIntensity: 0.5 }), [0, 0, 0.1], [0, 0, 0], [1, 1, 1], false);
  const level = (h, t) => {
    const top = -0.55 + h + 0.008 * Math.sin(t * 3);
    col.scale.y = top + 0.6;
    col.position.y = (top - 0.6) / 2;
    mark.position.y = -0.55 + h;
  };
  level(0.85, 0);
  return { g, level, mark };
}

// ------------------------------------------------------------- living room
export function buildRoom151() {
  const w = buildLivingRoom();
  w.kak.root.visible = false;
  const scene = w.scene;
  const { head, torso, arms, legs } = w.aff.parts;
  // a hot day: warmer light through the window
  w.key.color.set(0xffe2b0);
  // the fan
  const fan = makeFan();
  fan.root.position.copy(FAN_AT);
  fan.root.scale.setScalar(1.45);
  fan.root.rotation.y = -2.3;
  scene.add(fan.root);
  const wind = makeWind(scene, 10, 4, 0x48b4ff);
  // thermometer on the back wall
  const th = makeThermo();
  th.g.position.copy(THERMO_AT);
  scene.add(th.g);
  // sweat drops on the forehead
  const dropM = new THREE.MeshPhysicalMaterial({ color: 0xd8f4ff, roughness: 0.02, transparent: true, opacity: 0.8, clearcoat: 1, emissive: 0x3a8ac0, emissiveIntensity: 0.4 });
  const sweat = [[-0.42, 0.42, 0.78], [0.38, 0.5, 0.78], [0.05, 0.62, 0.74], [-0.7, 0.05, 0.6], [0.7, 0.1, 0.6]].map((p) => add(head, new THREE.SphereGeometry(0.055, 12, 10), dropM, p, [0, 0, 0], [0.9, 1.3, 0.7], false));
  // the warm air layer: a rim shell over every big body part
  const rimM = rimMat(0xff8a1a);
  const shells = [];
  w.aff.root.updateMatrixWorld(true);
  const list = [];
  w.aff.root.traverse((o) => { if (o.isMesh && o.geometry) list.push(o); });
  for (const o of list) {
    if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
    const ws = V();
    o.getWorldScale(ws);
    const r = o.geometry.boundingSphere.radius * Math.max(ws.x, ws.y, ws.z);
    if (r < 0.14) continue;
    const s = add(o, o.geometry, rimM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    const k = 1 + Math.min(0.22, 0.1 / r);
    s.scale.setScalar(k);
    s.position.copy(o.geometry.boundingSphere.center).multiplyScalar(1 - k);
    s.renderOrder = 4;
    shells.push(s);
  }
  // warm dots hugging the body (attached to the parts) and dots blown away
  const R = rng(1511);
  const anchors = [
    [head, 1.0, 10], [torso, 0.7, 8, 0.6], [arms.L.shoulder, 0.25, 3, -0.3], [arms.R.shoulder, 0.25, 3, -0.3],
    [arms.L.elbow, 0.22, 2, -0.25], [arms.R.elbow, 0.22, 2, -0.25], [legs.L.hip, 0.26, 3, -0.35], [legs.R.hip, 0.26, 3, -0.35],
  ];
  const warm = [];
  for (const [part, r, n, dy = 0] of anchors) {
    for (let i = 0; i < n; i++) {
      const a = R() * Math.PI * 2, e = (R() - 0.3) * 1.4;
      const off = V(Math.cos(a) * Math.cos(e) * (r + 0.12), Math.sin(e) * (r + 0.12) + dy, Math.sin(a) * Math.cos(e) * (r + 0.12));
      const s = dot(0xff8a1a, 0.26 + R() * 0.12, 0);
      s.renderOrder = 7;
      scene.add(s);
      warm.push({ s, part, off, ph: R() * 6, sp: 0.7 + R() * 0.6, gone: R() });
    }
  }
  // fresh, cool air dots arriving
  const fresh = Array.from({ length: 22 }, () => {
    const s = dot(0x6fd0ff, 0.24 + R() * 0.1, 0);
    s.renderOrder = 7;
    scene.add(s);
    return { s, ph: R(), r: 0.2 + R() * 0.7, a: R() * Math.PI * 2, sp: 0.4 + R() * 0.3 };
  });
  const tmp = V();
  // spin 0..1 fan; windK 0..1 streaks; heat 0..1 warm layer; blow 0..1 warm layer blown away;
  // freshK 0..1 new air dots; sweatK 0..1; thermoH level (0..1.2)
  const set = (t, { spin = 0, phase = 0, windK = 0, heat = 0, blow = 0, freshK = 0, sweatK = 0, thermoH = 0.85 } = {}) => {
    w.aff.root.updateMatrixWorld(true);
    const chest = torso.localToWorld(V(0, 0.9, 0));
    fan.set(t, { spin, phase, aim: chest.clone().add(V(0, 0.15, 0)) });
    fan.root.updateMatrixWorld(true);
    const from = fan.face(), dir = fan.dir();
    wind.set(t, { from, dir, len: from.distanceTo(chest) + 2.2, k: windK });
    sweat.forEach((d, i) => {
      d.visible = sweatK > 0.01;
      d.scale.set(0.9 * sweatK, 1.3 * sweatK + 0.12 * Math.sin(t * 2 + i), 0.7 * sweatK);
    });
    // the rim gets thinner as the wind takes the warm air (but body heat keeps a little)
    const rimOp = 1.0 * heat * (1 - 0.7 * blow) * (0.85 + 0.15 * Math.sin(t * 3));
    rimM.uniforms.uOp.value = rimOp;
    shells.forEach((s) => (s.visible = rimOp > 0.01));
    warm.forEach((q) => {
      const base = q.part.localToWorld(tmp.copy(q.off));
      // each dot is carried off along the wind, then a new one forms on the skin
      let u = 0;
      if (blow > 0) u = ((t * q.sp * 0.9 + q.gone) % 1) * blow;
      const p = base.clone().addScaledVector(dir, u * 2.2).add(V(0, u * 0.5 + 0.03 * Math.sin(t * 2 + q.ph), 0));
      q.s.position.copy(p);
      q.s.material.opacity = 0.9 * heat * (1 - u) * (blow > 0 ? Math.min(1, ((t * q.sp * 0.9 + q.gone) % 1) * 8) : 1);
      q.s.visible = heat > 0.01;
    });
    const side = V().crossVectors(dir, V(0, 1, 0)).normalize();
    fresh.forEach((q) => {
      const u = (t * q.sp + q.ph) % 1;
      const p = from.clone().addScaledVector(dir, u * (from.distanceTo(chest) + 1.2)).addScaledVector(side, Math.cos(q.a) * q.r).add(V(0, Math.sin(q.a) * q.r * 0.8, 0));
      q.s.position.copy(p);
      q.s.material.opacity = 0.9 * freshK * Math.sin(u * Math.PI);
      q.s.visible = freshK > 0.01;
    });
    th.level(thermoH, t);
  };
  set(0);
  return { ...w, fan, set, thermo: () => th.g.position.clone(), thermoMark: () => th.mark.getWorldPosition(V()) };
}

// ------------------------------------------------------------- skin close-up
export function buildSkin151() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x1a4fb0, 0x5aa0e8, -0.3, 0.7);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xa08070, 1.5));
  const key = new THREE.DirectionalLight(0xfff4e8, 1.8);
  key.position.set(-3, 8, 6);
  scene.add(key);
  const WX = 4.4, WZ = 3.0;
  const skinM = std(0xe8a57c, 0.55, { emissive: 0xff4a10, emissiveIntensity: 0 });
  add(scene, new THREE.BoxGeometry(WX, 0.3, WZ), skinM, [0, -0.15, 0], [0, 0, 0], [1, 1, 1], false);
  add(scene, new THREE.BoxGeometry(WX, 1.4, WZ), std(0xf4a8a8, 0.7), [0, -1.0, 0], [0, 0, 0], [1, 1, 1], false);
  add(scene, new THREE.BoxGeometry(WX, 0.6, WZ), std(0xfff0c8, 0.8), [0, -2.0, 0], [0, 0, 0], [1, 1, 1], false);
  // pores with sweat drops on them
  const R = rng(1512);
  const pores = [];
  for (let i = 0; i < 7; i++) {
    const x = -WX / 2 + 0.45 + i * ((WX - 0.9) / 6) + (R() - 0.5) * 0.15, z = 0.55 - (i % 3) * 0.55 + (R() - 0.5) * 0.2;
    pores.push(V(x, 0, z));
  }
  // drops on the pores
  const dropM = new THREE.MeshStandardMaterial({ color: 0x6fc8ff, roughness: 0.08, emissive: 0x2f9bff, emissiveIntensity: 0.85 });
  const drops = pores.map((p, i) => {
    const d = add(scene, new THREE.SphereGeometry(0.28 + (i % 3) * 0.05, 24, 16), dropM, [p.x, 0, p.z], [0, 0, 0], [1, 1, 1], false);
    add(d, new THREE.SphereGeometry(0.09, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 }), [-0.1, 0.15, 0.17], [0, 0, 0], [1, 0.6, 0.5], false);
    return d;
  });
  // vapour wisps and heat dots rising from each drop
  const wisps = [];
  pores.forEach((p, i) => {
    for (let k = 0; k < 3; k++) {
      const s = dot(0xffffff, 0.8, 0);
      s.renderOrder = 6;
      const h = dot(0xff6a10, 0.4, 0);
      h.renderOrder = 7;
      scene.add(s, h);
      wisps.push({ s, h, p, ph: k / 3 + R() * 0.1, sp: 0.55 + R() * 0.2, wob: R() * 6 });
    }
  });
  // warm glow over the skin (body heat)
  const warmM = new THREE.MeshBasicMaterial({ color: 0xff9030, transparent: true, opacity: 0, depthWrite: false });
  const warm = add(scene, new THREE.BoxGeometry(WX - 0.02, 0.5, WZ - 0.02), warmM, [0, 0.25, 0], [0, 0, 0], [1, 1, 1], false);
  warm.renderOrder = 5;
  // wind streaks across the top (+x)
  const windM = new THREE.MeshBasicMaterial({ color: 0x2f9bff, transparent: true, opacity: 0.8, depthWrite: false });
  const streaks = Array.from({ length: 16 }, () => {
    const m = add(scene, new THREE.CapsuleGeometry(0.04, 0.7, 4, 8), windM.clone(), [0, 0, 0], [0, 0, Math.PI / 2], [1, 1, 1], false);
    m.userData = { y: 0.45 + R() * 1.4, z: (R() - 0.5) * WZ, sp: 1.4 + R() * 0.8, ph: R() * 10 };
    m.renderOrder = 6;
    return m;
  });
  // sweat 0..1 drops; evap 0..1 evaporating (drops shrink, wisps rise); wind 0..1; heat 0..1 heat carried; warmK 0..1 skin warmth
  const set = (t, { sweat = 1, evap = 0, wind = 0, heat = 0, warmK = 1 } = {}) => {
    drops.forEach((d, i) => {
      const k = sweat * (1 - 0.55 * clamp(evap * 1.2 - (i % 3) * 0.08));
      d.visible = k > 0.02;
      d.scale.set(k, k * (0.85 + 0.05 * Math.sin(t * 3 + i)), k);
      d.position.y = 0.1 * k;
    });
    wisps.forEach((q, j) => {
      const u = (t * q.sp + q.ph) % 1;
      const drift = wind * 1.6;
      const x = q.p.x + u * drift + 0.12 * Math.sin(t * 2.5 + q.wob + u * 5);
      const y = 0.15 + u * 2.2;
      q.s.position.set(x, y, q.p.z);
      const sz = 0.5 + 0.8 * u;
      q.s.scale.set(sz, sz, 1);
      q.s.material.opacity = 0.95 * evap * Math.sin(u * Math.PI);
      q.s.visible = evap > 0.01;
      q.h.position.set(x + 0.05, y + 0.02, q.p.z + 0.05);
      q.h.material.opacity = 0.95 * heat * Math.sin(u * Math.PI) * (j % 3 === 2 ? 0 : 1);
      q.h.visible = heat > 0.01;
    });
    warmM.opacity = 0.12 * warmK;
    warm.visible = warmK > 0.01;
    skinM.emissiveIntensity = 0.28 * warmK;
    streaks.forEach((m) => {
      const u = m.userData;
      const x = ((t * u.sp + u.ph) % 7) - 3.5;
      m.position.set(x, u.y, u.z);
      m.material.opacity = 0.8 * wind * Math.sin(((x + 3.5) / 7) * Math.PI);
      m.visible = wind > 0.01;
    });
  };
  set(0);
  return { scene, set, drop: (i) => drops[i].position.clone() };
}
