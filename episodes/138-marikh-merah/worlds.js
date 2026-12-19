// Episode 138 sets:
//  - the Episode 053 park at night (stars, lamp posts on) with a small red
//    planet (Mars) shining in the sky for Affan to point at;
//  - Mars in space (stars from shared/props.js, like the Episode 114/117/123
//    space sets): a grey-brown planet that a layer of red rust dust spreads
//    over, with dust swirling round it;
//  - the soil close-up: a chunk of Martian ground with shiny grey iron bits;
//    little blue oxygen balls drift in and the iron turns orange-brown rust;
//    an old nail beside it rusts the same way;
//  - the Mars landscape: red ground, rocks and hills under a dusty orange sky,
//    red dust blowing across; Olympus Mons, a huge wide volcano, rises behind,
//    with a small grey Everest beside it to compare (no numbers);
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow, makeStars } from '../../shared/props.js';
import { std, makeStage, canvasTex, gradientSky } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { buildPark53, A_PK } from '../053-siang-malam/worlds.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));
const lerp = (a, b, k) => a + (b - a) * k;

// ------------------------------------------------------------- park at night
export const MARS_SKY = V(A_PK.x + 6, 11, A_PK.z - 36.6);
export function buildPark138() {
  const w = buildPark53();
  w.ball.visible = false;
  const mars = new THREE.Group();
  mars.position.copy(MARS_SKY);
  w.scene.add(mars);
  add(mars, new THREE.SphereGeometry(1.0, 24, 16), new THREE.MeshBasicMaterial({ color: 0xff5a2a, fog: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const g1 = glow(0xff6a3a, 6.5, 0.95);
  g1.material.fog = false;
  mars.add(g1);
  const g2 = glow(0xffc0a0, 2.8, 1);
  g2.material.fog = false;
  mars.add(g2);
  // a soft moonlight fill so Affan's face reads at night
  const fill = new THREE.DirectionalLight(0xc8d4ff, 1.1);
  fill.position.set(A_PK.x - 2, 4, A_PK.z + 8);
  fill.target.position.copy(A_PK);
  w.scene.add(fill, fill.target);
  const set = (t, { night = 1, pulse = 0 } = {}) => {
    w.setNight(t, night);
    const s = 1 + 0.08 * Math.sin(t * 3) + 0.35 * pulse;
    mars.scale.setScalar(s);
  };
  set(0);
  return { ...w, mars, set };
}

// ------------------------------------------------------------- textures
function marsTex(rust) {
  return canvasTex(1024, 512, (g, w, h) => {
    const R = rng(138);
    g.fillStyle = rust ? '#d0562a' : '#7a6e64';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) {
      const x = R() * w, y = h * 0.15 + R() * h * 0.7, r = 20 + R() * 90;
      g.fillStyle = rust ? `rgba(${120 + R() * 60},${40 + R() * 30},20,0.35)` : `rgba(${80 + R() * 40},${76 + R() * 30},70,0.35)`;
      g.beginPath();
      g.ellipse(x, y, r * 1.6, r * 0.7, R(), 0, Math.PI * 2);
      g.fill();
    }
    // the long canyon
    g.strokeStyle = rust ? 'rgba(110,30,10,0.6)' : 'rgba(50,46,44,0.6)';
    g.lineWidth = 14;
    g.beginPath();
    g.moveTo(380, 270);
    g.bezierCurveTo(470, 250, 560, 290, 690, 268);
    g.stroke();
    for (let i = 0; i < 40; i++) {
      const x = R() * w, y = h * 0.1 + R() * h * 0.8, r = 4 + R() * 16;
      g.strokeStyle = rust ? 'rgba(90,25,10,0.45)' : 'rgba(40,40,40,0.45)';
      g.lineWidth = 3;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.stroke();
    }
    // polar caps
    g.fillStyle = 'rgba(255,255,255,0.9)';
    g.fillRect(0, 0, w, 22);
    g.fillRect(0, h - 16, w, 16);
  });
}
function dustSprite() {
  return canvasTex(128, 128, (g) => {
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (let i = 0; i <= 10; i++) {
      const u = i / 10;
      r.addColorStop(u, `rgba(${Math.round(250 - 40 * u)},${Math.round(160 - 60 * u)},${Math.round(110 - 50 * u)},${(0.7 * Math.pow(1 - u, 2)).toFixed(3)})`);
    }
    g.fillStyle = r;
    g.fillRect(0, 0, 128, 128);
  });
}
const DUST = dustSprite();

function spaceScene(seed) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x070a22);
  const s1 = makeStars(1400, 300, seed);
  const s2 = makeStars(1400, 300, seed + 100);
  s2.rotation.x = Math.PI;
  scene.add(s1, s2);
  scene.add(new THREE.AmbientLight(0x8a8aaa, 0.8));
  const sun = new THREE.DirectionalLight(0xfff0e0, 2.6);
  sun.position.set(-8, 6, 10);
  scene.add(sun);
  return { scene, stars: [s1, s2] };
}

