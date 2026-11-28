// Episode 079 sets:
//  - the Episode 043 bedroom (night and morning) with Affan in bed, plus a
//    glowing tablet that ends up put away on the bedside table;
//  - the Episode 043 mind stage: memory boxes that the brain tidies onto the
//    shelves (the "almari");
//  - the growth stage: Affan next to a height chart, growing a little taller
//    while repair sparkles fix a scraped knee;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng } from '../../shared/core.js';
import { makeAffan } from '../../shared/affan.js';
import { add, glow } from '../../shared/props.js';
import { std, makeStage, canvasTex } from '../../shared/epkit.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';
import { buildBedroom, buildMind, BED, MATTRESS_Y, AFF_S, BRAIN, KINDS, SHELF } from '../043-kenapa-mimpi/worlds.js';

export { BED, MATTRESS_Y, AFF_S, BRAIN, KINDS, SHELF };

export function buildRoom() {
  const w = buildBedroom();
  const tab = new THREE.Group();
  add(tab, new RoundedBoxGeometry(0.62, 0.44, 0.04, 2, 0.04), std(0x22262e, 0.4), [0, 0, 0]);
  const scrM = new THREE.MeshBasicMaterial({ color: 0x8fd0ff, toneMapped: false });
  add(tab, new THREE.PlaneGeometry(0.54, 0.36), scrM, [0, 0, 0.022], [0, 0, 0], [1, 1, 1], false);
  const tabGlow = glow(0x8fd0ff, 1.6, 0.6);
  tabGlow.position.set(0, 0, 0.1);
  tab.add(tabGlow);
  w.scene.add(tab);
  tab.userData.setOn = (k) => {
    scrM.color.setHex(0x1a1e26).lerp(new THREE.Color(0x8fd0ff), k);
    tabGlow.material.opacity = 0.6 * k;
  };
  return { ...w, tab };
}

export function buildMindStage() {
  return buildMind();
}

// --------------------------------------------------------------- growth
export function buildGrow() {
  const st = makeStage({ top: 0xcfe8ff, bot: 0xfff4e0, floor: 0xffe0b0, radius: 6 });
  const s = st.scene;
  // a height chart on a board
  const chart = canvasTex(256, 1024, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#ff9ab8');
    gr.addColorStop(0.5, '#ffd84a');
    gr.addColorStop(1, '#8fd0ff');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#ffffff';
    for (let i = 0; i <= 20; i++) {
      const y = h - (i * h) / 20;
      g.fillRect(0, y - 3, i % 5 ? 70 : 130, 6);
      if (i % 5 === 0 && i) {
        g.font = '800 54px "Baloo 2", sans-serif';
        g.fillText(String(i * 10), 140, y + 18);
      }
    }
  });
  add(s, new RoundedBoxGeometry(1.3, 5.2, 0.12, 2, 0.05), std(0xffffff, 0.5), [-1.2, 2.6, -0.6]);
  add(s, new THREE.PlaneGeometry(1.2, 5.0), new THREE.MeshBasicMaterial({ map: chart }), [-1.2, 2.6, -0.53], [0, 0, 0], [1, 1, 1], false);
  const aff = makeAffan();
  s.add(aff.root);
  // a plaster on the knee that fades as it heals
  const plaster = add(s, new RoundedBoxGeometry(0.34, 0.16, 0.05, 2, 0.04), std(0xf2c8a0, 0.6), [0, 0, 0], [0, 0, 0.3], [1, 1, 1], false);
  const R = rng(79);
  const sparks = Array.from({ length: 18 }, (_, i) => {
    const sp = glow([0xfff2a0, 0x9fe6b0, 0xffffff][i % 3], 0.35, 0);
    sp.userData = { a: R() * Math.PI * 2, h: R(), ph: R() };
    s.add(sp);
    return sp;
  });
  // the "mark" line on the chart (how tall Affan is)
  const mark = add(s, new THREE.BoxGeometry(1.5, 0.06, 0.06), std(0xff4d5e, 0.4), [-1.2, 3.0, -0.45], [0, 0, 0], [1, 1, 1], false);
  return { ...st, aff, plaster, sparks, mark };
}
