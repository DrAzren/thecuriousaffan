// Episode 073 sets:
//  - the Episode 053 park (day, and dusk via setNight) with Affan;
//  - the light lab: a sun sends a white beam into a glass prism, which fans it
//    out into the seven rainbow colours;
//  - the air box: coloured light "photons" fly in from the sun; red, orange,
//    yellow and green pass straight through, blue bounces off the tiny air
//    particles and scatters everywhere;
//  - the sky diagram: a curved Earth with its air shell; at noon the sunlight
//    crosses a thin layer of air, at dusk a long one, losing its blue on the way;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { add, glow } from '../../shared/props.js';
import { std, gradientSky } from '../../shared/epkit.js';
import { buildPark53, A_PK, PLAY_SCALE } from '../053-siang-malam/worlds.js';

export { A_PK, PLAY_SCALE };
export const RAINBOW = [0xff3b3b, 0xff8a1e, 0xffd81e, 0x3fd25a, 0x2f8bff, 0x4a4adf, 0x9a4adf];

// ------------------------------------------------------------------ park
export function buildPark() {
  const w = buildPark53();
  w.ball.visible = false;
  return w;
}

// ------------------------------------------------------------- light lab
export const SUN_L = new THREE.Vector3(0, 9.5, 0);
export const PRISM = new THREE.Vector3(0, 4.2, 0);
export function buildLightLab() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x1a2350, 0x0a0f24, -0.5, 0.8);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xdfe6ff, 0x303050, 1.2));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(-4, 6, 9);
  scene.add(key);
  const R = rng(73);
  for (let i = 0; i < 40; i++) {
    const s = glow(0xffffff, 0.15 + R() * 0.2, 0.5 + R() * 0.4);
    s.position.set((R() - 0.5) * 22, -4 + R() * 18, -8 - R() * 6);
    scene.add(s);
  }
  // the sun
  const sun = add(scene, new THREE.SphereGeometry(1.3, 32, 24), new THREE.MeshBasicMaterial({ color: 0xffe27a }), SUN_L.toArray(), [0, 0, 0], [1, 1, 1], false);
  const corona = glow(0xffd04a, 6, 0.85);
  corona.position.copy(SUN_L);
  scene.add(corona);
  // white beam from the sun to the prism
  const beamMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, toneMapped: false });
  const beam = add(scene, new THREE.CylinderGeometry(0.16, 0.16, 1, 16), beamMat, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const beamGlow = glow(0xffffff, 1, 0.5);
  scene.add(beamGlow);
  // the prism (a glass triangle)
  const shape = new THREE.Shape();
  shape.moveTo(0, 1.1);
  shape.lineTo(-1.0, -0.6);
  shape.lineTo(1.0, -0.6);
  shape.closePath();
  const pg = new THREE.ExtrudeGeometry(shape, { depth: 1.0, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2 });
  pg.translate(0, 0, -0.5);
  const prism = add(scene, pg, new THREE.MeshStandardMaterial({ color: 0xe8f6ff, roughness: 0.1, metalness: 0, transparent: true, opacity: 0.8, emissive: 0x9ab8d8, emissiveIntensity: 0.6 }), PRISM.toArray());
  // the rainbow fan
  const rays = RAINBOW.map((c) => {
    const m = add(scene, new THREE.CylinderGeometry(0.12, 0.12, 1, 12), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.95, toneMapped: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    const gl = glow(c, 1, 0.45);
    scene.add(gl);
    return { m, gl };
  });
  const Y = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3();
  const seg = (m, gl, a, b, w = 1) => {
    d.subVectors(b, a);
    const len = d.length();
    m.visible = gl.visible = len > 0.01;
    if (!m.visible) return;
    m.position.copy(a).addScaledVector(d, 0.5);
    m.quaternion.setFromUnitVectors(Y, d.clone().normalize());
    m.scale.set(w, len, w);
    gl.position.copy(m.position);
    gl.scale.set(Math.max(0.8, len * 0.3), Math.max(0.8, len * 0.3), 1);
  };
  // k: beam progress 0..1 (sun -> prism); split: 0..1 rainbow progress
  function set(k, split) {
    const top = SUN_L.clone().add(new THREE.Vector3(0, -1.3, 0));
    const hit = PRISM.clone().add(new THREE.Vector3(0, 0.9, 0));
    seg(beam, beamGlow, top, top.clone().lerp(hit, k));
    const exit = PRISM.clone().add(new THREE.Vector3(0, -0.5, 0));
    rays.forEach((r, i) => {
      const ang = -Math.PI / 2 + (i - 3) * 0.13;
      const end = exit.clone().add(new THREE.Vector3(Math.cos(ang) * 6.5, Math.sin(ang) * 6.5, 0));
      seg(r.m, r.gl, exit, exit.clone().lerp(end, split), 1);
      if (split <= 0.01) r.m.visible = r.gl.visible = false;
    });
  }
  set(0, 0);
  return { scene, sky, sun, corona, prism, set };
}

// ---------------------------------------------------------------- air box
// photons: travel from x = -7 to x = +7. Blue ones bounce off particles.
export function buildAirBox() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x1c2a5c, 0x0a1230, -0.3, 0.8);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8090a0, 1.4));
  const key = new THREE.DirectionalLight(0xffffff, 1.5);
  key.position.set(-4, 6, 9);
  scene.add(key);
  const R = rng(731);
  // the sun on the left
  const sunP = new THREE.Vector3(-6.5, 6.2, -1);
  add(scene, new THREE.SphereGeometry(1.1, 32, 24), new THREE.MeshBasicMaterial({ color: 0xffe27a }), sunP.toArray(), [0, 0, 0], [1, 1, 1], false);
  const corona = glow(0xffd04a, 5, 0.85);
  corona.position.copy(sunP);
  scene.add(corona);
  // tiny air particles (nitrogen and oxygen, drawn huge so we can see them)
  const parts = [];
  const pm = [std(0x9fd0ff, 0.3, { emissive: 0x2a5a8a, emissiveIntensity: 0.4 }), std(0xd0e8ff, 0.3, { emissive: 0x3a5a7a, emissiveIntensity: 0.4 })];
  for (let i = 0; i < 46; i++) {
    const g = new THREE.Group();
    const p = new THREE.Vector3(-4.5 + R() * 9, -2 + R() * 9, -1.5 + R() * 3);
    g.position.copy(p);
    // a molecule: two balls
    add(g, new THREE.SphereGeometry(0.16, 14, 10), pm[i % 2], [-0.1, 0, 0], [0, 0, 0], [1, 1, 1], false);
    add(g, new THREE.SphereGeometry(0.16, 14, 10), pm[i % 2], [0.1, 0, 0], [0, 0, 0], [1, 1, 1], false);
    g.rotation.set(R() * 3, R() * 3, R() * 3);
    g.userData = { p, ph: R() * 6 };
    scene.add(g);
    parts.push(g);
  }
  // photon paths
  const paths = [];
  for (let i = 0; i < 28; i++) {
    const c = RAINBOW[i % 7];
    const blue = c === 0x2f8bff || c === 0x4a4adf;
    const y0 = -1.5 + R() * 8;
    const pts = [new THREE.Vector3(-7, y0, 0)];
    if (blue) {
      let p = new THREE.Vector3(-4 + R() * 2, y0, 0);
      pts.push(p.clone());
      for (let k = 0; k < 4; k++) {
        p = new THREE.Vector3(-4.5 + R() * 9, -2 + R() * 9, -1 + R() * 2);
        pts.push(p.clone());
      }
      pts.push(new THREE.Vector3((R() - 0.5) * 30, (R() - 0.3) * 30, 6 + R() * 4));
    } else {
      pts.push(new THREE.Vector3(9, y0 + (R() - 0.5) * 0.4, 0));
    }
    const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', blue ? 0.2 : 0.5);
    const head = glow(c, 2.2, 1);
    scene.add(head);
    const trail = Array.from({ length: 6 }, (_, k) => {
      const s = glow(c, 1.7 - k * 0.18, 0.8 - k * 0.1);
      scene.add(s);
      return s;
    });
    paths.push({ curve, head, trail, blue, start: R() * 4, speed: blue ? 0.16 : 0.24 + R() * 0.05 });
  }
  // t: time; on: photon stream on (0..1); blueOnly: highlight the blue scattering
  function update(t, on, t0, { dimWarm = 0 } = {}) {
    parts.forEach((g) => {
      const u = g.userData;
      g.position.set(u.p.x + 0.08 * Math.sin(t * 2 + u.ph), u.p.y + 0.08 * Math.cos(t * 1.7 + u.ph), u.p.z);
      g.rotation.y += 0;
    });
    paths.forEach((p) => {
      const u = ((t - t0) * p.speed + p.start * 0.25) % 1.4;
      const vis = on > 0.01 && t > t0 && u <= 1;
      const op = (p.blue ? 1 : 1 - 0.7 * dimWarm) * on;
      p.head.visible = vis;
      if (vis) {
        p.head.position.copy(p.curve.getPoint(Math.min(1, u)));
        p.head.material.opacity = 0.95 * op;
      }
      p.trail.forEach((s, k) => {
        const uu = u - (k + 1) * 0.02;
        s.visible = vis && uu > 0;
        if (s.visible) {
          s.position.copy(p.curve.getPoint(Math.min(1, uu)));
          s.material.opacity = (0.6 - k * 0.09) * op;
        }
      });
    });
  }
  update(0, 0, 0);
  return { scene, sky, parts, update, sunP };
}

