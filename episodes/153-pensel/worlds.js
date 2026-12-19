// Episode 153 sets:
//  - the Episode 031 living room: Affan sits on the teal sofa at a little
//    wooden desk with a sheet of paper, a yellow pencil (pink eraser, silver
//    band, sharpened wood and a dark grey tip) and a blue pencil box; the
//    pencil draws a doodle (a sun, a house and a spiral) line by line;
//  - the pencil studio: a giant pencil cut open along its length to show its
//    grey core, with a pile of grey graphite and a pile of brown clay whose
//    grains stream into the core (mixed); a red "no lead" sign;
//  - graphite up close: a stack of thin dark grey sheets with a honeycomb
//    pattern that slide over each other;
//  - writing up close: the pencil tip writing "Affan" on paper while tiny
//    graphite flakes come off the tip and stick to the paper as the line;
//  - one long line: a strip of paper running from the front to the horizon,
//    with the pencil racing away along it drawing the line;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { add, glowTex } from '../../shared/props.js';
import { std, makeStage, gradientSky, canvasTex } from '../../shared/epkit.js';
import { rng } from '../../shared/core.js';
import { buildLivingRoom } from '../031-geletek-diri-sendiri/worlds.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));
export const A_SOFA = V(-1.4, 0.16, -1.9);

// ------------------------------------------------------------- pencil
// along +y: tip at y=0, eraser at the top (length L); group origin at the tip
export function makePencil(L = 1.0, r = 0.045) {
  const g = new THREE.Group();
  const coneH = r * 3.4;
  const body = L - coneH - r * 2.4;
  add(g, new THREE.CylinderGeometry(r, r, body, 6), std(0xffc21a, 0.45, { emissive: 0x5a3a00, emissiveIntensity: 0.15 }), [0, coneH + body / 2, 0], [0, 0, 0], [1, 1, 1], false);
  add(g, new THREE.CylinderGeometry(r * 1.03, r * 1.03, r * 1.2, 16), std(0xc8ccd4, 0.25, { metalness: 0.6 }), [0, coneH + body + r * 0.6, 0], [0, 0, 0], [1, 1, 1], false);
  add(g, new THREE.CylinderGeometry(r * 0.98, r * 0.98, r * 1.2, 16), std(0xff7a9a, 0.6), [0, coneH + body + r * 1.8, 0], [0, 0, 0], [1, 1, 1], false);
  add(g, new THREE.SphereGeometry(r * 0.98, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), std(0xff7a9a, 0.6), [0, coneH + body + r * 2.4, 0], [0, 0, 0], [1, 0.4, 1], false);
  add(g, new THREE.CylinderGeometry(r, r * 0.3, coneH * 0.7, 6), std(0xf2d2a0, 0.8), [0, coneH * 0.3 + coneH * 0.35, 0], [0, 0, 0], [1, 1, 1], false);
  add(g, new THREE.CylinderGeometry(r * 0.3, 0.004, coneH * 0.3, 8), std(0x3a3e46, 0.35, { metalness: 0.3 }), [0, coneH * 0.15, 0], [0, 0, 0], [1, 1, 1], false);
  return g;
}

// ------------------------------------------------------------- the doodle
const DOODLE = (() => {
  const P = [];
  const sun = [];
  for (let i = 0; i <= 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    sun.push([180 + 70 * Math.cos(a), 170 + 70 * Math.sin(a)]);
  }
  P.push(sun);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    P.push([[180 + 90 * Math.cos(a), 170 + 90 * Math.sin(a)], [180 + 125 * Math.cos(a), 170 + 125 * Math.sin(a)]]);
  }
  P.push([[460, 560], [460, 380], [600, 270], [740, 380], [740, 560], [460, 560]]);
  P.push([[565, 560], [565, 470], [635, 470], [635, 560]]);
  const sp = [];
  for (let i = 0; i <= 80; i++) {
    const a = i * 0.25, rr = 4 + i * 1.6;
    sp.push([860 + rr * Math.cos(a), 230 + rr * Math.sin(a)]);
  }
  P.push(sp);
  // length per polyline
  const segs = [];
  let total = 0;
  for (const pl of P) for (let i = 1; i < pl.length; i++) {
    const l = Math.hypot(pl[i][0] - pl[i - 1][0], pl[i][1] - pl[i - 1][1]);
    segs.push({ a: pl[i - 1], b: pl[i], l, start: i === 1 });
    total += l;
  }
  return { segs, total };
})();

