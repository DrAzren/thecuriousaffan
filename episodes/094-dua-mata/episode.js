// THE CURIOUS AFFAN — Episode 094: "Kenapa Kita Ada Dua Mata?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark94, buildEyes, buildFinger, A_PK, EYES_Y } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const park = buildPark94();
const eyes = buildEyes();
const fin = buildFinger();
const EYE = { top: '#eaf6ff', bot: '#2f9bff' };

// a small "what this eye sees" card drawn on the overlay
function viewCard(g, x, y, s, o, label, ballDx, col) {
  g.save();
  g.globalAlpha = o;
  g.translate(x, y);
  g.scale(s, s);
  g.fillStyle = '#ffffff';
  g.strokeStyle = '#17256b';
  g.lineWidth = 8;
  g.beginPath();
  g.roundRect(-170, -130, 340, 260, 34);
  g.fill();
  g.stroke();
  g.save();
  g.beginPath();
  g.roundRect(-160, -120, 320, 240, 28);
  g.clip();
  g.fillStyle = '#bfe6ff';
  g.fillRect(-160, -120, 320, 150);
  g.fillStyle = '#7fcf6a';
  g.fillRect(-160, 30, 320, 90);
  g.fillStyle = '#3f9a44';
  g.beginPath();
  g.arc(-40, -10, 50, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#8a5a3a';
  g.fillRect(-48, 30, 16, 40);
  g.fillStyle = '#ff4d5e';
  g.beginPath();
  g.arc(20 + ballDx, 40, 34, 0, Math.PI * 2);
  g.fill();
  g.restore();
  g.fillStyle = col;
  g.beginPath();
  g.roundRect(-110, 104, 220, 52, 26);
  g.fill();
  g.fillStyle = '#ffffff';
  g.font = '800 30px sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(label, 0, 131);
  g.restore();
}

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, easeOut, easeInOut, scr, sm, lookCam, camMove } = K;
    const A = A_PK;
    const kit = affanKit(K, park, A);
    const o = {
      num: 94, world: park, style: EYE, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        kit.set(t, p);
        park.ball.visible = false;
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 1.0, 2.2, A.z + 6.2], [A.x - 0.4, 1.2, A.z], [A.x + 0.8, 2.0, A.z + 5.2], [A.x - 0.4, 1.1, A.z], 50),
    };
    const eyeCam = (k = 0) => lookCam(V(0.4, 9.6 - 0.5 * k, 6.4 - 0.4 * k), V(0, EYES_Y - 0.8, -0.6), 48);
    const COVER = { armL: { reach: [0.3, 1.62, 0.8], pole: [1, -0.6, -0.3] } };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA KITA\nADA DUA MATA?', 110], jom: T.jom,
      zoom: () => [V(0.4, EYES_Y + 2, 6), V(0, EYES_Y, 0)],
    });
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Affan tutup sebelah mata, susah nak tangkap bola!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        kit.set(t, { ...COVER, smile: 0.5, brow: 0.6, talk: 0 });
        const h = kit.head();
        const u = inv(T.hook[0] + 0.5, T.hook[1] - 0.2, t);
        const b = park.ball;
        b.visible = true;
        const p0 = h.clone().add(V(2.2, 1.2, 5)), p1 = h.clone().add(V(0.55, -0.4, 0.5)), p2 = V(A.x + 1.4, 0.22, A.z + 0.4);
        const pos = u < 0.6 ? p0.clone().lerp(p1, u / 0.6) : p1.clone().lerp(p2, (u - 0.6) / 0.4);
        if (u < 0.6) pos.y += Math.sin((u / 0.6) * Math.PI) * 0.8;
        b.position.copy(pos);
        b.rotation.set(t * 6, t * 4, 0);
        lookCam(h.clone().add(V(0.6, -0.1, 4.4)), h.clone().add(V(0.2, -0.6, 0)), 48);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('tutup', 'TUTUP SEBELAH MATA', t, T.hook[0], T.hook[1], COL.ORANGE);
        K.bubble('miss', 'TAK DAPAT\nTANGKAP!', t, T.miss, T.q[0] - 0.06, 1250, 110, EYE);
        return park;
      }],
      ...intro.slice(2).map(asShot),
      // "Setiap mata nampak benda dari arah yang sedikit berbeza."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        eyes.set({ z: 1.5, lineK: easeOut(inv(T.s1[0] + 0.3, T.s1[0] + 1.3, t)) });
        eyeCam(easeOut(inv(T.s1[0], T.s2[0], t)));
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        const g = K.ov.g;
        const qa = K.pop(t, T.s1[0] + 1.6, T.s2[0]), qb = K.pop(t, T.s1[0] + 2.2, T.s2[0]);
        if (qa.o > 0) viewCard(g, 290, 1120, qa.s, qa.o, 'MATA KIRI', 26, COL.ORANGE);
        if (qb.o > 0) viewCard(g, 790, 1120, qb.s, qb.o, 'MATA KANAN', -26, COL.BLUE);
        K.topTag('beza', 'ARAH YANG SEDIKIT BERBEZA', t, T.s1[1] - 1.4, T.s2[0], COL.PURPLE);
        return eyes;
      }],
      // "Otak kita gabungkan dua gambar tu jadi satu, sampai kita boleh agak benda tu dekat atau jauh!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        const m = easeInOut(inv(T.s2[0] + 0.3, T.s2[0] + 1.8, t));
        const zk = easeInOut(inv(T.near, T.far, t));
        eyes.set({ z: t < T.near ? 1.5 : lerp(-1.5, 3.2, zk), lineK: 1 });
        eyeCam(1);
        const g = K.ov.g;
        if (t < T.near) {
          viewCard(g, lerp(290, 540, m), 1120, 1 - 0.1 * m, 1 - 0.5 * m, 'MATA KIRI', 26 * (1 - m), COL.ORANGE);
          viewCard(g, lerp(790, 540, m), 1120, 1 - 0.1 * m, 1 - 0.5 * m, 'MATA KANAN', -26 * (1 - m), COL.BLUE);
          const q = K.pop(t, T.s2[0] + 1.8, T.near);
          if (q.o > 0) viewCard(g, 540, 1120, q.s * 1.15, q.o, 'OTAK: SATU!', 0, COL.GREEN);
        }
        K.topTag('gabung', 'OTAK GABUNGKAN JADI SATU', t, T.s2[0] + 0.2, T.near, COL.GREEN);
        if (t > T.near) {
          const near = zk < 0.5;
          K.tagAt('dj', near ? 'DEKAT: GARIS BUKA LUAS' : 'JAUH: GARIS HAMPIR SELARI', K.W / 2, 330, t, T.near + 0.1, T.s3[0] - 0.06, near ? COL.ORANGE : COL.BLUE, true);
        }
        return eyes;
      }],
      // "Bila satu mata ditutup, susah nak tahu bola tu dekat atau jauh!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        const wob = Math.sin((t - T.s3[0]) * 2.2);
        eyes.set({ z: 1.8 + 2.4 * wob, lineK: 1, close: t > T.s3[0] + 0.4 ? 'L' : null });
        eyeCam(1);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('satu', 'SATU MATA DITUTUP', t, T.s3[0] + 0.1, T.tahu[0] - 0.06, COL.RED);
        K.bubble('dj2', 'DEKAT ATAU\nJAUH?', t, T.s3[0] + 2.0, T.tahu[0] - 0.06, 1250, 120, EYE);
        return eyes;
      }],
      // "Tahu tak? Cuba letak jari depan hidung, tutup mata kiri, lepas tu mata kanan. Jari tu macam melompat!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        // which eye is open: 0 both, 1 right only (left shut), -1 left only (right shut)
        let eye = 0;
        if (t > T.kiri && t < T.kanan) eye = 1;
        else if (t >= T.kanan && t < T.jump) eye = -1;
        else if (t >= T.jump) eye = Math.floor((t - T.jump) / 0.45) % 2 ? 1 : -1;
        const ex = eye * 0.22;
        lookCam(V(ex, 1.4, 0), V(ex * 0.1, 1.6, -8), 46);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tahu[0] + 0.9, COL.ORANGE);
        if (eye !== 0) K.tagAt('eye', eye > 0 ? 'MATA KANAN SAHAJA' : 'MATA KIRI SAHAJA', K.W / 2, 330, t, T.kiri, T.waah - 0.06, eye > 0 ? COL.BLUE : COL.ORANGE);
        else K.topTag('jari', 'JARI DEPAN HIDUNG', t, T.tahu[0] + 0.9, T.kiri, COL.GREEN);
        K.bubble('lompat', 'JARI MELOMPAT!', t, T.jump, T.waah - 0.06, 1250, 120, EYE);
        return fin;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'DUA MATA BANTU\nNAMPAK JAUH & DEKAT!', 84],
        tip: [T.tip, 'JANGAN TENGOK SKRIN DEKAT-DEKAT!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    eyes.set({ z: 1.0, lineK: 1 });
    K.lookCam(V(0.5, 8.5, 9.0), V(0, EYES_Y - 0.8, -0.6), 50);
    return { world: eyes, badge: 'EPISOD 94', title: 'KENAPA KITA', title2: 'ADA DUA MATA?', style2: EYE, size1: 110, size2: 120, y: 250 };
  },
});
