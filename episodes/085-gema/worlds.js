// Episode 085 sets:
//  - the cave: a long rocky cave lit by warm lanterns, stalactites and
//    stalagmites, glowing crystals; Affan near the front, the hard back wall
//    far away. Sound-wave rings travel from his mouth to the wall and bounce
//    back (yellow out, orange back), and a line of air dots jiggles as each
//    ring passes. setDark() dims the lanterns for the bat scene;
//  - a bat that flaps through the dark cave, clicking rings at a rock pillar;
//  - the near-wall stage: Affan a step away from a wall, the echo comes back
//    straight away;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { add, glow } from '../../shared/props.js';
import { std, makeStage } from '../../shared/epkit.js';
import { makeAffan } from '../../shared/affan.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const A_CV = V(0, 0, -4); // Affan in the cave, facing -z (the back wall)
export const WALL_Z = -19.4; // the back wall, straight ahead of Affan
export const PILLAR = V(2.5, 0, -12); // rock pillar the bat clicks at

// ------------------------------------------------------------ sound rings
// a pool of torus rings. set(t, waves): each wave {t0, from, to, n, gap,
// speed, r0, r1, back}
export function makeWaves(scene, n = 8) {
  const rings = Array.from({ length: n }, () => {
    const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.1, 8, 56), new THREE.MeshBasicMaterial({ color: 0xffd84a, transparent: true, opacity: 0, depthWrite: false, fog: false }));
    m.visible = false;
    scene.add(m);
    return m;
  });
  const OUT = new THREE.Color(0xffd84a), BACK = new THREE.Color(0xff8a3d);
  const dir = V(0, 0, 0), p = V(0, 0, 0);
  const set = (t, waves = []) => {
    let k = 0;
    rings.forEach((r) => (r.visible = false));
    const fronts = [];
    for (const w of waves) {
      dir.subVectors(w.to, w.from);
      const d = dir.length();
      dir.normalize();
      for (let i = 0; i < (w.n ?? 3) && k < rings.length; i++) {
        const u = (t - w.t0 - i * (w.gap ?? 0.18)) * (w.speed ?? 10);
        const end = w.back === false ? d : 2 * d;
        if (u < 0 || u > end) continue;
        const r = rings[k++];
        r.visible = true;
        const out = u < d;
        const s = out ? u : 2 * d - u;
        p.copy(w.from).addScaledVector(dir, s);
        r.position.copy(p);
        r.lookAt(p.clone().add(dir));
        const rad = (w.r0 ?? 0.3) + ((w.r1 ?? 2.0) - (w.r0 ?? 0.3)) * (u / (2 * d));
        r.scale.set(rad, rad, rad * 1.4);
        r.material.color.copy(out ? OUT : BACK);
        r.material.opacity = (out ? 0.95 : 0.85 - 0.35 * ((u - d) / d)) * (1 - 0.25 * i);
        fronts.push({ s, out, w });
      }
    }
    return fronts;
  };
  return { rings, set };
}

// ------------------------------------------------------------------ a bat
export function makeBat(color = 0x8a78b8) {
  const root = new THREE.Group();
  const fur = std(color, 0.7, { emissive: 0x2a2048, emissiveIntensity: 0.6 });
  const wingM = std(0x5a4a7a, 0.6, { side: THREE.DoubleSide, emissive: 0x1a1430, emissiveIntensity: 0.6 });
  add(root, new THREE.SphereGeometry(0.32, 20, 16), fur, [0, 0, 0], [0, 0, 0], [1, 1.15, 1]);
  add(root, new THREE.SphereGeometry(0.27, 20, 16), fur, [0, 0.38, 0.05]);
  for (const s of [-1, 1]) {
    add(root, new THREE.ConeGeometry(0.1, 0.26, 10), fur, [s * 0.15, 0.66, 0.02], [0, 0, -s * 0.25]);
    add(root, new THREE.SphereGeometry(0.075, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffffff }), [s * 0.1, 0.42, 0.26]);
    add(root, new THREE.SphereGeometry(0.04, 10, 8), new THREE.MeshBasicMaterial({ color: 0x111111 }), [s * 0.1, 0.42, 0.32]);
  }
  add(root, new THREE.SphereGeometry(0.05, 10, 8), std(0xff9ab0, 0.5), [0, 0.33, 0.3]);
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.15);
  shape.lineTo(0.55, 0.32);
  shape.lineTo(1.15, 0.12);
  shape.quadraticCurveTo(1.0, -0.12, 0.82, -0.18);
  shape.quadraticCurveTo(0.7, -0.02, 0.55, -0.22);
  shape.quadraticCurveTo(0.42, -0.04, 0.28, -0.24);
  shape.quadraticCurveTo(0.16, -0.06, 0, -0.2);
  shape.lineTo(0, 0.15);
  const geo = new THREE.ShapeGeometry(shape, 8);
  const wings = [-1, 1].map((s) => {
    const piv = new THREE.Group();
    piv.position.set(s * 0.22, 0.08, 0);
    root.add(piv);
    const w = new THREE.Mesh(geo, wingM);
    w.scale.set(s, 1, 1);
    w.rotation.x = -Math.PI / 2 + 0.2;
    piv.add(w);
    return { piv, s };
  });
  const flap = (t, k = 1) => {
    const a = Math.sin(t * 14) * 0.7 * k;
    wings.forEach(({ piv, s }) => (piv.rotation.z = s * a));
  };
  flap(0);
  return { root, flap };
}

