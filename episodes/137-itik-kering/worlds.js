// Episode 137 sets:
//  - the Episode 131 lagoon (flamingos away): sandy shore, a wide blue pond
//    with reeds; a white duck (itik) swims to the shore and waddles out, the
//    water drops rolling straight off its back; Affan stands on the shore;
//  - the duck studio: the same duck big on a grassy stage; a small oil gland
//    on its back near the tail glows, the duck reaches back with its beak,
//    takes the oil and rubs it over its feathers, which turn glossy;
//  - the feather close-up: a piece of the duck's back cut out like a slice of
//    cake: rows of tight, overlapping white outer feathers on top (glossy with
//    oil), fluffy down feathers underneath and pink skin at the bottom; water
//    drops land on the feathers, bead up and roll off; the down glows warm;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, makeStage, canvasTex } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { buildLagoon131, A_L, SHORE_Z } from '../131-flamingo/worlds.js';

export { A_L };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));
const lerp = (a, b, k) => a + (b - a) * k;

// ------------------------------------------------------------- the duck
const featherTex = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(150,160,180,0.35)';
  g.lineWidth = 3;
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const x = c * 32 + (r % 2) * 16, y = r * 30;
      g.beginPath();
      g.arc(x, y, 18, 0.15 * Math.PI, 0.85 * Math.PI);
      g.stroke();
    }
  }
});
featherTex.wrapS = featherTex.wrapT = THREE.RepeatWrapping;
featherTex.repeat.set(2, 2);
// a white farm duck, facing +x, feet at y = 0, about 1.45 tall at scale 1
export function makeItik() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const featherM = new THREE.MeshPhysicalMaterial({ color: 0xfbfbf6, roughness: 0.75, map: featherTex, clearcoat: 0, clearcoatRoughness: 0.15, emissive: 0x202020, emissiveIntensity: 0.25 });
  const orange = std(0xff9a2a, 0.45, { emissive: 0x5a2a00, emissiveIntensity: 0.2 });
  add(body, new THREE.SphereGeometry(1, 32, 24), featherM, [-0.05, 0.62, 0], [0, 0, -0.08], [0.56, 0.36, 0.38]);
  add(body, new THREE.SphereGeometry(1, 24, 16), featherM, [0.28, 0.72, 0], [0, 0, 0.3], [0.26, 0.24, 0.27]);
  // upturned tail
  add(body, new THREE.ConeGeometry(0.17, 0.36, 16), featherM, [-0.6, 0.8, 0], [0, 0, 1.05], [1, 1, 0.75]);
  // wings
  for (const s of [-1, 1]) add(body, new THREE.SphereGeometry(1, 24, 16), featherM, [-0.1, 0.7, s * 0.33], [s * 0.12, 0, -0.18], [0.42, 0.2, 0.07]);
  // the oil gland on top, near the tail
  const glandM = std(0xffb020, 0.3, { emissive: 0xff8a00, emissiveIntensity: 0.5 });
  const gland = add(body, new THREE.SphereGeometry(0.065, 16, 12), glandM, [-0.46, 0.93, 0]);
  const glandGlow = glow(0xffa020, 0.42, 0);
  glandGlow.position.copy(gland.position);
  body.add(glandGlow);
  // legs and webbed feet
  const legs = [];
  for (const s of [-1, 1]) {
    const hip = new THREE.Group();
    hip.position.set(0.02, 0.36, s * 0.15);
    body.add(hip);
    add(hip, new THREE.CylinderGeometry(0.035, 0.03, 0.32, 8), orange, [0, -0.16, 0]);
    const foot = new THREE.Shape();
    foot.moveTo(-0.04, 0);
    foot.lineTo(0.2, -0.12);
    foot.quadraticCurveTo(0.23, 0, 0.2, 0.12);
    foot.closePath();
    add(hip, new THREE.ExtrudeGeometry(foot, { depth: 0.025, bevelEnabled: false }), orange, [0, -0.33, 0], [Math.PI / 2, 0, 0]);
    legs.push(hip);
  }
  // neck (a chain of balls) and head
  const neck = Array.from({ length: 6 }, () => add(body, new THREE.SphereGeometry(1, 16, 12), featherM, [0, 0, 0]));
  const head = new THREE.Group();
  body.add(head);
  add(head, new THREE.SphereGeometry(0.2, 24, 18), featherM, [0, 0, 0]);
  const beakM = std(0xff9a2a, 0.35, { emissive: 0x5a2a00, emissiveIntensity: 0.2 });
  const beak = new THREE.Group();
  beak.position.set(0.17, -0.04, 0);
  head.add(beak);
  add(beak, new THREE.SphereGeometry(1, 20, 12), beakM, [0.08, 0.0, 0], [0, 0, -0.12], [0.16, 0.045, 0.1]);
  add(beak, new THREE.SphereGeometry(1, 20, 12), beakM, [0.06, -0.04, 0], [0, 0, -0.05], [0.13, 0.03, 0.085]);
  const oilTip = glow(0xffc040, 0.35, 0);
  oilTip.position.set(0.2, -0.02, 0);
  beak.add(oilTip);
  for (const s of [-1, 1]) {
    add(head, new THREE.SphereGeometry(0.04, 12, 8), std(0x111118, 0.2), [0.09, 0.06, s * 0.16]);
    add(head, new THREE.SphereGeometry(0.013, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), [0.115, 0.08, s * 0.185], [0, 0, 0], [1, 1, 1], false);
  }
  // shiny oil glints over the feathers (tail first)
  const GL = [[-0.5, 0.95, 0.1], [-0.38, 0.97, -0.12], [-0.25, 0.97, 0.18], [-0.1, 0.98, -0.05], [-0.15, 0.78, 0.4], [0.05, 0.95, 0.15], [0.05, 0.76, -0.4], [0.2, 0.93, -0.12], [0.3, 0.88, 0.2], [0.36, 1.0, 0.0]];
  const glints = GL.map((p) => {
    const s = glow(0xffffff, 0.34, 0);
    s.position.set(...p);
    body.add(s);
    return s;
  });
  const NECK0 = V(0.33, 0.82, 0);
  const HEAD_REST = V(0.46, 1.28, 0);
  // head: where the head goes (body space); hy: head yaw (0 = beak to +x,
  // PI = beak back); walk: step phase; gland: glow 0..1; oil: beak oily 0..1;
  // sheen: how far the oil has spread 0..1; bob: body bob
  const set = (t, { head: hp = HEAD_REST, hy = 0, hp2 = 0, walk = 0, gland: gk = 0, oil = 0, sheen = 0, bob = 0 } = {}) => {
    body.position.y = bob;
    head.position.copy(hp);
    head.rotation.set(0, hy, hp2);
    const ctrl = NECK0.clone().lerp(hp, 0.5).add(V(0.12, 0.12, 0));
    const curve = new THREE.QuadraticBezierCurve3(NECK0, ctrl, hp.clone().add(V(0, -0.08, 0)));
    neck.forEach((m, i) => {
      const u = i / (neck.length - 1);
      m.position.copy(curve.getPoint(u));
      m.scale.setScalar(lerp(0.16, 0.12, u));
    });
    legs.forEach((l, i) => (l.rotation.z = walk ? 0.45 * Math.sin(walk + i * Math.PI) : 0));
    glandM.emissiveIntensity = 0.5 + 0.9 * gk * (0.7 + 0.3 * Math.sin(t * 8));
    glandGlow.material.opacity = 0.9 * gk;
    oilTip.material.opacity = oil * (0.7 + 0.3 * Math.sin(t * 9));
    featherM.clearcoat = sheen;
    featherM.roughness = 0.75 - 0.45 * sheen;
    glints.forEach((g, i) => {
      const k = clamp((sheen * 1.15 - i / GL.length) * 5);
      g.material.opacity = k * (0.55 + 0.45 * Math.sin(t * 5 + i * 1.7));
    });
  };
  set(0);
  return { root, body, head, beak, set, HEAD_REST, gland: () => gland.getWorldPosition(V()), beakTip: () => beak.localToWorld(V(0.2, 0, 0)), headW: () => head.getWorldPosition(V()) };
}
// head positions (body space) for preening: at the oil gland, then along the back
export const PREEN = {
  gland: { head: V(-0.3, 1.08, 0.16), hy: Math.PI, hp2: -0.5 },
  back: (u) => ({ head: V(lerp(-0.25, 0.15, u), 1.0 + 0.04 * Math.sin(u * 9), lerp(0.28, -0.28, (Math.sin(u * 7) + 1) / 2)), hy: Math.PI * 0.9, hp2: -0.55 }),
};

