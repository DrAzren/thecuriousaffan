// Episode 134 sets:
//  - the lobby: a bright building lobby with a lift (steel sliding doors in
//    a frame, a floor display with an arrow, a call-button plate whose
//    button lights up), a lit lift car behind the doors, potted plants and
//    a bench; Affan stands by the button;
//  - the lift shaft cut open: four floors, the lift car (with Affan riding
//    inside) hanging on three steel cables that run up over a big red
//    pulley wheel driven by a green motor in the machine room at the top
//    and down to a heavy grey counterweight; guide rails on both sides and
//    a safety brake (two red jaws) under the car that can grip the rail;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng, clamp, lerp } from '../../shared/core.js';
import { add, glow } from '../../shared/props.js';
import { std, gradientSky, canvasTex } from '../../shared/epkit.js';
import { makeAffan } from '../../shared/affan.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

function lights(scene, { hemi = 1.3, keyI = 1.9, shadow = 8 } = {}) {
  scene.add(new THREE.HemisphereLight(0xffffff, 0xb0a090, hemi));
  const key = new THREE.DirectionalLight(0xfff4e8, keyI);
  key.position.set(-4, 9, 8);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -shadow, right: shadow, top: shadow, bottom: -shadow });
  key.shadow.bias = -0.0004;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xdcecff, 0.6);
  fill.position.set(6, 4, 6);
  scene.add(fill);
  return key;
}
const steel = () => std(0xc9d0da, 0.28, { metalness: 0.75 });

// a little display: floor number and an arrow; set(n, dir)
function makeDisplay(w = 0.7, h = 0.32) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 116;
  const g = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  let last = '';
  const set = (n, dir = 0) => {
    const key = n + ':' + dir;
    if (key === last) return;
    last = key;
    g.fillStyle = '#10141c';
    g.fillRect(0, 0, 256, 116);
    g.fillStyle = '#ff6a2a';
    g.font = 'bold 84px sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(String(n), 170, 62);
    if (dir) {
      g.beginPath();
      const y0 = 58, s = dir > 0 ? -1 : 1;
      g.moveTo(70, y0 + s * 32);
      g.lineTo(42, y0 - s * 10);
      g.lineTo(98, y0 - s * 10);
      g.closePath();
      g.fill();
      g.fillRect(60, dir > 0 ? y0 - 12 : y0 - 32, 20, 44);
    }
    tex.needsUpdate = true;
  };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex }));
  set(1, 0);
  return { mesh, set };
}

// the lit inside of a lift car (open at the front, +z), floor at y = 0
function carInside(parent, w, h, d, { wallCol = 0xf0e0c4 } = {}) {
  const g = new THREE.Group();
  parent.add(g);
  const wall = std(wallCol, 0.6);
  add(g, new THREE.BoxGeometry(w, 0.08, d), std(0x8a6a4a, 0.6), [0, 0.04, 0]);
  add(g, new THREE.BoxGeometry(w, 0.08, d), std(0xfaf6ee, 0.5), [0, h - 0.04, 0]);
  add(g, new THREE.BoxGeometry(w, h, 0.06), wall, [0, h / 2, -d / 2]);
  for (const s of [-1, 1]) add(g, new THREE.BoxGeometry(0.06, h, d), wall, [s * (w / 2), h / 2, 0]);
  add(g, new THREE.BoxGeometry(w * 0.5, 0.04, 0.4), new THREE.MeshBasicMaterial({ color: 0xfffbe8 }), [0, h - 0.09, 0]);
  add(g, new THREE.CylinderGeometry(0.025, 0.025, w * 0.8, 8), steel(), [0, 0.95, -d / 2 + 0.08], [0, 0, Math.PI / 2]);
  add(g, new THREE.BoxGeometry(w * 0.7, h * 0.55, 0.02), std(0xdfe8f0, 0.15, { metalness: 0.5 }), [0, h * 0.55, -d / 2 + 0.04]);
  const lamp = new THREE.PointLight(0xfff2d8, 1.6, 6, 1.5);
  lamp.position.set(0, h - 0.3, 0.1);
  g.add(lamp);
  return g;
}

