// Episode 077 sets:
//  - the living room in the evening (Episode 074 lighting) with a wall switch,
//    a ceiling lamp that lights the room, a wall socket, and Affan;
//  - the power journey: a power station, pylons and long wires carrying
//    glowing electricity to a little house;
//  - the circuit board: a big wire loop from the wall, through a switch, to a
//    bulb; electricity dots flow only when the switch is closed;
//  - the LED close-up: a see-through LED bulb with its small glowing chip;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng, clamp } from '../../shared/core.js';
import { add, glow, makeHouse, makeTree } from '../../shared/props.js';
import { std, gradientSky, makeStage, canvasTex } from '../../shared/epkit.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';
import { buildRoom as buildEveningRoom } from '../_lib/sets-074-menguap.js';

export const A_SW = new THREE.Vector3(1.4, 0, -2.9);
export const SWITCH_AT = new THREE.Vector3(2.4, 2.6, -4.12);
export const SOCKET_AT = new THREE.Vector3(3.8, 0.8, -4.12);

// glowing dots that run along a curve; set(t, on 0..1, speed)
export function makeFlow(scene, curve, n = 24, color = 0xfff26a, size = 0.5) {
  const dots = Array.from({ length: n }, () => {
    const s = glow(color, size, 0.95);
    scene.add(s);
    return s;
  });
  return (t, on, speed = 0.12, t0 = 0) => {
    dots.forEach((d, i) => {
      d.visible = on > 0.01;
      if (!d.visible) return;
      const u = (((t - t0) * speed + i / n) % 1 + 1) % 1;
      d.position.copy(curve.getPoint(u));
      d.material.opacity = 0.95 * on;
    });
  };
}

function makeBulb(scale = 1) {
  const g = new THREE.Group();
  const glass = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1, transparent: true, opacity: 0.45, emissive: 0xfff2b0, emissiveIntensity: 0 });
  add(g, new THREE.SphereGeometry(0.5, 32, 24), glass, [0, 0, 0], [0, 0, 0], [1, 1.1, 1], false);
  add(g, new THREE.CylinderGeometry(0.24, 0.26, 0.45, 20), std(0xc0c4cc, 0.3, { metalness: 0.6 }), [0, 0.62, 0]);
  const halo = glow(0xffe8a0, 3, 0);
  g.add(halo);
  g.scale.setScalar(scale);
  g.userData.set = (k) => {
    glass.emissiveIntensity = 2.2 * k;
    glass.opacity = 0.45 + 0.5 * k;
    halo.material.opacity = 0.9 * k;
  };
  return g;
}

// ----------------------------------------------------------- living room
export function buildRoom() {
  const w = buildEveningRoom();
  const s = w.scene;
  // wall switch
  const sw = new THREE.Group();
  sw.position.copy(SWITCH_AT);
  s.add(sw);
  add(sw, new RoundedBoxGeometry(0.5, 0.7, 0.06, 2, 0.03), std(0xffffff, 0.4), [0, 0, 0]);
  const rocker = add(sw, new RoundedBoxGeometry(0.22, 0.34, 0.08, 2, 0.03), std(0xeef0f4, 0.3), [0, 0, 0.06]);
  // wall socket
  const so = new THREE.Group();
  so.position.copy(SOCKET_AT);
  s.add(so);
  add(so, new RoundedBoxGeometry(0.6, 0.6, 0.06, 2, 0.03), std(0xffffff, 0.4), [0, 0, 0]);
  for (const [x, y] of [[-0.1, 0.08], [0.1, 0.08], [0, -0.1]]) add(so, new THREE.BoxGeometry(0.05, 0.12, 0.02), std(0x222228, 0.5), [x, y, 0.04]);
  // ceiling lamp
  const lamp = makeBulb(0.8);
  lamp.position.set(0.6, 6.2, -1.2);
  s.add(lamp);
  add(s, new THREE.CylinderGeometry(0.02, 0.02, 2.0, 6), std(0x333338, 0.5), [0.6, 7.6, -1.2]);
  add(s, new THREE.ConeGeometry(0.9, 0.6, 24, 1, true), std(0xffe0a8, 0.6, { side: THREE.DoubleSide }), [0.6, 6.9, -1.2]);
  const bulbLight = new THREE.PointLight(0xffe0a0, 0, 18, 1.2);
  bulbLight.position.set(0.6, 6.0, -1.2);
  s.add(bulbLight);
  const base = { key: w.key.intensity, bg: s.background.clone() };
  // on: lamp brightness 0..1; press: switch rocker 0 (up/off) .. 1 (down/on)
  function set(on, press) {
    lamp.userData.set(on);
    bulbLight.intensity = 40 * on;
    w.key.intensity = base.key * (0.35 + 0.65 * on);
    s.background.copy(base.bg).multiplyScalar(0.55 + 0.45 * on);
    rocker.rotation.x = 0.35 - 0.7 * press;
  }
  set(0, 0);
  return { ...w, set, lamp, sw, so };
}