// ------------------------------------------------------------ sky diagram
export const EARTH_R = 7;
export const ATMO_R = 8.6;
export function buildSkyDiagram() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x0f1838, 0x050a1c, -0.5, 0.8);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xdfe6ff, 0x203040, 1.2));
  const key = new THREE.DirectionalLight(0xffffff, 1.8);
  key.position.set(-3, 8, 10);
  scene.add(key);
  const R = rng(732);
  for (let i = 0; i < 60; i++) {
    const s = glow(0xffffff, 0.12 + R() * 0.2, 0.4 + R() * 0.5);
    s.position.set((R() - 0.5) * 40, -6 + R() * 26, -10 - R() * 6);
    scene.add(s);
  }
  const earth = new THREE.Group();
  earth.position.set(0, -EARTH_R, 0);
  scene.add(earth);
  add(earth, new THREE.SphereGeometry(EARTH_R, 64, 48), std(0x3f9a5a, 0.8, { emissive: 0x0a2010, emissiveIntensity: 0.3 }), [0, 0, 0]);
  // a few continents/seas patches
  for (let i = 0; i < 10; i++) {
    const a = R() * Math.PI * 2, b = (R() - 0.5) * 2;
    const p = new THREE.Vector3(Math.cos(a) * Math.cos(b), Math.sin(b), Math.sin(a) * Math.cos(b)).multiplyScalar(EARTH_R * 0.995);
    const m = add(earth, new THREE.SphereGeometry(1.4 + R() * 1.2, 16, 12), std(0x2f7bd8, 0.5), p.toArray(), [0, 0, 0], [1, 1, 0.15], false);
    m.lookAt(earth.position.clone().add(p.clone().multiplyScalar(2)));
  }
  const atmo = add(earth, new THREE.SphereGeometry(ATMO_R, 64, 48), new THREE.MeshBasicMaterial({ color: 0x5fb8ff, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  // a little person pin standing on top of the Earth
  const pin = new THREE.Group();
  pin.position.set(0, 0, 0.6);
  pin.scale.setScalar(1.8);
  scene.add(pin);
  add(pin, new THREE.CapsuleGeometry(0.16, 0.35, 6, 12), std(0x1c2752, 0.6), [0, 0.35, 0]);
  add(pin, new THREE.SphereGeometry(0.2, 16, 12), std(0xe8a57c, 0.6), [0, 0.82, 0]);
  add(pin, new THREE.SphereGeometry(0.21, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.45), std(0x22160f, 0.5), [0, 0.86, 0]);
  // the sun (moves) and its beam made of glowing beads
  const sun = add(scene, new THREE.SphereGeometry(1.1, 32, 24), new THREE.MeshBasicMaterial({ color: 0xffe27a }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const corona = glow(0xffd04a, 5, 0.85);
  scene.add(corona);
  const beads = Array.from({ length: 40 }, () => {
    const s = glow(0xffffff, 0.55, 0.9);
    scene.add(s);
    return s;
  });
  const lost = Array.from({ length: 26 }, (_, i) => {
    const s = glow(0x3f8bff, 0.45, 0.9);
    s.userData = { k: R(), dir: new THREE.Vector3((R() - 0.5) * 2, R() * 1.6 + 0.2, (R() - 0.5) * 1.2).normalize(), ph: R() };
    scene.add(s);
    return s;
  });
  const white = new THREE.Color(0xfff8e8), orange = new THREE.Color(0xff7a2a);
  const tgt = new THREE.Vector3(0, 1.5, 0.6);
  // sunA: sun angle above the horizon (rad, PI/2 = noon); t: time; redden: 0..1
  function set(sunA, t, { redden = 0, scatter = 0 } = {}) {
    const sp = new THREE.Vector3(Math.cos(sunA) * 11.5, Math.sin(sunA) * 11.5 - 0.8, 0.6);
    sun.position.copy(sp);
    corona.position.copy(sp);
    const c = new THREE.Color();
    beads.forEach((b, i) => {
      const u = i / (beads.length - 1);
      b.position.copy(sp).lerp(tgt, u);
      // inside the air shell? colour shifts towards orange along the path
      const r = b.position.clone().sub(new THREE.Vector3(0, -EARTH_R, 0)).length();
      const inAir = r < ATMO_R ? 1 : 0;
      c.copy(white).lerp(orange, redden * u * inAir);
      b.material.color.copy(c);
      b.material.opacity = 0.75 + 0.2 * Math.sin(t * 8 - i * 0.6);
    });
    lost.forEach((s) => {
      const u = s.userData;
      const along = 0.45 + 0.5 * u.k;
      const base = sp.clone().lerp(tgt, along);
      const life = (t * 0.7 + u.ph) % 1;
      s.visible = scatter > 0.01;
      s.position.copy(base).addScaledVector(u.dir, life * 3.0);
      s.material.opacity = 0.9 * scatter * (1 - life);
    });
    void t;
  }
  set(Math.PI / 2, 0);
  return { scene, sky, earth, atmo, pin, sun, set, tgt };
}
