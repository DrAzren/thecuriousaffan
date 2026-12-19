// Episode 144 sets:
//  - the Episode 063 park at night (lamp posts, twinkling stars, the moon)
//    with a shooting star that can streak across the sky, and Mama (v1
//    makeMama() from Episode 038) for the tip;
//  - space: a field of stars, one big glowing star, a lumpy space rock, and
//    a huge Earth (Episode 053 map) with a blue layer of air; the rock dives
//    into the air very fast, rubs against the air (streaming air dots), turns
//    hot and orange, burns with a fiery tail, shrinks and is gone;
//  - (in the park) a tiny grain of sand on Affan's fingertip.
import * as THREE from 'three';
import { add, glow, glowTex, makeStars } from '../../shared/props.js';
import { std } from '../../shared/epkit.js';
import { rng, lerp } from '../../shared/core.js';
import { buildPark63, makeStarSprite, twinkle } from '../063-bintang-berkelip/worlds.js';
import { earthTex } from '../053-siang-malam/worlds.js';
import { makeMama } from '../038-bawang-menangis/worlds.js';
import { A_PK } from '../_lib/b3sets.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ------------------------------------------------------------- shooting star
// a bright head with a fading tail of glow sprites
export function makeMeteor(n = 26, color = 0xfff0c0, tail = 0xffb060) {
  const g = new THREE.Group();
  const head = makeStarSprite(1, color);
  g.add(head);
  const tMat = (i) => new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(color).lerp(new THREE.Color(tail), i / n), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  const trail = Array.from({ length: n }, (_, i) => {
    const s = new THREE.Sprite(tMat(i));
    g.add(s);
    return s;
  });
  // p: head position, dir: direction of travel, len: tail length, size, a: opacity
  const set = (p, dir, len, size, a = 1) => {
    g.visible = a > 0.01;
    head.position.copy(p);
    head.scale.setScalar(size * 2.2);
    head.material.opacity = a;
    const d = dir.clone().normalize();
    trail.forEach((s, i) => {
      const u = (i + 1) / n;
      s.position.copy(p).addScaledVector(d, -len * u);
      s.scale.setScalar(size * lerp(1.3, 0.25, u));
      s.material.opacity = a * (1 - u) * 0.9;
    });
  };
  set(V(0, 0, 0), V(1, 0, 0), 1, 1, 0);
  return { g, set };
}

// ------------------------------------------------------------- park at night
export const MAMA_P = V(A_PK.x + 1.15, 0, A_PK.z - 0.25);
export function buildPark144() {
  const w = buildPark63();
  w.ball.visible = false;
  const met = makeMeteor();
  w.scene.add(met.g);
  const mama = makeMama();
  mama.root.scale.setScalar(0.62);
  mama.root.position.copy(MAMA_P);
  mama.root.visible = false;
  w.scene.add(mama.root);
  // a tiny grain of sand (with a sparkle) for Affan's fingertip
  const grain = add(w.scene, new THREE.IcosahedronGeometry(0.0055, 0), std(0xf0d090, 0.5, { flatShading: true, emissive: 0x6a5020, emissiveIntensity: 0.6 }), [0, 0, 0], [0.4, 0.7, 0.2], [1.1, 0.8, 1], false);
  grain.visible = false;
  const gSpark = makeStarSprite(0.035, 0xfff6d0);
  gSpark.visible = false;
  w.scene.add(gSpark);
  const tip = () => w.aff.parts.arms.R.index.localToWorld(V(0, -0.19, 0));
  const setGrain = (t, k) => {
    grain.visible = gSpark.visible = k > 0.01;
    if (!grain.visible) return;
    grain.position.copy(tip()).add(V(0, 0.004, 0.004));
    grain.scale.set(1.1 * k, 0.8 * k, k);
    grain.rotation.y = 0.7 + t * 0.4;
    gSpark.position.copy(grain.position).add(V(0.005, 0.005, 0.004));
    gSpark.material.opacity = k * (0.55 + 0.45 * Math.sin(t * 5));
  };
  const night = (t) => {
    w.setNight(t, 1);
    w.heroes.forEach((s) => {
      const k = twinkle(t, s.userData.seed);
      s.scale.setScalar(s.userData.base * (0.6 + 0.6 * k));
      s.material.opacity = 0.5 + 0.5 * k;
    });
  };
  // a streak across the sky, relative to a camera: from p0 to p1 (world), k 0..1
  const streak = (p0, p1, k, size = 1.2, len = 14, a = 1) => {
    const d = p1.clone().sub(p0);
    const fade = Math.min(1, k * 6) * Math.min(1, (1 - k) * 4);
    met.set(p0.clone().addScaledVector(d, k), d, len * Math.min(1, k * 3), size, a * Math.max(0, fade));
  };
  return { ...w, met, mama, night, streak, setGrain, tip, grain };
}

