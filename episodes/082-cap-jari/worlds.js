// Episode 082 sets:
//  - the Episode 031 living room with Affan and a magnifying glass;
//  - the fingertip stage: a giant fingertip whose pad shows a fingerprint (a
//    whorl of ridges), a ball it can grip, and a big phone with a fingerprint
//    sensor that unlocks;
//  - the Episode 074 womb bubble with a tiny baby;
//  - the twins stage: two look-alike children side by side;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { makeAffan, AFFAN } from '../../shared/affan.js';
import { add, glow } from '../../shared/props.js';
import { std, makeStage, canvasTex, recolor } from '../../shared/epkit.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';
import { buildLivingRoom } from '../031-geletek-diri-sendiri/worlds.js';
import { buildWomb } from '../_lib/sets-074-menguap.js';

export { buildWomb };
export const A_STAND = new THREE.Vector3(0.6, 0, 0.6);

// fingerprint ridges drawn on a canvas: kind 'whorl' | 'loop' | 'arch'
export function drawPrint(g, cx, cy, r, kind, seed, color = '#6a3a28', lw = 5) {
  const R = rng(seed);
  g.save();
  g.strokeStyle = color;
  g.lineWidth = lw;
  g.lineCap = 'round';
  const n = 14;
  for (let i = 1; i <= n; i++) {
    const k = i / n;
    g.beginPath();
    for (let j = 0; j <= 80; j++) {
      const a = (j / 80) * Math.PI * 2;
      const wob = 1 + 0.05 * Math.sin(a * 3 + i * 0.7 + R() * 0.2) + 0.03 * Math.sin(a * 7 + seed);
      let x, y;
      if (kind === 'whorl') {
        x = cx + Math.cos(a) * r * k * 0.8 * wob;
        y = cy + Math.sin(a) * r * k * wob;
      } else if (kind === 'loop') {
        const lx = Math.cos(a) * r * k * 0.75 * wob, ly = Math.sin(a) * r * k * wob;
        x = cx + lx + (ly > 0 ? ly * 0.25 : 0) * (1 - k);
        y = cy + ly * (a > Math.PI ? 1 : 0.4 + 0.6 * k);
      } else {
        const u = j / 80;
        x = cx - r + u * 2 * r;
        y = cy + r * 0.9 - k * r * 1.8 + Math.sin(u * Math.PI) * -r * 0.45 * (1 - k * 0.5) + 6 * Math.sin(u * 9 + i);
      }
      if (j === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
      if (kind === 'arch' && j === 80) break;
    }
    g.stroke();
  }
  g.restore();
}

export function buildRoom() {
  const w = buildLivingRoom();
  w.kak.root.visible = false;
  const mag = new THREE.Group();
  add(mag, new THREE.TorusGeometry(0.22, 0.04, 10, 32), std(0x3a3a48, 0.4, { metalness: 0.5 }), [0, 0, 0]);
  add(mag, new THREE.CircleGeometry(0.2, 32), new THREE.MeshStandardMaterial({ color: 0xcfeaff, roughness: 0.05, transparent: true, opacity: 0.35 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  add(mag, new THREE.CylinderGeometry(0.035, 0.035, 0.4, 10), std(0xd8a060, 0.6), [0, -0.42, 0]);
  w.scene.add(mag);
  return { ...w, mag };
}

// ---------------------------------------------------------- fingertip stage
export function buildFinger() {
  const st = makeStage({ top: 0xffe4cc, bot: 0xfff6ec, floor: null });
  const s = st.scene;
  const R = rng(82);
  for (let i = 0; i < 16; i++) {
    const b = glow([0xffd8a0, 0xffc0d0, 0xbfe6ff][i % 3], 2 + R() * 3, 0.3);
    b.position.set((R() - 0.5) * 20, -2 + R() * 14, -10 - R() * 6);
    s.add(b);
  }
  const skin = std(AFFAN.skin, 0.55, { emissive: 0x3a1608, emissiveIntensity: 0.15 });
  const finger = new THREE.Group();
  s.add(finger);
  add(finger, new THREE.CapsuleGeometry(1.4, 6, 12, 32), skin, [0, 0, 0]);
  // the fingerprint on the pad (facing +z)
  const tex = canvasTex(512, 640, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    drawPrint(g, w / 2, h / 2, 230, 'whorl', 7, '#9a5a40', 7);
  });
  const pad = add(finger, new THREE.SphereGeometry(1.42, 48, 32, Math.PI / 2 - 0.75, 1.5, 0.12, 1.45), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.6, depthWrite: false }), [0, 3.0, 0], [0, 0, 0], [1, 1, 1], false);
  // nail on the back
  add(finger, new RoundedBoxGeometry(1.6, 2.0, 0.2, 3, 0.1), std(0xffd8d0, 0.25), [0, 3.0, -1.32], [0.15, 0, 0]);
  const glowPad = glow(0xffcf33, 4, 0);
  glowPad.position.set(0, 3.4, 1.6);
  finger.add(glowPad);
  // a ball to grip
  const ball = add(s, new THREE.SphereGeometry(1.6, 32, 24), std(0x3fa2ff, 0.35), [0, 0, 0]);
  add(ball, new THREE.TorusGeometry(1.6, 0.08, 8, 40), std(0xffffff, 0.4), [0, 0, 0]);
  // a phone with a fingerprint sensor
  const phone = new THREE.Group();
  s.add(phone);
  add(phone, new RoundedBoxGeometry(4.6, 9.2, 0.4, 4, 0.5), std(0x22262e, 0.3), [0, 0, 0]);
  const scr = document.createElement('canvas');
  scr.width = 360;
  scr.height = 720;
  const stex = new THREE.CanvasTexture(scr);
  stex.colorSpace = THREE.SRGBColorSpace;
  add(phone, new THREE.PlaneGeometry(4.2, 8.4), new THREE.MeshBasicMaterial({ map: stex, toneMapped: false }), [0, 0, 0.21], [0, 0, 0], [1, 1, 1], false);
  function drawScreen(open) {
    const g = scr.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, 720);
    gr.addColorStop(0, open > 0.5 ? '#5fe08a' : '#3a4a7a');
    gr.addColorStop(1, open > 0.5 ? '#2f9bff' : '#1a2040');
    g.fillStyle = gr;
    g.fillRect(0, 0, 360, 720);
    // padlock
    g.save();
    g.translate(180, 250);
    g.strokeStyle = '#ffffff';
    g.lineWidth = 18;
    g.beginPath();
    g.arc(0, -40 - 30 * open, 52, Math.PI, 0);
    g.lineTo(52, -10 - 30 * open);
    g.stroke();
    g.fillStyle = '#ffffff';
    g.fillRect(-75, -20, 150, 120);
    g.fillStyle = open > 0.5 ? '#2fbf5f' : '#3a4a7a';
    g.beginPath();
    g.arc(0, 30, 14, 0, Math.PI * 2);
    g.fill();
    g.restore();
    drawPrint(g, 180, 560, 70, 'loop', 3, open > 0.5 ? '#ffffff' : '#9fb8ff', 4);
    stex.needsUpdate = true;
  }
  drawScreen(0);
  return { ...st, finger, pad, glowPad, ball, phone, drawScreen };
}

// ------------------------------------------------------------- twins stage
export function buildTwins() {
  const st = makeStage({ top: 0xcfe8ff, bot: 0xfff4e0, floor: 0xffe0b0, radius: 7 });
  const a = makeAffan(), b = makeAffan();
  [a, b].forEach((c) => {
    c.parts.glasses.visible = false;
    recolor(c.root, [[AFFAN.navy, 0x2f8a5a], [AFFAN.shirt, 0xffe08a], [AFFAN.peach, 0xffd84a]]);
  });
  a.root.position.set(-1.3, 0, 0);
  b.root.position.set(1.3, 0, 0);
  st.scene.add(a.root, b.root);
  return { ...st, twins: [a, b] };
}