// a water drop
const dropM = new THREE.MeshPhysicalMaterial({ color: 0x8ad8ff, roughness: 0.03, transparent: true, opacity: 0.75, clearcoat: 1, emissive: 0x1a6ab0, emissiveIntensity: 0.3 });
function makeDrop(r) {
  const g = new THREE.Group();
  const m = add(g, new THREE.SphereGeometry(r, 20, 14), dropM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  add(g, new THREE.SphereGeometry(r * 0.25, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 }), [-r * 0.35, r * 0.45, r * 0.7], [0, 0, 0], [1, 0.7, 0.4], false);
  return { g, m };
}

// ------------------------------------------------------------- lagoon
export const DUCK_X = -0.75;
export function buildLagoon137() {
  const w = buildLagoon131();
  w.flock.forEach((f) => {
    f.root.visible = false;
    f.rp.r.visible = false;
  });
  w.plate.g.visible = false;
  w.bite.visible = false;
  const duck = makeItik();
  duck.root.scale.setScalar(0.7);
  w.scene.add(duck.root);
  // a second duck still swimming, for company
  const duck2 = makeItik();
  duck2.root.scale.setScalar(0.62);
  w.scene.add(duck2.root);
  const ringM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7, depthWrite: false });
  const rings = [0, 1].map(() => add(w.scene, new THREE.RingGeometry(0.42, 0.5, 40), ringM.clone(), [0, 0.04, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false));
  const drops = Array.from({ length: 6 }, (_, i) => {
    const d = makeDrop(0.045 + (i % 3) * 0.012);
    w.scene.add(d.g);
    return d;
  });
  const R = rng(137);
  const dropOff = drops.map(() => [R() * 0.5 - 0.35, R() * 0.5 - 0.25, R()]);
  // out 0 = swimming at the start, 1 = standing on the shore
  const setDuck = (t, { out = 1, shake = 0, dripK = 1 } = {}) => {
    const z = lerp(-1.4, 2.35, out);
    const inWater = z < SHORE_Z - 0.2;
    const sink = clamp((SHORE_Z - 0.1 - z) / 0.6) * 0.32;
    const walking = out > 0.02 && out < 0.98;
    duck.root.position.set(DUCK_X, -sink * 0.7 + (walking && !inWater ? 0.03 * Math.abs(Math.sin(t * 9)) : 0), z);
    duck.root.rotation.set(0, out < 0.98 ? -Math.PI / 2 + 0.25 : -0.35, walking && !inWater ? 0.06 * Math.sin(t * 9) : 0);
    duck.set(t, { walk: walking ? t * 9 : 0, bob: inWater ? 0.02 * Math.sin(t * 3) : 0, sheen: 0.6, head: duck.HEAD_REST.clone().add(V(0, 0, 0.05 * Math.sin(t * 40) * shake)) });
    duck.root.rotation.x = 0.05 * shake * Math.sin(t * 45);
    duck.root.updateMatrixWorld(true);
    rings[0].position.set(DUCK_X, 0.04, z);
    const u = (t * 0.7) % 1;
    rings[0].scale.setScalar(0.6 + 0.9 * u);
    rings[0].material.opacity = (inWater ? 0.6 : 0) * (1 - u);
    // the other duck paddles about further out
    duck2.root.position.set(1.4 + 0.3 * Math.sin(t * 0.3), -0.22, -2.2 + 0.2 * Math.cos(t * 0.3));
    duck2.root.rotation.y = 2.6 + 0.3 * Math.sin(t * 0.3);
    duck2.set(t, { bob: 0.02 * Math.sin(t * 3 + 1), sheen: 0.6 });
    rings[1].position.set(duck2.root.position.x, 0.04, duck2.root.position.z);
    const u2 = (t * 0.6 + 0.5) % 1;
    rings[1].scale.setScalar(0.5 + 0.8 * u2);
    rings[1].material.opacity = 0.5 * (1 - u2);
    // drops slide down the back and fall
    drops.forEach((d, i) => {
      const [ox, oz, ph] = dropOff[i];
      const k = (t * 0.9 + ph) % 1;
      const p = duck.body.localToWorld(V(ox, 0.98 - 0.5 * k, oz * (1 + 1.4 * k)));
      if (k > 0.55) p.y -= (k - 0.55) * (k - 0.55) * 6;
      d.g.position.copy(p);
      d.g.visible = dripK > 0 && !inWater && p.y > 0.03;
    });
  };
  setDuck(0, { out: 0 });
  return { ...w, duck, duck2, setDuck };
}