// ---------------------------------------------------------- power journey
export const STATION = new THREE.Vector3(-14, 0, -4), HOUSE = new THREE.Vector3(14, 0, -2);
function makePylon() {
  const g = new THREE.Group();
  const steel = std(0x8a92a4, 0.4, { metalness: 0.5 });
  for (const [x, z] of [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]]) add(g, new THREE.CylinderGeometry(0.06, 0.08, 9.2, 6), steel, [x * 0.55, 4.5, z * 0.55], [z * 0.06, 0, -x * 0.06]);
  for (let i = 0; i < 6; i++) add(g, new THREE.BoxGeometry(1.0 - i * 0.07, 0.06, 0.06), steel, [0, 1.2 + i * 1.4, 0.32], [0, 0, i % 2 ? 0.6 : -0.6]);
  for (const y of [7.6, 8.6]) add(g, new THREE.BoxGeometry(3.4, 0.14, 0.14), steel, [0, y, 0]);
  return g;
}
export function buildJourney() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x5fa8f0, 0xffe8c8, -0.2, 0.6, 300);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xfff6e0, 0x6a8a5a, 1.4));
  const key = new THREE.DirectionalLight(0xfff0d8, 2.3);
  key.position.set(-10, 18, 14);
  scene.add(key);
  add(scene, new THREE.PlaneGeometry(300, 300), std(0x8fc46a, 0.95), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  const R = rng(77);
  for (let i = 0; i < 20; i++) {
    const tr = makeTree(R, { scale: 0.8 + R() * 0.5 });
    tr.position.set(-24 + R() * 48, 0, -10 - R() * 12);
    scene.add(tr);
  }
  // power station
  const st = new THREE.Group();
  st.position.copy(STATION);
  scene.add(st);
  add(st, new RoundedBoxGeometry(6, 4, 4, 2, 0.1), std(0xdfe4ef, 0.6), [0, 2, 0]);
  add(st, new RoundedBoxGeometry(6.2, 0.4, 4.2, 2, 0.1), std(0x3fa2ff, 0.5), [0, 4.1, 0]);
  for (const x of [-4.6, 4.2]) {
    const pts = [];
    for (let i = 0; i <= 10; i++) {
      const u = i / 10;
      pts.push(new THREE.Vector2(1.6 - 0.7 * Math.sin(u * Math.PI * 0.8), u * 6));
    }
    add(st, new THREE.LatheGeometry(pts, 28), std(0xc8ccd6, 0.7), [x, 0, -0.5]);
  }
  const signT = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#ffcf33';
    g.beginPath();
    g.arc(w / 2, h / 2, 120, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#17256b';
    g.beginPath();
    g.moveTo(140, 30);
    g.lineTo(80, 140);
    g.lineTo(125, 140);
    g.lineTo(105, 230);
    g.lineTo(180, 110);
    g.lineTo(135, 110);
    g.closePath();
    g.fill();
  });
  add(st, new THREE.CircleGeometry(1.0, 32), new THREE.MeshBasicMaterial({ map: signT }), [0, 2.2, 2.02], [0, 0, 0], [1, 1, 1], false);
  // pylons and sagging wires
  const xs = [-9, -3, 3, 9];
  xs.forEach((x) => {
    const p = makePylon();
    p.position.set(x, 0, -1);
    scene.add(p);
  });
  const wirePts = [new THREE.Vector3(STATION.x + 3, 3.6, STATION.z + 1)];
  xs.forEach((x, i) => {
    if (i) wirePts.push(new THREE.Vector3(x - 3, 6.8, -1));
    wirePts.push(new THREE.Vector3(x - 1.6, 8.6, -1));
  });
  wirePts.push(new THREE.Vector3(xs[3] + 3, 6.4, -1.5));
  wirePts.push(new THREE.Vector3(HOUSE.x - 1.2, 3.4, HOUSE.z));
  const curve = new THREE.CatmullRomCurve3(wirePts);
  add(scene, new THREE.TubeGeometry(curve, 300, 0.05, 6, false), std(0x222228, 0.5), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const flow = makeFlow(scene, curve, 40, 0xfff26a, 0.7);
  const house = makeHouse(R, { scale: 1.5 });
  house.position.copy(HOUSE);
  house.rotation.y = -0.4;
  scene.add(house);
  const win = glow(0xffd88a, 3, 0);
  win.position.set(HOUSE.x, 1.5, HOUSE.z + 1.6);
  scene.add(win);
  return { scene, sky, curve, flow, win };
}