// ------------------------------------------------------------- Mars globe
export const MR = 2.6;
export function buildMarsGlobe() {
  const sp = spaceScene(138);
  const { scene } = sp;
  const planet = new THREE.Group();
  scene.add(planet);
  add(planet, new THREE.SphereGeometry(MR, 64, 40), new THREE.MeshStandardMaterial({ map: marsTex(false), roughness: 0.9 }), [0, 0, 0], [0.2, 0, 0], [1, 1, 1], false);
  const redM = new THREE.MeshStandardMaterial({ map: marsTex(true), roughness: 0.9, transparent: true, opacity: 0 });
  add(planet, new THREE.SphereGeometry(MR * 1.006, 64, 40), redM, [0, 0, 0], [0.2, 0, 0], [1, 1, 1], false);
  const hazeM = new THREE.MeshBasicMaterial({ color: 0xff7a40, transparent: true, opacity: 0, side: THREE.BackSide, depthWrite: false, blending: THREE.AdditiveBlending });
  add(scene, new THREE.SphereGeometry(MR * 1.06, 48, 32), hazeM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // dust puffs swirling round the planet
  const R = rng(1381);
  const puffs = Array.from({ length: 70 }, () => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: DUST, transparent: true, depthWrite: false, opacity: 0 }));
    scene.add(s);
    return { s, a: R() * Math.PI * 2, lat: (R() - 0.5) * 2.4, r: MR * (1.02 + R() * 0.14), sp: 0.3 + R() * 0.5, sz: 0.5 + R() * 0.7, ph: R() };
  });
  // cover 0..1: rust-red dust covers the planet; storm 0..1: dust swirls
  const set = (t, { cover = 0, storm = 0, spin = 0.08 } = {}) => {
    planet.rotation.y = t * spin;
    redM.opacity = cover;
    hazeM.opacity = 0.18 * cover;
    puffs.forEach((p, i) => {
      const a = p.a + t * p.sp;
      const cl = Math.cos(p.lat);
      p.s.position.set(Math.cos(a) * cl * p.r, Math.sin(p.lat) * p.r, Math.sin(a) * cl * p.r);
      p.s.scale.setScalar(p.sz);
      p.s.material.opacity = storm * clamp(storm * 1.4 - (i / puffs.length) * 0.4) * (0.5 + 0.3 * Math.sin(t * 2 + i));
    });
    sp.stars.forEach((s) => s.userData.update(t));
  };
  set(0);
  return { scene, planet, set };
}