function makePaper(w, h, cw, ch) {
  const c = document.createElement('canvas');
  c.width = cw;
  c.height = ch;
  const g = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const clear = () => {
    g.fillStyle = '#fffdf6';
    g.fillRect(0, 0, cw, ch);
    g.strokeStyle = 'rgba(120,170,230,0.35)';
    g.lineWidth = 3;
    for (let y = ch * 0.12; y < ch; y += ch * 0.09) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(cw, y);
      g.stroke();
    }
  };
  clear();
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
  mesh.rotation.x = -Math.PI / 2;
  return { mesh, g, tex, clear, cw, ch };
}

// draw the doodle up to k (0..1); returns the pen point in canvas px
function drawDoodle(p, k) {
  p.clear();
  const g = p.g;
  g.strokeStyle = '#3a3e46';
  g.lineWidth = 9;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  let left = k * DOODLE.total;
  let pen = DOODLE.segs[0].a;
  g.beginPath();
  for (const s of DOODLE.segs) {
    if (left <= 0) break;
    if (s.start) g.moveTo(s.a[0], s.a[1]);
    const f = Math.min(1, left / s.l);
    pen = [s.a[0] + (s.b[0] - s.a[0]) * f, s.a[1] + (s.b[1] - s.a[1]) * f];
    g.lineTo(pen[0], pen[1]);
    left -= s.l;
  }
  g.stroke();
  p.tex.needsUpdate = true;
  return pen;
}

// ------------------------------------------------------------- living room + desk
export function buildRoom153() {
  const w = buildLivingRoom();
  w.kak.root.visible = false;
  const s = w.scene;
  const A = A_SOFA;
  const desk = new THREE.Group();
  desk.position.set(A.x, 0, A.z + 1.25);
  s.add(desk);
  const wood = std(0xd89a5a, 0.6);
  const TOP = 1.62;
  add(desk, new RoundedBoxGeometry(2.4, 0.1, 1.0, 2, 0.03), wood, [0, TOP - 0.05, 0]);
  for (const [x, z] of [[-1.05, -0.4], [1.05, -0.4], [-1.05, 0.4], [1.05, 0.4]]) add(desk, new THREE.CylinderGeometry(0.06, 0.05, TOP - 0.1, 10), std(0xb87a3a, 0.6), [x, (TOP - 0.1) / 2, z]);
  const paper = makePaper(1.1, 0.78, 1024, 724);
  paper.mesh.position.set(0.05, TOP + 0.005, 0.05);
  paper.mesh.rotation.z = 0.06;
  desk.add(paper.mesh);
  // pencil box
  const box = new THREE.Group();
  box.position.set(-0.85, TOP, -0.2);
  box.rotation.y = 0.25;
  desk.add(box);
  add(box, new RoundedBoxGeometry(0.62, 0.14, 0.24, 2, 0.04), std(0x3f8cff, 0.45), [0, 0.07, 0]);
  add(box, new RoundedBoxGeometry(0.62, 0.05, 0.24, 2, 0.02), std(0x2f6fdf, 0.45), [0, 0.16, -0.1], [-1.2, 0, 0]);
  add(box, new THREE.CircleGeometry(0.035, 12), std(0xffcf33, 0.4), [0.2, 0.08, 0.125]);
  const pencil = makePencil(0.62, 0.028);
  s.add(pencil);
  const PEN_DIR = V(-0.35, 1, -0.45).normalize();
  const up = V(0, 1, 0);
  const tmp = V();
  // doodle 0..1 how much is drawn; boxK 0..1 the pencil goes into the box
  // hand: when given (a world point), the pencil is simply held up in the hand
  const set = (t, { doodle = 0, boxK = 0, lift = 0, hand = null } = {}) => {
    const pen = drawDoodle(paper, doodle);
    if (hand) {
      // put down on the paper while the hand is busy
      pencil.position.copy(paper.mesh.localToWorld(V(0.62, -0.1, 0.03)));
      pencil.quaternion.setFromUnitVectors(up, V(-0.25, 0, -1).normalize());
      pencil.visible = true;
      pencil.updateMatrixWorld(true);
      return;
    }
    paper.mesh.updateMatrixWorld(true);
    const tip = paper.mesh.localToWorld(tmp.set((pen[0] / paper.cw - 0.5) * 1.1, (0.5 - pen[1] / paper.ch) * 0.78, 0)).clone();
    tip.y += 0.004 + 0.05 * lift;
    const boxAt = box.localToWorld(V(0, 0.1, 0));
    const p = tip.clone().lerp(boxAt.add(V(0, 0.02, 0)), boxK);
    pencil.position.copy(p);
    const dir = PEN_DIR.clone().lerp(V(-1, 0.02, 0.1).normalize(), boxK).normalize();
    pencil.quaternion.setFromUnitVectors(up, dir);
    pencil.visible = boxK < 0.98;
    pencil.updateMatrixWorld(true);
  };
  set(0);
  const grip = () => pencil.localToWorld(V(0, 0.16, 0));
  return { ...w, set, grip, pencil: () => pencil.position.clone(), paper: () => paper.mesh.getWorldPosition(V()), deskTop: TOP };
}