// ------------------------------------------------------------- duck studio
export function buildDuckStage() {
  const st = makeStage({ top: 0x8fd8ff, bot: 0xf2fbe8, floor: 0x9ad88a, radius: 6 });
  const duck = makeItik();
  duck.root.scale.setScalar(1.6);
  duck.root.rotation.y = 0.5;
  st.scene.add(duck.root);
  // a few reeds behind
  const reedM = std(0x5aa84a, 0.7);
  for (const [x, z, h] of [[-2.6, -1.8, 2.4], [-2.3, -2.1, 2.9], [-2.0, -1.9, 2.2], [2.5, -2.0, 2.6], [2.8, -1.7, 2.1]]) {
    add(st.scene, new THREE.CylinderGeometry(0.03, 0.04, h, 6), reedM, [x, h / 2, z]);
    add(st.scene, new THREE.CapsuleGeometry(0.07, 0.3, 4, 8), std(0x7a4a2a, 0.8), [x, h - 0.1, z]);
  }
  const drops = Array.from({ length: 7 }, (_, i) => {
    const d = makeDrop(0.085 + (i % 3) * 0.02);
    st.scene.add(d.g);
    return d;
  });
  const R = rng(1371);
  const dropOff = drops.map(() => [R() * 0.6 - 0.4, R() * 0.5 - 0.25, R()]);
  const set = (t, { drip = 0, ...p } = {}) => {
    duck.set(t, p);
    duck.root.updateMatrixWorld(true);
    drops.forEach((d, i) => {
      const [ox, oz, ph] = dropOff[i];
      const k = (t * 0.6 + ph) % 1;
      const q = duck.body.localToWorld(V(ox, 0.99 - 0.45 * k, oz * (1 + 1.3 * k)));
      if (k > 0.6) q.y -= (k - 0.6) * (k - 0.6) * 9;
      d.g.position.copy(q);
      d.g.visible = drip > 0 && q.y > 0.05;
    });
  };
  set(0);
  return { scene: st.scene, duck, set };
}

