// Episode 146 sets:
//  - the Episode 083 park just after the rain (rain stopped, a slightly grey
//    sky, shiny puddles) with a little hole of wet mud next to Affan, where an
//    earthworm (cacing) wriggles out onto the grass; soap bubbles round
//    Affan's hands for the tip;
//  - the earthworm: a glossy pink body made of many rings (segments) with a
//    paler saddle band; the rings can light up one after another (muscle
//    rings), bulge and stretch in a travelling wave (memanjang, mengecut),
//    and show tiny bristles underneath that grip the soil;
//  - the underground cut-away (Episode 104 soil block): a tunnel that grows
//    as the worm digs, crumbs of soil, little air spaces whose oxygen bubbles
//    drift into the worm's moist skin, rotting leaves on the surface that the
//    worm pulls down, dark droppings that make the soil rich, and a droopy
//    plant that perks up;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { add, glow } from '../../shared/props.js';
import { std, canvasTex } from '../../shared/epkit.js';
import { buildPark, A_PK } from '../083-hujan/worlds.js';
import { buildSoil, makeSprout } from '../104-biji-benih/worlds.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => 1 - Math.pow(1 - clamp(x), 3);

// ------------------------------------------------------------- the worm
// radius R (world), N rings. set(t, { curve, head, len, wave, bristle, glow })
//  curve: a THREE.Curve; the head sits at arc fraction `head`, the tail at
//  head - len (fractions of the curve length); wave 0..1 peristalsis;
//  bristle 0..1 bristles out; glowK 0..1 rings light up in a travelling
//  wave; phase: wave phase (s)
export function makeWorm(R = 0.05, N = 34) {
  const root = new THREE.Group();
  const geo = new THREE.SphereGeometry(1, 20, 14);
  const segs = [];
  for (let i = 0; i < N; i++) {
    const saddle = i >= 7 && i <= 10;
    const base = saddle ? 0xf09a8a : i % 2 ? 0xd8707e : 0xe8848e;
    const m = new THREE.MeshPhysicalMaterial({ color: base, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.15, emissive: 0xffd040, emissiveIntensity: 0 });
    const mesh = new THREE.Mesh(geo, m);
    mesh.castShadow = true;
    root.add(mesh);
    // two tiny bristles on the underside of each ring
    const br = new THREE.Group();
    mesh.add(br);
    for (const sx of [-0.55, 0.55]) {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.09, 0.7, 6), std(0x5a3020, 0.6));
      b.position.set(sx, -0.95, 0);
      b.rotation.set(0.5, 0, sx * 0.6);
      br.add(b);
    }
    segs.push({ mesh, m, br, saddle });
  }
  // a rounded nose at the head end
  const q = new THREE.Quaternion(), Z = V(0, 0, 1);
  const set = (t, { curve, head = 1, len = 0.3, wave = 0, bristle = 0, glowK = 0, phase = 0, thick = 1 } = {}) => {
    root.visible = !!curve;
    if (!curve) return;
    const step = len / (N - 1);
    segs.forEach((sg, i) => {
      const s = i / (N - 1);
      const u = Math.max(0, Math.min(1, head - s * len));
      const p = curve.getPointAt(u);
      const tan = curve.getTangentAt(Math.max(0.0005, Math.min(0.9995, u)));
      // travelling wave from head to tail
      const w = Math.sin(2 * Math.PI * (s * 2.2 - phase));
      const sq = wave * w; // +1 fat and short, -1 thin and long
      const taper = (s < 0.08 ? 0.65 + 0.35 * (s / 0.08) : s > 0.85 ? 1 - 0.45 * ((s - 0.85) / 0.15) : 1) * (sg.saddle ? 1.18 : 1);
      const r = R * taper * (1 + 0.32 * sq) * thick;
      const l = Math.max(r * 0.9, (step * curve.getLength() * 0.62) * (1 - 0.3 * sq));
      sg.mesh.position.copy(p);
      q.setFromUnitVectors(Z, tan);
      sg.mesh.quaternion.copy(q);
      sg.mesh.scale.set(r, r, l);
      sg.mesh.visible = u > 0.0005 || i === 0;
      sg.br.visible = bristle > 0.01;
      sg.br.scale.setScalar(Math.max(0.01, bristle * (0.6 + 0.6 * Math.max(0, sq))));
      // muscle rings light up in a wave
      const g = glowK * (0.35 + 0.65 * Math.max(0, Math.sin(2 * Math.PI * (s * 3 - t * 1.2))));
      sg.m.emissiveIntensity = 0.55 * g;
    });
  };
  return { root, set, segs, headPos: () => segs[0].mesh.position.clone() };
}