// ------------------------------------------------------------- lobby
export const A_L = V(0.95, 0, 1.0);
export const DOOR_X = -0.75, BTN = V(0.32, 1.02, 0.06);
export function buildLobby() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xfdf3e4);
  const key = lights(scene, { hemi: 1.35, keyI: 1.7 });
  key.position.set(2, 8, 9);
  // floor tiles
  const floorTex = canvasTex(512, 512, (g, w, h) => {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      g.fillStyle = (i + j) % 2 ? '#f4e8d4' : '#e6d4b8';
      g.fillRect(i * 128, j * 128, 128, 128);
    }
    g.strokeStyle = 'rgba(160,130,100,0.35)';
    g.lineWidth = 3;
    for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 128); g.lineTo(512, i * 128); g.stroke(); }
  });
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(6, 6);
  const floor = add(scene, new THREE.PlaneGeometry(24, 24), new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.4 }), [0, 0, 6], [-Math.PI / 2, 0, 0]);
  floor.receiveShadow = true;
  // the wall with a hole for the lift
  const wallM = std(0xbfe3f0, 0.8);
  const DW = 1.5, DH = 2.4, HW = 12, WH = 4.2;
  add(scene, new THREE.BoxGeometry(DOOR_X - DW / 2 + HW / 2, WH, 0.2), wallM, [(DOOR_X - DW / 2 - HW / 2) / 2, WH / 2, -0.1]);
  add(scene, new THREE.BoxGeometry(6 - DOOR_X - DW / 2, WH, 0.2), wallM, [(DOOR_X + DW / 2 + 6) / 2, WH / 2, -0.1]);
  add(scene, new THREE.BoxGeometry(DW, WH - DH, 0.2), wallM, [DOOR_X, DH + (WH - DH) / 2, -0.1]);
  // skirting and a stripe
  add(scene, new THREE.BoxGeometry(12, 0.14, 0.24), std(0x2f7bbf, 0.6), [0, 0.07, -0.08]);
  add(scene, new THREE.BoxGeometry(12, 0.08, 0.22), std(0xffcf33, 0.6), [0, 3.3, -0.08]);
  // door frame (steel)
  const frameM = steel();
  for (const s of [-1, 1]) add(scene, new THREE.BoxGeometry(0.14, DH + 0.14, 0.12), frameM, [DOOR_X + s * (DW / 2 + 0.07), (DH + 0.14) / 2, 0.02]);
  add(scene, new THREE.BoxGeometry(DW + 0.28, 0.14, 0.12), frameM, [DOOR_X, DH + 0.07, 0.02]);
  add(scene, new THREE.BoxGeometry(DW + 0.28, 0.03, 0.3), std(0x9aa2ae, 0.4, { metalness: 0.6 }), [DOOR_X, 0.015, 0.05]);
  // the doors
  const doorM = std(0xd6dde6, 0.22, { metalness: 0.8 });
  const doors = [-1, 1].map((s) => {
    const d = add(scene, new THREE.BoxGeometry(DW / 2, DH, 0.05), doorM, [DOOR_X + s * DW / 4, DH / 2, -0.03]);
    add(d, new THREE.BoxGeometry(0.02, DH * 0.9, 0.055), std(0xaab2be, 0.3, { metalness: 0.7 }), [-s * (DW / 4 - 0.02), 0, 0]);
    return { d, s };
  });
  // car behind the doors
  const car = new THREE.Group();
  car.position.set(DOOR_X, 0, -1.05);
  scene.add(car);
  carInside(car, 1.9, 2.45, 1.8);
  // display above the door
  const disp = makeDisplay(0.62, 0.28);
  disp.mesh.position.set(DOOR_X, DH + 0.45, 0.01);
  scene.add(disp.mesh);
  add(scene, new THREE.BoxGeometry(0.72, 0.36, 0.04), std(0x3a3f4a, 0.4), [DOOR_X, DH + 0.45, -0.015]);
  // call buttons
  add(scene, new THREE.BoxGeometry(0.2, 0.42, 0.04), steel(), [BTN.x, BTN.y, 0.0]);
  const lit = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, emissive: 0xffa020, emissiveIntensity: 0 });
  const up = add(scene, new THREE.CylinderGeometry(0.055, 0.055, 0.04, 20), lit, [BTN.x, BTN.y + 0.08, 0.03], [Math.PI / 2, 0, 0]);
  add(scene, new THREE.CylinderGeometry(0.055, 0.055, 0.04, 20), std(0xf4f4f4, 0.3), [BTN.x, BTN.y - 0.09, 0.03], [Math.PI / 2, 0, 0]);
  const tri = (y, dir) => {
    const s = new THREE.Shape();
    s.moveTo(0, 0.028 * dir);
    s.lineTo(-0.026, -0.018 * dir);
    s.lineTo(0.026, -0.018 * dir);
    s.closePath();
    return add(scene, new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color: 0x3a3f4a }), [BTN.x, y, 0.052], [0, 0, 0], [1, 1, 1], false);
  };
  tri(BTN.y + 0.08, 1);
  tri(BTN.y - 0.09, -1);
  const btnGlow = glow(0xffc040, 0.3, 0);
  btnGlow.position.set(BTN.x, BTN.y + 0.08, 0.08);
  scene.add(btnGlow);
  // plants, bench, a poster
  const R = rng(134);
  for (const x of [2.6, -3.0]) {
    const p = new THREE.Group();
    p.position.set(x, 0, 0.5);
    scene.add(p);
    add(p, new THREE.CylinderGeometry(0.3, 0.24, 0.55, 20), std(0xe86a3a, 0.6), [0, 0.275, 0]);
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      add(p, new THREE.SphereGeometry(0.42, 12, 8), std(i % 2 ? 0x3a9a42 : 0x2f8a3a, 0.7), [Math.cos(a) * 0.15, 0.9 + R() * 0.5, Math.sin(a) * 0.15], [0.4 * Math.cos(a), 0, 0.4 * Math.sin(a)], [0.35, 1, 0.12]);
    }
  }
  const bench = new THREE.Group();
  bench.position.set(-2.7, 0, 1.6);
  scene.add(bench);
  add(bench, new THREE.BoxGeometry(1.4, 0.1, 0.45), std(0x2f9bff, 0.5), [0, 0.45, 0]);
  for (const s of [-1, 1]) add(bench, new THREE.BoxGeometry(0.08, 0.45, 0.4), steel(), [s * 0.6, 0.22, 0]);
  const poster = canvasTex(256, 320, (g, w, h) => {
    g.fillStyle = '#fff6e0';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#2fbf5f';
    g.fillRect(0, 0, w, 70);
    g.fillStyle = '#ffffff';
    g.font = 'bold 44px sans-serif';
    g.textAlign = 'center';
    g.fillText('ARAS 1', w / 2, 52);
    g.fillStyle = '#ffcf33';
    g.beginPath();
    g.arc(w / 2, 190, 80, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#3a3f4a';
    g.beginPath();
    g.arc(w / 2 - 28, 175, 10, 0, Math.PI * 2);
    g.arc(w / 2 + 28, 175, 10, 0, Math.PI * 2);
    g.fill();
    g.lineWidth = 8;
    g.strokeStyle = '#3a3f4a';
    g.beginPath();
    g.arc(w / 2, 195, 40, 0.2, Math.PI - 0.2);
    g.stroke();
  });
  add(scene, new THREE.PlaneGeometry(0.75, 0.94), new THREE.MeshStandardMaterial({ map: poster, roughness: 0.7 }), [2.1, 1.75, 0.01], [0, 0, 0], [1, 1, 1], false);
  add(scene, new THREE.BoxGeometry(0.85, 1.04, 0.03), std(0xff8a3d, 0.6), [2.1, 1.75, -0.005], [0, 0, 0], [1, 1, 1], false);
  for (let i = 0; i < 3; i++) add(scene, new THREE.CylinderGeometry(0.25, 0.25, 0.04, 24), new THREE.MeshBasicMaterial({ color: 0xfffbe8 }), [-2 + i * 2.2, 4.18, 2.0], [0, 0, 0], [1, 1, 1], false);
  add(scene, new THREE.BoxGeometry(14, 0.1, 10), std(0xfaf4ea, 0.8), [0, 4.25, 3], [0, 0, 0], [1, 1, 1], false);
  const aff = makeAffan();
  aff.root.scale.setScalar(0.62);
  scene.add(aff.root);
  const set = (t, { open = 0, press = 0, floorN = 1, dir = 0 } = {}) => {
    doors.forEach(({ d, s }) => (d.position.x = DOOR_X + s * (DW / 4 + open * DW * 0.48)));
    lit.emissiveIntensity = 1.6 * press;
    lit.color.setHex(press > 0.3 ? 0xffe0a0 : 0xffffff);
    btnGlow.material.opacity = 0.9 * press;
    disp.set(floorN, dir);
  };
  set(0);
  return { scene, aff, set, btn: () => BTN.clone().add(V(0, 0.08, 0.05)) };
}

