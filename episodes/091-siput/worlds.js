// Episode 091 sets:
//  - a garden snail: a soft slimy foot and head, eyes on the tips of the two
//    upper tentacles (they pull in), two short lower tentacles, and a coiled
//    shell built as a widening spiral tube whose coil count can grow
//    ("the shell grows little by little with the snail"); the soft body can
//    slide back into the shell;
//  - the Episode 052 park with the hibiscus bush, a snail on the ground by it;
//  - the macro garden: mossy ground, pebbles, grass blades and a giant leaf,
//    a shiny slime trail and a bird that swoops in (the danger);
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { add, glowTex } from '../../shared/props.js';
import { std, gradientSky, canvasTex } from '../../shared/epkit.js';
import { buildPark52, A_PK } from '../052-ulat-rama-rama/worlds.js';
import { makeBird } from '../073-cili-pedas/worlds.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ------------------------------------------------------------------ snail
const shellTex = canvasTex(512, 64, (g, W, H) => {
  g.fillStyle = '#b8743a';
  g.fillRect(0, 0, W, H);
  for (let x = 0; x < W; x += 14) {
    g.fillStyle = x % 28 ? 'rgba(255,230,190,0.25)' : 'rgba(90,50,20,0.25)';
    g.fillRect(x, 0, 4, H);
  }
  g.fillStyle = '#6a3a18';
  g.fillRect(0, H * 0.22, W, H * 0.14);
  g.fillStyle = '#f0c890';
  g.fillRect(0, H * 0.6, W, H * 0.1);
});
class Spiral extends THREE.Curve {
  constructor(t0, t1, a = 0.05, b = 0.18) {
    super();
    Object.assign(this, { t0, t1, a, b });
  }
  getPoint(u, out = new THREE.Vector3()) {
    const th = this.t0 + u * (this.t1 - this.t0);
    const r = this.a * Math.exp(this.b * th);
    return out.set(r * Math.cos(th), r * Math.sin(th), 0.25 * (1 - u) * 0.3);
  }
}
const shellCache = new Map();
function shellGeo(th1) {
  const key = Math.round(th1 * 50) / 50;
  if (shellCache.has(key)) return shellCache.get(key);
  const path = new Spiral(0, key);
  const SEG = 220, RAD = 18;
  const geo = new THREE.TubeGeometry(path, SEG, 1, RAD, false);
  const pos = geo.attributes.position;
  const c = V(0, 0, 0), v = V(0, 0, 0);
  for (let i = 0; i <= SEG; i++) {
    path.getPointAt(i / SEG, c);
    const k = 0.36 * Math.hypot(c.x, c.y) + 0.004;
    for (let j = 0; j <= RAD; j++) {
      const idx = i * (RAD + 1) + j;
      v.fromBufferAttribute(pos, idx).sub(c).multiplyScalar(k).add(c);
      pos.setXYZ(idx, v.x, v.y, v.z);
    }
  }
  geo.computeVertexNormals();
  shellCache.set(key, geo);
  return geo;
}

export function makeSnail() {
  const root = new THREE.Group();
  const skin = std(0xcdb08a, 0.3, { emissive: 0x2a1a0a, emissiveIntensity: 0.15 });
  const soft = new THREE.Group();
  root.add(soft);
  const foot = add(soft, new THREE.CapsuleGeometry(0.28, 1.9, 8, 18), skin, [0.05, 0.2, 0], [0, 0, Math.PI / 2], [1, 1, 1.25]);
  foot.scale.set(0.7, 1, 1.2);
  add(soft, new THREE.SphereGeometry(0.3, 18, 14), skin, [0.85, 0.34, 0]);
  const head = new THREE.Group();
  head.position.set(1.08, 0.46, 0);
  soft.add(head);
  add(head, new THREE.SphereGeometry(0.3, 20, 16), skin, [0, 0, 0], [0, 0, 0], [1.15, 1, 1]);
  add(head, new THREE.TorusGeometry(0.08, 0.018, 6, 14, Math.PI), std(0x6a4a30, 0.5), [0.32, -0.08, 0], [0, Math.PI / 2, Math.PI]);
  const stalks = [];
  const eyeM = new THREE.MeshStandardMaterial({ color: 0x1a1410, roughness: 0.2 });
  for (const s of [-1, 1]) {
    // upper tentacle with the eye on its tip
    const piv = new THREE.Group();
    piv.position.set(0.12, 0.2, s * 0.12);
    piv.rotation.set(s * 0.25, 0, -0.45);
    head.add(piv);
    const st = add(piv, new THREE.CylinderGeometry(0.035, 0.06, 1, 10), skin, [0, 0.5, 0]);
    const eye = add(piv, new THREE.SphereGeometry(0.075, 14, 10), eyeM, [0, 1, 0]);
    add(eye, new THREE.SphereGeometry(0.025, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), [0.04, 0.03, 0.05]);
    stalks.push({ piv, st, eye });
    // lower tentacle
    add(head, new THREE.CylinderGeometry(0.03, 0.05, 0.22, 8), skin, [0.3, -0.12, s * 0.12], [s * 0.3, 0, -1.25]);
  }
  const shell = new THREE.Group();
  shell.position.set(-0.2, 0.95, 0);
  root.add(shell);
  const shellMat = new THREE.MeshStandardMaterial({ map: shellTex, roughness: 0.4 });
  const shellMesh = new THREE.Mesh(shellGeo(4 * Math.PI), shellMat);
  shellMesh.castShadow = true;
  shell.add(shellMesh);
  add(shell, new THREE.SphereGeometry(0.05, 10, 8), shellMat, [0, 0, 0.05]);
  // hide: 0 out, 1 inside the shell; eye: tentacle length 0..1; coils: spiral end angle (radians);
  // crawl: phase for a gentle ripple
  const set = ({ hide = 0, eye = 1, coils = 4 * Math.PI, crawl = 0 } = {}) => {
    shellMesh.geometry = shellGeo(coils);
    const rEnd = 0.05 * Math.exp(0.18 * coils);
    const ss = 0.75 / rEnd; // keep the shell sized to the body
    shell.scale.setScalar(Math.min(1.8, ss) * 1.0);
    shellMesh.rotation.z = -Math.PI / 2 - coils + 0.35;
    shell.position.y = 0.95 - 0.35 * hide;
    const h = THREE.MathUtils.clamp(hide, 0, 1);
    soft.scale.set(1 - 0.8 * h, 1 - 0.55 * h, 1 - 0.4 * h);
    soft.position.set(-0.25 * h, 0, 0);
    soft.visible = h < 0.98;
    const e = Math.max(0.04, eye * (1 - h));
    stalks.forEach(({ st, eye: ey }) => {
      st.scale.y = e;
      st.position.y = 0.5 * e;
      ey.position.y = e;
      ey.scale.setScalar(0.6 + 0.4 * Math.min(1, e * 3));
    });
    foot.scale.x = 0.7 * (1 + 0.05 * Math.sin(crawl * 6));
    head.position.y = 0.46 + 0.03 * Math.sin(crawl * 6 + 1);
  };
  set();
  return { root, soft, head, shell, stalks, set };
}

