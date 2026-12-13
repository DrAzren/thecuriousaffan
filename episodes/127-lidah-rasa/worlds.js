// Episode 127 sets:
//  - the Episode 038 kitchen (onion, knife, tears and Mama hidden) with Affan
//    on his stool, a pink bowl of sugar and a blue bowl of salt on the
//    counter, a bowl of hot soup whose smell drifts up to his nose, and a
//    tissue he holds to his nose for the "blocked nose" fact;
//  - the tongue: a big pink tongue covered in little bumps, with one bump
//    that lights up;
//  - inside a bump: a cut-away bump with three onion-shaped taste buds
//    (tunas rasa), each with a little pore and tiny hairs at the top and a
//    yellow nerve underneath; sugar and salt crystals melt in blue saliva and
//    their tiny bits slip into the pore, and the bud glows;
//  - the message: a tongue at the bottom, a yellow nerve rising to a pink
//    cartoon brain at the top, and glowing messages running along it;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { rng } from '../../shared/core.js';
import { add, glow } from '../../shared/props.js';
import { std, makeStage } from '../../shared/epkit.js';
import { buildKitchen, ISLAND_TOP, AFF_POS } from '../038-bawang-menangis/worlds.js';

export { AFF_POS, ISLAND_TOP };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => 1 - Math.pow(1 - clamp(x), 3);

// ------------------------------------------------------------- kitchen
export const SUGAR_AT = V(1.36, ISLAND_TOP, -0.66);
export const SALT_AT = V(1.04, ISLAND_TOP, -0.52);
export const SOUP_AT = V(1.3, ISLAND_TOP, -1.0);

function makeBowl(color, fill, grain) {
  const g = new THREE.Group();
  const pts = [];
  for (let i = 0; i <= 10; i++) {
    const u = i / 10;
    pts.push(new THREE.Vector2(0.05 + 0.1 * Math.sin(u * Math.PI / 2), u * 0.1));
  }
  add(g, new THREE.LatheGeometry(pts, 28), std(color, 0.35, { side: THREE.DoubleSide }), [0, 0.005, 0]);
  const pile = add(g, new THREE.SphereGeometry(0.135, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), std(fill, 0.7), [0, 0.075, 0], [0, 0, 0], [1, 0.32, 1]);
  const R = rng(color & 255);
  const gM = std(grain, 0.3, { emissive: grain, emissiveIntensity: 0.15 });
  for (let i = 0; i < 16; i++) {
    const a = R() * Math.PI * 2, r = Math.sqrt(R()) * 0.11;
    add(g, new THREE.BoxGeometry(0.014, 0.014, 0.014), gM, [Math.cos(a) * r, 0.085 + 0.025 * (1 - r / 0.11), Math.sin(a) * r], [R() * 3, R() * 3, 0], [1, 1, 1], false);
  }
  return { g, pile };
}

