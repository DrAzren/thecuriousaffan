// Episode 114 sets:
//  - the Episode 052 park, where Affan asks his question;
//  - inside the space station: a long white module with panels, yellow
//    handrails, strip lights and a round window looking down at the Earth;
//    an astronaut in a white suit (gold visor, backpack, a Malaysian flag on
//    the arm) floats with a pen, an apple and a book drifting round; water
//    comes out of an upside-down cup as a wobbling ball instead of spilling;
//    red "falling" arrows that hang on everything at once;
//  - space: the Earth (Episode 053 map) with the station racing round it on
//    a glowing orbit, a red arrow pulling towards the Earth and a blue arrow
//    along the way it moves;
//  - the Episode 113 rocket flying in space, with a Malaysian flag;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow, makeStars } from '../../shared/props.js';
import { std } from '../../shared/epkit.js';
import { makeAffan } from '../../shared/affan.js';
import { park, A_PK } from '../_lib/b3sets.js';
import { earthTex } from '../053-siang-malam/worlds.js';
import { makeRocket, makeArrow } from '../113-roket/worlds.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ------------------------------------------------------------- park
export function buildPark114() {
  return park();
}

// ------------------------------------------------------------- flag
function flagTex() {
  const c = document.createElement('canvas');
  c.width = 560;
  c.height = 280;
  const g = c.getContext('2d');
  for (let i = 0; i < 14; i++) {
    g.fillStyle = i % 2 ? '#ffffff' : '#cc0001';
    g.fillRect(0, i * 20, 560, 20);
  }
  g.fillStyle = '#010066';
  g.fillRect(0, 0, 280, 160);
  g.fillStyle = '#ffcc00';
  g.beginPath();
  g.arc(110, 80, 58, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#010066';
  g.beginPath();
  g.arc(126, 80, 50, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#ffcc00';
  g.beginPath();
  for (let i = 0; i < 28; i++) {
    const r = i % 2 ? 22 : 52, a = (i / 28) * Math.PI * 2 - Math.PI / 2;
    const x = 200 + Math.cos(a) * r, y = 80 + Math.sin(a) * r;
    if (i === 0) g.moveTo(x, y);
    else g.lineTo(x, y);
  }
  g.closePath();
  g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const FLAG = flagTex();
export function makeFlag(w = 0.6) {
  const g = new THREE.Group();
  add(g, new THREE.CylinderGeometry(0.012, 0.012, w * 1.3, 8), std(0xc0c4cc, 0.4, { metalness: 0.5 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const geo = new THREE.PlaneGeometry(w, w / 2, 12, 4);
  const cloth = add(g, geo, new THREE.MeshStandardMaterial({ map: FLAG, roughness: 0.7, side: THREE.DoubleSide }), [w / 2, w * 0.4, 0], [0, 0, 0], [1, 1, 1], false);
  const base = geo.attributes.position.array.slice();
  const wave = (t) => {
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = base[i * 3];
      p.setZ(i, 0.04 * Math.sin(t * 3 + x * 9) * ((x + w / 2) / w));
    }
    p.needsUpdate = true;
  };
  return { g, cloth, wave };
}

// ------------------------------------------------------------- astronaut
// stands about 1.8 tall, origin at the waist
export function makeAstronaut() {
  const root = new THREE.Group();
  const suit = std(0xf4f5f8, 0.6);
  const grey = std(0x9aa0aa, 0.5);
  const body = new THREE.Group();
  root.add(body);
  add(body, new THREE.CapsuleGeometry(0.3, 0.45, 8, 20), suit, [0, 0.3, 0]);
  add(body, new THREE.BoxGeometry(0.46, 0.6, 0.28), std(0xdfe2e8, 0.6), [0, 0.38, -0.32]); // backpack
  add(body, new THREE.BoxGeometry(0.3, 0.18, 0.05), std(0x2f9bff, 0.4, { emissive: 0x1a5ad0, emissiveIntensity: 0.4 }), [0, 0.42, 0.3]); // chest panel
  add(body, new THREE.TorusGeometry(0.22, 0.05, 10, 24), grey, [0, 0.82, 0], [Math.PI / 2, 0, 0]);
  const head = new THREE.Group();
  head.position.set(0, 1.05, 0);
  body.add(head);
  add(head, new THREE.SphereGeometry(0.33, 32, 24), suit, [0, 0, 0]);
  add(head, new THREE.SphereGeometry(0.29, 32, 24, Math.PI / 2 - 1.1, 2.2, 0.55, 1.35), std(0xe8a820, 0.12, { metalness: 0.85, emissive: 0x5a3a00, emissiveIntensity: 0.3 }), [0, 0.0, 0.07], [0, 0, 0], [1, 1, 1]);
  add(head, new THREE.SphereGeometry(0.06, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 }), [-0.12, 0.1, 0.32], [0, 0, 0], [1, 0.6, 0.4], false);
  // flag patch on the left arm
  const limb = (x, y, len, r = 0.11) => {
    const j = new THREE.Group();
    j.position.set(x, y, 0);
    body.add(j);
    add(j, new THREE.CapsuleGeometry(r, len, 6, 14), suit, [0, -len / 2 - r * 0.4, 0]);
    add(j, new THREE.SphereGeometry(r * 1.15, 14, 10), grey, [0, -len - r * 1.1, 0]);
    return j;
  };
  const armL = limb(0.4, 0.68, 0.5);
  const armR = limb(-0.4, 0.68, 0.5);
  add(armL, new THREE.PlaneGeometry(0.16, 0.08), new THREE.MeshStandardMaterial({ map: FLAG, roughness: 0.7 }), [0.115, -0.15, 0.0], [0, Math.PI / 2, 0], [1, 1, 1], false);
  const legL = limb(0.15, -0.05, 0.62, 0.13);
  const legR = limb(-0.15, -0.05, 0.62, 0.13);
  const pose = ({ aL = 0.3, aR = -0.3, fL = 0, fR = 0, lL = 0.1, lR = -0.1, kick = 0, tiltX = 0, tiltZ = 0, yaw = 0 } = {}) => {
    armL.rotation.set(fL, 0, aL);
    armR.rotation.set(fR, 0, aR);
    legL.rotation.set(kick, 0, lL);
    legR.rotation.set(-kick, 0, lR);
    root.rotation.set(tiltX, yaw, tiltZ);
  };
  pose();
  const handR = () => armR.localToWorld(V(0, -0.75, 0));
  const handL = () => armL.localToWorld(V(0, -0.75, 0));
  return { root, body, head, armL, armR, pose, handR, handL };
}

// ------------------------------------------------------------- water ball
export function makeWaterBall(r = 0.18) {
  const m = new THREE.MeshPhysicalMaterial({ color: 0x7ad0ff, roughness: 0.05, transparent: true, opacity: 0.7, clearcoat: 1, clearcoatRoughness: 0.05, emissive: 0x1a5a90, emissiveIntensity: 0.25 });
  const g = new THREE.Group();
  const ball = add(g, new THREE.SphereGeometry(r, 32, 24), m, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  add(g, new THREE.SphereGeometry(r * 0.22, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 }), [-r * 0.4, r * 0.45, r * 0.75], [0, 0, 0], [1, 0.7, 0.4], false);
  const wob = (t, k = 1) => {
    const a = 0.12 * k * Math.sin(t * 7), b = 0.1 * k * Math.sin(t * 5.3 + 1);
    ball.scale.set(1 + a, 1 - a + b, 1 - b);
  };
  return { g, wob };
}

// ------------------------------------------------------------- station interior
export const MOD_R = 3.2;
function windowTex() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = '#02040e';
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 90; i++) {
    g.fillStyle = `rgba(255,255,255,${0.3 + (i % 7) / 10})`;
    g.fillRect((i * 137) % 512, (i * 71) % 300, 2, 2);
  }
  const grd = g.createRadialGradient(256, 1150, 700, 256, 1150, 860);
  grd.addColorStop(0, '#2a7ad8');
  grd.addColorStop(0.9, '#5ab0ff');
  grd.addColorStop(1, 'rgba(120,190,255,0)');
  g.fillStyle = grd;
  g.beginPath();
  g.arc(256, 1150, 860, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#4ab84a';
  g.beginPath();
  g.ellipse(170, 420, 120, 40, -0.2, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = 'rgba(255,255,255,0.75)';
  for (const [x, y, w] of [[300, 360, 90], [120, 470, 70], [380, 450, 110]]) {
    g.beginPath();
    g.ellipse(x, y, w, 14, 0.1, 0, Math.PI * 2);
    g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
export function buildStationIn() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xdfe6f0);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xb8c4d8, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 1.4);
  key.position.set(2, 3, 5);
  scene.add(key);
  // the module: a long tube along x
  const wallM = std(0xe8ecf2, 0.8, { side: THREE.BackSide });
  add(scene, new THREE.CylinderGeometry(MOD_R, MOD_R, 24, 48, 1, true), wallM, [0, 0, 0], [0, 0, Math.PI / 2], [1, 1, 1], false);
  // panels and lockers on the walls
  const panelCols = [0xcfd6e0, 0xd8dee8, 0xc4ccd8];
  for (let i = -5; i <= 5; i++) {
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
      const p = add(scene, new THREE.BoxGeometry(1.7, 0.08, 1.6), std(panelCols[(i + k + 20) % 3], 0.7), [i * 2.1, Math.cos(a) * (MOD_R - 0.05), Math.sin(a) * (MOD_R - 0.05)], [a, 0, 0], [1, 1, 1], false);
      void p;
    }
  }
  // strip lights along the top
  for (const s of [-1, 1]) add(scene, new THREE.BoxGeometry(22, 0.06, 0.25), new THREE.MeshBasicMaterial({ color: 0xffffff }), [0, MOD_R * 0.92, s * 1.0], [s * 0.35, 0, 0], [1, 1, 1], false);
  // handrails
  const railM = std(0xffcf33, 0.45);
  for (const [y, z] of [[-1.6, -2.6], [1.6, -2.6], [-2.6, 1.6]]) add(scene, new THREE.CylinderGeometry(0.04, 0.04, 20, 8), railM, [0, y, z], [0, 0, Math.PI / 2], [1, 1, 1], false);
  // the round window on the back wall
  const win = new THREE.Group();
  win.position.set(0.6, 0.3, -MOD_R + 0.45);
  scene.add(win);
  add(win, new THREE.CircleGeometry(1.0, 48), new THREE.MeshBasicMaterial({ map: windowTex() }), [0, 0, 0.02], [0, 0, 0], [1, 1, 1], false);
  add(win, new THREE.TorusGeometry(1.03, 0.1, 12, 48), std(0x8a909a, 0.4, { metalness: 0.5 }), [0, 0, 0.04], [0, 0, 0], [1, 1, 1], false);
  // the astronaut and the drifting things
  const astro = makeAstronaut();
  scene.add(astro.root);
  const pen = new THREE.Group();
  add(pen, new THREE.CylinderGeometry(0.025, 0.025, 0.32, 8), std(0x2f9bff, 0.4), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  add(pen, new THREE.ConeGeometry(0.025, 0.06, 8), std(0x333344, 0.4), [0, -0.19, 0], [Math.PI, 0, 0], [1, 1, 1], false);
  const apple = new THREE.Group();
  add(apple, new THREE.SphereGeometry(0.13, 20, 14), std(0xe83a3a, 0.35), [0, 0, 0], [0, 0, 0], [1, 0.9, 1], false);
  add(apple, new THREE.CylinderGeometry(0.01, 0.01, 0.07, 6), std(0x6a4a2a, 0.7), [0, 0.13, 0], [0, 0, 0], [1, 1, 1], false);
  add(apple, new THREE.SphereGeometry(0.04, 8, 6), std(0x4ab84a, 0.6), [0.04, 0.15, 0], [0, 0, 0], [1.6, 0.4, 0.8], false);
  const book = new THREE.Group();
  add(book, new THREE.BoxGeometry(0.34, 0.05, 0.26), std(0x7a5cf0, 0.6), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  add(book, new THREE.BoxGeometry(0.32, 0.04, 0.25), std(0xfdfaf0, 0.8), [0.01, 0, 0], [0, 0, 0], [1, 1, 1], false);
  scene.add(pen, apple, book);
  // cup and water
  const cup = new THREE.Group();
  add(cup, new THREE.CylinderGeometry(0.12, 0.1, 0.24, 24, 1, true), std(0xff8a3d, 0.4, { side: THREE.DoubleSide }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  add(cup, new THREE.CircleGeometry(0.1, 24), std(0xff8a3d, 0.4), [0, -0.12, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  scene.add(cup);
  const water = makeWaterBall(0.13);
  scene.add(water.g);
  const drops = Array.from({ length: 5 }, (_, i) => {
    const d = makeWaterBall(0.05 + (i % 3) * 0.02);
    scene.add(d.g);
    return d;
  });
  // flag (held for the fact)
  const flag = makeFlag(0.6);
  scene.add(flag.g);
  // falling arrows: one on each thing and a big one on the station
  const arrows = Array.from({ length: 5 }, (_, i) => {
    const a = makeArrow(0xff4d5e);
    a.g.rotation.z = Math.PI;
    scene.add(a.g);
    a.g.scale.setScalar(i === 4 ? 1.1 : 0.4);
    return a;
  });
  const ASTRO = V(-0.3, 0.1, -0.4);
  astro.root.scale.setScalar(0.6);
  const set = (t, { astroK = 1, things = 1, cupK = 0, cupTip = 0, pour = 0, ballK = 0, flagK = 0, arrowK = 0, fall = 0, wave = 0 } = {}) => {
    const bob = Math.sin(t * 0.9) * 0.08;
    astro.root.visible = astroK > 0;
    astro.root.position.copy(ASTRO).add(V(0, bob, 0));
    astro.pose({ aL: 0.5 + 0.1 * Math.sin(t * 0.7), aR: -0.9 - 0.15 * flagK, fR: -0.9 * Math.max(ballK, flagK) - 0.2, fL: -0.2, lL: 0.2, lR: -0.15, kick: 0.25 + 0.1 * Math.sin(t * 0.8), tiltX: 0.05 + 0.05 * Math.sin(t * 0.5), tiltZ: 0.12 * Math.sin(t * 0.4), yaw: 0.35 + wave });
    astro.root.updateMatrixWorld(true);
    // drifting things, spinning slowly
    pen.visible = apple.visible = book.visible = things > 0;
    pen.position.set(0.75 + 0.08 * Math.sin(t * 0.6), 0.95 + 0.1 * Math.sin(t * 0.8 + 1), 0.2);
    pen.rotation.set(t * 0.6, t * 0.3, t * 0.9);
    apple.position.set(-0.6 + 0.06 * Math.sin(t * 0.5), 1.0 + 0.08 * Math.sin(t * 0.7 + 2), 0.15);
    apple.rotation.set(t * 0.4, t * 0.5, 0);
    book.position.set(0.55, -0.4 + 0.08 * Math.sin(t * 0.6 + 3), 0.25);
    book.rotation.set(0.4 + t * 0.25, t * 0.2, 0.2);
    // cup tips over; water comes out as a ball and floats beside it
    const CUP = V(0.75, 0.55, 0.6);
    cup.visible = cupK > 0;
    cup.position.copy(CUP).add(V(0, bob * 0.5, 0));
    cup.rotation.set(0, 0, Math.PI * cupTip);
    cup.scale.setScalar(Math.max(0.01, cupK));
    const mouth = cup.localToWorld(V(0, 0.14, 0));
    // the ball: either held in the hand (hook) or drawn out of the cup
    let bp;
    if (pour > 0) bp = mouth.clone().add(V(0.0, -0.22 * Math.min(1, pour * 1.6) - 0.06 * pour, 0.05));
    else bp = astro.root.position.clone().add(V(0.5, 0.5, 0.45));
    water.g.position.copy(bp).add(V(0.05 * Math.sin(t * 1.3), 0.05 * Math.sin(t * 1.7), 0));
    water.g.visible = ballK > 0.01;
    water.g.scale.setScalar(Math.max(0.01, ballK));
    water.wob(t, 1);
    drops.forEach((d, i) => {
      const a = (i / drops.length) * Math.PI * 2 + t * 0.4;
      d.g.position.copy(bp).add(V(Math.cos(a) * (0.42 + 0.06 * i), Math.sin(a) * 0.3 + 0.05 * Math.sin(t + i), 0.12 * Math.sin(a)));
      d.g.visible = ballK > 0.5;
      d.g.scale.setScalar(Math.max(0.01, ballK));
      d.wob(t + i, 0.8);
    });
    // flag in the left hand
    flag.g.visible = flagK > 0.01;
    flag.g.position.copy(astro.handL()).add(V(0, 0.25, 0.05));
    flag.g.scale.setScalar(Math.max(0.01, flagK));
    flag.g.rotation.set(0, -0.2, 0.15);
    flag.wave(t);
    // everything falls together (same arrows)
    const at = [astro.root.position.clone().add(V(0.45, 0.5, 0.2)), apple.position.clone().add(V(0, 0.3, 0)), pen.position.clone().add(V(0, 0.35, 0)), book.position.clone().add(V(0, 0.4, 0)), V(-2.1, 2.0, 0.6)];
    arrows.forEach((a, i) => {
      a.g.position.copy(at[i]).add(V(0, -0.15 * fall, 0));
      a.m.opacity = arrowK;
      a.g.visible = arrowK > 0.01 && i < 4;
    });
  };
  set(0);
  return { scene, astro, set, head: () => astro.head.getWorldPosition(V()), ball: () => water.g.position.clone(), cup: () => cup.position.clone() };
}

// ------------------------------------------------------------- station (outside)
export function makeStation() {
  const g = new THREE.Group();
  const white = std(0xf0f2f6, 0.5);
  add(g, new THREE.BoxGeometry(3.2, 0.12, 0.12), std(0x9aa0aa, 0.5), [0, 0, 0]);
  for (const x of [-0.3, 0.4]) add(g, new THREE.CylinderGeometry(0.22, 0.22, 0.8, 20), white, [x, -0.2, 0], [Math.PI / 2, 0, 0]);
  add(g, new THREE.CylinderGeometry(0.2, 0.2, 0.9, 20), white, [0.05, -0.2, 0], [0, 0, Math.PI / 2]);
  const panelM = std(0x1a3a8a, 0.3, { metalness: 0.4, emissive: 0x0a1a4a, emissiveIntensity: 0.4 });
  for (const x of [-1.4, -0.9, 0.9, 1.4]) for (const s of [-1, 1]) add(g, new THREE.BoxGeometry(0.42, 0.02, 0.9), panelM, [x, 0, s * 0.6]);
  return g;
}
function spaceScene() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x03061a);
  const s1 = makeStars(1400, 300, 114);
  const s2 = makeStars(1400, 300, 214);
  s2.rotation.x = Math.PI;
  scene.add(s1, s2);
  scene.add(new THREE.AmbientLight(0x8a9aca, 1.1));
  scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x203050, 0.9));
  const sun = new THREE.DirectionalLight(0xfff4e0, 2.6);
  sun.position.set(-10, 14, 20);
  scene.add(sun);
  return { scene, stars: [s1, s2] };
}
export const EARTH_R = 3.0, ORBIT_R = 4.2;
export function buildOrbit114() {
  const sp = spaceScene();
  const { scene } = sp;
  const earth = add(scene, new THREE.SphereGeometry(EARTH_R, 64, 40), new THREE.MeshStandardMaterial({ map: earthTex(), roughness: 0.8 }), [0, 0, 0], [-0.45, -1.2, 0], [1, 1, 1], false);
  add(scene, new THREE.SphereGeometry(EARTH_R * 1.05, 48, 32), new THREE.MeshBasicMaterial({ color: 0x6ab8ff, transparent: true, opacity: 0.18, side: THREE.BackSide, depthWrite: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // orbit path drawn as it goes
  const ringM = new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true, opacity: 0.9, depthWrite: false });
  const ring = add(scene, new THREE.TorusGeometry(ORBIT_R, 0.03, 8, 200, 0.01), ringM, [0, 0, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  const station = makeStation();
  station.scale.setScalar(0.5);
  scene.add(station);
  const fallA = makeArrow(0xff4d5e);
  scene.add(fallA.g);
  const goA = makeArrow(0x2f9bff);
  scene.add(goA.g);
  const pos = (a) => V(Math.cos(a) * ORBIT_R, 0, -Math.sin(a) * ORBIT_R);
  const up = V(0, 1, 0);
  const set = (t, { a = 0, a0 = 0, draw = 0, fallK = 0, goK = 0 } = {}) => {
    earth.rotation.y = -1.2 + t * 0.02;
    const p = pos(a);
    station.position.copy(p);
    station.rotation.y = a;
    // orbit trail from a0 to a
    const arc = Math.max(0.01, (a - a0) * draw);
    ring.geometry.dispose();
    ring.geometry = new THREE.TorusGeometry(ORBIT_R, 0.03, 8, 200, Math.min(Math.PI * 2, arc));
    ring.rotation.set(-Math.PI / 2, 0, a - arc);
    ring.visible = draw > 0;
    // arrows: towards the Earth and along the way
    const inward = p.clone().multiplyScalar(-1).normalize();
    fallA.g.position.copy(p).addScaledVector(inward, 0.25);
    fallA.g.quaternion.setFromUnitVectors(up, inward);
    fallA.g.scale.setScalar(1.0 + 0.4 * fallK);
    fallA.m.opacity = fallK;
    const tan = pos(a + 0.01).sub(p).normalize();
    goA.g.position.copy(p).addScaledVector(tan, 0.3);
    goA.g.quaternion.setFromUnitVectors(up, tan);
    goA.g.scale.setScalar(1.0 + 0.8 * goK);
    goA.m.opacity = goK;
    sp.stars.forEach((s) => (s.material.uniforms.uTime.value = t));
  };
  set(0);
  return { scene, station, set, at: () => station.position.clone() };
}

// ------------------------------------------------------------- the 2007 rocket
export function buildRocket114() {
  const sp = spaceScene();
  const { scene } = sp;
  add(scene, new THREE.SphereGeometry(60, 96, 64), new THREE.MeshStandardMaterial({ map: earthTex(), roughness: 0.85 }), [0, -70, -16], [0.4, 2.0, 0.2], [1, 1, 1], false);
  add(scene, new THREE.SphereGeometry(62, 96, 64), new THREE.MeshBasicMaterial({ color: 0x6ab8ff, transparent: true, opacity: 0.25, side: THREE.BackSide, depthWrite: false }), [0, -70, -16], [0, 0, 0], [1, 1, 1], false);
  const rocket = makeRocket();
  rocket.g.scale.setScalar(0.45);
  scene.add(rocket.g);
  const flag = makeFlag(0.9);
  scene.add(flag.g);
  const set = (t, { y = 0 } = {}) => {
    rocket.g.position.set(0, y, 0);
    rocket.g.rotation.set(0, t * 0.3, -0.12);
    rocket.set(t, { flame: 1 });
    flag.g.position.set(1.3, y + 3.4, 0.6);
    flag.wave(t);
    sp.stars.forEach((s) => (s.material.uniforms.uTime.value = t));
  };
  set(0);
  return { scene, rocket, set, at: () => rocket.g.position.clone() };
}