// ------------------------------------------------------------- pencil studio (cut-away)
export function buildStudio() {
  const st = makeStage({ top: 0xfff6e0, bot: 0xffd88a, floor: 0xfff0d0, radius: 8 });
  const s = st.scene;
  // giant pencil lying along x, cut open (front half of the wood removed)
  const P = new THREE.Group();
  P.position.set(0, 1.1, 0.3);
  P.rotation.set(-0.75, -0.95, 0, 'YXZ');
  P.scale.setScalar(0.72);
  s.add(P);
  const R = 0.55, L = 5.0;
  const yellow = std(0xffc21a, 0.45, { emissive: 0x5a3a00, emissiveIntensity: 0.15, side: THREE.DoubleSide });
  const woodM = std(0xf2d2a0, 0.8, { side: THREE.DoubleSide });
  // back half of the hexagonal shell
  add(P, new THREE.CylinderGeometry(R, R, L, 6, 1, true, Math.PI / 2, Math.PI), yellow, [0, 0, 0], [0, 0, Math.PI / 2], [1, 1, 1]);
  add(P, new THREE.CylinderGeometry(R * 0.96, R * 0.96, L, 24, 1, true, Math.PI / 2, Math.PI), woodM, [0, 0, 0], [0, 0, Math.PI / 2], [1, 1, 1], false);
  // the cut face (wood), a flat plane through the middle with the core on it
  add(P, new THREE.PlaneGeometry(L, R * 1.85), woodM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  const coreM = std(0x50545e, 0.35, { metalness: 0.35, emissive: 0x20242c, emissiveIntensity: 0.4 });
  const core = add(P, new THREE.CylinderGeometry(0.17, 0.17, L + 0.6, 20), coreM, [-0.3, 0, 0.0], [0, 0, Math.PI / 2], [1, 1, 1]);
  // clay specks in the core
  const Rr = rng(153);
  for (let i = 0; i < 40; i++) add(P, new THREE.SphereGeometry(0.025, 6, 4), std(0xb8865a, 0.8), [-2.6 + Rr() * 5.2, (Rr() - 0.5) * 0.24, 0.12 + Rr() * 0.05], [0, 0, 0], [1, 1, 0.5], false);
  // sharpened end + eraser
  const cone = new THREE.Group();
  cone.position.set(L / 2, 0, 0);
  P.add(cone);
  add(cone, new THREE.CylinderGeometry(R, 0.17, 1.4, 24, 1, true, Math.PI / 2, Math.PI), woodM, [0.7, 0, 0], [0, 0, -Math.PI / 2], [1, 1, 1], false);
  add(cone, new THREE.ConeGeometry(0.17, 0.6, 20), coreM, [1.7, 0, 0], [0, 0, -Math.PI / 2], [1, 1, 1], false);
  add(P, new THREE.CylinderGeometry(R * 1.03, R * 1.03, 0.5, 24), std(0xc8ccd4, 0.25, { metalness: 0.6 }), [-L / 2 - 0.25, 0, 0], [0, 0, Math.PI / 2]);
  add(P, new THREE.CylinderGeometry(R, R, 0.6, 24), std(0xff7a9a, 0.6), [-L / 2 - 0.8, 0, 0], [0, 0, Math.PI / 2]);
  // piles of graphite and clay
  const pile = (x, z, color, seed) => {
    const g = new THREE.Group();
    g.position.set(x, 0.05, z);
    s.add(g);
    const r = rng(seed);
    add(g, new THREE.SphereGeometry(0.75, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), std(color, 0.7), [0, 0, 0], [0, 0, 0], [1, 0.6, 1]);
    for (let i = 0; i < 26; i++) {
      const a = r() * Math.PI * 2, rr = r() * 0.6;
      add(g, new THREE.SphereGeometry(0.06 + r() * 0.05, 8, 6), std(color, 0.6), [Math.cos(a) * rr, 0.42 * Math.sqrt(1 - (rr / 0.75) ** 2) + 0.02, Math.sin(a) * rr], [0, 0, 0], [1, 1, 1], false);
    }
    add(g, new THREE.CylinderGeometry(0.9, 0.8, 0.1, 28), std(0xffffff, 0.4), [0, -0.05, 0]);
    return g;
  };
  const gPile = pile(-1.35, 0.5, 0x4a4e58, 1531);
  const cPile = pile(1.9, -1.4, 0xb8865a, 1532);
  // grains streaming into the core
  const grains = Array.from({ length: 36 }, (_, i) => {
    const m = add(s, new THREE.SphereGeometry(0.06, 8, 6), std(i % 2 ? 0xb8865a : 0x4a4e58, 0.6), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { ph: (i >> 1) / 18, side: i % 2 ? 1 : -1, off: (Rr() - 0.5) * 0.6 };
    return m;
  });
  // a red "no lead" sign: a dull metal lump crossed out
  const noLead = new THREE.Group();
  noLead.position.set(-0.3, 2.9, 0.6);
  s.add(noLead);
  add(noLead, new THREE.SphereGeometry(0.42, 20, 14), std(0x7a8290, 0.35, { metalness: 0.7 }), [0, 0, 0], [0, 0, 0], [1.3, 0.8, 0.9]);
  add(noLead, new THREE.TorusGeometry(0.75, 0.08, 10, 40), std(0xff4d5e, 0.4, { emissive: 0xa01020, emissiveIntensity: 0.4 }), [0, 0, 0.1], [0, 0, 0]);
  add(noLead, new THREE.BoxGeometry(1.45, 0.14, 0.12), std(0xff4d5e, 0.4, { emissive: 0xa01020, emissiveIntensity: 0.4 }), [0, 0, 0.18], [0, 0, -0.78]);
  // coreGlow 0..1; piles 0..1 shown; mix 0..1 grains streaming; noLead 0..1
  const set = (t, { coreGlow = 0, piles = 0, mix = 0, lead = 0 } = {}) => {
    coreM.emissiveIntensity = 0.4 + 1.2 * coreGlow * (0.7 + 0.3 * Math.sin(t * 6));
    coreM.emissive.set(coreGlow > 0.05 ? 0x4a5a7a : 0x20242c);
    for (const p of [gPile, cPile]) {
      p.visible = piles > 0.01;
      p.scale.setScalar(Math.max(0.01, piles));
    }
    grains.forEach((m) => {
      const u = m.userData;
      const k = (t * 0.7 + u.ph) % 1;
      const from = (u.side < 0 ? gPile : cPile).position.clone().add(V(0, 0.45, 0)), to = P.localToWorld(V(u.off * 4, 0, 0.05));
      const p = from.clone().lerp(to, k);
      p.y += Math.sin(k * Math.PI) * 1.2;
      m.position.copy(p);
      m.visible = mix > 0.01;
      m.scale.setScalar(mix * Math.sin(Math.min(1, k * 1.2) * Math.PI) + 0.01);
    });
    noLead.visible = lead > 0.01;
    noLead.scale.setScalar(Math.max(0.01, lead));
    noLead.rotation.y = 0.15 * Math.sin(t * 2);
  };
  set(0);
  return { ...st, set, core: () => core.getWorldPosition(V()), gPile: () => gPile.position.clone(), cPile: () => cPile.position.clone(), lead: () => noLead.position.clone() };
}

// ------------------------------------------------------------- graphite layers
const hexTex = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#4a4e58';
  g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(200,210,230,0.55)';
  g.lineWidth = 4;
  const r = 22, dx = r * Math.sqrt(3);
  for (let row = -1; row < 9; row++) for (let col = -1; col < 9; col++) {
    const cx = col * dx + (row % 2 ? dx / 2 : 0), cy = row * r * 1.5;
    g.beginPath();
    for (let i = 0; i <= 6; i++) {
      const a = Math.PI / 6 + (i * Math.PI) / 3;
      const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
      if (i === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.stroke();
  }
  g.fillStyle = 'rgba(230,236,250,0.8)';
  for (let row = -1; row < 9; row++) for (let col = -1; col < 9; col++) {
    const cx = col * dx + (row % 2 ? dx / 2 : 0), cy = row * r * 1.5;
    for (let i = 0; i < 6; i++) {
      const a = Math.PI / 6 + (i * Math.PI) / 3;
      g.beginPath();
      g.arc(cx + r * Math.cos(a), cy + r * Math.sin(a), 4, 0, Math.PI * 2);
      g.fill();
    }
  }
});
hexTex.wrapS = hexTex.wrapT = THREE.RepeatWrapping;
hexTex.repeat.set(2, 1.5);
export function buildLayers() {
  const st = makeStage({ top: 0xeef4ff, bot: 0xa8c8ff, floor: 0xe0ecff, radius: 7 });
  const s = st.scene;
  const sheets = [];
  const N = 7;
  for (let i = 0; i < N; i++) {
    const m = add(s, new RoundedBoxGeometry(2.6, 0.09, 1.9, 2, 0.03), std(0xffffff, 0.3, { map: hexTex, metalness: 0.35, emissive: 0x1a1e28, emissiveIntensity: 0.3 }), [0, 0, 0]);
    sheets.push(m);
  }
  // slide 0..1 sheets slide; spread 0..1 the stack opens up a little so the layers read
  const set = (t, { slide = 0, spread = 0, push = 0 } = {}) => {
    sheets.forEach((m, i) => {
      const gap = 0.12 + 0.18 * spread;
      m.position.set(0, 0.35 + i * gap, 0);
      const ph = i * 0.9;
      m.position.x = slide * (0.35 * Math.sin(t * 1.8 + ph) + push * (i - 2) * 0.28);
      m.position.z = slide * 0.1 * Math.cos(t * 1.4 + ph);
    });
  };
  set(0);
  return { ...st, set, top: () => sheets[N - 1].position.clone(), mid: () => sheets[3].position.clone() };
}

// ------------------------------------------------------------- writing up close
export function buildWrite() {
  const st = makeStage({ top: 0xfff8ee, bot: 0xffe0b8, floor: 0xd89a5a, radius: 8 });
  const s = st.scene;
  const paper = makePaper(4.2, 3.0, 1400, 1000);
  paper.mesh.position.set(0, 0.01, 0);
  s.add(paper.mesh);
  const pencil = makePencil(3.2, 0.13);
  s.add(pencil);
  // flakes that leave the tip and land on the paper
  const R = rng(1533);
  const flakeM = std(0x3a3e46, 0.35, { metalness: 0.4, emissive: 0x20242c, emissiveIntensity: 0.3 });
  const flakes = Array.from({ length: 40 }, () => {
    const m = add(s, new THREE.BoxGeometry(0.07, 0.008, 0.05), flakeM, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.userData = { ph: R(), dx: (R() - 0.5) * 0.12, dz: (R() - 0.5) * 0.08, rot: R() * 6 };
    return m;
  });
  // the word, written left to right; returns the pen position in canvas px
  const write = (k) => {
    paper.clear();
    const g = paper.g;
    g.save();
    const x0 = 230, x1 = 1170;
    const xe = x0 + (x1 - x0) * k;
    g.beginPath();
    g.rect(0, 0, xe, paper.ch);
    g.clip();
    g.font = '700 330px "Baloo 2"';
    g.fillStyle = '#3a3e46';
    g.textBaseline = 'middle';
    g.fillText('Affan', 230, 520);
    g.restore();
    paper.tex.needsUpdate = true;
    const wob = Math.sin(k * 60) * 70;
    return [xe, 520 + wob];
  };
  const up = V(0, 1, 0);
  const DIR = V(0.5, 1, -0.4).normalize();
  let tipW = V();
  // k 0..1 written; flakesK 0..1 flakes shown; stick 0..1 flakes land
  const set = (t, { k = 0, flakesK = 0, lift = 0 } = {}) => {
    const pen = write(k);
    const tip = V((pen[0] / paper.cw - 0.5) * 4.2, 0.01 + 0.25 * lift, (pen[1] / paper.ch - 0.5) * 3.0);
    tipW = tip;
    pencil.position.copy(tip);
    pencil.quaternion.setFromUnitVectors(up, DIR);
    flakes.forEach((m) => {
      const u = m.userData;
      const f = (t * 1.1 + u.ph) % 1;
      // off the tip, a little hop, then lying on the paper behind the tip
      const p = tip.clone().add(V(u.dx - f * 0.18, 0.1 * Math.sin(f * Math.PI) * (1 - f) + 0.012, u.dz));
      m.position.copy(p);
      m.rotation.set(0.3 * (1 - f), u.rot, 0.3 * (1 - f));
      m.visible = flakesK > 0.01 && k > 0.001;
      m.scale.setScalar(flakesK * (1 - 0.6 * f));
    });
  };
  set(0);
  return { ...st, set, tip: () => tipW.clone() };
}

// ------------------------------------------------------------- one long line
export function buildLine() {
  const scene = new THREE.Scene();
  const sky = gradientSky(0x6ab8ff, 0xfff4e0, -0.1, 0.5);
  scene.add(sky);
  scene.fog = new THREE.Fog(0xf8f0e0, 60, 900);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8aa06a, 1.5));
  const key = new THREE.DirectionalLight(0xfff4e0, 1.8);
  key.position.set(-5, 10, 6);
  scene.add(key);
  add(scene, new THREE.PlaneGeometry(4000, 4000), std(0x8ad06a, 0.95), [0, 0, -1500], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  // the paper strip
  add(scene, new THREE.PlaneGeometry(1.6, 3000), std(0xfffdf6, 0.9), [0, 0.01, -1495], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  // the line (scaled along z)
  const lineM = new THREE.MeshBasicMaterial({ color: 0x3a3e46 });
  const line = add(scene, new THREE.PlaneGeometry(0.12, 1), lineM, [0, 0.02, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], false);
  // hills
  const R = rng(1534);
  for (let i = 0; i < 16; i++) {
    const x = (R() < 0.5 ? -1 : 1) * (30 + R() * 200), z = -100 - R() * 700;
    add(scene, new THREE.SphereGeometry(20 + R() * 40, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), std([0x6ab84a, 0x7ac85a, 0x5aa840][i % 3], 0.9), [x, 0, z], [0, 0, 0], [1, 0.5, 1], false);
  }
  const pencil = makePencil(2.2, 0.09);
  scene.add(pencil);
  const up = V(0, 1, 0);
  const DIR = V(0.35, 1, 0.6).normalize();
  // d = distance the pencil has drawn (z = -d)
  const set = (t, { d = 0 } = {}) => {
    const L = Math.max(0.01, d);
    line.scale.set(1, L, 1);
    line.position.set(0, 0.02, 1.5 - L / 2);
    pencil.position.set(0, 0.02, 1.5 - L);
    pencil.quaternion.setFromUnitVectors(up, DIR);
    pencil.scale.setScalar(1 + L * 0.02);
  };
  set(0);
  return { scene, sky, set, pencil: () => pencil.position.clone() };
}