// ------------------------------------------------------------- space
export const ER = 60; // Earth radius; its top is at y = 0
export const AIR = 3.2; // thickness of the air layer
export const STAR_AT = V(260, 10, 0);
function lumpyRock(r, seed) {
  const geo = new THREE.IcosahedronGeometry(r, 2);
  const p = geo.attributes.position;
  const R = rng(seed);
  const k = [R() * 6, R() * 6, R() * 6];
  const cols = [];
  const cA = new THREE.Color(0x8a8078), cB = new THREE.Color(0x5e554e), cC = new THREE.Color(0xa89a88);
  for (let i = 0; i < p.count; i++) {
    const v = V(p.getX(i), p.getY(i), p.getZ(i)).normalize();
    const b = 1 + 0.18 * Math.sin(v.x * 3.1 + k[0]) * Math.cos(v.y * 2.7 + k[1]) + 0.12 * Math.sin(v.z * 5.3 + k[2]) + 0.06 * Math.sin(v.x * 9 + v.y * 7);
    p.setXYZ(i, v.x * r * b * 1.15, v.y * r * b * 0.9, v.z * r * b);
    const c = cA.clone().lerp(cB, 0.5 + 0.5 * Math.sin(v.x * 7 + v.z * 5)).lerp(cC, 0.3 + 0.3 * Math.cos(v.y * 8));
    cols.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  geo.computeVertexNormals();
  return geo;
}
export function buildSpace144() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050a20);
  const stars = makeStars(1800, 400, 144);
  const stars2 = makeStars(1800, 400, 1444);
  stars2.rotation.x = Math.PI;
  scene.add(stars, stars2);
  scene.add(new THREE.AmbientLight(0x8090c0, 1.1));
  const rim = new THREE.DirectionalLight(0xbcd0ff, 1.2);
  rim.position.set(10, 5, 20);
  scene.add(rim);
  const sun = new THREE.DirectionalLight(0xfff2e0, 2.2);
  sun.position.set(-20, 30, 25);
  scene.add(sun);
  // the Earth and its air
  const earth = add(scene, new THREE.SphereGeometry(ER, 128, 64), new THREE.MeshStandardMaterial({ map: earthTex(), roughness: 0.85, emissive: 0x0a1a3a, emissiveIntensity: 0.35 }), [0, -ER, 0], [0.3, 0.6, 0], [1, 1, 1], false);
  const airM = new THREE.MeshBasicMaterial({ color: 0x5ab0ff, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide });
  const air = add(scene, new THREE.SphereGeometry(ER + AIR, 128, 64), airM, [0, -ER, 0], [0, 0, 0], [1, 1, 1], false);
  const airRimM = new THREE.MeshBasicMaterial({ color: 0x9ad8ff, transparent: true, opacity: 0.18, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending });
  add(scene, new THREE.SphereGeometry(ER + AIR * 1.6, 128, 64), airRimM, [0, -ER, 0], [0, 0, 0], [1, 1, 1], false);
  // one big star (for "bukan bintang")
  const bigStar = new THREE.Group();
  bigStar.position.copy(STAR_AT);
  scene.add(bigStar);
  add(bigStar, new THREE.SphereGeometry(2.2, 40, 24), new THREE.MeshBasicMaterial({ color: 0xfff0b0 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  bigStar.add(glow(0xffc850, 14, 0.9));
  bigStar.add(glow(0xfff6d0, 7, 0.9));
  const starSp = makeStarSprite(16, 0xfff2c8);
  bigStar.add(starSp);
  // the space rock
  const rock = new THREE.Group();
  scene.add(rock);
  const rockM = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, flatShading: true, roughness: 0.9, emissive: 0xff6a10, emissiveIntensity: 0 });
  const rockMesh = add(rock, lumpyRock(0.5, 1441), rockM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const hot = glow(0xff8a2a, 3.2, 0);
  rock.add(hot);
  const hot2 = glow(0xffe28a, 1.6, 0);
  rock.add(hot2);
  // fiery tail
  const fire = Array.from({ length: 30 }, (_, i) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(0xffe08a).lerp(new THREE.Color(0xff4a10), i / 30), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    scene.add(s);
    return s;
  });
  // air dots streaming past the rock
  const R = rng(1442);
  const dotM = new THREE.MeshBasicMaterial({ color: 0xcfeaff, transparent: true, opacity: 0.8 });
  const dots = Array.from({ length: 70 }, () => {
    const m = add(scene, new THREE.CapsuleGeometry(0.03, 0.25, 3, 6), dotM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { a: R(), b: R(), c: R(), sp: 0.7 + R() * 0.6 };
    return m;
  });
  // speed streaks in space
  const lineM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 });
  const lines = Array.from({ length: 20 }, () => {
    const m = add(scene, new THREE.BoxGeometry(0.02, 0.02, 1), lineM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { a: R(), b: R(), c: R() };
    return m;
  });
  const up = V(0, 0, 1);
  // pos: rock position, dir: travel direction, heat 0..1 (orange glow), burn 0..1
  // (fiery tail), size: rock scale, air 0..1 (streaming air dots), speed 0..1 (streaks)
  const set = (t, { pos = V(0, 10, 0), dir = V(1, -0.4, 0), heat = 0, burn = 0, size = 1, air: airK = 0, speed = 0, starK = 1, rockK = 1 } = {}) => {
    stars.userData.update(t);
    stars2.userData.update(t);
    bigStar.visible = starK > 0.01;
    starSp.scale.setScalar(16 * (0.9 + 0.1 * Math.sin(t * 6)));
    const d = dir.clone().normalize();
    rock.visible = rockK > 0.01 && size > 0.01;
    rock.position.copy(pos);
    rockMesh.rotation.set(t * 1.3, t * 0.9, t * 0.4);
    rock.scale.setScalar(Math.max(0.001, size));
    rockM.emissiveIntensity = 1.4 * heat;
    rockM.color.setHex(0xffffff).lerp(new THREE.Color(0xffb070), heat);
    hot.material.opacity = 0.9 * heat;
    hot.scale.setScalar(3.2 * (1 + 0.6 * burn) * (0.95 + 0.05 * Math.sin(t * 30)));
    hot2.material.opacity = 0.9 * burn;
    fire.forEach((s, i) => {
      const u = (i + 1) / fire.length;
      const L = 7 * burn + 1.5 * heat;
      s.visible = burn + heat > 0.02;
      s.position.copy(pos).addScaledVector(d, -L * u * (0.9 + 0.1 * Math.sin(t * 20 + i)));
      s.position.y += 0.08 * Math.sin(t * 25 + i * 1.7) * u;
      s.scale.setScalar((1.6 * burn + 0.7 * heat) * lerp(1.0, 0.3, u) * Math.max(0.4, size) + 0.01);
      s.material.opacity = Math.min(1, burn + heat * 0.6) * (1 - u) * 0.9;
    });
    // air dots rush past (against the direction of travel), squeezed near the front
    const side = V(-d.y, d.x, 0);
    dots.forEach((m) => {
      const { a, b, c, sp } = m.userData;
      m.visible = airK > 0.01;
      const u = ((t * 2.2 * sp + a) % 1);
      const along = lerp(5, -6, u), off = (b - 0.5) * 3.2, z = (c - 0.5) * 2.4;
      const squeeze = Math.exp(-Math.max(0, along) * 0.8);
      const p = pos.clone().addScaledVector(d, along).addScaledVector(side, off * (1 - 0.5 * squeeze)).add(V(0, 0, z * (1 - 0.5 * squeeze)));
      m.position.copy(p);
      m.quaternion.setFromUnitVectors(V(0, 1, 0), d);
      m.scale.setScalar(airK);
      dotM.color.setHex(0xcfeaff).lerp(new THREE.Color(0xffc080), heat * squeeze);
    });
    lines.forEach((m) => {
      const { a, b, c } = m.userData;
      m.visible = speed > 0.01;
      const u = (t * 3 + a) % 1;
      m.position.copy(pos).addScaledVector(d, lerp(8, -10, u)).addScaledVector(side, (b - 0.5) * 7).add(V(0, 0, (c - 0.5) * 5));
      m.quaternion.setFromUnitVectors(up, d);
      m.scale.set(1, 1, 3 * speed);
    });
    lineM.opacity = 0.5 * speed;
    scene.updateMatrixWorld(true);
  };
  set(0);
  return { scene, set, rock, earth, starAt: () => STAR_AT.clone() };
}