// a rotting leaf: a curled brown leaf with holes
function makeLeaf(col = 0x9a6a32) {
  const g = new THREE.Group();
  const geo = new THREE.SphereGeometry(0.5, 18, 10);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i);
    p.setXYZ(i, x * 0.55, p.getY(i) * 0.06 + 0.12 * x * x, z * 1.0);
  }
  geo.computeVertexNormals();
  add(g, geo, std(col, 0.85, { side: THREE.DoubleSide }), [0, 0, 0]);
  add(g, new THREE.CylinderGeometry(0.012, 0.012, 1.0, 6), std(0x6a4422, 0.8), [0, 0.04, 0], [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 3; i++) add(g, new THREE.CircleGeometry(0.05 + 0.02 * i, 10), std(0x5a3a1a, 0.9), [(i - 1) * 0.12, 0.05, -0.2 + 0.18 * i], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  return g;
}

// ------------------------------------------------------------- park
export const HOLE = V(A_PK.x - 1.25, 0, A_PK.z + 1.0);
export function buildPark146() {
  const w = buildPark();
  w.umb.visible = false;
  const s = w.scene;
  // puddles
  const pudM = std(0x9ac4e8, 0.06, { metalness: 0.35 });
  [[-2.4, -0.4, 1.1], [1.6, 1.3, 0.7], [-0.2, -2.0, 0.9]].forEach(([x, z, r]) => add(s, new THREE.CircleGeometry(r, 36), pudM, [A_PK.x + x, 0.022, A_PK.z + z], [-Math.PI / 2, 0, 0], [1.4, 1, 1], false));
  // the wet mud hole
  add(s, new THREE.CircleGeometry(0.22, 24), std(0x5a3a22, 0.5), [HOLE.x, 0.026, HOLE.z], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  add(s, new THREE.TorusGeometry(0.22, 0.05, 8, 24), std(0x7a5232, 0.7), [HOLE.x, 0.03, HOLE.z], [-Math.PI / 2, 0, 0], [1, 1, 0.6], false);
  add(s, new THREE.CircleGeometry(0.11, 18), std(0x2a1a10, 0.9), [HOLE.x, 0.03, HOLE.z], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  // the worm's route: up out of the hole and along the grass
  const route = new THREE.CatmullRomCurve3([
    HOLE.clone().add(V(0, -0.7, 0)), HOLE.clone().add(V(0, -0.2, 0)), HOLE.clone().add(V(0.02, 0.06, 0.02)),
    HOLE.clone().add(V(0.12, 0.05, 0.2)), HOLE.clone().add(V(0.3, 0.05, 0.35)), HOLE.clone().add(V(0.55, 0.05, 0.4)), HOLE.clone().add(V(0.8, 0.05, 0.32)),
  ]);
  const worm = makeWorm(0.04, 30);
  s.add(worm.root);
  // soap bubbles for the tip
  const bubM = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.45, clearcoat: 1, iridescence: 1, depthWrite: false });
  const bubs = Array.from({ length: 12 }, (_, i) => {
    const m = add(s, new THREE.SphereGeometry(0.05 + 0.03 * (i % 3), 16, 12), bubM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData.ph = i / 12;
    return m;
  });
  const set = (t, { out = 1, wriggle = 1, soapK = 0, soapAt = null } = {}) => {
    w.setRain(t, 0);
    w.setNight(t, 0.12);
    worm.set(t, { curve: route, head: 0.3 + 0.7 * out, len: 0.62, wave: 0.5 * wriggle, phase: t * 0.9 });
    bubs.forEach((m) => {
      const u = (t * 0.5 + m.userData.ph) % 1;
      m.visible = soapK > 0.01 && !!soapAt;
      if (!soapAt) return;
      const a = m.userData.ph * 17;
      m.position.copy(soapAt).add(V(Math.cos(a) * 0.18, u * 0.5 - 0.05, Math.sin(a) * 0.12));
      m.scale.setScalar(soapK * Math.sin(Math.PI * Math.min(1, u * 1.2)) + 0.001);
    });
  };
  set(0);
  return { ...w, set, worm, route, wormHead: () => worm.headPos() };
}

// ------------------------------------------------------------- underground
function o2Tex() {
  return canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = 'rgba(120,200,255,0.85)';
    g.beginPath();
    g.arc(w / 2, h / 2, 58, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#ffffff';
    g.lineWidth = 8;
    g.stroke();
    g.fillStyle = '#ffffff';
    g.font = '800 54px "Baloo 2", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('O₂', w / 2, h / 2 + 4);
  });
}
export const FRONT_Z = 0.62;
// the tunnel the worm digs, on the front face of the soil block
const TUN = [V(-2.6, -2.7, 0), V(-1.6, -2.5, 0), V(-0.6, -2.2, 0), V(0.2, -1.75, 0), V(0.6, -1.2, 0), V(0.5, -0.6, 0), V(0.3, -0.05, 0)];
export function buildSoil146() {
  const w = buildSoil();
  w.g.visible = false;
  w.set(0, {});
  const s = w.scene;
  const R = rng(146);
  // darker, richer crumbs and little air spaces on the front face
  const airs = [];
  for (let i = 0; i < 16; i++) {
    const p = V(-2.7 + R() * 5.4, -0.4 - R() * 3.5, 0.53);
    add(s, new THREE.CircleGeometry(0.07 + R() * 0.07, 12), new THREE.MeshBasicMaterial({ color: 0xc8a888 }), [p.x, p.y, p.z], [0, 0, 0], [1.4, 1, 1], false);
    airs.push(p);
  }
  // the tunnel (grows as the worm digs)
  const curve = new THREE.CatmullRomCurve3(TUN.map((p) => p.clone()));
  const tunM = std(0x3a2414, 0.95);
  const tun = add(s, new THREE.TubeGeometry(curve, 120, 0.2, 10), tunM, [0, 0, 0.53], [0, 0, 0], [1, 1, 0.1], false);
  const tunN = tun.geometry.index.count;
  const wormCurve = new THREE.CatmullRomCurve3(TUN.map((p) => p.clone().setZ(FRONT_Z)));
  const worm = makeWorm(0.13, 34);
  s.add(worm.root);
  // soil crumbs pushed aside at the digging head
  const crumbM = std(0x8a6038, 0.95, { flatShading: true });
  const crumbs = Array.from({ length: 10 }, (_, i) => add(s, new THREE.IcosahedronGeometry(0.05 + 0.02 * (i % 3), 0), crumbM, [0, 0, 0], [i, i * 2, 0], [1, 1, 1], false));
  // oxygen bubbles
  const oTex = o2Tex();
  const o2 = Array.from({ length: 10 }, (_, i) => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: oTex, transparent: true, depthWrite: false, depthTest: false }));
    sp.renderOrder = 10;
    sp.userData = { ph: i / 10, from: airs[(i * 5) % airs.length] };
    s.add(sp);
    return sp;
  });
  // moist shine on the skin
  const shine = Array.from({ length: 6 }, (_, i) => {
    const g = glow(0xbfe8ff, 0.4, 0);
    g.userData.ph = i / 6;
    s.add(g);
    return g;
  });
  // rotting leaves on the surface, one pulled down by the worm
  const leaves = [[-1.8, 0.4, 0.2, 0x9a6a32], [1.3, -0.3, 2.4, 0x8a5a2a], [-0.6, 0.2, 1.2, 0xa8783a]].map(([x, z, ry, c]) => {
    const l = makeLeaf(c);
    l.position.set(x, 0.06, z);
    l.rotation.y = ry;
    l.scale.setScalar(0.9);
    s.add(l);
    return l;
  });
  const eatLeaf = makeLeaf(0xa06c30);
  s.add(eatLeaf);
  // droppings (castings)
  const castM = std(0x2e1a0e, 0.8);
  const casts = Array.from({ length: 9 }, (_, i) => add(s, new THREE.SphereGeometry(0.07, 10, 8), castM, [0, 0, 0], [0, 0, 0], [1.3, 0.9, 1], false));
  // rich dark soil patch that spreads round the castings
  const richTex = canvasTex(256, 256, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2);
    gr.addColorStop(0, 'rgba(40,24,12,1)');
    gr.addColorStop(0.6, 'rgba(40,24,12,0.7)');
    gr.addColorStop(1, 'rgba(40,24,12,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  });
  const rich = add(s, new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: richTex, transparent: true, opacity: 0, depthWrite: false }), [1.2, -0.7, 0.535], [0, 0, 0], [1.1, 0.75, 1], false);
  // a plant that perks up
  const plant = makeSprout();
  plant.root.position.set(1.6, 0.02, 0.2);
  plant.root.scale.setScalar(1.25);
  s.add(plant.root);
  const sparkle = Array.from({ length: 8 }, (_, i) => {
    const g = glow(0xfff080, 0.35, 0);
    g.userData.ph = i / 8;
    s.add(g);
    return g;
  });
  const wormAt = (u) => wormCurve.getPointAt(clamp(u));
  // dig 0..1 tunnel drawn; head 0..1 worm head along the tunnel; wave, bristle, glowK;
  // breathe 0..1 O2 bubbles; wetK 0..1 shine; eat 0..1 leaf pulled in; poo 0..1 castings;
  // richK 0..1 soil darkens; perk 0..1 plant perks up
  const set = (t, { worm: wOn = 1, dig = 1, head = 0.75, len = 0.4, wave = 0, bristle = 0, glowK = 0, phase = 0, breathe = 0, wetK = 0, eat = 0, poo = 0, richK = 0, perk = 0, crumbK = 0 } = {}) => {
    tun.geometry.setDrawRange(0, Math.floor((tunN * clamp(dig)) / 6) * 6);
    tun.visible = dig > 0.005;
    worm.set(t, wOn ? { curve: wormCurve, head, len, wave, bristle, glowK, phase } : {});
    const hp = wormAt(head);
    crumbs.forEach((c, i) => {
      const a = (i / crumbs.length) * Math.PI * 2 + t * 0.6;
      const r = 0.25 + 0.1 * Math.sin(t * 5 + i);
      c.visible = crumbK > 0.01;
      c.position.copy(hp).add(V(Math.cos(a) * r, Math.sin(a) * r, 0.05));
      c.scale.setScalar(Math.max(0.01, crumbK));
    });
    o2.forEach((sp) => {
      const u = (t * 0.45 + sp.userData.ph) % 1;
      const tgt = wormAt(head - (0.1 + 0.8 * sp.userData.ph) * len).add(V(0, 0, 0.2));
      const p = sp.userData.from.clone().setZ(0.75).lerp(tgt, ease(u));
      sp.position.copy(p);
      const k = breathe * Math.sin(Math.PI * Math.min(1, u * 1.1));
      sp.visible = k > 0.03;
      sp.scale.setScalar(0.3 * k);
    });
    shine.forEach((g) => {
      const u = (t * 0.6 + g.userData.ph) % 1;
      g.position.copy(wormAt(head - g.userData.ph * len * 0.9)).add(V(0, 0.08, 0.15));
      g.material.opacity = 0.8 * wetK * Math.sin(Math.PI * u);
    });
    // the leaf: from the surface near the tunnel mouth down into the tunnel
    const mouth = V(0.3, 0.1, FRONT_Z + 0.1);
    const ek = ease(eat);
    eatLeaf.visible = eat < 0.98;
    eatLeaf.position.copy(mouth).add(V(0.15 * (1 - ek), -0.45 * ek, 0.1 * ek));
    eatLeaf.rotation.set(0.25 + 1.2 * ek, 0.4, 0.3 * ek);
    eatLeaf.scale.setScalar(1.1 * (1 - 0.85 * eat));
    casts.forEach((c, i) => {
      const k = clamp(poo * 1.6 - i * 0.07);
      c.visible = k > 0.01;
      c.position.set(0.95 + (i % 3) * 0.2 + 0.05 * (i % 2), -0.45 - Math.floor(i / 3) * 0.2, 0.6);
      c.scale.set(1.3 * ease(k), 0.9 * ease(k), ease(k));
    });
    rich.material.opacity = 0.6 * richK;
    plant.set({ grow: 1, hook: 0.9 * (1 - perk), open: 0.5 + 0.5 * perk, h: 0.7 + 0.35 * perk, leafS: 1.4 + 0.7 * perk });
    plant.root.rotation.z = 0.25 * (1 - perk);
    sparkle.forEach((g) => {
      const u = (t * 0.6 + g.userData.ph) % 1;
      const a = g.userData.ph * 12;
      g.position.set(1.6 + Math.cos(a) * 0.5, 0.3 + u * 1.2, 0.4);
      g.material.opacity = 0.9 * perk * Math.sin(Math.PI * u);
    });
  };
  set(0);
  return { ...w, set, worm, wormAt, curve: wormCurve, plantTip: () => plant.root.localToWorld(plant.tip.clone()), leafPos: () => eatLeaf.position.clone() };
}
