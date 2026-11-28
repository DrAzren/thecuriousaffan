// THE CURIOUS AFFAN — Episode 079: "Kenapa Kita Perlu Tidur?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildRoom, buildMindStage, buildGrow, BED, MATTRESS_Y, AFF_S, BRAIN, KINDS } from './worlds.js';

const OUTRO = 38.65;
const room = buildRoom();
const mind = buildMindStage();
const grow = buildGrow();
const NIGHT = { top: '#efe0ff', bot: '#7a5cf0' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, easeInOut, POSES, blinkAt, lookCam, camMove, scr } = K;
    const affHead = () => room.aff.parts.head.getWorldPosition(V());
    const reset = () => {
      room.brain.visible = false;
      room.dream.g.visible = false;
    };
    const sitAff = (t, p = {}, night = 1) => {
      reset();
      room.setTime(night);
      room.outer.position.set(BED.x - 0.95, MATTRESS_Y - 0.98 * AFF_S + 0.02, BED.z + 0.1);
      room.outer.rotation.set(0, 0, 0);
      room.inner.rotation.set(0, 0, 0);
      room.blanket.scale.set(1, 1, 1);
      room.blanket.position.y = 1.02;
      room.aff.pose({ yaw: 0.85, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, legL: { x: -1.5, knee: 0 }, legR: { x: -1.5, knee: 0 }, armL: { reach: [0.5, 0.45, 0.45] }, armR: { reach: [-0.5, 0.45, 0.45] }, ...p });
      room.outer.updateMatrixWorld(true);
    };
    const lieAff = (t, p = {}) => {
      reset();
      room.setTime(1);
      room.outer.position.set(BED.x + 1.15, MATTRESS_Y + 0.16, BED.z);
      room.outer.rotation.set(0, Math.PI / 2, 0);
      room.inner.rotation.set(-Math.PI / 2, 0, 0);
      room.blanket.scale.set(1, 1.7, 1);
      room.blanket.position.y = 1.12;
      room.aff.pose({ yaw: 0, blink: 1, talk: 0, smile: 0.7, headPitch: -0.15, armL: { reach: [0.45, 0.4, 0.35] }, armR: { reach: [-0.45, 0.4, 0.35] }, ...p });
      room.outer.updateMatrixWorld(true);
    };
    const tablet = (t, where, on) => {
      const tb = room.tab;
      tb.visible = where !== 'none';
      tb.userData.setOn(on);
      if (where === 'hand') {
        tb.position.copy(room.aff.parts.arms.R.hand.getWorldPosition(V())).lerp(room.aff.parts.arms.L.hand.getWorldPosition(V()), 0.5).add(V(0, 0.12, 0.05));
        tb.rotation.set(-0.5, 0.85, 0);
      } else if (where === 'table') {
        tb.position.set(2.35, 1.12, -0.9);
        tb.rotation.set(-Math.PI / 2, 0, 0.3);
      }
    };
    const closeSit = () => {
      const h = affHead();
      lookCam(V(h.x + 1.6, h.y + 0.4, h.z + 2.9), V(h.x, h.y - 0.35, h.z), 46);
    };
    const zzz = (t, p, a, b) => {
      if (t < a || t > b) return;
      for (let i = 0; i < 3; i++) {
        const u = ((t - a) * 0.45 + i / 3) % 1;
        const o = Math.sin(u * Math.PI) * clamp((t - a) / 0.4) * clamp((b - t) / 0.3);
        K.ov.html('z' + i, `<div style="font:800 ${60 + i * 18}px 'Baloo 2';color:#cfe0ff;-webkit-text-stroke:6px #17256b;paint-order:stroke">Z</div>`, { x: p.x + 60 + u * 120 + i * 20, y: p.y - 40 - u * 220, o, s: 0.8 + u * 0.4, r: -10 + i * 8 });
      }
    };
    // the mind stage: memory boxes orbit the brain, then fly onto the shelf
    const A_M = V(0.35, 0, 0.6);
    const mindSet = (t, t0) => {
      mind.brain.position.copy(BRAIN).add(V(0, 0.08 * Math.sin(t * 1.4), 0));
      mind.brain.rotation.set(0, 0.1 * Math.sin(t * 0.7), 0.025 * Math.sin(t * 0.9));
      mind.trail.forEach((m, i) => m.scale.setScalar(1 + 0.12 * Math.sin(t * 3 + i)));
      mind.cerebGlow.material.opacity = 0;
      mind.sig.forEach((s) => (s.visible = false));
      mind.copy.forEach((s) => (s.visible = false));
      mind.dream.g.visible = false;
      mind.boxes.forEach((b, i) => {
        const a = t * 0.6 + (i / KINDS.length) * Math.PI * 2;
        const orbit = BRAIN.clone().add(V(Math.cos(a) * 3.0, -1.9 + 0.5 * Math.sin(a * 1.7), Math.sin(a) * 1.4 + 0.6));
        const k = easeInOut(inv(t0 + i * 0.45, t0 + i * 0.45 + 0.7, t));
        b.g.position.copy(orbit.lerp(mind.slots[i], k));
        b.g.rotation.set(0.2 * Math.sin(t + i) * (1 - k), (1 - k) * (t + i), 0);
        b.g.visible = true;
        b.g.scale.setScalar(1);
        b.mem.rotation.y = t * 1.5;
      });
      mind.aff.root.position.copy(A_M);
      mind.aff.pose({ yaw: 0.25, blink: blinkAt(t, 2), talk: K.talk(t), smile: 0.9, lookY: 0.5, headPitch: -0.2, lookX: 0.3 });
      mind.aff.root.updateMatrixWorld(true);
    };
    // a clock card with an arc for the hours of sleep
    const clock = (t, a, b) => {
      const q = K.pop(t, a, b);
      if (q.o <= 0) return;
      const g = K.ov.g;
      const k = easeOut(inv(a + 0.3, a + 1.6, t));
      g.save();
      g.globalAlpha = q.o;
      g.translate(K.W / 2, 700);
      g.scale(q.s, q.s);
      g.fillStyle = '#ffffff';
      g.strokeStyle = '#17256b';
      g.lineWidth = 14;
      g.beginPath();
      g.arc(0, 0, 210, 0, Math.PI * 2);
      g.fill();
      g.stroke();
      // the sleep arc: from 9 pm to 7 am (10 hours on a 12-hour face)
      const s0 = -Math.PI / 2 + (9 / 12) * Math.PI * 2;
      g.strokeStyle = '#9a5cff';
      g.lineWidth = 40;
      g.lineCap = 'round';
      g.beginPath();
      g.arc(0, 0, 160, s0, s0 + k * (10 / 12) * Math.PI * 2);
      g.stroke();
      g.fillStyle = '#17256b';
      for (let i = 0; i < 12; i++) {
        const ang = -Math.PI / 2 + (i / 12) * Math.PI * 2;
        g.beginPath();
        g.arc(Math.cos(ang) * 190, Math.sin(ang) * 190, i % 3 ? 6 : 11, 0, Math.PI * 2);
        g.fill();
      }
      g.font = '800 64px "Baloo 2"';
      g.textAlign = 'center';
      g.fillText('ZZZ', 0, 22);
      g.restore();
    };
    return [
      // S1 — bedtime: Affan sitting up in bed with his tablet
      [0, 2.14, (t) => {
        sitAff(t, { talk: 0, smile: 1, armL: { reach: [0.25, 0.75, 0.6] }, armR: { reach: [-0.25, 0.75, 0.6] }, headPitch: 0.2, lookY: -0.4 });
        tablet(t, 'hand', 1);
        camMove(t, 0, 2.14, [1.6, 2.6, 5.8], [-0.5, 1.4, -0.6], [1.4, 2.4, 5.0], [-0.5, 1.5, -0.6], 50);
        K.epTag(t, 79);
        return room;
      }],
      // S2 — "Papa! Affan nak main lagi, tak nak tidur!"
      [2.14, 5.58, (t) => {
        sitAff(t, { brow: -0.6, smile: 0.2, headRoll: 0.1 * Math.sin(t * 5) * K.sm(4.2, 4.4, t), armL: { reach: [0.25, 0.5, 0.6] }, armR: { reach: [-0.25, 0.5, 0.6] } });
        tablet(t, 'hand', 1);
        closeSit();
        K.papa(t, 2.16, 3.0);
        K.tagAt('main', 'NAK MAIN LAGI!', 300, 620, t, 3.46, 5.56, COL.ORANGE);
        K.bubble('tak', 'TAK NAK TIDUR!', t, 4.3, 5.56, 430, 120, NIGHT);
        return room;
      }],
      // S3 — "Kenapa kita perlu tidur?"
      [5.58, 7.24, (t) => {
        sitAff(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5, legL: { x: -1.5, knee: 0 }, legR: { x: -1.5, knee: 0 } });
        tablet(t, 'table', 0.3);
        closeSit();
        K.qm3(t, scr(affHead().add(V(0, 0.3, 0))), 5.6, 7.22);
        K.bubble('kenapa', 'KENAPA KITA\nPERLU TIDUR?', t, 5.62, 7.22, 430, 110, NIGHT);
        return room;
      }],
      // S4 — "Jom ikut Affan cari jawapan!"
      [7.24, 9.04, (t) => {
        const up = keys(t, [[7.26, 0], [7.5, 1], [8.2, 1], [8.5, 0.6]], easeOut);
        sitAff(t, { smile: 1, brow: 0.6, armR: { reach: [lerp(-0.5, -0.55, up), lerp(0.45, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.45, 0.35, up)], pole: [-1, -0.3, -0.5] } });
        tablet(t, 'table', 0.3);
        const h = affHead();
        const k = easeIn(inv(8.3, 9.04, t));
        lookCam(V(h.x + 1.6, h.y + 0.4, h.z + 2.9).lerp(h.clone().add(V(0.2, 0.1, 0.5)), k), V(h.x, h.y - 0.35, h.z).lerp(h, k), 46);
        K.ov.swirl(t, K.W / 2, 820, inv(7.35, 8.9, t));
        K.flash(inv(8.7, 9.04, t) ** 2, '236,230,255');
        return room;
      }],
      // S5 — "Masa kita tidur,"
      [9.04, 10.48, (t) => {
        lieAff(t);
        tablet(t, 'table', 0);
        camMove(t, 9.04, 10.48, [0.6, 3.1, 6.2], [-0.4, 1.4, -0.6], [0.4, 3.0, 5.6], [-0.4, 1.6, -0.6], 50);
        K.flash(1 - inv(9.04, 9.35, t));
        zzz(t, scr(affHead()), 9.1, 10.46);
        return room;
      }],
      // S6 — "otak menyusun semua benda yang kita belajar hari ini, macam kemas almari."
      [10.48, 14.98, (t) => {
        mindSet(t, 11.2);
        camMove(t, 10.48, 14.98, [0.8, 4.8, 13.6], [0.6, 4.6, -0.5], [2.6, 3.0, 9.6], [3.0, 2.0, -0.6], 50);
        K.flash(1 - inv(10.48, 10.8, t));
        K.topTag('susun', 'OTAK MENYUSUN', t, 10.52, 12.5, COL.PURPLE);
        K.topTag('belajar', 'APA YANG KITA BELAJAR HARI INI', t, 12.56, 14.96, COL.BLUE);
        K.bubble('almari', 'MACAM KEMAS\nALMARI!', t, 13.64, 14.96, 430, 116, BUB.orange);
        return mind;
      }],
      // S7 — "Badan pun membesar dan membaiki diri masa tidur nyenyak!"
      [14.98, 18.8, (t) => {
        const gk = K.sm(15.6, 17.0, t);
        const a = grow.aff;
        a.root.position.set(0.3, 0, 0);
        a.root.scale.setScalar(0.9 + 0.1 * gk);
        a.pose({ yaw: -0.25, blink: blinkAt(t, 3), talk: 0, smile: 1, brow: 0.4 });
        a.root.updateMatrixWorld(true);
        const knee = a.parts.legs.R.knee.getWorldPosition(V()).add(V(0, 0, 0.25));
        grow.plaster.position.copy(knee);
        grow.plaster.visible = t < 17.6;
        grow.plaster.scale.setScalar(Math.max(0.01, 1 - K.sm(16.6, 17.6, t)));
        grow.mark.position.y = a.parts.head.getWorldPosition(V()).y + 0.75 * a.root.scale.x;
        grow.sparks.forEach((s) => {
          const u = s.userData;
          const life = (t * 0.8 + u.ph) % 1;
          s.visible = t > 15.6;
          s.position.set(0.3 + Math.cos(u.a) * 0.9, u.h * 3.6 + life * 0.8, Math.sin(u.a) * 0.6 + 0.4);
          s.material.opacity = 0.9 * Math.sin(life * Math.PI);
        });
        lookCam(V(-0.2, 2.6, 8.2), V(-0.3, 2.1, 0), 50);
        K.flash(1 - inv(14.98, 15.3, t));
        K.tagAt('besar', 'BADAN MEMBESAR', K.W / 2, 330, t, 15.64, 18.78, COL.GREEN);
        K.pinTag('baiki', 'MEMBAIKI DIRI', scr(knee), t, 16.48, 18.78, { bg: COL.PINK, pointer: 'down' }, -60);
        return grow;
      }],
      // S8 — "Kanak-kanak perlukan 9 hingga 12 jam tidur setiap malam, supaya sihat dan cergas."
      [18.8, 25.02, (t) => {
        lieAff(t);
        tablet(t, 'table', 0);
        camMove(t, 18.8, 25.02, [0.6, 3.3, 6.6], [-0.4, 1.3, -0.6], [0.4, 3.1, 5.8], [-0.4, 1.4, -0.6], 50);
        K.flash(1 - inv(18.8, 19.1, t));
        zzz(t, scr(affHead()), 18.9, 25.0);
        K.topTag('kanak', 'KANAK-KANAK PERLUKAN', t, 18.84, 25.0, COL.PURPLE);
        clock(t, 19.0, 25.0);
        K.bubble('jam', '9 – 12 JAM', t, 19.82, 25.0, 1060, 130, NIGHT);
        K.tagAt('sihat', 'SIHAT & CERGAS', K.W / 2, 1230, t, 23.46, 25.0, COL.GREEN);
        return room;
      }],
      // S9 — "Tahu tak? Kalau kurang tidur, kita senang marah dan susah nak fokus!"
      [25.02, 29.76, (t) => {
        sitAff(t, { brow: -0.9, smile: 0, blink: 0.45 + 0.4 * Math.max(0, Math.sin(t * 2.5)), headRoll: 0.12, talk: K.talk(t) * 0.7 }, 0);
        tablet(t, 'table', 0);
        closeSit();
        K.flash(1 - inv(25.02, 25.3, t));
        K.topTag('tahu', 'TAHU TAK?', t, 25.06, 25.88, COL.ORANGE);
        K.topTag('kurang', 'KURANG TIDUR...', t, 25.9, 29.74, COL.GREY);
        const h = scr(affHead().add(V(0, 0.75, 0)));
        const q = K.pop(t, 26.2, 29.74);
        if (q.o > 0) {
          const g = K.ov.g;
          g.save();
          g.globalAlpha = q.o * 0.95;
          g.fillStyle = '#5a6070';
          for (const [dx, dy, r] of [[-70, 0, 70], [10, -30, 90], [90, 0, 65], [20, 30, 70]]) {
            g.beginPath();
            g.arc(h.x + dx, h.y + dy + Math.sin(t * 2) * 6, r * q.s, 0, Math.PI * 2);
            g.fill();
          }
          g.restore();
        }
        K.tagAt('marah', 'SENANG MARAH', 300, 1150, t, 27.86, 29.74, COL.RED);
        K.tagAt('fokus', 'SUSAH FOKUS', 760, 1260, t, 28.48, 29.74, COL.ORANGE);
        return room;
      }],
      // S10 — "Waaah, rupanya tidur buat kita pandai dan sihat!"
      [29.76, 34.16, (t) => {
        const w = keys(t, [[29.78, 0], [29.95, 1], [30.5, 1], [30.7, 0]]);
        sitAff(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 30.7 ? { armR: { reach: [-0.32, 0.62, 0.62], pole: [-1, -0.6, -0.3], thumb: 1, wy: -1.2, wx: 0.15 } } : {}) }, 0);
        tablet(t, 'table', 0);
        closeSit();
        K.flash(1 - inv(29.76, 30.05, t));
        K.bubble('waah', 'WAAAH!', t, 29.8, 30.68, 430, 140);
        K.bubble('pandai', 'PANDAI & SIHAT!', t, 32.5, 34.14, 430, 120, BUB.green);
        return room;
      }],
      // S11 — "Simpan gajet sebelum tidur, ya."
      [34.16, 36.48, (t) => {
        const k = K.sm(34.6, 35.6, t);
        sitAff(t, { smile: 1, brow: 0.3, armR: { reach: [lerp(-0.25, -0.75, k), lerp(0.75, 0.5, k), lerp(0.6, 0.5, k)] }, armL: { reach: [0.5, 0.45, 0.45] } });
        if (k < 0.95) {
          tablet(t, 'hand', 1 - k);
          room.tab.position.copy(room.aff.parts.arms.R.hand.getWorldPosition(V())).add(V(0, 0.1, 0.05)).lerp(V(2.35, 1.12, -0.9), k);
        } else tablet(t, 'table', 0);
        lookCam(V(1.0, 2.9, 5.8), V(0.6, 1.5, -0.8), 52);
        K.tagAt('gajet', 'SIMPAN GAJET SEBELUM TIDUR', K.W / 2, 360, t, 34.18, 36.46, COL.GREEN);
        return room;
      }],
      // S12 — "Apa lagi kita nak belajar lepas ni?"
      [36.48, OUTRO, (t) => {
        sitAff(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7, legL: { x: -1.5, knee: 0 }, legR: { x: -1.5, knee: 0 } });
        tablet(t, 'table', 0);
        closeSit();
        K.qmarks(t, scr(affHead().add(V(0, 0.3, 0))), 36.5, OUTRO - 0.05, [[36.56, -260, -100, '#ffcf33', -12], [36.86, 250, -160, '#3fa2ff', 10], [37.16, 300, 60, '#ffcf33', 14]]);
        return room;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    room.brain.visible = false;
    room.dream.g.visible = false;
    room.setTime(1);
    room.outer.position.set(BED.x + 1.15, MATTRESS_Y + 0.16, BED.z);
    room.outer.rotation.set(0, Math.PI / 2, 0);
    room.inner.rotation.set(-Math.PI / 2, 0, 0);
    room.blanket.scale.set(1, 1.7, 1);
    room.blanket.position.y = 1.12;
    room.aff.pose({ yaw: 0, blink: 1, talk: 0, smile: 0.8, headPitch: -0.15, armL: { reach: [0.45, 0.4, 0.35] }, armR: { reach: [-0.45, 0.4, 0.35] } });
    room.outer.updateMatrixWorld(true);
    room.tab.visible = false;
    K.lookCam(V(0.5, 3.4, 5.6), V(-0.4, 1.9, -0.6), 52);
    return { world: room, badge: 'EPISOD 79', title: 'KENAPA KITA', title2: 'PERLU TIDUR?', style2: NIGHT, y: 260 };
  },
});