// ------------------------------------------------------------ circuit board
export const SW_AT = new THREE.Vector3(-2.2, 4.5, 0), BULB_AT = new THREE.Vector3(2.2, 7.4, 0);
export function buildCircuit() {
  const st = makeStage({ top: 0x2a3a6a, bot: 0x101830, floor: null });
  const s = st.scene;
  const R = rng(771);
  for (let i = 0; i < 26; i++) {
    const b = glow([0x8fb8ff, 0xfff2a0, 0xffffff][i % 3], 0.4 + R() * 1.2, 0.3);
    b.position.set((R() - 0.5) * 18, -3 + R() * 16, -8 - R() * 6);
    s.add(b);
  }
  // the "wall" (power in) on the left: a plug box
  add(s, new RoundedBoxGeometry(1.6, 2.2, 0.6, 2, 0.1), std(0xdfe4ef, 0.4), [-3.6, 1.2, 0]);
  add(s, new THREE.CircleGeometry(0.45, 24), new THREE.MeshBasicMaterial({ color: 0xffcf33 }), [-3.6, 1.4, 0.31], [0, 0, 0], [1, 1, 1], false);
  // the wire loop
  const pts = [
    new THREE.Vector3(-3.6, 2.3, 0), new THREE.Vector3(-3.6, 4.5, 0), new THREE.Vector3(SW_AT.x - 0.9, SW_AT.y, 0),
    new THREE.Vector3(SW_AT.x + 0.9, SW_AT.y, 0), new THREE.Vector3(1.0, 4.5, 0), new THREE.Vector3(BULB_AT.x, 5.5, 0),
    new THREE.Vector3(BULB_AT.x, BULB_AT.y - 1.0, 0), new THREE.Vector3(BULB_AT.x + 1.6, BULB_AT.y - 0.5, 0), new THREE.Vector3(3.8, 3.0, 0),
    new THREE.Vector3(3.8, 0.4, 0), new THREE.Vector3(0, 0.4, 0), new THREE.Vector3(-2.8, 0.4, 0), new THREE.Vector3(-3.3, 0.8, 0),
  ];
  const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.2);
  const wireM = std(0xff6a3a, 0.5, { emissive: 0x401008, emissiveIntensity: 0.3 });
  add(s, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.slice(0, 3), false, 'catmullrom', 0.2), 60, 0.09, 8, false), wireM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  add(s, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.slice(3), false, 'catmullrom', 0.2), 260, 0.09, 8, false), wireM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // the switch: a lever that bridges a gap
  const sw = new THREE.Group();
  sw.position.copy(SW_AT);
  s.add(sw);
  add(sw, new RoundedBoxGeometry(2.6, 0.4, 1.0, 2, 0.1), std(0x30384a, 0.5), [0, -0.35, 0]);
  for (const x of [-0.9, 0.9]) add(sw, new THREE.CylinderGeometry(0.14, 0.14, 0.3, 16), std(0xffcf33, 0.3, { metalness: 0.5 }), [x, -0.05, 0]);
  const lever = new THREE.Group();
  lever.position.set(-0.9, 0.05, 0);
  sw.add(lever);
  add(lever, new RoundedBoxGeometry(1.9, 0.14, 0.24, 2, 0.05), std(0xdfe4ef, 0.3, { metalness: 0.6 }), [0.9, 0, 0]);
  add(lever, new THREE.SphereGeometry(0.16, 14, 10), std(0xff4d5e, 0.4), [1.8, 0.05, 0]);
  const bulb = makeBulb(1.5);
  bulb.position.copy(BULB_AT);
  bulb.rotation.z = Math.PI;
  s.add(bulb);
  const flow = makeFlow(s, curve, 46, 0xfff26a, 0.55);
  // closed 0..1 (lever down); on 0..1 (dots + bulb)
  function set(t, closed, on, t0 = 0) {
    lever.rotation.z = 0.7 * (1 - closed);
    bulb.userData.set(on);
    flow(t, on, 0.12, t0);
  }
  set(0, 0, 0);
  return { ...st, set, curve, bulb, sw };
}

