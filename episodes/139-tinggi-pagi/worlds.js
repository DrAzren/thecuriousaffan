// Episode 139 sets:
//  - Affan's bedroom from Episode 043 (morning or night) with a height chart
//    on the wall beside the bed: a blue "last night" mark and a yellow
//    "this morning" mark a little higher, and a yellow ruler that can pop up
//    between them; Affan stands against the chart or lies asleep in bed;
//  - the Episode 052 park in the daytime, where Affan walks along;
//  - the spine lab (day): a column of cream vertebrae ("tulang") stacked on a
//    pedestal with soft pink pads ("pad lembut", with little faces) between
//    them; a big weight block and red arrows press down and the pads squash
//    thinner; a smiling sun shines in the sky;
//  - the spine lab (night): the same column lying on a mattress under a
//    smiling moon and stars; the pads plump back up and the column grows
//    longer;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng, lerp } from '../../shared/core.js';
import { add, glow } from '../../shared/props.js';
import { std, makeStage, canvasTex } from '../../shared/epkit.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';
import { buildBedroom, BED, MATTRESS_Y, AFF_S } from '../043-kenapa-mimpi/worlds.js';
import { park, A_PK } from '../_lib/b3sets.js';

export { A_PK, BED, MATTRESS_Y, AFF_S };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ------------------------------------------------------------- bedroom
export const A_RM = V(-3.35, 0, -2.15); // where Affan stands against the chart
export const CHART_X = -3.35, CHART_Z = -2.56;
export function buildRoom139() {
  const w = buildBedroom();
  const s = w.scene;
  // how tall Affan is when standing (top of his hair)
  w.aff.root.position.set(0, 0, 0);
  w.aff.root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(w.aff.root);
  const TOP = box.max.y;
  // the height chart
  const chart = canvasTex(256, 1024, (g, cw, ch) => {
    const gr = g.createLinearGradient(0, 0, 0, ch);
    gr.addColorStop(0, '#ff9ab8');
    gr.addColorStop(0.5, '#ffe36a');
    gr.addColorStop(1, '#8fd8a0');
    g.fillStyle = gr;
    g.fillRect(0, 0, cw, ch);
    g.fillStyle = '#ffffff';
    for (let i = 0; i <= 28; i++) {
      const y = ch - (i * ch) / 28;
      g.fillRect(0, y - 3, i % 4 ? 60 : 120, 6);
    }
    // a giraffe-ish row of dots for fun
    g.fillStyle = 'rgba(255,255,255,0.55)';
    for (let i = 0; i < 12; i++) {
      g.beginPath();
      g.arc(190, 60 + i * 80, 18, 0, Math.PI * 2);
      g.fill();
    }
  });
  const CH = 2.8;
  add(s, new RoundedBoxGeometry(1.0, CH + 0.1, 0.06, 2, 0.03), std(0xffffff, 0.5), [CHART_X, CH / 2 + 0.05, CHART_Z]);
  add(s, new THREE.PlaneGeometry(0.92, CH), new THREE.MeshBasicMaterial({ map: chart }), [CHART_X, CH / 2 + 0.05, CHART_Z + 0.035], [0, 0, 0], [1, 1, 1], false);
  // marks: a sticker strip with a little star at the end
  const mark = (col) => {
    const g = new THREE.Group();
    add(g, new RoundedBoxGeometry(1.16, 0.05, 0.05, 2, 0.02), std(col, 0.4), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    const star = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + Math.PI / 2, r = i % 2 ? 0.05 : 0.12;
      if (i === 0) star.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else star.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    add(g, new THREE.ExtrudeGeometry(star, { depth: 0.03, bevelEnabled: false }), std(col, 0.4), [0.66, 0, 0], [0, 0, 0], [1, 1, 1], false);
    s.add(g);
    return g;
  };
  const markN = mark(0x2f9bff); // last night
  const markP = mark(0xffb020); // this morning
  const GAP = 0.13;
  markN.position.set(CHART_X, TOP - GAP + 0.01, CHART_Z + 0.08);
  markP.position.set(CHART_X, TOP + 0.01, CHART_Z + 0.08);
  // the little yellow ruler that pops up beside the marks
  const rulerTex = canvasTex(128, 512, (g, rw, rh) => {
    g.fillStyle = '#ffd23a';
    g.fillRect(0, 0, rw, rh);
    g.fillStyle = '#3a2a10';
    for (let i = 0; i <= 20; i++) {
      const y = rh - 20 - i * ((rh - 40) / 20);
      g.fillRect(0, y - 2, i % 10 === 0 ? 70 : i % 5 === 0 ? 50 : 30, 4);
    }
  });
  const ruler = new THREE.Group();
  add(ruler, new RoundedBoxGeometry(0.16, 0.44, 0.04, 2, 0.015), [std(0xe8b820, 0.5), std(0xe8b820, 0.5), std(0xe8b820, 0.5), std(0xe8b820, 0.5), std(0xffffff, 0.5, { map: rulerTex }), std(0xe8b820, 0.5)], [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  ruler.position.set(CHART_X - 0.82, TOP - GAP / 2, CHART_Z + 0.1);
  s.add(ruler);
  const set = ({ markN: kN = 1, markP: kP = 1, rise = 1, rulerK = 0 } = {}) => {
    markN.visible = kN > 0.01;
    markN.scale.set(Math.max(0.01, kN), 1, 1);
    markP.visible = kP > 0.01;
    markP.scale.set(Math.max(0.01, kP), 1, 1);
    markP.position.y = TOP + 0.01 - GAP * (1 - rise);
    ruler.visible = rulerK > 0.01;
    ruler.scale.setScalar(Math.max(0.01, rulerK));
  };
  set();
  return { ...w, set, TOP, GAP, markN, markP, ruler };
}

// ------------------------------------------------------------- park
export function buildPark139() {
  return park();
}

// ------------------------------------------------------------- the spine
const VH = 0.34; // vertebra height
export const PAD_REST = 0.26, PAD_SQ = 0.12, N_V = 6;
function makeVertebra(R) {
  const g = new THREE.Group();
  const bone = std(0xf6ead2, 0.55);
  const bone2 = std(0xeadbbd, 0.6);
  add(g, new THREE.CylinderGeometry(0.5, 0.52, VH, 32), bone, [0, 0, 0]);
  // rounded rims
  add(g, new THREE.TorusGeometry(0.5, 0.045, 8, 32), bone2, [0, VH / 2 - 0.02, 0], [Math.PI / 2, 0, 0]);
  add(g, new THREE.TorusGeometry(0.51, 0.045, 8, 32), bone2, [0, -VH / 2 + 0.02, 0], [Math.PI / 2, 0, 0]);
  // wings to the sides and a spike to the back
  for (const sd of [-1, 1]) add(g, new RoundedBoxGeometry(0.42, 0.14, 0.18, 2, 0.06), bone, [sd * 0.68, 0.02, -0.25], [0, sd * 0.35, sd * -0.15]);
  add(g, new RoundedBoxGeometry(0.16, 0.16, 0.6, 2, 0.06), bone, [0, -0.04, -0.72], [0.35, 0, 0]);
  // a few speckles
  for (let i = 0; i < 6; i++) {
    const a = R() * Math.PI - Math.PI / 2;
    add(g, new THREE.CircleGeometry(0.03, 8), std(0xdcc9a4, 0.7), [Math.sin(a) * 0.515, (R() - 0.5) * 0.2, Math.cos(a) * 0.515], [0, a, 0], [1, 1, 1], false);
  }
  return g;
}
function makePad() {
  const g = new THREE.Group();
  const body = new THREE.Group();
  g.add(body);
  add(body, new THREE.SphereGeometry(0.5, 32, 16), std(0xff8fb8, 0.35, { emissive: 0xff4f8a, emissiveIntensity: 0.15 }), [0, 0, 0], [0, 0, 0], [1, 1, 1]);
  // a shiny spot
  add(body, new THREE.SphereGeometry(0.12, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 }), [-0.22, 0.25, 0.38], [0, 0, 0], [1, 0.5, 0.4], false);
  // a little face on the front (kept round when the pad squashes)
  const face = new THREE.Group();
  face.position.set(0, 0, 0.5);
  g.add(face);
  const ink = new THREE.MeshBasicMaterial({ color: 0x3a1a2a });
  const eyes = [-1, 1].map((sd) => add(face, new THREE.SphereGeometry(0.035, 10, 8), ink, [sd * 0.11, 0.02, 0], [0, 0, 0], [1, 1, 0.5], false));
  const mouth = add(face, new THREE.TorusGeometry(0.05, 0.014, 6, 16, Math.PI), ink, [0, -0.02, 0], [0, 0, Math.PI], [1, 1, 1], false);
  for (const sd of [-1, 1]) add(face, new THREE.CircleGeometry(0.035, 12), new THREE.MeshBasicMaterial({ color: 0xff5c8a, transparent: true, opacity: 0.6 }), [sd * 0.2, -0.03, -0.005], [0, 0, 0], [1, 0.6, 1], false);
  // h: pad thickness; squash 0..1 makes the face squint
  const set = (h, squash = 0) => {
    const sy = h / 0.5;
    const wide = 1 + 0.28 * (PAD_REST - h) / (PAD_REST - PAD_SQ);
    body.scale.set(0.94 * wide, sy * 0.5, 0.94 * wide);
    face.position.set(0, 0, 0.47 * wide + 0.005);
    eyes.forEach((e) => e.scale.set(1, lerp(1, 0.35, squash), 0.5));
    mouth.scale.set(1, lerp(1, -0.6, squash), 1);
  };
  set(PAD_REST);
  return { g, set };
}
function makeColumn(seed) {
  const R = rng(seed);
  const g = new THREE.Group();
  const vs = Array.from({ length: N_V }, () => {
    const v = makeVertebra(R);
    g.add(v);
    return v;
  });
  const pads = Array.from({ length: N_V - 1 }, () => {
    const p = makePad();
    g.add(p.g);
    return p;
  });
  // stackK: how many vertebrae have dropped in (0..N_V), padK: pads popped in,
  // h: pad thickness, squash: face squint, wob: little jiggle
  const set = (t, { stackK = N_V, padK = 1, h = PAD_REST, squash = 0, wob = 0 } = {}) => {
    let y = VH / 2;
    for (let i = 0; i < N_V; i++) {
      const v = vs[i];
      const drop = Math.min(1, Math.max(0, stackK - i));
      v.visible = drop > 0;
      const e = 1 - (1 - drop) * (1 - drop);
      v.position.set(0, y + (1 - e) * 3.0, 0);
      v.rotation.y = 0.15 * Math.sin(i * 1.7);
      y += VH / 2;
      if (i < N_V - 1) {
        const p = pads[i];
        const k = Math.min(1, Math.max(0, padK * (N_V - 1) - i));
        const hh = Math.max(0.02, h * k + 0.004 * Math.sin(t * 6 + i) * wob);
        p.g.visible = k > 0.02;
        p.g.position.set(0, y + hh / 2, 0);
        p.g.scale.setScalar(k > 0 ? lerp(0.4, 1, k) : 0.01);
        p.set(hh, squash);
        y += hh * (k > 0 ? 1 : 0);
        y += VH / 2;
      }
    }
    return y - VH / 2 + VH / 2; // top of the column
  };
  const vAt = (i) => vs[i].getWorldPosition(V());
  const padAt = (i) => pads[i].g.getWorldPosition(V());
  return { g, set, vAt, padAt };
}
// smiling sun / moon discs
function faceDisc(color, emissive, r, crescent = false) {
  const g = new THREE.Group();
  const m = std(color, 0.5, { emissive, emissiveIntensity: 0.8 });
  if (crescent) {
    const sh = new THREE.Shape();
    sh.absarc(0, 0, r, 0, Math.PI * 2, false);
    const hole = new THREE.Path();
    hole.absarc(r * 0.55, r * 0.3, r * 0.85, 0, Math.PI * 2, true);
    sh.holes.push(hole);
    add(g, new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, curveSegments: 32 }), m, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    const ink = new THREE.MeshBasicMaterial({ color: 0x5a4a10 });
    add(g, new THREE.TorusGeometry(0.09, 0.022, 6, 12, Math.PI), ink, [-r * 0.45, r * 0.12, 0.18], [0, 0, 0], [1, 1, 1], false);
    add(g, new THREE.TorusGeometry(0.12, 0.022, 6, 12, Math.PI), ink, [-r * 0.5, -r * 0.3, 0.18], [0, 0, Math.PI], [1, 1, 1], false);
  } else {
    add(g, new THREE.CircleGeometry(r, 40), m, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    const rays = new THREE.Group();
    g.add(rays);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      add(rays, new THREE.ConeGeometry(0.16, 0.42, 3), m, [Math.cos(a) * (r + 0.3), Math.sin(a) * (r + 0.3), -0.01], [0, 0, a - Math.PI / 2], [1, 1, 0.2], false);
    }
    g.userData.rays = rays;
    const ink = new THREE.MeshBasicMaterial({ color: 0x8a4a10 });
    for (const sd of [-1, 1]) add(g, new THREE.SphereGeometry(0.07, 10, 8), ink, [sd * r * 0.32, r * 0.15, 0.02], [0, 0, 0], [1, 1, 0.3], false);
    add(g, new THREE.TorusGeometry(r * 0.32, 0.03, 6, 16, Math.PI), ink, [0, -r * 0.12, 0.02], [0, 0, Math.PI], [1, 1, 1], false);
  }
  const gl = glow(color, r * 5, 0.55);
  gl.position.z = -0.1;
  g.add(gl);
  return g;
}
function downArrow(col) {
  const g = new THREE.Group();
  const m = std(col, 0.4, { emissive: col, emissiveIntensity: 0.25 });
  add(g, new THREE.CylinderGeometry(0.09, 0.09, 0.55, 12), m, [0, 0.42, 0], [0, 0, 0], [1, 1, 1], false);
  add(g, new THREE.ConeGeometry(0.22, 0.3, 16), m, [0, 0.0, 0], [Math.PI, 0, 0], [1, 1, 1], false);
  return g;
}

// day lab: column standing, a weight block pressing down from above
export function buildSpineDay() {
  const st = makeStage({ top: 0x5aaeff, bot: 0xfff0d0, floor: 0x9fdcae, radius: 7 });
  const s = st.scene;
  add(s, new THREE.CylinderGeometry(0.9, 1.0, 0.3, 40), std(0x7a5cf0, 0.5), [0, 0.15, 0]);
  const col = makeColumn(139);
  col.g.position.y = 0.3;
  s.add(col.g);
  const sun = faceDisc(0xffd23a, 0xffa000, 0.6);
  sun.position.set(2.3, 5.3, -3.2);
  s.add(sun);
  // the weight: a big purple block with "berat" stripes
  const wt = new THREE.Group();
  const wtTex = canvasTex(512, 160, (g, cw, ch) => {
    g.fillStyle = '#6a7a9a';
    g.fillRect(0, 0, cw, ch);
    g.fillStyle = '#ffffff';
    g.font = '800 74px "Baloo 2", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('BERAT BADAN', cw / 2, ch / 2 + 6, cw - 30);
  });
  const wm = std(0x6a7a9a, 0.5);
  add(wt, new RoundedBoxGeometry(1.6, 0.5, 1.3, 3, 0.1), wm, [0, 0.25, 0]);
  add(wt, new THREE.PlaneGeometry(1.5, 0.47), new THREE.MeshBasicMaterial({ map: wtTex }), [0, 0.25, 0.655], [0, 0, 0], [1, 1, 1], false);
  add(wt, new THREE.TorusGeometry(0.22, 0.07, 10, 24, Math.PI), std(0x4a5a7a, 0.5), [0, 0.5, 0]);
  s.add(wt);
  const arrows = [-0.9, 0, 0.9].map((x) => {
    const a = downArrow(0xff4d5e);
    a.userData.x = x;
    s.add(a);
    return a;
  });
  const set = (t, { stackK = N_V, padK = 1, squash = 0, wK = 0, arrowK = 0, sunK = 1 } = {}) => {
    const h = lerp(PAD_REST, PAD_SQ, squash);
    const top = 0.3 + col.set(t, { stackK, padK, h, squash, wob: 1 });
    wt.visible = wK > 0.01;
    wt.position.set(0, top + (1 - wK) * 2.5, 0);
    arrows.forEach((a, i) => {
      a.visible = arrowK > 0.01;
      a.position.set(a.userData.x, top + 0.45 + (wK > 0.01 ? 0.55 : 0) + 0.1 * Math.sin(t * 6 + i) + (1 - arrowK) * 0.6, 0.3);
      a.scale.setScalar(0.8);
      a.scale.setScalar(0.8 * Math.max(0.01, arrowK));
    });
    sun.visible = sunK > 0.01;
    sun.scale.setScalar(Math.max(0.01, sunK));
    if (sun.userData.rays) sun.userData.rays.rotation.z = t * 0.3;
    col.g.updateMatrixWorld(true);
    return top;
  };
  set(0);
  return { ...st, col, set };
}

// night lab: column lying on a mattress, pads plumping up
export function buildSpineNight() {
  const st = makeStage({ top: 0x1a2260, bot: 0x6a5ab8, floor: 0x3a4a90, radius: 7 });
  const s = st.scene;
  st.key.intensity = 1.4;
  st.key.color.setHex(0xc8d4ff);
  // mattress + pillow + blanket edge
  add(s, new RoundedBoxGeometry(4.6, 0.4, 1.8, 3, 0.15), std(0xffffff, 0.8), [0.5, 0.2, 0]);
  add(s, new RoundedBoxGeometry(4.7, 0.12, 1.85, 2, 0.05), std(0x3a5ad8, 0.7), [0.5, 0.02, 0]);
  add(s, new RoundedBoxGeometry(0.9, 0.35, 1.3, 3, 0.15), std(0xfff6e0, 0.9), [-2.1, 0.55, 0]);
  const col = makeColumn(239);
  // lying on its back: axis along +x, wings along z, the back spike down
  col.g.setRotationFromMatrix(new THREE.Matrix4().makeBasis(V(0, 0, 1), V(1, 0, 0), V(0, 1, 0)));
  col.g.position.set(-1.65, 0.95, 0);
  s.add(col.g);
  const moon = faceDisc(0xfff0a8, 0xd8b840, 0.75, true);
  moon.position.set(2.2, 4.3, -2.5);
  s.add(moon);
  const R = rng(1139);
  for (let i = 0; i < 40; i++) {
    const sp = glow(0xffffff, 0.12 + R() * 0.1, 0.9);
    sp.position.set((R() - 0.5) * 14, 2.5 + R() * 6, -4 - R() * 3);
    s.add(sp);
  }
  // little "grow" arrows at the end of the column
  const arrowM = std(0x2fbf5f, 0.4, { emissive: 0x2fbf5f, emissiveIntensity: 0.3 });
  const grow = new THREE.Group();
  add(grow, new THREE.CylinderGeometry(0.08, 0.08, 0.45, 12), arrowM, [0, 0.22, 0], [0, 0, 0], [1, 1, 1], false);
  add(grow, new THREE.ConeGeometry(0.2, 0.28, 16), arrowM, [0, 0.55, 0], [0, 0, 0], [1, 1, 1], false);
  grow.rotation.z = -Math.PI / 2;
  s.add(grow);
  const set = (t, { plump = 0, growK = 0 } = {}) => {
    const h = lerp(PAD_SQ, PAD_REST, plump);
    const len = col.set(t, { h, squash: 1 - Math.min(1, plump * 1.4), wob: 1 });
    const endX = -1.65 + len;
    grow.visible = growK > 0.01;
    grow.position.set(endX + 0.25 + 0.08 * Math.sin(t * 6), 0.95, 0.2);
    grow.scale.setScalar(Math.max(0.01, growK));
    col.g.updateMatrixWorld(true);
    return endX;
  };
  set(0);
  return { ...st, col, set };
}
