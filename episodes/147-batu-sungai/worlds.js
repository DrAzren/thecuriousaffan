// Episode 147 sets:
//  - a sunny river: a pebbly shore where Affan stands with Mama (the grown-up
//    who comes along), a flowing river with stones poking out, a grassy far
//    bank with trees and a mountain behind; Affan holds a smooth round stone;
//  - the mountain: a big low-poly mountain with a crack in its side; a sharp,
//    angular rock breaks off and tumbles down the slope into the river below;
//  - the river bed (side view): sand, other stones, and water streaming past;
//    the angular rock is pushed along, rolls, knocks into other stones and
//    stirs up sand;
//  - the morphing rock: an angular rock (built from random flat cuts) whose
//    sharp corners wear away bit by bit until it is a smooth, round pebble;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { add, glow, makeTree } from '../../shared/props.js';
import { std, makeStage, gradientSky, canvasTex } from '../../shared/epkit.js';
import { makeAffan } from '../../shared/affan.js';
import { makeMama } from '../038-bawang-menangis/worlds.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));
const lerp = (a, b, k) => a + (b - a) * k;

// ------------------------------------------------------------- the morphing rock
// k = 0: sharp and angular; k = 1: a smooth, round, slightly flat pebble
export function makeRock(seed = 147, R = 0.5, { detail = 5, col = 0x8c8a86, smooth = 0xb0aca6 } = {}) {
  const geo = new THREE.IcosahedronGeometry(1, detail);
  const pos = geo.attributes.position;
  const dirs = [];
  for (let i = 0; i < pos.count; i++) dirs.push(V(pos.getX(i), pos.getY(i), pos.getZ(i)).normalize());
  const Rn = rng(seed);
  // random flat cuts (planes) make the angular rock
  const planes = [];
  const n = 11;
  for (let i = 0; i < n; i++) {
    const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996 + Rn() * 0.5;
    const nv = V(Math.cos(a) * r + (Rn() - 0.5) * 0.3, y + (Rn() - 0.5) * 0.3, Math.sin(a) * r + (Rn() - 0.5) * 0.3).normalize();
    planes.push({ n: nv, h: 0.62 + Rn() * 0.3 });
  }
  const polyR = dirs.map((d) => {
    let m = 1.5;
    for (const p of planes) {
      const c = d.dot(p.n);
      if (c > 0.02) m = Math.min(m, p.h / c);
    }
    return m;
  });
  const ell = dirs.map((d) => 1 / Math.sqrt((d.x / 0.8) ** 2 + (d.y / 0.56) ** 2 + (d.z / 0.72) ** 2));
  const mat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.9 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.scale.setScalar(R);
  const c0 = new THREE.Color(col), c1 = new THREE.Color(smooth);
  let last = -1;
  const setK = (k) => {
    k = clamp(k);
    if (Math.abs(k - last) < 0.002) return;
    last = k;
    // corners go first: the farthest points shrink fastest
    for (let i = 0; i < dirs.length; i++) {
      const target = ell[i] * 0.92;
      const r = polyR[i] > target ? lerp(polyR[i], target, Math.min(1, k * (1 + 0.8 * (polyR[i] - target)))) : lerp(polyR[i], target, k);
      pos.setXYZ(i, dirs[i].x * r, dirs[i].y * r, dirs[i].z * r);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    const w = clamp((k - 0.45) / 0.45);
    if (w > 0) {
      const nr = geo.attributes.normal;
      const e = V();
      for (let i = 0; i < dirs.length; i++) {
        const d = dirs[i];
        e.set(d.x / 0.64, d.y / 0.3136, d.z / 0.5184).normalize();
        const nx = lerp(nr.getX(i), e.x, w), ny = lerp(nr.getY(i), e.y, w), nz = lerp(nr.getZ(i), e.z, w);
        const l = Math.hypot(nx, ny, nz) || 1;
        nr.setXYZ(i, nx / l, ny / l, nz / l);
      }
      nr.needsUpdate = true;
    }
    mat.color.copy(c0).lerp(c1, k);
    mat.roughness = lerp(0.9, 0.4, k);
  };
  setK(0);
  // a corner point (world) for labels
  let far = 0;
  polyR.forEach((r, i) => { if (r > polyR[far]) far = i; });
  return { mesh, setK, corner: () => mesh.localToWorld(dirs[far].clone().multiplyScalar(polyR[far] * 0.95)) };
}

// a smooth pebble (cheap)
function pebble(parent, r, pos, col, seed) {
  const R = rng(seed);
  return add(parent, new THREE.SphereGeometry(r, 16, 12), std(col, 0.55), pos, [R() * 0.4, R() * 3, R() * 0.4], [1.1 + R() * 0.3, 0.55 + R() * 0.15, 0.9 + R() * 0.2]);
}
const PEB = [0x9a9690, 0xb0aaa0, 0x8a8680, 0xc0b8aa, 0x7e7a76, 0xa8a098];

function waterTex() {
  const t = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#3f9be0';
    g.fillRect(0, 0, w, h);
    const R = rng(1471);
    for (let i = 0; i < 40; i++) {
      g.strokeStyle = `rgba(255,255,255,${0.15 + R() * 0.35})`;
      g.lineWidth = 2 + R() * 4;
      const x = R() * w, y = R() * h, l = 20 + R() * 60;
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + l / 2, y - 4, x + l, y);
      g.stroke();
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

// a low-poly mountain, origin at its base centre
function makeMountain(h = 5, r = 4, seed = 1472, col = 0x7a8a6a) {
  const geo = new THREE.ConeGeometry(r, h, 9, 5);
  const p = geo.attributes.position;
  const R = rng(seed);
  const ph = R() * 6;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    if (y > h / 2 - 0.01) continue;
    const x0 = Math.round(x * 100) / 100, z0 = Math.round(z * 100) / 100, y0 = Math.round(y * 100) / 100;
    const j = 1 + 0.12 * Math.sin(x0 * 2.7 + z0 * 1.9 + ph) * Math.cos(y0 * 1.3 + z0 * 0.7);
    p.setXYZ(i, x * j, y + 0.12 * Math.sin(x0 * 3.1 + z0 * 2.2 + ph), z * j);
  }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: col, roughness: 0.95, flatShading: true }));
  m.position.y = h / 2;
  m.castShadow = m.receiveShadow = true;
  const g = new THREE.Group();
  g.add(m);
  return g;
}