// -------------------------------------------------------------------- park
export function buildPark91() {
  const w = buildPark52();
  w.ghost.root.visible = false;
  w.caterpillar.root.visible = false;
  w.nib.visible = false;
  w.fly.root.visible = false;
  const snail = makeSnail();
  snail.root.scale.setScalar(0.14);
  snail.root.position.set(A_PK.x - 0.75, 0.02, A_PK.z + 0.55);
  snail.root.rotation.y = -0.3;
  w.scene.add(snail.root);
  return { ...w, snail };
}

// ------------------------------------------------------------ macro garden
export function buildMacro91() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0xcfeeb0, 0x5a9a48);
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x3a5a2a, 1.4));
  const key = new THREE.DirectionalLight(0xfff4e0, 1.8);
  key.position.set(3, 9, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 });
  scene.add(key);
  const R = rng(910);
  const bokMat = new THREE.SpriteMaterial({ map: glowTex, color: 0xf0ffd0, transparent: true, opacity: 0.35, depthWrite: false });
  for (let i = 0; i < 50; i++) {
    const b = new THREE.Sprite(bokMat);
    b.position.set(-16 + R() * 32, -1 + R() * 9, -10 - R() * 6);
    b.scale.setScalar(1 + R() * 2.5);
    scene.add(b);
  }
  const ground = add(scene, new THREE.CircleGeometry(16, 48), std(0x6a8a3a, 0.95), [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  ground.receiveShadow = true;
  const grass = std(0x4a9a3a, 0.7, { side: THREE.DoubleSide });
  for (let i = 0; i < 70; i++) {
    const x = -12 + R() * 24, z = -7 + R() * 5;
    add(scene, new THREE.ConeGeometry(0.08, 1.2 + R() * 1.6, 4), grass, [x, 0.7, z], [(R() - 0.5) * 0.4, R() * 3, (R() - 0.5) * 0.4], [1, 1, 0.2]);
  }
  const pebble = std(0xa8a090, 0.8, { flatShading: true });
  for (let i = 0; i < 16; i++) add(scene, new THREE.IcosahedronGeometry(0.15 + R() * 0.35, 1), pebble, [-9 + R() * 18, 0.08, -3 + R() * 4], [R(), R(), R()], [1, 0.55, 1]);
  // a giant leaf behind
  const leaf = new THREE.Shape();
  leaf.moveTo(0, 0);
  leaf.quadraticCurveTo(2.4, 2.2, 0, 6.5);
  leaf.quadraticCurveTo(-2.4, 2.2, 0, 0);
  const lg = add(scene, new THREE.ShapeGeometry(leaf, 16), std(0x3f9a3a, 0.6, { side: THREE.DoubleSide }), [-3.6, 0, -2.6], [-0.35, 0.4, 0.5]);
  lg.receiveShadow = true;
  // slime trail (grows behind the snail)
  const trail = add(scene, new THREE.PlaneGeometry(1, 0.5), new THREE.MeshStandardMaterial({ color: 0xe8f4ff, roughness: 0.05, metalness: 0.4, transparent: true, opacity: 0.55 }), [0, 0.012, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  const snail = makeSnail();
  scene.add(snail.root);
  const bird = makeBird(0x3fa2ff);
  bird.root.visible = false;
  scene.add(bird.root);
  const setTrail = (x0, x1) => {
    trail.visible = x1 - x0 > 0.02;
    trail.scale.x = Math.max(0.01, x1 - x0);
    trail.position.x = (x0 + x1) / 2;
  };
  setTrail(0, 0);
  return { scene, sky, snail, bird, trail, setTrail };
}