export function buildKitchen127() {
  const k = buildKitchen();
  for (const o of [k.onion, k.coldOnion, k.knife, k.shine, ...(k.pieces || []), ...(k.tears || [])]) if (o) o.visible = false;
  k.mama.root.visible = false;
  const s = k.scene;
  const rf = new THREE.DirectionalLight(0xfff2e6, 1.0);
  rf.position.set(-0.5, 3.0, -4.0);
  rf.target.position.set(1.75, 1.4, -0.35);
  s.add(rf, rf.target);
  const sugar = makeBowl(0xff7aa8, 0xffffff, 0xffffff);
  sugar.g.position.copy(SUGAR_AT);
  const salt = makeBowl(0x3fa2ff, 0xf4f8ff, 0xe8f2ff);
  salt.g.position.copy(SALT_AT);
  s.add(sugar.g, salt.g);
  // a bowl of hot soup (for the smell)
  const soup = new THREE.Group();
  soup.position.copy(SOUP_AT);
  s.add(soup);
  const pts = [];
  for (let i = 0; i <= 10; i++) {
    const u = i / 10;
    pts.push(new THREE.Vector2(0.07 + 0.14 * Math.sin(u * Math.PI / 2), u * 0.15));
  }
  add(soup, new THREE.LatheGeometry(pts, 28), std(0xffcf33, 0.35, { side: THREE.DoubleSide }), [0, 0.005, 0]);
  add(soup, new THREE.CircleGeometry(0.19, 28), std(0xf0a040, 0.3), [0, 0.125, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  for (let i = 0; i < 5; i++) add(soup, new THREE.SphereGeometry(0.03, 10, 8), std([0x4ab84a, 0xff6a3a][i % 2], 0.5), [Math.cos(i * 1.3) * 0.1, 0.13, Math.sin(i * 1.3) * 0.1], [0, 0, 0], [1, 0.5, 1], false);
  // smell: coloured wisps drifting from the soup up to the nose
  const wisps = Array.from({ length: 18 }, (_, i) => {
    const m = add(s, new THREE.SphereGeometry(0.022, 10, 8), new THREE.MeshBasicMaterial({ color: [0xffb04a, 0xff8ab8, 0xffe070][i % 3], transparent: true, opacity: 0, depthWrite: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData.ph = i / 18;
    return m;
  });
  const steam = Array.from({ length: 6 }, (_, i) => {
    const g = glow(0xffffff, 0.18, 0);
    g.userData.ph = i / 6;
    s.add(g);
    return g;
  });
  // tissue held to the nose
  const tissue = new THREE.Group();
  s.add(tissue);
  const tisGeo = new THREE.PlaneGeometry(0.2, 0.17, 6, 6);
  const tp = tisGeo.attributes.position;
  for (let i = 0; i < tp.count; i++) tp.setZ(i, 0.025 * Math.sin(tp.getX(i) * 40) * Math.cos(tp.getY(i) * 30) + 0.03 * (1 - (tp.getX(i) / 0.1) ** 2));
  tisGeo.computeVertexNormals();
  add(tissue, tisGeo, std(0xffffff, 0.95, { side: THREE.DoubleSide, emissive: 0xffffff, emissiveIntensity: 0.15 }), [0, 0, 0], [0, 0, 0.15], [1, 1, 1], false);
  // a tissue box on the counter
  const box = new THREE.Group();
  box.position.set(0.55, ISLAND_TOP, -0.6);
  s.add(box);
  add(box, new RoundedBoxGeometry(0.32, 0.16, 0.2, 2, 0.02), std(0x7a5cf0, 0.5), [0, 0.08, 0]);
  add(box, new THREE.ConeGeometry(0.05, 0.1, 6), std(0xffffff, 0.9), [0, 0.19, 0], [0, 0, 0], [1.4, 1, 0.6], false);

  // a red, blocked nose (a cold)
  const red = add(s, new THREE.SphereGeometry(0.042, 16, 12), std(0xff5a5a, 0.4, { emissive: 0xc02020, emissiveIntensity: 0.3 }), [0, 0, 0], [0, 0, 0], [1.15, 0.85, 0.9], false);
  const set = (t, { smellK = 0, nose = V(0, -9, 0), blocked = 0, tissueK = 0, tissueAt = null, soupK = 0, sugarLess = 0, redNose = 0, noseAt = null } = {}) => {
    red.visible = redNose > 0.01 && !!noseAt;
    if (noseAt) red.position.copy(noseAt);
    red.scale.set(1.15 * redNose, 0.85 * redNose, 0.9 * redNose);
    soup.visible = soupK > 0;
    const top = SOUP_AT.clone().add(V(0, 0.14, 0));
    wisps.forEach((m, i) => {
      const u = (t * 0.45 + m.userData.ph) % 1;
      // stop short of the nose when it is blocked, then fade
      const reach = 1 - 0.35 * blocked;
      const uu = u * reach;
      const p = top.clone().lerp(nose, uu);
      p.x += 0.06 * Math.sin(u * 9 + i) * (1 - uu);
      p.z += 0.04 * Math.cos(u * 7 + i);
      m.position.copy(p);
      m.scale.setScalar(1 + 0.6 * Math.sin(u * Math.PI));
      m.material.opacity = 0.9 * smellK * Math.sin(u * Math.PI) * (1 - 0.6 * blocked * u);
      m.visible = smellK > 0.01;
    });
    steam.forEach((g) => {
      const u = (t * 0.5 + g.userData.ph) % 1;
      g.position.copy(top).add(V(0.04 * Math.sin(u * 6 + g.userData.ph * 9), u * 0.35, 0));
      g.material.opacity = 0.5 * soupK * Math.sin(u * Math.PI);
    });
    tissue.visible = tissueK > 0.01;
    if (tissueAt) tissue.position.copy(tissueAt);
    tissue.scale.setScalar(Math.max(0.01, tissueK));
    tissue.lookAt(V(tissue.position.x - 1.5, tissue.position.y + 1, tissue.position.z + 5));
    // less sugar and salt: the piles shrink a little
    const p = 1 - 0.55 * sugarLess;
    sugar.pile.scale.set(p, 0.32 * p, p);
    salt.pile.scale.set(p, 0.32 * p, p);
  };
  set(0);
  return { ...k, set, sugar, salt, soup };
}

// ------------------------------------------------------------- tongue
function tongueGeo() {
  // a flattened, rounded tongue: long in z (tip towards +z), wide in x,
  // with a soft groove down the middle
  const g = new THREE.SphereGeometry(1, 80, 48);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const w = 1 - 0.25 * Math.max(0, z); // narrower towards the tip
    x *= 2.1 * w;
    z *= 3.2;
    y *= y > 0 ? 0.55 : 0.35;
    if (y > 0) y -= 0.12 * Math.exp(-(x * x) / 0.25) * clamp(1 - Math.abs(z) / 3.2 + 0.3);
    p.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals();
  return g;
}
// height of the tongue's top surface at (x, z), for placing bumps
function tongueTop(x, z) {
  const w = 1 - 0.25 * Math.max(0, z / 3.2);
  const nx = x / (2.1 * w), nz = z / 3.2;
  const r = 1 - nx * nx - nz * nz;
  if (r <= 0) return null;
  return 0.55 * Math.sqrt(r) - 0.12 * Math.exp(-(x * x) / 0.25) * clamp(1 - Math.abs(z) / 3.2 + 0.3);
}

export const HOT_BUMP = V(0.75, 0, 1.2);
export function buildTongue127() {
  const st = makeStage({ top: 0xffd6e2, bot: 0xfff4f6, floor: null });
  const s = st.scene;
  const tongue = new THREE.Group();
  s.add(tongue);
  const mat = std(0xf27a8e, 0.5);
  add(tongue, tongueGeo(), mat, [0, 0, 0]);
  // lips / mouth rim behind the tongue
  add(s, new THREE.TorusGeometry(2.6, 0.45, 16, 48, Math.PI), std(0xe85a6a, 0.45), [0, -0.1, -2.4], [0, 0, 0], [1.05, 0.8, 1]);
  add(s, new THREE.SphereGeometry(2.4, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), std(0x7a1a2a, 0.8, { side: THREE.BackSide }), [0, -0.3, -2.6], [0, 0, 0], [1.1, 0.9, 0.6], false);
  // bumps: many little pink dots, instanced
  const R = rng(127);
  const list = [];
  for (let i = 0; i < 2000 && list.length < 700; i++) {
    const x = (R() - 0.5) * 4.2, z = (R() - 0.5) * 6.2;
    const y = tongueTop(x, z);
    if (y === null || y < 0.12) continue;
    list.push({ p: V(x, y + 0.02, z), r: 0.035 + R() * 0.03, ph: R() * 6 });
  }
  const bm = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), std(0xffa6b6, 0.45), list.length);
  tongue.add(bm);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = V(1, 1, 1);
  // the highlighted bump
  const hy = tongueTop(HOT_BUMP.x, HOT_BUMP.z);
  HOT_BUMP.y = hy + 0.03;
  const hot = add(tongue, new THREE.SphereGeometry(0.09, 20, 14), std(0xffd23a, 0.35, { emissive: 0xffa000, emissiveIntensity: 0.5 }), [HOT_BUMP.x, HOT_BUMP.y, HOT_BUMP.z], [0, 0, 0], [1, 0.7, 1], false);
  const halo = glow(0xffe060, 0.9, 0);
  halo.position.copy(HOT_BUMP).add(V(0, 0.05, 0));
  tongue.add(halo);
  const set = (t, { pop = 1, hotK = 0, glowAll = 0 } = {}) => {
    list.forEach((b, i) => {
      const k = clamp(pop * 1.4 - (i / list.length) * 0.4);
      sc.setScalar(b.r * ease(k) * (1 + 0.25 * glowAll * Math.max(0, Math.sin(t * 6 + b.ph))));
      m4.compose(b.p, q, sc);
      bm.setMatrixAt(i, m4);
    });
    bm.instanceMatrix.needsUpdate = true;
    bm.material.emissive.setHex(0xff4a70);
    bm.material.emissiveIntensity = 0.35 * glowAll;
    hot.visible = hotK > 0.01;
    hot.scale.set(hotK, 0.7 * hotK, hotK);
    halo.material.opacity = hotK * (0.7 + 0.3 * Math.sin(t * 6));
  };
  set(0);
  return { ...st, set, tongue, hot: () => tongue.localToWorld(HOT_BUMP.clone()) };
}

// ------------------------------------------------------------- inside a bump
// a taste bud: an onion-shaped bundle of long cells, origin at its base
function makeBud() {
  const g = new THREE.Group();
  const cellM = std(0xfff0c8, 0.5, { emissive: 0xffc040, emissiveIntensity: 0 });
  const edgeM = std(0xf8d890, 0.5);
  const n = 9;
  for (let i = 0; i < n; i++) {
    const u = (i / (n - 1)) * 2 - 1; // -1..1 across the bud
    const curve = new THREE.QuadraticBezierCurve3(V(u * 0.26, 0.08, 0), V(u * 0.62, 0.55, 0), V(u * 0.05, 1.12, 0));
    const c = add(g, new THREE.TubeGeometry(curve, 16, 0.075 - 0.02 * Math.abs(u), 8), i % 2 ? cellM : edgeM, [0, 0, 0], [0, 0, 0], [1, 1, 0.6], false);
    void c;
  }
  // outline round the bud
  add(g, new THREE.SphereGeometry(0.5, 24, 16), std(0xffe0a8, 0.6, { transparent: true, opacity: 0.3 }), [0, 0.6, -0.05], [0, 0, 0], [0.95, 1.2, 0.3], false);
  // the pore and tiny hairs at the top
  add(g, new THREE.SphereGeometry(0.1, 12, 8), std(0x6a1a2a, 0.8), [0, 1.2, 0.05], [0, 0, 0], [1.2, 0.5, 0.4], false);
  const hairs = new THREE.Group();
  g.add(hairs);
  for (let i = 0; i < 5; i++) add(hairs, new THREE.CylinderGeometry(0.012, 0.012, 0.22, 6), std(0xffe9a0, 0.4, { emissive: 0xffc040, emissiveIntensity: 0.4 }), [(i - 2) * 0.035, 1.25, 0.08], [0, 0, (i - 2) * 0.18], [1, 1, 1], false);
  // the nerve underneath
  const nerveM = std(0xffcf33, 0.4, { emissive: 0xffa000, emissiveIntensity: 0.25 });
  const curve = new THREE.CatmullRomCurve3([V(0, 0.15, 0), V(0, -0.4, 0), V(0.15, -0.9, 0), V(0.1, -1.6, 0)]);
  add(g, new THREE.TubeGeometry(curve, 24, 0.05, 8), nerveM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const light = glow(0xffd23a, 1.6, 0);
  light.position.set(0, 0.6, 0.3);
  g.add(light);
  return { g, cellM, light };
}

export const PORE = V(0, 1.42, 1.05);
export function buildBud() {
  const st = makeStage({ top: 0xffe6ee, bot: 0xfff8fa, floor: null });
  const s = st.scene;
  // profile of the surface: a big round bump in the middle
  const shape = new THREE.Shape();
  shape.moveTo(-7, -4);
  shape.lineTo(-7, 0.2);
  const N = 60;
  for (let i = 0; i <= N; i++) {
    const x = -7 + (14 * i) / N;
    const y = 0.2 + 1.25 * Math.exp(-(x * x) / 3.2) + 0.08 * Math.sin(x * 3);
    shape.lineTo(x, y);
  }
  shape.lineTo(7, -4);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 3, bevelEnabled: false, curveSegments: 4 });
  const cut = std(0xffb4c2, 0.75), skin = std(0xf27a8e, 0.5);
  const tissue = add(s, geo, [cut, skin], [0, 0, -2]);
  void tissue;
  // speckles on the cut face
  const R = rng(1271);
  for (let i = 0; i < 70; i++) add(s, new THREE.CircleGeometry(0.04 + R() * 0.06, 10), new THREE.MeshBasicMaterial({ color: 0xf597aa }), [(R() - 0.5) * 13, -3.8 + R() * 3.6, 1.01], [0, 0, 0], [1, 1, 1], false);
  // three taste buds near the top of the bump, tilted with the surface
  const top = (x) => 0.2 + 1.25 * Math.exp(-(x * x) / 3.2) + 0.08 * Math.sin(x * 3);
  const buds = [-1.15, 0, 1.15].map((x) => {
    const b = makeBud();
    const y = top(x);
    const dydx = (top(x + 0.01) - top(x - 0.01)) / 0.02;
    b.g.position.set(x, y - 1.25, 1.05);
    b.g.rotation.z = -Math.atan(dydx) * 0.8;
    b.g.scale.setScalar(x === 0 ? 1 : 0.8);
    s.add(b.g);
    return b;
  });
  // saliva puddle on top
  const salM = new THREE.MeshPhysicalMaterial({ color: 0x8fd8ff, roughness: 0.05, transparent: true, opacity: 0.0, clearcoat: 1, depthWrite: false });
  const saliva = add(s, new THREE.SphereGeometry(1, 32, 16), salM, [0, top(0) + 0.15, 0.6], [0, 0, 0], [2.2, 0.45, 0.9], false);
  const drops = Array.from({ length: 6 }, (_, i) => add(s, new THREE.SphereGeometry(0.16, 16, 12), salM, [0, 0, 0], [0, 0, 0], [1, 1.2, 1], false));
  // food: a sugar crystal and a salt crystal
  const sugar = add(s, new RoundedBoxGeometry(0.5, 0.5, 0.5, 2, 0.06), std(0xffffff, 0.25, { emissive: 0xffc0d8, emissiveIntensity: 0.25 }), [-0.75, 2.2, 0.8], [0.4, 0.5, 0.2]);
  const salt = add(s, new THREE.BoxGeometry(0.42, 0.42, 0.42), std(0xeef6ff, 0.2, { emissive: 0xb0d8ff, emissiveIntensity: 0.25 }), [0.8, 2.1, 0.8], [0.2, 0.7, 0.1]);
  // tiny bits of taste that slip into the pore
  const COLS = [0xff5c9a, 0x2f9bff, 0xffd23a, 0x7a5cf0];
  const bits = Array.from({ length: 24 }, (_, i) => {
    const m = add(s, new THREE.SphereGeometry(0.07, 12, 8), std(COLS[i % 2], 0.3, { emissive: COLS[i % 2], emissiveIntensity: 0.5 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { ph: (i * 0.37) % 1, from: i % 2 ? salt : sugar, a: i * 2.3 };
    return m;
  });
  const center = buds[1];
  const col = new THREE.Color();
  // food 0..1 crystals drop in; wet 0..1 saliva; melt 0..1 crystals shrink;
  // flow 0..1 bits flow into the pore; lit 0..1 bud glows in `hue`
  const set = (t, { food = 0, wet = 0, melt = 0, flow = 0, lit = 0, hue = 0xff5c9a } = {}) => {
    const fy = 2.6 - 0.75 * ease(food);
    sugar.visible = salt.visible = food > 0.01 && melt < 0.99;
    sugar.position.set(-0.75, fy + 0.05 * Math.sin(t * 2), 0.8);
    salt.position.set(0.8, fy - 0.05 + 0.05 * Math.sin(t * 2 + 1), 0.8);
    const sm = Math.max(0.01, 1 - melt);
    sugar.scale.setScalar(sm);
    salt.scale.setScalar(sm);
    sugar.rotation.y = 0.5 + t * 0.4;
    salt.rotation.y = 0.7 - t * 0.3;
    salM.opacity = 0.55 * wet;
    saliva.visible = wet > 0.01;
    saliva.scale.set(2.2 * (0.6 + 0.4 * wet), 0.45, 0.9);
    drops.forEach((d, i) => {
      const u = clamp(wet * 1.6 - i * 0.1);
      d.visible = u > 0 && u < 1;
      d.position.set(-1.5 + i * 0.6, 4.5 - 2.6 * u, 0.8);
    });
    bits.forEach((m, i) => {
      const u = m.userData;
      const k = (t * 0.5 + u.ph) % 1;
      const start = u.from.position.clone().add(V(0.3 * Math.cos(u.a), 0.2 * Math.sin(u.a), 0.2));
      const p = start.lerp(PORE, ease(k));
      p.x += 0.15 * Math.sin(k * 8 + u.a) * (1 - k);
      m.position.copy(p);
      m.visible = flow > 0.01 && k < 0.95;
      m.scale.setScalar(Math.max(0.01, flow * (1 - 0.6 * k)));
    });
    col.setHex(hue);
    buds.forEach((b, i) => {
      const k = i === 1 ? lit : lit * 0.6;
      b.cellM.emissive.copy(col);
      b.cellM.emissiveIntensity = 0.45 * k;
      b.light.material.color.copy(col);
      b.light.material.opacity = 0.45 * k * (0.8 + 0.2 * Math.sin(t * 8 + i));
    });
  };
  set(0);
  return { ...st, set, buds, bud: () => center.g.localToWorld(V(0, 0.6, 0)), pore: PORE.clone() };
}

// ------------------------------------------------------------- tongue -> brain
function lumpy(rx, ry, rz, seed) {
  const g = new THREE.SphereGeometry(1, 96, 64);
  const p = g.attributes.position;
  const R = rng(seed);
  const ph = [R() * 6, R() * 6, R() * 6];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const n = Math.sin(9 * x + 2.1 * Math.sin(3 * y + ph[0]) + ph[1]) * Math.sin(8 * y + 1.7 * Math.sin(2.6 * z + ph[2])) + 0.6 * Math.sin(11 * z + 1.3 * Math.sin(4 * x));
    const r = 1 + 0.05 * n;
    p.setXYZ(i, x * rx * r, y * ry * r, z * rz * r);
  }
  g.computeVertexNormals();
  return g;
}
export const BRAIN_AT = V(0, 6.2, 0);
export function buildSignal() {
  const st = makeStage({ top: 0xcfe6ff, bot: 0xfff2f8, floor: null });
  const s = st.scene;
  const R = rng(1272);
  for (let i = 0; i < 26; i++) {
    const b = glow([0xffc0d8, 0xbfe0ff, 0xfff0a0][i % 3], 0.8 + R() * 1.6, 0.35);
    b.position.set((R() - 0.5) * 14, -3 + R() * 13, -6 - R() * 4);
    s.add(b);
  }
  // a small tongue at the bottom, tip towards the camera
  const tongue = new THREE.Group();
  tongue.position.set(0, -1.0, -0.6);
  tongue.rotation.set(1.1, 0, 0);
  tongue.scale.setScalar(0.55);
  s.add(tongue);
  add(tongue, tongueGeo(), std(0xf27a8e, 0.5), [0, 0, 0]);
  const dotM = std(0xffa6b6, 0.45);
  for (let i = 0, n = 0; i < 900 && n < 160; i++) {
    const x = (R() - 0.5) * 4.2, z = (R() - 0.5) * 6.2;
    const y = tongueTop(x, z);
    if (y === null || y < 0.12) continue;
    add(tongue, new THREE.SphereGeometry(0.06 + R() * 0.04, 8, 6), dotM, [x, y + 0.02, z], [0, 0, 0], [1, 1, 1], false);
    n++;
  }
  const bud = add(s, new THREE.SphereGeometry(0.16, 20, 14), std(0xffd23a, 0.35, { emissive: 0xffa000, emissiveIntensity: 0.6 }), [0, 0, 0], [0, 0, 0], [1, 0.7, 1], false);
  tongue.updateMatrixWorld(true);
  bud.position.copy(tongue.localToWorld(V(0.6, tongueTop(0.6, 1.0) + 0.05, 1.0)));
  const budGlow = glow(0xffe060, 1.4, 0);
  budGlow.position.copy(bud.position);
  s.add(budGlow);
  void tongue;
  // the brain
  const brain = new THREE.Group();
  brain.position.copy(BRAIN_AT);
  brain.scale.setScalar(0.85);
  s.add(brain);
  const bmat = std(0xff9ab8, 0.5, { emissive: 0xff5090, emissiveIntensity: 0 });
  for (const sx of [-1, 1]) add(brain, lumpy(1.15, 1.25, 1.6, 127 + sx), bmat, [sx * 1.05, 0, 0]);
  add(brain, lumpy(0.9, 0.55, 0.7, 129), std(0xf08aa8, 0.6), [0, -0.95, -1.0]);
  add(brain, new THREE.CylinderGeometry(0.28, 0.2, 1.2, 16), std(0xf0a0b8, 0.6), [0, -1.6, -0.5], [0.3, 0, 0]);
  // cute face on the brain
  for (const sx of [-1, 1]) {
    add(brain, new THREE.SphereGeometry(0.2, 16, 12), std(0xffffff, 0.3), [sx * 0.55, 0.05, 1.55], [0, 0, 0], [1, 1.15, 0.5], false);
    add(brain, new THREE.SphereGeometry(0.11, 14, 10), std(0x1a1020, 0.3), [sx * 0.55, 0.02, 1.68], [0, 0, 0], [1, 1.15, 0.5], false);
  }
  const smile = add(brain, new THREE.TorusGeometry(0.28, 0.06, 8, 24, Math.PI), std(0x8a2040, 0.5), [0, -0.38, 1.55], [0, 0, Math.PI], [1, 0.8, 1], false);
  const brainGlow = glow(0xff8ac8, 8, 0);
  brainGlow.position.copy(BRAIN_AT);
  s.add(brainGlow);
  // the nerve: from the bud, round the side, up to the brain stem
  const curve = new THREE.CatmullRomCurve3([
    bud.position.clone(), V(1.6, 0.2, 0.2), V(2.4, 1.8, -0.3), V(2.0, 3.6, -0.5), V(0.9, 4.6, -0.6), BRAIN_AT.clone().add(V(0, -1.45, -0.45)),
  ]);
  const nerveM = std(0xffcf33, 0.4, { emissive: 0xffa000, emissiveIntensity: 0.3 });
  const nerve = add(s, new THREE.TubeGeometry(curve, 120, 0.09, 10), nerveM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  nerve.geometry.setDrawRange(0, 0);
  const idxCount = nerve.geometry.index.count;
  // messages: glowing pulses along the nerve
  const pulses = Array.from({ length: 4 }, (_, i) => {
    const g = glow(0xffffff, 0.9, 0);
    const c = add(s, new THREE.SphereGeometry(0.16, 16, 12), new THREE.MeshBasicMaterial({ color: 0xff5c9a }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    s.add(g);
    return { g, c, ph: i / 4 };
  });
  // draw 0..1 nerve grows; send 0..1 pulses; brainK 0..1 brain lights; happy 0..1 smile + wiggle
  const set = (t, { draw = 1, send = 0, brainK = 0, happy = 0, budK = 1 } = {}) => {
    nerve.geometry.setDrawRange(0, Math.floor(idxCount * clamp(draw) / 6) * 6);
    nerve.visible = draw > 0.005;
    budGlow.material.opacity = budK * (0.6 + 0.3 * Math.sin(t * 7));
    pulses.forEach((p) => {
      const u = (t * 0.7 + p.ph) % 1;
      const pos = curve.getPointAt(u);
      p.g.position.copy(pos);
      p.c.position.copy(pos);
      const k = send * Math.sin(Math.PI * Math.min(1, u * 1.15));
      p.g.material.opacity = 0.9 * k;
      p.c.visible = k > 0.05;
      p.c.scale.setScalar(Math.max(0.01, k));
      p.g.scale.setScalar(0.9 + 0.3 * k);
    });
    bmat.emissiveIntensity = 0.5 * brainK;
    brainGlow.material.opacity = 0.5 * brainK;
    smile.scale.set(1 + 0.3 * happy, 0.8 + 0.5 * happy, 1);
    brain.rotation.y = 0.25 * Math.sin(t * 0.7);
    brain.rotation.z = 0.12 * happy * Math.sin(t * 9);
    brain.position.y = BRAIN_AT.y + 0.15 * happy * Math.abs(Math.sin(t * 6));
  };
  set(0);
  return { ...st, set, curve, brain: () => brain.position.clone(), bud: () => bud.position.clone() };
}