// ------------------------------------------------------------- the river
export const A_RV = V(0.2, 0, 2.4);
export const MAMA_RV = V(-1.0, 0, 1.7);
export function buildRiver147() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x5fb0f0, 0xeaf6ff, -0.2, 0.6, 300);
  scene.add(sky);
  scene.fog = new THREE.Fog(0xdceefa, 30, 110);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8060, 1.35));
  const key = new THREE.DirectionalLight(0xfff2dc, 2.1);
  key.position.set(-6, 14, 10);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 });
  key.shadow.bias = -0.0004;
  scene.add(key);
  const R = rng(147);
  // near shore: pebbly sand
  add(scene, new THREE.PlaneGeometry(80, 30), std(0xd8c8a4, 0.95), [0, 0, 16], [-Math.PI / 2, 0, 0], [1, 1, 1], false).receiveShadow = true;
  for (let i = 0; i < 120; i++) {
    const x = (R() - 0.5) * 9, z = 1.2 + R() * 4.5;
    if (Math.hypot(x - A_RV.x, z - A_RV.z) < 0.45 || Math.hypot(x - MAMA_RV.x, z - MAMA_RV.z) < 0.45) continue;
    pebble(scene, 0.04 + R() * 0.07, [x, 0.02, z], PEB[i % PEB.length], i + 9);
  }
  // the river (flowing texture), with stones poking out
  const wTex = waterTex();
  wTex.repeat.set(6, 2);
  const water = add(scene, new THREE.PlaneGeometry(80, 8, 1, 1), new THREE.MeshStandardMaterial({ map: wTex, color: 0xffffff, roughness: 0.15, metalness: 0.1, emissive: 0x0a3060, emissiveIntensity: 0.25 }), [0, -0.02, -3], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  add(scene, new THREE.PlaneGeometry(80, 12), std(0x8a7a5a, 0.95), [0, -0.4, -3], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  for (let i = 0; i < 14; i++) pebble(scene, 0.15 + R() * 0.25, [(R() - 0.5) * 14, 0.0, -0.6 - R() * 5], PEB[i % PEB.length], 300 + i);
  // far bank, trees and a mountain
  add(scene, new THREE.PlaneGeometry(80, 60), std(0x6aae4a, 0.95), [0, 0.05, -37], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  for (let i = 0; i < 12; i++) {
    const tr = makeTree(R, { scale: 0.9 + R() * 0.6, toy: true });
    tr.position.set(-16 + i * 2.9 + R(), 0.05, -8.5 - R() * 4);
    scene.add(tr);
  }
  const mt = makeMountain(14, 11, 1473, 0x6a8a62);
  mt.position.set(4, 0, -30);
  scene.add(mt);
  const mt2 = makeMountain(10, 9, 1474, 0x7a9a6a);
  mt2.position.set(-10, 0, -26);
  scene.add(mt2);
  // Affan and Mama
  const aff = makeAffan();
  aff.root.scale.setScalar(0.6);
  scene.add(aff.root);
  const mama = makeMama();
  mama.root.scale.setScalar(0.85);
  scene.add(mama.root);
  // the smooth stone Affan holds, and a little heap of pebbles at his feet
  const stone = new THREE.Group();
  add(stone, new THREE.SphereGeometry(0.13, 40, 24), std(0x7e7a78, 0.55), [0, 0, 0], [0, 0, 0], [1.2, 0.72, 1]);
  add(stone, new THREE.TorusGeometry(0.105, 0.006, 6, 40), std(0xd8d4cc, 0.4), [0, 0.0, 0], [Math.PI / 2, 0, 0], [1.2, 1, 1], false);
  scene.add(stone);
  const heap = new THREE.Group();
  heap.position.set(A_RV.x + 0.55, 0, A_RV.z + 0.45);
  scene.add(heap);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4, d = 0.05 + 0.04 * i;
    pebble(heap, 0.05 + 0.015 * (i % 3), [Math.cos(a) * d, 0.03 + 0.02 * (i < 3 ? 1 : 0), Math.sin(a) * d], PEB[i % PEB.length], 500 + i);
  }
  const glint = glow(0xffffff, 0.18, 0);
  scene.add(glint);
  const set = (t, { stoneAt = null, glintK = 0 } = {}) => {
    wTex.offset.x = -t * 0.12;
    stone.visible = !!stoneAt;
    if (stoneAt) stone.position.copy(stoneAt);
    stone.rotation.set(0.2, t * 0.3, 0.1);
    glint.position.copy(stone.position).add(V(-0.04, 0.06, 0.08));
    glint.material.opacity = glintK * (0.6 + 0.4 * Math.sin(t * 6)) * (stoneAt ? 1 : 0);
  };
  set(0);
  return { scene, sky, aff, mama, stone, heap, set, water };
}

// ------------------------------------------------------------- the mountain
export const MT_ROCK0 = V(1.05, 3.0, 1.5);
const MT_PATH = [V(1.05, 3.0, 1.5), V(1.35, 2.5, 1.75), V(1.6, 1.9, 2.0), V(1.95, 1.2, 2.3), V(2.3, 0.55, 2.75), V(2.45, 0.2, 3.35)];
export function buildMountain147() {
  const st = makeStage({ top: 0x7ac0f4, bot: 0xfff2dc, floor: null, shadow: 8 });
  const s = st.scene;
  add(s, new THREE.CircleGeometry(30, 48), std(0x6aae4a, 0.95), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false).receiveShadow = true;
  const mt = makeMountain(6.5, 3.0, 1475, 0x8a8a82);
  s.add(mt);
  // snow-free rocky top cap and some green at the foot
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const tr = makeTree(rng(1476 + i), { scale: 0.45, toy: true });
    tr.position.set(Math.cos(a) * 3.8, 0, Math.sin(a) * 3.8 - 0.6);
    if (Math.sin(a) > 0.2 && Math.cos(a) > 0) continue;
    s.add(tr);
  }
  // a river at the foot
  const wTex = waterTex();
  wTex.repeat.set(4, 1);
  add(s, new THREE.PlaneGeometry(30, 1.6), new THREE.MeshStandardMaterial({ map: wTex, roughness: 0.15, emissive: 0x0a3060, emissiveIntensity: 0.25 }), [0, 0.02, 3.45], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  // the crack in the mountainside
  const crackM = std(0x3a3430, 0.9);
  [[0.0, 0.35, 0.5], [0.3, 0.0, -0.6], [-0.35, -0.15, 0.9], [0.35, -0.4, -0.3]].forEach(([x, y, r]) => add(s, new THREE.BoxGeometry(0.5, 0.06, 0.06), crackM, [MT_ROCK0.x - 0.1 + x, MT_ROCK0.y + y, MT_ROCK0.z - 0.25], [0, 0.6, r], [1, 1, 1], false));
  const rock = makeRock(1477, 0.38, { detail: 3 });
  s.add(rock.mesh);
  const path = new THREE.CatmullRomCurve3(MT_PATH);
  const dust = Array.from({ length: 12 }, (_, i) => {
    const g = glow(0xd8c8a8, 0.5, 0);
    g.userData.ph = i / 12;
    s.add(g);
    return g;
  });
  const bits = Array.from({ length: 8 }, (_, i) => add(s, new THREE.TetrahedronGeometry(0.07 + 0.03 * (i % 3), 0), std(0x7a7872, 0.9, { flatShading: true }), [0, 0, 0], [i, i * 2, 0], [1, 1, 1], false));
  const set = (t, { fall = 0, shake = 0, wobble = 0 } = {}) => {
    wTex.offset.x = -t * 0.15;
    const p = path.getPointAt(clamp(fall));
    rock.mesh.position.copy(p).add(V(shake * 0.03 * Math.sin(t * 40), wobble * 0.02 * Math.sin(t * 30), 0));
    rock.mesh.rotation.set(0.3 + fall * 9, 0.5, -0.2 - fall * 7);
    dust.forEach((g) => {
      const u = (t * 0.8 + g.userData.ph) % 1;
      const back = clamp(fall - 0.15 * g.userData.ph);
      g.position.copy(path.getPointAt(back)).add(V(0, 0.2 + u * 0.4, 0.1));
      g.material.opacity = 0.6 * Math.sin(Math.PI * u) * (fall > 0.02 && fall < 0.98 ? 1 : 0);
    });
    bits.forEach((b, i) => {
      const k = clamp(fall * 1.6 - 0.1);
      b.visible = fall > 0.01;
      const a = i * 0.8;
      b.position.copy(MT_ROCK0).add(V(0.5 * k + 0.25 * Math.cos(a) * k, -1.6 * k * k + 0.3 * Math.sin(a) * k, 0.4 * k));
    });
  };
  set(0);
  return { ...st, set, rock, at: () => rock.mesh.position.clone(), corner: () => rock.corner() };
}

// ------------------------------------------------------------- the river bed
export const BED_Y = 0;
export function buildBed147() {
  const st = makeStage({ top: 0x8ad0f8, bot: 0xe8f6ff, floor: null, shadow: 8 });
  const s = st.scene;
  // sand bed and banks (side view: the river flows along +x)
  add(s, new THREE.BoxGeometry(60, 2, 4), std(0xe0c890, 0.95), [0, -1, -0.5]).receiveShadow = true;
  add(s, new THREE.BoxGeometry(60, 0.6, 4), std(0x6aae4a, 0.9), [0, 3.3, -3.5]);
  // ripples in the sand
  for (let i = 0; i < 40; i++) add(s, new THREE.BoxGeometry(0.5, 0.03, 0.06), std(0xc8b078, 0.95), [-18 + i * 0.9, 0.01, 0.8 - (i % 3) * 0.9], [0, 0.2, 0], [1, 1, 1], false);
  // other stones on the bed
  const others = [];
  const R = rng(1478);
  [[-4.6, 0.5], [-1.6, 0.42], [1.4, 0.48], [4.4, 0.4], [7.2, 0.5], [-7.4, 0.45]].forEach(([x, r], i) => {
    const m = pebble(s, r, [x, r * 0.35, -0.55], PEB[i % PEB.length], 700 + i);
    others.push(m);
  });
  for (let i = 0; i < 26; i++) pebble(s, 0.08 + R() * 0.12, [-12 + R() * 24, 0.03, -1.2 - R() * 1.6], PEB[i % PEB.length], 800 + i);
  // the water: a see-through slab over the bed, and streaks flowing along it
  const waterM = new THREE.MeshPhysicalMaterial({ color: 0x5ab8f0, roughness: 0.1, transparent: true, opacity: 0.32, depthWrite: false });
  const water = add(s, new THREE.BoxGeometry(60, 2.6, 3.4), waterM, [0, 1.3, -0.5], [0, 0, 0], [1, 1, 1], false);
  water.renderOrder = 5;
  add(s, new THREE.PlaneGeometry(60, 3.4), new THREE.MeshStandardMaterial({ color: 0x7ad0ff, roughness: 0.1, transparent: true, opacity: 0.6 }), [0, 2.6, -0.5], [-Math.PI / 2, 0, 0], [1, 1, 1], false).renderOrder = 6;
  const streakM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.0, depthWrite: false });
  const streaks = Array.from({ length: 26 }, (_, i) => {
    const m = add(s, new THREE.PlaneGeometry(0.7 + (i % 3) * 0.3, 0.05), streakM.clone(), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { y: 0.3 + ((i * 0.37) % 1) * 2.1, ph: (i * 0.61) % 1, z: 1.05 };
    m.renderOrder = 7;
    return m;
  });
  // the hero rock
  const rock = makeRock(1479, 0.62);
  s.add(rock.mesh);
  // sand puffs
  const sandM = std(0xe8d098, 0.9);
  const sand = Array.from({ length: 22 }, (_, i) => add(s, new THREE.SphereGeometry(0.035 + 0.02 * (i % 3), 8, 6), sandM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false));
  // chips that flake off the corners
  const chips = Array.from({ length: 12 }, (_, i) => add(s, new THREE.TetrahedronGeometry(0.05 + 0.02 * (i % 2), 0), std(0x8c8a86, 0.9, { flatShading: true }), [0, 0, 0], [i, i, 0], [1, 1, 1], false));
  const hits = others.map(() => {
    const g = glow(0xffffff, 1.2, 0);
    s.add(g);
    return g;
  });
  // x: rock position along the bed; flow 0..1 streaks; k: smoothness; spin: extra spin;
  // sandK 0..1 sand puffs; chipK 0..1 chips; hit 0..1 bump flashes; hop
  const set = (t, { x = -6, flow = 1, k = 0.05, spin = 0, sandK = 0, chipK = 0, hit = 0, y = 0 } = {}) => {
    streaks.forEach((m) => {
      const u = (t * 0.45 + m.userData.ph) % 1;
      m.position.set(-8 + u * 16 + x * 0.6, m.userData.y + 0.05 * Math.sin(t * 3 + m.userData.ph * 9), m.userData.z);
      m.material.opacity = 0.75 * flow * Math.sin(Math.PI * u);
    });
    rock.setK(k);
    // hop over the stones it bumps into
    let hop = 0, near = 0;
    others.forEach((o, i) => {
      const d = Math.abs(x - o.position.x);
      const h = Math.max(0, 1 - d / 0.9);
      hop = Math.max(hop, h * h * 0.35);
      near = Math.max(near, h);
      hits[i].position.set(o.position.x + (x > o.position.x ? 0.25 : -0.25), 0.5, 0.3);
      hits[i].material.opacity = hit * Math.max(0, 1 - d / 0.5) * 0.9;
    });
    const ry = 0.32 + y + hop * (1 - 0.5 * k);
    rock.mesh.position.set(x, ry, 0.15);
    rock.mesh.rotation.set(0.3, 0.6, -x / 0.6 - spin);
    sand.forEach((m, i) => {
      const u = (t * 0.9 + i / sand.length) % 1;
      const a = (i / sand.length) * Math.PI * 2;
      m.visible = sandK > 0.01;
      m.position.set(x - 0.4 - u * 0.9 + 0.3 * Math.cos(a), 0.05 + u * 0.9 * (0.4 + 0.6 * Math.abs(Math.sin(a))), 0.2 + 0.5 * Math.sin(a));
      m.scale.setScalar(Math.max(0.01, sandK * (1 - u)));
    });
    chips.forEach((c, i) => {
      const u = (t * 0.6 + i / chips.length) % 1;
      const a = i * 2.1;
      c.visible = chipK > 0.01;
      c.position.set(x + Math.cos(a) * (0.55 + u * 1.2) + u * 0.8, 0.35 + Math.sin(a) * (0.45 + u * 0.6), 0.3 + 0.2 * Math.sin(a));
      c.scale.setScalar(Math.max(0.01, chipK * (1 - u)));
    });
    void near;
  };
  set(0);
  return { ...st, set, rock, at: () => rock.mesh.position.clone(), corner: () => rock.corner(), others };
}