// ------------------------------------------------------------- soil + nail
// the soil chunk sits at the origin (top at y = 0), the nail lies to its right
export function buildSoil() {
  const st = makeStage({ top: 0x2a1a4a, bot: 0x8a4a5a, floor: null });
  const { scene } = st;
  const stars = makeStars(900, 200, 1382);
  scene.add(stars);
  const R = rng(1383);
  // chunk of ground: rounded slab with a lumpy top
  const chunk = new THREE.Group();
  scene.add(chunk);
  const soilM = std(0x8a7a6c, 0.95, { flatShading: true });
  const RUST = new THREE.Color(0xc8521e), SOIL0 = new THREE.Color(0x8a7a6c);
  const top = new THREE.CylinderGeometry(2.4, 2.2, 1.2, 40, 4);
  const p = top.attributes.position;
  for (let i = 0; i < p.count; i++) if (p.getY(i) > 0.55) p.setY(i, p.getY(i) + 0.12 * Math.sin(p.getX(i) * 3) * Math.cos(p.getZ(i) * 2.6));
  top.computeVertexNormals();
  add(chunk, top, soilM, [0, -0.6, 0]);
  add(chunk, new THREE.CylinderGeometry(2.2, 1.4, 1.2, 40), std(0x6a5a50, 0.95), [0, -1.8, 0]);
  // pebbles
  for (let i = 0; i < 14; i++) {
    const a = R() * Math.PI * 2, r = 0.4 + R() * 1.7;
    add(chunk, new THREE.DodecahedronGeometry(0.1 + R() * 0.12, 0), soilM, [Math.cos(a) * r, 0.05, Math.sin(a) * r], [R() * 3, R() * 3, 0]);
  }
  // iron bits: shiny grey nuggets that rust
  const ironM = new THREE.MeshStandardMaterial({ color: 0xc8ccd8, roughness: 0.3, metalness: 0.35, emissive: 0x50586a, emissiveIntensity: 0.5, flatShading: true });
  const IRON0 = new THREE.Color(0xc8ccd8), RUSTI = new THREE.Color(0xd2601e);
  const iron = [];
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2 + R() * 0.3, r = 0.35 + R() * 1.75;
    const m = add(chunk, new THREE.OctahedronGeometry(0.13 + R() * 0.07, 0), ironM, [Math.cos(a) * r, 0.1 + R() * 0.05, Math.sin(a) * r], [R() * 3, R() * 3, R() * 3]);
    iron.push(m);
  }
  // oxygen balls drifting in
  const oxM = std(0x5ab8ff, 0.3, { emissive: 0x1a5ad0, emissiveIntensity: 0.5 });
  const ox = Array.from({ length: 8 }, (_, i) => {
    const g = new THREE.Group();
    add(g, new THREE.SphereGeometry(0.13, 16, 12), oxM, [-0.09, 0, 0], [0, 0, 0], [1, 1, 1], false);
    add(g, new THREE.SphereGeometry(0.13, 16, 12), oxM, [0.09, 0, 0], [0, 0, 0], [1, 1, 1], false);
    scene.add(g);
    return { g, to: iron[(i * 2 + 1) % iron.length], from: V(-3 + R() * 6, 2.4 + R() * 1.2, -1 + R() * 2), ph: R() * 0.3 };
  });
  // the old nail (lies on its side, point to +x)
  const nail = new THREE.Group();
  scene.add(nail);
  const nailM = new THREE.MeshStandardMaterial({ color: 0xb8bcc8, roughness: 0.3, metalness: 0.85, emissive: 0x202428, emissiveIntensity: 0.4 });
  add(nail, new THREE.CylinderGeometry(0.09, 0.09, 2.2, 16), nailM, [0, 0, 0], [0, 0, Math.PI / 2]);
  add(nail, new THREE.ConeGeometry(0.09, 0.3, 16), nailM, [1.25, 0, 0], [0, 0, -Math.PI / 2]);
  add(nail, new THREE.CylinderGeometry(0.26, 0.26, 0.07, 24), nailM, [-1.12, 0, 0], [0, 0, Math.PI / 2]);
  // rust patches on the nail
  const spotM = std(0xb8501a, 0.95, { transparent: true, opacity: 0, flatShading: true });
  const spots = [];
  for (let i = 0; i < 12; i++) spots.push(add(nail, new THREE.SphereGeometry(0.07 + R() * 0.03, 8, 6), spotM, [-0.95 + R() * 2.1, (R() - 0.5) * 0.08, (R() - 0.5) * 0.08], [0, 0, 0], [1.6, 1.05, 1.05], false));
  // rust 0..1 iron (and soil) turn rusty; oxy 0..1 oxygen arrives; nailK shows the nail; nailRust
  const set = (t, { oxy = 0, rust = 0, nailK = 0, nailRust = 0, glint = 1 } = {}) => {
    stars.userData.update(t);
    ironM.color.copy(IRON0).lerp(RUSTI, rust);
    ironM.metalness = 0.35 * (1 - rust);
    ironM.roughness = lerp(0.3, 0.95, rust);
    ironM.emissiveIntensity = 0.5 * (1 - rust) * glint;
    soilM.color.copy(SOIL0).lerp(RUST, rust * 0.85);
    ox.forEach((o, i) => {
      const k = clamp((oxy - o.ph) / 0.7);
      const target = o.to.getWorldPosition(V()).add(V(0, 0.18, 0));
      o.g.position.copy(o.from).lerp(target, k * k * (3 - 2 * k));
      o.g.position.y += 0.08 * Math.sin(t * 4 + i) * (1 - k);
      o.g.rotation.z = t * 2 + i;
      const sc = (oxy > 0 ? 1 : 0) * (1 - clamp((rust - 0.3) / 0.5));
      o.g.scale.setScalar(Math.max(0.001, sc));
      o.g.visible = sc > 0.01;
    });
    nail.visible = nailK > 0.01;
    nail.position.set(lerp(6, 0.3, nailK), 0.2, 1.7);
    nail.rotation.set(0.25, -0.35, 0.12);
    nailM.color.copy(IRON0).lerp(new THREE.Color(0x9a4a22), nailRust * 0.7);
    nailM.metalness = 0.85 * (1 - nailRust * 0.7);
    spotM.opacity = nailRust;
    spots.forEach((s, i) => s.scale.set(1.6, 1.05, 1.05).multiplyScalar(Math.max(0.01, clamp(nailRust * 1.6 - i / 12 * 0.6))));
  };
  set(0);
  return { scene, set, iron: (i) => iron[i].getWorldPosition(V()), ox: (i) => ox[i].g.position.clone(), nail: () => nail.position.clone() };
}