// ------------------------------------------------------------- shaft
export const FLOOR_H = 3.2, WHEEL = V(0, 14.8, 0), WR = 1.0;
export const CAR_X = -WR, CW_X = WR;
const CAR_W = 2.0, CAR_H = 2.6, CAR_D = 1.6, CW_H = 1.7;
const LEN = 13.08; // the two cable runs together: wheel to car hitch + wheel to counterweight top
export const carTopAt = (floorK) => floorK * FLOOR_H + 0.32 + CAR_H + 0.3;
export function buildShaft() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x8fd0ff, 0xfff1dc, -0.3, 0.7);
  scene.add(sky);
  lights(scene, { hemi: 1.45, keyI: 1.6, shadow: 12 });
  const R = rng(1340);
  // ground and the building walls either side
  add(scene, new THREE.CylinderGeometry(30, 30, 0.4, 48), std(0x8ad86a, 0.95), [0, -0.2, 0], [0, 0, 0], [1, 1, 1], false);
  const concrete = std(0xe9e4da, 0.9);
  const wallCol = [0xffd9a8, 0xbfe3f0];
  const sides = [];
  for (const s of [-1, 1]) {
    const x0 = s > 0 ? 1.85 : -2.45;
    const g = new THREE.Group();
    g.position.set(x0 + s * 1.6, 0, 0);
    scene.add(g);
    sides.push(g);
    for (let f = 0; f < 4; f++) {
      add(g, new THREE.BoxGeometry(3.2, FLOOR_H - 0.25, 2.4), std(wallCol[(f + (s > 0 ? 1 : 0)) % 2], 0.85), [0, f * FLOOR_H + (FLOOR_H - 0.25) / 2 + 0.25, -0.2], [0, 0, 0], [1, 1, 1], false);
      add(g, new THREE.BoxGeometry(3.3, 0.25, 2.5), concrete, [0, f * FLOOR_H + 0.125, -0.2], [0, 0, 0], [1, 1, 1], false);
      // a window on each floor
      add(g, new THREE.BoxGeometry(1.3, 1.1, 0.05), std(0x9fdcff, 0.15, { emissive: 0x2a5a8a, emissiveIntensity: 0.3 }), [s * 0.3, f * FLOOR_H + 1.8, 1.01], [0, 0, 0], [1, 1, 1], false);
      add(g, new THREE.BoxGeometry(1.42, 1.22, 0.04), std(0xffffff, 0.6), [s * 0.3, f * FLOOR_H + 1.8, 0.99], [0, 0, 0], [1, 1, 1], false);
    }
    add(g, new THREE.BoxGeometry(3.4, 0.3, 2.6), concrete, [0, 4 * FLOOR_H + 0.15, -0.2], [0, 0, 0], [1, 1, 1], false);
  }
  // shaft back wall with floor numbers
  add(scene, new THREE.BoxGeometry(4.3, 16.6, 0.2), std(0xd8d4cc, 0.9), [-0.3, 8.3, -1.1], [0, 0, 0], [1, 1, 1], false);
  for (let f = 0; f < 4; f++) {
    const tex = canvasTex(128, 128, (g, w, h) => {
      g.fillStyle = '#2f7bff';
      g.beginPath();
      g.arc(64, 64, 60, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.font = 'bold 84px sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(String(f + 1), 64, 70);
    });
    add(scene, new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshBasicMaterial({ map: tex, transparent: true }), [1.55, f * FLOOR_H + 2.2, -0.99], [0, 0, 0], [1, 1, 1], false);
    add(scene, new THREE.BoxGeometry(4.3, 0.12, 0.35), concrete, [-0.3, f * FLOOR_H + 0.06, -0.85], [0, 0, 0], [1, 1, 1], false);
  }
  // machine room at the top
  add(scene, new THREE.BoxGeometry(4.6, 0.3, 0.9), concrete, [-0.3, 13.55, -0.85], [0, 0, 0], [1, 1, 1], false);
  add(scene, new THREE.BoxGeometry(4.8, 0.25, 2.6), std(0x6a7a8a, 0.7), [-0.3, 16.75, -0.2], [0, 0, 0], [1, 1, 1], false);
  for (const x of [-2.6, 2.0]) add(scene, new THREE.BoxGeometry(0.2, 3.9, 2.4), std(0xd8d4cc, 0.9), [x, 14.85, -0.2], [0, 0, 0], [1, 1, 1], false);
  for (const s of [-1, 1]) add(scene, new THREE.BoxGeometry(3.4, 4.2, 2.6), std(0xe8d0f0, 0.85), [s > 0 ? 3.65 : -4.25, 14.9, -0.25], [0, 0, 0], [1, 1, 1], false);
  // guide rails: two for the car, two for the counterweight
  const railM = std(0x8a929e, 0.35, { metalness: 0.7 });
  // T-rails: a thin blade facing the car (gripped by the brake) on a wide flange
  const rail = (x, side) => {
    add(scene, new THREE.BoxGeometry(0.18, 13.4, 0.05), railM, [x, 6.7, 0], [0, 0, 0], [1, 1, 1], false);
    add(scene, new THREE.BoxGeometry(0.04, 13.4, 0.26), railM, [x + side * 0.1, 6.7, 0], [0, 0, 0], [1, 1, 1], false);
  };
  rail(CAR_X - CAR_W / 2 - 0.12, -1);
  rail(CAR_X + CAR_W / 2 + 0.12, 1);
  rail(CW_X - 0.52, -1);
  rail(CW_X + 0.52, 1);
  // the wheel (sheave) with coloured spokes so the turning shows
  const wheel = new THREE.Group();
  wheel.position.copy(WHEEL);
  scene.add(wheel);
  add(wheel, new THREE.TorusGeometry(WR, 0.11, 12, 48), std(0xe8402a, 0.45), [0, 0, 0]);
  add(wheel, new THREE.CylinderGeometry(WR - 0.05, WR - 0.05, 0.16, 40), std(0xff6a4a, 0.5), [0, 0, 0], [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 6; i++) add(wheel, new THREE.BoxGeometry(0.16, WR * 1.7, 0.2), std(i % 2 ? 0xffcf33 : 0xffffff, 0.5), [0, 0, 0.02], [0, 0, (i / 6) * Math.PI]);
  add(wheel, new THREE.CylinderGeometry(0.2, 0.2, 0.3, 20), std(0x3a3f4a, 0.4), [0, 0, 0.05], [Math.PI / 2, 0, 0]);
  // motor behind the wheel on the same axle, on a stand
  const motor = new THREE.Group();
  motor.position.set(WHEEL.x, WHEEL.y, -0.55);
  scene.add(motor);
  add(motor, new THREE.CylinderGeometry(0.75, 0.75, 0.7, 32), std(0x2fbf5f, 0.45), [0, 0, 0], [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 8; i++) add(motor, new THREE.BoxGeometry(0.06, 0.06, 0.72), std(0x1f9a4a, 0.5), [Math.cos((i / 8) * Math.PI * 2) * 0.76, Math.sin((i / 8) * Math.PI * 2) * 0.76, 0]);
  add(motor, new THREE.CylinderGeometry(0.1, 0.1, 0.5, 12), steel(), [0, 0, 0.45], [Math.PI / 2, 0, 0]);
  add(scene, new THREE.BoxGeometry(1.0, WHEEL.y - 13.7, 0.6), std(0x3a3f4a, 0.6), [WHEEL.x, (WHEEL.y + 13.7) / 2 - 0.3, -0.75], [0, 0, 0], [1, 1, 1], false);
  const motorFan = new THREE.Group();
  motorFan.position.set(0, 0, 0.36);
  motor.add(motorFan);
  for (let i = 0; i < 3; i++) add(motorFan, new THREE.BoxGeometry(0.12, 1.1, 0.02), std(0xffffff, 0.5), [0, 0, 0], [0, 0, (i / 3) * Math.PI]);
  const motorGlow = glow(0x6aff8a, 2.4, 0);
  motorGlow.position.set(WHEEL.x, WHEEL.y, -0.2);
  scene.add(motorGlow);
  // three steel cables: over the top of the wheel (static), and two runs
  const cableM = std(0x4a525e, 0.3, { metalness: 0.8, emissive: 0xffd040, emissiveIntensity: 0 });
  const zs = [-0.07, 0, 0.07];
  zs.forEach((z) => add(wheel.parent, new THREE.TorusGeometry(WR + 0.02, 0.025, 6, 32, Math.PI), cableM, [WHEEL.x, WHEEL.y, z], [0, 0, 0], [1, 1, 1], false));
  const runs = [CAR_X, CW_X].map((x) => zs.map((z) => {
    const geo = new THREE.CylinderGeometry(0.025, 0.025, 1, 6);
    geo.translate(0, -0.5, 0);
    return add(scene, geo, cableM, [x, WHEEL.y, z], [0, 0, 0], [1, 1, 1], false);
  }));
  // the lift car (frame, roof beam, inside with Affan)
  const car = new THREE.Group();
  scene.add(car);
  const carM = std(0xffcf33, 0.5);
  carInside(car, CAR_W, CAR_H, CAR_D, { wallCol: 0xfff0d0 });
  for (const s of [-1, 1]) add(car, new THREE.BoxGeometry(0.1, CAR_H + 0.3, 0.14), carM, [s * (CAR_W / 2 + 0.05), CAR_H / 2, CAR_D / 2 - 0.05]);
  add(car, new THREE.BoxGeometry(CAR_W + 0.2, 0.16, 0.3), carM, [0, CAR_H + 0.15, 0]);
  add(car, new THREE.BoxGeometry(CAR_W + 0.2, 0.18, CAR_D + 0.1), carM, [0, -0.09, 0]);
  add(car, new THREE.CylinderGeometry(0.09, 0.09, 0.2, 12), steel(), [0, CAR_H + 0.3, 0]);
  // a little Affan riding inside
  const rider = makeAffan();
  rider.root.scale.setScalar(0.62);
  rider.root.position.set(0.15, 0.08, 0.1);
  car.add(rider.root);
  // guide shoes and the safety brake on the car's left side
  for (const y of [0.1, CAR_H]) for (const s of [-1, 1]) add(car, new THREE.BoxGeometry(0.14, 0.2, 0.3), std(0x3a3f4a, 0.5), [s * (CAR_W / 2 + 0.1), y, 0]);
  const brake = new THREE.Group();
  brake.position.set(-(CAR_W / 2 + 0.12), -0.6, 0);
  add(car, new THREE.BoxGeometry(0.12, 0.5, 0.12), std(0x3a3f4a, 0.5), [-(CAR_W / 2 - 0.05), -0.38, 0.22]);
  add(car, new THREE.BoxGeometry(0.12, 0.5, 0.12), std(0x3a3f4a, 0.5), [-(CAR_W / 2 - 0.05), -0.38, -0.22]);
  car.add(brake);
  add(brake, new THREE.BoxGeometry(0.22, 0.3, 0.62), std(0x3a3f4a, 0.5), [0.24, 0.0, 0]);
  const jawM = std(0xff3a2a, 0.45, { emissive: 0x5a0a00, emissiveIntensity: 0.3 });
  const jaws = [-1, 1].map((s) => {
    const j = new THREE.Group();
    brake.add(j);
    add(j, new THREE.BoxGeometry(0.22, 0.36, 0.09), jawM, [0, 0, 0]);
    add(j, new THREE.BoxGeometry(0.12, 0.1, 0.06), std(0x3a3f4a, 0.5), [0.14, 0, s * 0.04]);
    return { j, s };
  });
  const sparks = Array.from({ length: 10 }, () => {
    const g = glow(0xffd060, 0.25, 0);
    scene.add(g);
    return g;
  });
  // counterweight: a frame with stacked heavy blocks
  const cw = new THREE.Group();
  scene.add(cw);
  const cwFrame = std(0x5a6270, 0.5, { metalness: 0.4 });
  for (const s of [-1, 1]) add(cw, new THREE.BoxGeometry(0.08, CW_H, 0.4), cwFrame, [s * 0.36, -CW_H / 2, 0]);
  add(cw, new THREE.BoxGeometry(0.8, 0.1, 0.42), cwFrame, [0, -0.05, 0]);
  add(cw, new THREE.BoxGeometry(0.8, 0.1, 0.42), cwFrame, [0, -CW_H + 0.05, 0]);
  for (let i = 0; i < 7; i++) add(cw, new THREE.BoxGeometry(0.62, 0.2, 0.34), std(i % 2 ? 0x8a929e : 0x9aa2ae, 0.6), [0, -0.2 - i * 0.215, 0]);
  add(cw, new THREE.CylinderGeometry(0.07, 0.07, 0.2, 12), steel(), [0, 0.08, 0]);
  const cwGlow = glow(0xc39bff, 1.4, 0);
  scene.add(cwGlow);
  const set = (t, { carTop = carTopAt(1), cableGlow = 0, motorK = 0, wheelA = 0, clamp: cl = 0, sparkK = 0, cwK = 0, riderPose = {}, hideLeft = false } = {}) => {
    sides[0].visible = !hideLeft;
    car.position.set(CAR_X, carTop - CAR_H - 0.3, 0);
    const cwTop = WHEEL.y * 2 - LEN - carTop;
    cw.position.set(CW_X, cwTop, 0);
    const lenCar = WHEEL.y - carTop - 0.4, lenCw = WHEEL.y - cwTop - 0.18;
    runs[0].forEach((m) => { m.scale.y = Math.max(0.01, lenCar); });
    runs[1].forEach((m) => { m.scale.y = Math.max(0.01, lenCw); });
    cableM.emissiveIntensity = 0.45 * cableGlow;
    wheel.rotation.z = wheelA;
    motorFan.rotation.z = wheelA * 2;
    motorGlow.material.opacity = 0.55 * motorK;
    cwGlow.position.set(CW_X, cwTop - CW_H / 2, 0.3);
    cwGlow.material.opacity = 0.3 * cwK;
    jaws.forEach(({ j, s }) => (j.position.z = s * lerp(0.2, 0.067, cl)));
    sparks.forEach((g, i) => {
      const u = (t * 2.5 + i / sparks.length) % 1;
      const a = i * 2.4;
      g.position.copy(car.position).add(V(-(CAR_W / 2 + 0.12) + Math.cos(a) * u * 0.5, -0.6 + u * 0.35 * Math.sin(a * 1.3), 0.12 + Math.sin(a) * u * 0.35));
      g.material.opacity = sparkK * (1 - u);
    });
    rider.root.updateMatrixWorld(true);
    rider.pose({ yaw: 0.25, smile: 1, brow: 0.4, blink: 0, ...riderPose });
  };
  set(0);
  return {
    scene, sky, car, cw, wheel, rider, set,
    carAt: () => car.position.clone().add(V(0, CAR_H / 2, 0)),
    cwAt: () => cw.position.clone().add(V(0, -CW_H / 2, 0)),
    brakeAt: () => brake.getWorldPosition(V()),
    railAt: (y) => V(CAR_X - CAR_W / 2 - 0.12, y, 0),
  };
}