// ------------------------------------------------------------- feather close-up
const quillTex = canvasTex(256, 512, (g, w, h) => {
  g.clearRect(0, 0, w, h);
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.moveTo(w / 2, 6);
  g.bezierCurveTo(w * 0.98, h * 0.15, w * 0.98, h * 0.75, w / 2, h - 6);
  g.bezierCurveTo(w * 0.02, h * 0.75, w * 0.02, h * 0.15, w / 2, 6);
  g.fill();
  g.strokeStyle = 'rgba(150,165,190,0.55)';
  g.lineWidth = 10;
  g.stroke();
  g.strokeStyle = 'rgba(190,200,215,0.6)';
  g.lineWidth = 3;
  for (let y = 60; y < h - 40; y += 26) {
    g.beginPath();
    g.moveTo(w / 2, y);
    g.lineTo(w * 0.15, y - 34);
    g.moveTo(w / 2, y);
    g.lineTo(w * 0.85, y - 34);
    g.stroke();
  }
  g.strokeStyle = '#d8dde8';
  g.lineWidth = 8;
  g.beginPath();
  g.moveTo(w / 2, 20);
  g.lineTo(w / 2, h - 20);
  g.stroke();
});
// The slice: top surface at y = 0 (slopes down towards +x), front cut face at z = +SZ
export const SX = 3.2, SZ = 1.4;
export function buildFeathers() {
  const st = makeStage({ top: 0x2a7ad0, bot: 0x9ad8ff, floor: null });
  const { scene } = st;
  const slab = new THREE.Group();
  slab.rotation.z = -0.2;
  scene.add(slab);
  // outer feathers: rows of overlapping quills, tips pointing down the slope
  const fM = new THREE.MeshPhysicalMaterial({ map: quillTex, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.7, clearcoat: 0, clearcoatRoughness: 0.1, emissive: 0x1a1a1a, emissiveIntensity: 0.1 });
  const geo = new THREE.PlaneGeometry(0.6, 1.2);
  geo.rotateZ(-Math.PI / 2); // quill along +x
  geo.rotateX(-Math.PI / 2); // lying flat
  const feathers = [];
  let row = 0;
  for (let x = -SX + 0.2; x <= SX - 0.3; x += 0.42, row++) {
    for (let z = -SZ + 0.25; z <= SZ - 0.15; z += 0.5) {
      const zz = z + (row % 2) * 0.25;
      if (zz > SZ - 0.15) continue;
      const m = add(slab, geo, fM, [x + 0.3, 0.06 + row * 0.0015, zz], [0, 0, -0.14], [1, 1, 1], false);
      feathers.push({ m, x, z: zz, row });
    }
  }
  // the outer-feather layer, the down layer and the skin (seen on the cut face)
  add(slab, new THREE.BoxGeometry(SX * 2, 0.32, SZ * 2), std(0xf4f6fa, 0.6), [0, -0.12, 0]);
  const downBox = add(slab, new THREE.BoxGeometry(SX * 2, 0.7, SZ * 2 - 0.02), std(0xfff0c8, 0.95, { emissive: 0x6a3a00, emissiveIntensity: 0.15 }), [0, -0.63, -0.02]);
  add(slab, new THREE.BoxGeometry(SX * 2, 0.36, SZ * 2), std(0xffb0a0, 0.6, { emissive: 0x5a1a10, emissiveIntensity: 0.2 }), [0, -1.16, 0]);
  // fluffy down puffs on the cut face
  const R = rng(1370);
  const puffM = std(0xfff6dc, 1.0, { emissive: 0xffa040, emissiveIntensity: 0.0 });
  const puffs = [];
  for (let i = 0; i < 46; i++) {
    const x = -SX + 0.15 + R() * (SX * 2 - 0.3);
    const y = -0.4 - R() * 0.5;
    const g = new THREE.Group();
    g.position.set(x, y, SZ - 0.02);
    slab.add(g);
    for (let k = 0; k < 5; k++) add(g, new THREE.IcosahedronGeometry(0.09 + R() * 0.05, 1), puffM, [(R() - 0.5) * 0.2, (R() - 0.5) * 0.12, (R() - 0.5) * 0.1], [R() * 3, R() * 3, 0], [1, 1, 1], false);
    puffs.push(g);
  }
  const warm = Array.from({ length: 4 }, (_, i) => {
    const s = glow(0xff9a40, 2.0, 0);
    s.position.set(-2.4 + i * 1.6, -0.65, SZ + 0.1);
    slab.add(s);
    return s;
  });
  // water drops: fall, bead up on the feathers, then roll off the low end
  const DROPS = [[-1.9, -0.6, 0.0], [-0.9, 0.5, 0.35], [0.1, -0.3, 0.7], [-1.4, 0.2, 1.05], [0.9, 0.45, 1.4], [-0.3, -0.75, 1.75]];
  const drops = DROPS.map(([x, z], i) => {
    const d = makeDrop(0.16 + (i % 3) * 0.04);
    slab.add(d.g);
    return d;
  });
  // t0: when the drops start falling; roll: when they start to roll
  const set = (t, { rainK = 0, t0 = 0, roll = 99, sheen = 1, down = 0, warmK = 0 } = {}) => {
    fM.clearcoat = sheen;
    fM.roughness = 0.7 - 0.4 * sheen;
    puffs.forEach((p, i) => {
      const k = clamp(down * 1.6 - (i / puffs.length) * 0.6);
      p.scale.setScalar(Math.max(0.01, k) * (1 + 0.04 * Math.sin(t * 3 + i)));
      p.visible = k > 0.01;
    });
    downBox.material.emissiveIntensity = 0.15 + 0.5 * warmK;
    puffM.emissiveIntensity = 0.35 * warmK;
    warm.forEach((s, i) => (s.material.opacity = warmK * (0.55 + 0.25 * Math.sin(t * 3 + i))));
    drops.forEach((d, i) => {
      const [x0, z0, dt] = DROPS[i];
      const r = 0.16 + (i % 3) * 0.04;
      const ta = t - (t0 + dt);
      d.g.visible = rainK > 0 && ta > 0;
      if (!d.g.visible) return;
      const land = 0.45;
      let x = x0, y, sx = 1, sy = 1;
      if (ta < land) {
        y = 0.22 + r + 3.2 * (1 - (ta / land) ** 2);
      } else {
        y = 0.22 + r * 0.82;
        const s = Math.exp(-(ta - land) * 8) * Math.sin((ta - land) * 30);
        sx = 1.15 + 0.12 * s;
        sy = 0.82 - 0.12 * s;
        const tr = t - (roll + i * 0.18);
        if (tr > 0) {
          x = x0 + 2.2 * tr * tr + 0.6 * tr;
          if (x > SX) {
            const over = x - SX;
            x = SX + over * 0.3;
            y -= over * over * 1.2;
          }
          d.g.rotation.z = -tr * 6;
        }
      }
      d.g.position.set(x, y, z0);
      d.m.scale.set(sx, sy, sx);
    });
  };
  set(0);
  const W = (x, y, z) => slab.localToWorld(V(x, y, z));
  return { scene, slab, set, W, drop: (i) => drops[i].g.getWorldPosition(V()) };
}