// ------------------------------------------------------------------ the cave
export function buildCave() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1a120e);
  scene.fog = new THREE.Fog(0x2a1c16, 14, 46);
  const hemi = new THREE.HemisphereLight(0xffe2c0, 0x3a2a20, 1.0);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff0dc, 1.2);
  key.position.set(4, 6, 12);
  scene.add(key);
  const R = rng(85);
  // rocky shell: a stretched half-ellipsoid seen from inside
  const shellGeo = new THREE.SphereGeometry(1, 56, 28, 0, Math.PI * 2, 0, Math.PI / 2);
  const pos = shellGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const j = 1 + (y > 0.02 ? (R() - 0.5) * 0.07 : 0);
    pos.setXYZ(i, pos.getX(i) * j, y * j, pos.getZ(i) * j);
  }
  shellGeo.computeVertexNormals();
  const rock = std(0x8a6a52, 0.95, { flatShading: true, side: THREE.BackSide });
  add(scene, shellGeo, rock, [0, 0, -2], [0, 0, 0], [9.5, 8, 17.5], false);
  add(scene, new THREE.CircleGeometry(1, 48), std(0x7a5a44, 0.95), [0, 0.001, -2], [-Math.PI / 2, 0, 0], [9.5, 17.5, 1], false);
  // stalactites and stalagmites
  const tipM = std(0x9a7a5e, 0.9, { flatShading: true });
  const tips = new THREE.Group();
  scene.add(tips);
  const ceilY = (x, z) => 8 * Math.sqrt(Math.max(0, 1 - (x / 9.5) ** 2 - ((z + 2) / 17.5) ** 2));
  for (let i = 0; i < 38; i++) {
    const x = (R() - 0.5) * 14, z = -17 + R() * 26;
    const y = ceilY(x, z);
    if (y < 2.5) continue;
    const h = 0.8 + R() * 1.8;
    add(tips, new THREE.ConeGeometry(0.18 + R() * 0.22, h, 7), tipM, [x, y - h / 2 + 0.2, z], [Math.PI, 0, 0]);
  }
  for (let i = 0; i < 26; i++) {
    const s = R() < 0.5 ? -1 : 1;
    const x = s * (2.8 + R() * 4.5), z = -16 + R() * 22;
    const h = 0.5 + R() * 1.4;
    add(scene, new THREE.ConeGeometry(0.2 + R() * 0.25, h, 7), tipM, [x, h / 2, z]);
    add(scene, new THREE.IcosahedronGeometry(0.4 + R() * 0.6, 0), tipM, [x + (R() - 0.5), 0.2, z + (R() - 0.5)], [R(), R(), R()]);
  }
  // pillar the bat clicks at
  add(scene, new THREE.CylinderGeometry(0.6, 0.95, 8, 9), tipM, [PILLAR.x, 4, PILLAR.z]);
  // glowing crystals
  const crystals = [];
  const crysCols = [0x7ac8ff, 0xb98aff, 0x6fe8d0];
  for (let i = 0; i < 12; i++) {
    const s = i % 2 ? -1 : 1;
    const x = s * (4.2 + R() * 3.5), z = -15 + R() * 20;
    const c = crysCols[i % 3];
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    scene.add(g);
    for (let k = 0; k < 3; k++) add(g, new THREE.OctahedronGeometry(0.25 + R() * 0.2, 0), std(c, 0.2, { emissive: c, emissiveIntensity: 0.8 }), [(R() - 0.5) * 0.5, 0.3 + R() * 0.3, (R() - 0.5) * 0.5], [R(), R(), R()], [0.6, 1.6, 0.6]);
    const gl = glow(c, 1.6, 0.35);
    gl.position.set(x, 0.6, z);
    scene.add(gl);
    crystals.push(gl);
  }
  // lanterns near Affan
  const lamps = [];
  for (const [x, z] of [[-2.6, -2.5], [2.8, -5.5], [-3.2, -10], [3.0, -15]]) {
    add(scene, new THREE.CylinderGeometry(0.05, 0.05, 1.4, 8), std(0x4a3a2a, 0.7), [x, 0.7, z]);
    add(scene, new THREE.SphereGeometry(0.2, 14, 10), std(0xffd890, 0.3, { emissive: 0xffb84a, emissiveIntensity: 1.2 }), [x, 1.5, z]);
    const pl = new THREE.PointLight(0xffc070, 14, 11, 1.6);
    pl.position.set(x, 1.7, z);
    scene.add(pl);
    const gl = glow(0xffc070, 1.8, 0.5);
    gl.position.set(x, 1.5, z);
    scene.add(gl);
    lamps.push({ pl, gl });
  }
  // air dots along Affan's line of sight
  const airM = new THREE.MeshBasicMaterial({ color: 0x9fdcff, transparent: true, opacity: 0.9, fog: false });
  const air = Array.from({ length: 26 }, (_, i) => {
    const m = add(scene, new THREE.SphereGeometry(0.09, 10, 8), airM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { s: 0.9 + i * 0.55, y: 2.3 + 0.35 * Math.sin(i * 2.1), x: 0.35 * Math.cos(i * 1.7) };
    m.visible = false;
    return m;
  });
  const waves = makeWaves(scene, 10);
  const bat = makeBat();
  bat.root.visible = false;
  scene.add(bat.root);
  const batLight = new THREE.PointLight(0x9ab8ff, 0, 9, 1.4);
  scene.add(batLight);
  const aff = makeAffan();
  scene.add(aff.root);
  const setDark = (k) => {
    hemi.intensity = 1.0 - 0.75 * k;
    key.intensity = 1.2 * (1 - 0.85 * k);
    lamps.forEach(({ pl, gl }) => {
      pl.intensity = 14 * (1 - 0.9 * k);
      gl.material.opacity = 0.5 * (1 - 0.9 * k);
    });
    scene.fog.color.setHex(k > 0.5 ? 0x0e0a14 : 0x2a1c16);
    batLight.intensity = 22 * k;
  };
  // air dots: visible, pushed forward as rings pass
  const setAir = (on, fronts = [], from = A_CV.clone().add(V(0, 2.3, -0.6))) => {
    air.forEach((m) => {
      m.visible = on;
      if (!on) return;
      const u = m.userData;
      let push = 0;
      for (const f of fronts) push += 0.35 * Math.exp(-((f.s - u.s) ** 2) / 0.25) * (f.out ? 1 : -1);
      m.position.set(from.x + u.x, u.y, from.z - u.s - push);
    });
  };
  setDark(0);
  return { scene, tips, aff, waves, bat, batLight, crystals, setDark, setAir };
}

// ------------------------------------------------------------ the near wall
export function buildNearWall() {
  const st = makeStage({ top: 0xffe6c8, bot: 0xfff6ea, floor: 0xe8d2b0, radius: 7 });
  const wall = add(st.scene, new THREE.BoxGeometry(5.5, 5, 0.5), std(0xc97a52, 0.8), [-2.4, 2.5, 0], [0, Math.PI / 2, 0]);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) add(st.scene, new THREE.BoxGeometry(0.04, 0.5, 1.2), std(0xb0623e, 0.8), [-2.12, 0.6 + i * 1.0, -1.8 + j * 1.2 + (i % 2) * 0.6], [0, 0, 0], [1, 1, 1], false);
  const waves = makeWaves(st.scene, 8);
  const aff = makeAffan();
  aff.root.position.set(-0.6, 0, 0);
  st.scene.add(aff.root);
  return { ...st, wall, waves, aff };
}
