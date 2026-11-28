// Episode 086 sets:
//  - a riverside at night: a boardwalk where Affan stands, a dark river,
//    berembang (mangrove) trees on both banks full of blinking fireflies,
//    the moon and stars;
//  - the firefly close-up: a big firefly on a leaf with a glowing lantern at
//    the end of its body, and the chemistry dots (special chemical + oxygen);
//  - two fireflies "talking" with flashes;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { makeAffan } from '../../shared/affan.js';
import { add, glow, glowTex, makeTree } from '../../shared/props.js';
import { std, gradientSky } from '../../shared/epkit.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const A_RV = V(0.6, 0.35, 3.2);

// ----------------------------------------------------------------- firefly
// Head towards +x, ~2.4 units long. glow(k) lights the lantern.
export function makeFirefly() {
  const root = new THREE.Group();
  const g = new THREE.Group();
  root.add(g);
  const dark = std(0x2a2026, 0.5);
  add(g, new THREE.SphereGeometry(0.18, 18, 12), dark, [0.95, 0, 0]);
  for (const s of [-1, 1]) {
    add(g, new THREE.SphereGeometry(0.07, 12, 8), std(0x101010, 0.2), [1.05, 0.06, s * 0.12], [0, 0, 0], [1, 1, 1], false);
    add(g, new THREE.SphereGeometry(0.025, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), [1.11, 0.09, s * 0.15], [0, 0, 0], [1, 1, 1], false);
    const c = new THREE.CatmullRomCurve3([V(1.05, 0.12, s * 0.06), V(1.35, 0.45, s * 0.2), V(1.6, 0.6, s * 0.32)]);
    add(g, new THREE.TubeGeometry(c, 12, 0.02, 6), dark, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  }
  // pronotum shield (orange with a red spot)
  add(g, new THREE.SphereGeometry(0.34, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), std(0xff9a3a, 0.5), [0.72, 0.02, 0], [0, 0, -0.5], [1.0, 0.55, 1.0]);
  add(g, new THREE.SphereGeometry(0.1, 12, 8), std(0xd8402a, 0.5), [0.76, 0.18, 0], [0, 0, 0], [1, 0.4, 1], false);
  // elytra
  for (const s of [-1, 1]) add(g, new THREE.CapsuleGeometry(0.17, 0.75, 6, 14), std(0x5a4636, 0.45), [0.27, 0.14, s * 0.15], [0, 0, Math.PI / 2 + 0.05], [1, 1, 0.8]);
  // abdomen segments; the last two are the lantern
  const lantern = std(0xf4ffb0, 0.4, { emissive: 0xd8ff5a, emissiveIntensity: 0 });
  for (let i = 0; i < 5; i++) {
    const x = 0.35 - i * 0.26;
    add(g, new THREE.SphereGeometry(0.22 - i * 0.012, 16, 10), i >= 3 ? lantern : std(0x4a3a2a, 0.6), [x, -0.06, 0], [0, 0, 0], [0.6, 0.75, 1]);
  }
  const halo = glow(0xd8ff5a, 2.4, 0);
  halo.position.set(-0.6, -0.06, 0);
  g.add(halo);
  // legs
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) {
    const c = new THREE.CatmullRomCurve3([V(0.6 - i * 0.25, -0.12, s * 0.12), V(0.65 - i * 0.3, -0.25, s * 0.35), V(0.7 - i * 0.35, -0.42, s * 0.42)]);
    add(g, new THREE.TubeGeometry(c, 8, 0.025, 6), dark, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  }
  // hind wings for flying
  const wingM = new THREE.MeshStandardMaterial({ color: 0xdff0ff, roughness: 0.2, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false });
  const wings = [-1, 1].map((s) => {
    const w = new THREE.Group();
    w.position.set(0.35, 0.22, s * 0.12);
    g.add(w);
    add(w, new THREE.CircleGeometry(0.5, 20), wingM, [-0.4, 0, s * 0.2], [Math.PI / 2, 0, 0], [1.4, 0.5, 1], false);
    w.userData.s = s;
    w.visible = false;
    return w;
  });
  const set = (t, k, fly = 0) => {
    lantern.emissiveIntensity = 2.2 * k;
    halo.material.opacity = 0.95 * k;
    halo.scale.setScalar(2.4 * (0.6 + 0.4 * k));
    wings.forEach((w) => {
      w.visible = fly > 0.01;
      w.rotation.x = w.userData.s * (0.3 + 0.6 * Math.sin(t * 40)) * fly;
    });
  };
  set(0, 0);
  return { root, g, set, lantern };
}

// blink curve: a short flash every period
export const flash = (u) => {
  const f = u - Math.floor(u);
  return f < 0.18 ? Math.sin((f / 0.18) * Math.PI) : 0;
};

// ------------------------------------------------------------- the riverside
export function buildRiver() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x070b24, 0x283a6a, -0.1, 0.5, 300);
  scene.add(sky);
  scene.fog = new THREE.Fog(0x141c3a, 30, 90);
  scene.add(new THREE.HemisphereLight(0x8aa0ff, 0x1a2a1a, 0.7));
  const moonL = new THREE.DirectionalLight(0xb8c8ff, 1.2);
  moonL.position.set(-6, 12, 10);
  scene.add(moonL);
  const fill = new THREE.PointLight(0xffe8c0, 6, 8, 1.5);
  fill.position.set(A_RV.x + 0.8, A_RV.y + 1.8, A_RV.z + 2.2);
  scene.add(fill);
  const R = rng(86);
  // stars and moon
  const starM = new THREE.SpriteMaterial({ map: glowTex, color: 0xffffff, transparent: true, opacity: 0.8, depthWrite: false });
  for (let i = 0; i < 120; i++) {
    const s = new THREE.Sprite(starM);
    const a = R() * Math.PI - Math.PI, e = 0.15 + R() * 0.9;
    s.position.set(Math.cos(a) * 150 * Math.cos(e), 150 * Math.sin(e), Math.sin(a) * 150 * Math.cos(e));
    s.scale.setScalar(0.8 + R() * 1.2);
    scene.add(s);
  }
  const moon = glow(0xfff6d8, 26, 1);
  moon.position.set(28, 48, -120);
  scene.add(moon);
  const moonDisc = add(scene, new THREE.CircleGeometry(4, 32), new THREE.MeshBasicMaterial({ color: 0xfff8e0, fog: false }), [28, 48, -119], [0, 0, 0], [1, 1, 1], false);
  moonDisc.lookAt(0, 0, 0);
  // banks and river
  add(scene, new THREE.PlaneGeometry(200, 40), std(0x1e3a2a, 0.95), [0, 0, 21], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  add(scene, new THREE.PlaneGeometry(200, 60), std(0x1a3424, 0.95), [0, 0.02, -48], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  const river = add(scene, new THREE.PlaneGeometry(200, 18, 60, 10), std(0x1a3a6a, 0.15, { emissive: 0x081830, emissiveIntensity: 0.6, metalness: 0.3 }), [0, -0.05, -8], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  // the boardwalk Affan stands on
  for (let i = 0; i < 9; i++) add(scene, new THREE.BoxGeometry(3.2, 0.1, 0.42), std(0x8a6a4a, 0.8), [A_RV.x, A_RV.y - 0.05, A_RV.z + 1.2 - i * 0.46]);
  for (const x of [-1.4, 1.4]) for (const z of [-0.2, 2.0]) add(scene, new THREE.CylinderGeometry(0.08, 0.08, 1.2, 8), std(0x6a4a32, 0.8), [A_RV.x + x, 0.1, A_RV.z + z]);
  // berembang trees on both banks, fireflies in their crowns
  const crowns = [];
  const tree = (x, z, sc) => {
    const tr = makeTree(R, { scale: sc, leaf: [0x24503a, 0x2c5a40, 0x1f4630], trunk: 0x3a2a22 });
    tr.position.set(x, 0, z);
    scene.add(tr);
    const box = new THREE.Box3().setFromObject(tr);
    crowns.push({ c: V(x, box.max.y - 1.1 * sc, z), r: 1.15 * sc });
  };
  for (let i = 0; i < 9; i++) tree(-22 + i * 5.5 + R() * 2, -18 - R() * 3, 2.6 + R() * 1.0);
  tree(-5.5, 0.6, 2.4);
  tree(-8.5, -1.0, 2.8);
  tree(6.5, 0.2, 2.2);
  tree(9.5, -1.4, 2.7);
  const flyMat = new THREE.SpriteMaterial({ map: glowTex, color: 0xd8ff5a, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const flies = [];
  crowns.forEach((cr, ci) => {
    for (let i = 0; i < 38; i++) {
      const s = new THREE.Sprite(flyMat.clone());
      const d = V(R() - 0.5, (R() - 0.2) * 0.9, R() - 0.5 + 0.35).normalize().multiplyScalar(cr.r * (1.0 + R() * 0.45));
      s.position.copy(cr.c).add(d);
      s.userData = { ph: R(), rate: 0.5 + R() * 0.6, sz: 0.55 + R() * 0.5, ci };
      scene.add(s);
      flies.push(s);
    }
  });
  // a few drifting near the boardwalk
  for (let i = 0; i < 14; i++) {
    const s = new THREE.Sprite(flyMat.clone());
    s.userData = { ph: R(), rate: 0.6 + R() * 0.5, sz: 0.22 + R() * 0.15, free: V(A_RV.x - 2 + R() * 4, 1.2 + R() * 2, A_RV.z - 3 + R() * 3) };
    scene.add(s);
    flies.push(s);
  }
  // sync: 0 random, 1 all together; k: overall brightness
  const setFlies = (t, sync = 0, k = 1) => {
    flies.forEach((s) => {
      const u = s.userData;
      const rnd = flash(t * u.rate + u.ph);
      const syn = flash(t * 0.9 + 0.02 * u.ph);
      const b = (rnd * (1 - sync) + syn * sync) * k;
      s.material.opacity = Math.min(1, 0.3 * k + 0.9 * b);
      s.scale.setScalar(u.sz * (1 + 1.2 * b));
      if (u.free) s.position.copy(u.free).add(V(0.5 * Math.sin(t * 0.4 + u.ph * 6), 0.3 * Math.sin(t * 0.6 + u.ph * 4), 0.4 * Math.cos(t * 0.3 + u.ph * 5)));
    });
    river.material.emissiveIntensity = 0.6 + 0.4 * sync * flash(t * 0.9);
  };
  const aff = makeAffan();
  aff.root.scale.setScalar(0.55);
  scene.add(aff.root);
  return { scene, sky, aff, setFlies, flies, river };
}

// ------------------------------------------------------- firefly close-up
export function buildBug() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x0a1030, 0x2a3a6a, -0.2, 0.6, 300);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xb0c0ff, 0x203020, 1.1));
  const key = new THREE.DirectionalLight(0xdfe8ff, 1.6);
  key.position.set(3, 8, 10);
  scene.add(key);
  const R = rng(861);
  for (let i = 0; i < 30; i++) {
    const b = glow(0xd8ff5a, 0.6 + R() * 0.8, 0.25 + R() * 0.3);
    b.position.set((R() - 0.5) * 24, -4 + R() * 16, -8 - R() * 10);
    scene.add(b);
  }
  // a leaf
  const ls = new THREE.Shape();
  ls.moveTo(-3.2, 0);
  ls.quadraticCurveTo(0, 1.9, 3.4, 0);
  ls.quadraticCurveTo(0, -1.9, -3.2, 0);
  add(scene, new THREE.ShapeGeometry(ls, 24), std(0x3a8a4a, 0.6, { side: THREE.DoubleSide }), [0, -0.5, 0], [-Math.PI / 2 + 0.25, 0, 0.05]);
  add(scene, new THREE.BoxGeometry(6.4, 0.03, 0.04), std(0x2a6a3a, 0.6), [0, -0.48, 0], [0, 0, 0.05], [1, 1, 1], false);
  const bug = makeFirefly();
  bug.root.scale.setScalar(1.6);
  scene.add(bug.root);
  // chemistry dots: the special chemical (purple) and oxygen (blue)
  const mk = (color) => new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity: 0, depthWrite: false });
  const chem = Array.from({ length: 10 }, (_, i) => {
    const s = new THREE.Sprite(mk(0xb07aff));
    s.userData = { a: (i / 10) * Math.PI * 2, r: 0.25 + R() * 0.2 };
    scene.add(s);
    return s;
  });
  const oxy = Array.from({ length: 10 }, (_, i) => {
    const s = new THREE.Sprite(mk(0x5ac8ff));
    s.userData = { a: (i / 10) * Math.PI * 2 + 0.3, r: 1.8 + R() * 1.2, y: (R() - 0.5) * 1.4 };
    scene.add(s);
    return s;
  });
  // mix: 0..1 oxygen flies in; show: dots visible
  const setChem = (t, show, mix, at) => {
    chem.forEach((s) => {
      const u = s.userData;
      s.position.copy(at).add(V(Math.cos(u.a + t) * u.r, Math.sin(u.a * 2 + t) * u.r * 0.5, Math.sin(u.a + t) * u.r));
      s.scale.setScalar(0.28);
      s.material.opacity = show * (1 - 0.7 * mix);
    });
    oxy.forEach((s) => {
      const u = s.userData;
      const r = u.r * (1 - mix) + 0.3 * mix;
      s.position.copy(at).add(V(Math.cos(u.a + t * 0.6) * r, u.y * (1 - mix), Math.sin(u.a + t * 0.6) * r));
      s.scale.setScalar(0.28);
      s.material.opacity = show * (mix > 0 ? 1 - 0.7 * Math.max(0, mix - 0.8) / 0.2 : 0);
    });
  };
  setChem(0, 0, 0, V());
  return { scene, sky, bug, setChem };
}

// -------------------------------------------------------- two fireflies talk
export function buildTalk() {
  const w = buildBug();
  w.bug.root.visible = false;
  const a = makeFirefly(), b = makeFirefly();
  a.root.scale.setScalar(0.9);
  b.root.scale.setScalar(0.9);
  a.root.position.set(-1.8, 0.0, 0);
  b.root.position.set(1.8, 0.4, 0);
  b.root.rotation.y = Math.PI;
  w.scene.add(a.root, b.root);
  return { ...w, pair: [a, b] };
}