// ------------------------------------------------------------- Mars landscape
export const OLY = V(0, 0, -40);
export function buildMarsLand() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0xc8805a, 0xf0b890, -0.05, 0.5, 600);
  scene.add(sky);
  scene.fog = new THREE.Fog(0xe0a07a, 30, 160);
  scene.add(new THREE.HemisphereLight(0xffe0c8, 0x8a3a1a, 1.5));
  const sun = new THREE.DirectionalLight(0xfff0dc, 2.0);
  sun.position.set(-10, 14, 8);
  scene.add(sun);
  const R = rng(1384);
  // ground
  const gGeo = new THREE.PlaneGeometry(400, 400, 80, 80);
  const gp = gGeo.attributes.position;
  for (let i = 0; i < gp.count; i++) {
    const x = gp.getX(i), y = gp.getY(i);
    gp.setZ(i, 0.35 * Math.sin(x * 0.3) * Math.cos(y * 0.25) + 0.2 * Math.sin(x * 0.9 + y * 0.7));
  }
  gGeo.computeVertexNormals();
  add(scene, gGeo, std(0xc8582a, 0.95, { flatShading: true }), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false).receiveShadow = true;
  // rocks and small hills
  const rockM = std(0xa0441e, 0.9, { flatShading: true });
  for (let i = 0; i < 40; i++) {
    const x = (R() - 0.5) * 30, z = 6 - R() * 30;
    add(scene, new THREE.DodecahedronGeometry(0.15 + R() * 0.5, 0), rockM, [x, 0.05, z], [R() * 3, R() * 3, 0], [1, 0.6 + R() * 0.4, 1]);
  }
  for (const [x, z, r] of [[-26, -40, 9], [30, -45, 11], [-45, -70, 14], [50, -80, 16]]) add(scene, new THREE.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), std(0xb05028, 0.95, { flatShading: true }), [x, -1, z], [0, 0, 0], [1, 0.35, 1], false);
  // Olympus Mons: a huge wide shield volcano with a caldera on top
  const oly = new THREE.Group();
  oly.position.copy(OLY);
  scene.add(oly);
  const H = 9.5, W = 14;
  const prof = [];
  for (let i = 0; i <= 24; i++) {
    const u = i / 24;
    // steep cliff round the foot, then a wide gentle dome
    const r = u < 0.15 ? lerp(W, W * 0.9, u / 0.15) : lerp(W * 0.9, 2.9, Math.pow((u - 0.15) / 0.85, 2.2));
    prof.push(new THREE.Vector2(r, H * u));
  }
  prof.push(new THREE.Vector2(2.1, H - 0.8));
  prof.push(new THREE.Vector2(0.1, H - 0.8));
  add(oly, new THREE.LatheGeometry(prof, 64), std(0xb4562a, 0.9, { flatShading: true }), [0, -0.5, 0]);
  add(oly, new THREE.TorusGeometry(2.4, 0.25, 8, 40), std(0x8a3a18, 0.9), [0, H - 0.5, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
  // a small grey Everest beside it, to compare (same scale)
  const ev = new THREE.Group();
  ev.position.set(OLY.x + 19, 0, OLY.z + 2);
  scene.add(ev);
  const evH = H / 2.4;
  add(ev, new THREE.ConeGeometry(evH * 0.9, evH, 7), std(0x9aa0b4, 0.8, { flatShading: true, emissive: 0x30384a, emissiveIntensity: 0.6 }), [0, evH / 2 - 0.3, 0]);
  add(ev, new THREE.ConeGeometry(evH * 0.32, evH * 0.36, 7), std(0xffffff, 0.6, { flatShading: true }), [0, evH - evH * 0.18 - 0.2, 0]);
  const evRing = add(ev, new THREE.RingGeometry(evH * 1.0, evH * 1.08, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, side: THREE.DoubleSide }), [0, 0.3, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  // blowing dust
  const puffs = Array.from({ length: 90 }, () => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: DUST, transparent: true, depthWrite: false, opacity: 0, fog: false }));
    scene.add(s);
    return { s, x0: R() * 60, y: 0.3 + R() * 9, z: 4 - R() * 40, sz: 1.6 + R() * 3.5, sp: 4 + R() * 5, ph: R() * 6 };
  });
  const set = (t, { dust = 0, olyK = 1, evK = 0 } = {}) => {
    puffs.forEach((p, i) => {
      const x = ((p.x0 + t * p.sp) % 60) - 30;
      p.s.position.set(x, p.y + 0.5 * Math.sin(t + p.ph), p.z);
      p.s.scale.setScalar(p.sz);
      p.s.material.opacity = dust * 0.85 * Math.sin(Math.PI * ((x + 30) / 60));
    });
    oly.visible = olyK > 0;
    ev.visible = evK > 0.01;
    ev.scale.setScalar(Math.max(0.01, evK));
    evRing.material.opacity = 0.6 * evK;
  };
  set(0);
  return { scene, set, olyTop: () => OLY.clone().add(V(0, H, 0)), evTop: () => ev.position.clone().add(V(0, evH, 0)) };
}