// --------------------------------------------------------------- LED close-up
export function buildLed() {
  const st = makeStage({ top: 0x1a2350, bot: 0x0a0f24, floor: null });
  const s = st.scene;
  const R = rng(772);
  for (let i = 0; i < 30; i++) {
    const b = glow(0xffffff, 0.12 + R() * 0.2, 0.5);
    b.position.set((R() - 0.5) * 18, -3 + R() * 16, -8 - R() * 6);
    s.add(b);
  }
  const g = new THREE.Group();
  g.position.set(0, 4.2, 0);
  s.add(g);
  const glass = new THREE.MeshStandardMaterial({ color: 0xe8f4ff, roughness: 0.05, transparent: true, opacity: 0.25, depthWrite: false });
  add(g, new THREE.SphereGeometry(2.2, 48, 32), glass, [0, 0.8, 0], [0, 0, 0], [1, 1.05, 1], false);
  add(g, new THREE.CylinderGeometry(1.2, 1.4, 1.6, 32), std(0xf6f6fa, 0.5), [0, -1.6, 0]);
  add(g, new THREE.CylinderGeometry(0.9, 0.8, 1.2, 24), std(0xc0c4cc, 0.3, { metalness: 0.6 }), [0, -2.9, 0]);
  for (let i = 0; i < 4; i++) add(g, new THREE.TorusGeometry(0.88 - i * 0.02, 0.06, 6, 24), std(0xa0a4ac, 0.3, { metalness: 0.6 }), [0, -2.5 - i * 0.25, 0], [Math.PI / 2, 0, 0]);
  // the board and the small chip
  add(g, new THREE.CylinderGeometry(1.0, 1.0, 0.1, 32), std(0x2f8a5a, 0.5), [0, -0.7, 0]);
  const chip = add(g, new RoundedBoxGeometry(0.9, 0.3, 0.9, 2, 0.06), std(0xfff6d0, 0.3, { emissive: 0xffe8a0, emissiveIntensity: 0 }), [0, -0.45, 0]);
  const chipGlow = glow(0xfff2b0, 2.5, 0);
  chipGlow.position.set(0, 3.7, 0.2);
  s.add(chipGlow);
  // wires in (electricity) and light rays out
  const wire = new THREE.CatmullRomCurve3([new THREE.Vector3(0, -2, 0), new THREE.Vector3(0, 0.3, 0.5), new THREE.Vector3(0.3, 2.6, 0.5), new THREE.Vector3(0, 3.6, 0)]);
  const inFlow = makeFlow(s, wire, 10, 0xfff26a, 0.45);
  const rays = Array.from({ length: 14 }, (_, i) => {
    const sp = glow(0xfff2b0, 0.8, 0);
    sp.userData = { a: (i / 14) * Math.PI * 2, ph: i / 14 };
    s.add(sp);
    return sp;
  });
  function set(t, power, light) {
    inFlow(t, power, 0.5);
    chip.material.emissiveIntensity = 2.5 * light;
    chipGlow.material.opacity = 0.9 * light;
    glass.opacity = 0.25 + 0.4 * light;
    rays.forEach((r) => {
      const u = (t * 0.8 + r.userData.ph) % 1;
      r.visible = light > 0.05;
      r.position.set(Math.cos(r.userData.a) * (0.5 + u * 5), 3.8 + Math.sin(r.userData.a) * (0.5 + u * 5), 0.5);
      r.material.opacity = light * (1 - u);
    });
  }
  set(0, 0, 0);
  return { ...st, set };
}
void clamp;
