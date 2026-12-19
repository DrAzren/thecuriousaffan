// THE CURIOUS AFFAN — Episode 156: "Macam Mana Microwave Panaskan Makanan?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildKitchen156, buildCutaway, buildParticles, A_KT } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const kitchen = buildKitchen156();
const cut = buildCutaway();
const pw = buildParticles();
const WAVE = { top: '#f6ecff', bot: '#9a5cff' };
const HOT = { top: '#fff4d0', bot: '#ff5a2a' };
const POINT_R = { armR: { reach: [-0.55, 1.15, 0.6], pole: [-1, -0.5, -0.3], point: 1 } };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeIn, easeInOut, scr, lookCam, camMove, lerp } = K;
    const A = A_KT;
    const kit = affanKit(K, kitchen, A, -0.35);
    const mwAt = () => kitchen.mw.g.localToWorld(V(-0.1, 0.32, 0.3));
    const o = {
      num: 156, world: kitchen, style: WAVE, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        kitchen.mw.set(t, {});
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x - 0.5, 2.0, A.z + 5.6], [A.x - 0.65, 1.3, A.z - 0.3], [A.x - 0.45, 1.9, A.z + 4.9], [A.x - 0.6, 1.3, A.z - 0.3], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'MACAM MANA MICROWAVE\nPANASKAN MAKANAN?', 82], jom: T.jom,
      zoom: () => { const m = mwAt(); return [m.clone().add(V(0.2, 0.15, 1.1)), m]; },
    });
    // a big red warning cross drawn on the overlay
    const cross = (p, k, r = 120) => {
      if (k <= 0.01) return;
      const g = K.ov.g;
      g.save();
      g.globalAlpha = Math.min(1, k * 1.5);
      g.translate(p.x, p.y);
      g.scale(0.6 + 0.4 * k, 0.6 + 0.4 * k);
      g.lineCap = 'round';
      for (const [c, w] of [['#ffffff', 64], ['#ff2a3a', 40]]) {
        g.strokeStyle = c;
        g.lineWidth = w;
        g.beginPath();
        g.moveTo(-r, -r);
        g.lineTo(r, r);
        g.moveTo(r, -r);
        g.lineTo(-r, r);
        g.stroke();
      }
      g.restore();
    };
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Ting! Nasi sejuk jadi panas dalam microwave!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const open = easeOut(inv(T.ting + 0.15, T.ting + 0.75, t));
        kitchen.mw.set(t, { open, on: 1 - 0.7 * open, steamK: easeOut(inv(T.ting + 0.4, T.nasi + 0.4, t)), hot: 0.4 });
        kit.set(t, { ...POINT_R, yaw: -0.85, wow: t > T.ting && t < T.ting + 0.7 ? 0.7 : 0, brow: 0.8, smile: 0.8, talk: t > T.ting + 0.7 ? K.talk(t) : 0, headYaw: 0.25 });
        const m = mwAt(), h = kit.head();
        const mid = m.clone().lerp(h, 0.45);
        camMove(t, T.hook[0], T.q[0], [mid.x + 0.3, mid.y + 0.4, mid.z + 5.6], [mid.x, mid.y - 0.2, mid.z], [mid.x + 0.2, mid.y + 0.35, mid.z + 5.0], [mid.x, mid.y - 0.2, mid.z], 48);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.bubble('ting', 'TING! 🔔', t, T.ting, T.nasi - 0.06, 520, 130, { top: '#fffbe0', bot: '#ffcf33' }, 4);
        K.topTag('nasi', 'NASI SEJUK JADI PANAS! 🍚', t, T.nasi - 0.1, T.q[0] - 0.06, COL.ORANGE);
        return kitchen;
      }],
      ...intro.slice(2).map(asShot),
      // "Microwave menghasilkan gelombang yang tak nampak, dipanggil gelombang mikro."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        const ghost = t > T.nampak - 0.1 && t < T.mikro - 0.1 ? 0.45 : 1;
        cut.set(t, { magK: easeOut(inv(T.s1[0], T.s1[0] + 0.5, t)), waveK: ghost * easeOut(inv(T.gelombang1 - 0.3, T.gelombang1, t)), draw: easeOut(inv(T.gelombang1 - 0.3, T.gelombang1 + 1.0, t)), spin: t * 0.5 });
        camMove(t, T.s1[0], T.s2[0], [0.3, 2.6, 11.2], [0, 1.25, 0], [0.2, 2.5, 10.4], [0, 1.25, 0], 46);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('hasil', 'MICROWAVE HASILKAN GELOMBANG 〰️', t, T.s1[0] + 0.1, T.nampak - 0.06, COL.PURPLE);
        K.pinTag('mag', 'PEMBUAT GELOMBANG', scr(cut.magAt().add(V(0, 0.5, 0))), t, T.s1[0] + 0.5, T.gelombang1 - 0.1, { bg: COL.ORANGE }, -60);
        K.topTag('nampak', 'TAK NAMPAK DENGAN MATA 👀', t, T.nampak - 0.1, T.mikro - 0.36, COL.GREY);
        K.bubble('mikro', 'GELOMBANG\nMIKRO! 〰️', t, T.mikro - 0.3, T.s2[0] - 0.06, 1260, 110, WAVE);
        return cut;
      }],
      // "Gelombang itu buat zarah air dalam makanan ..."
      [T.s2[0] - 0.04, T.zarah1 - 0.04, (t) => {
        cut.set(t, { magK: 1, waveK: 1, draw: 1, spin: t * 0.5 });
        const b = cut.bowlAt();
        const k = easeIn(inv(T.s2[0] + 0.2, T.zarah1, t));
        lookCam(V(lerp(0.2, b.x + 0.05, k), lerp(2.5, b.y + 0.3, k), lerp(10.4, b.z + 1.4, k)), V(lerp(0, b.x, k), lerp(1.25, b.y - 0.1, k), lerp(0, b.z, k)), 46);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('masuk', 'GELOMBANG MASUK MAKANAN 🍚', t, T.s2[0] + 0.1, T.zarah1 - 0.06, COL.PURPLE);
        K.flash(inv(T.zarah1 - 0.3, T.zarah1 - 0.04, t) ** 2, '255,248,236');
        return cut;
      }],
      // "... bergoyang sangat laju!"
      [T.zarah1 - 0.04, T.s3[0] - 0.04, (t) => {
        pw.set(t, { wig: easeInOut(inv(T.bergoyang1 - 0.3, T.laju, t)), waveK: 1 });
        camMove(t, T.zarah1, T.s3[0], [0, 0, 7.6], [0, 0, 0], [0, 0, 6.8], [0, 0, 0], 46);
        K.flash(1 - inv(T.zarah1 - 0.04, T.zarah1 + 0.25, t), '255,248,236');
        K.pinTag('zarah', 'ZARAH AIR 💧', scr(pw.molAt(1).add(V(0, 0.45, 0))), t, T.zarah1 + 0.1, T.s3[0] - 0.06, { bg: COL.TEAL }, -60);
        K.topTag('goyang', 'BERGOYANG SANGAT LAJU! ⚡', t, T.bergoyang1 - 0.1, T.s3[0] - 0.06, COL.GOLD);
        return pw;
      }],
      // "Zarah yang bergoyang bergeser dan jadi panas."
      [T.s3[0] - 0.04, T.makanan3 - 0.04, (t) => {
        pw.set(t, { wig: 1, rub: easeOut(inv(T.bergeser - 0.2, T.bergeser + 0.3, t)), hot: easeInOut(inv(T.panas1 - 0.3, T.panas1 + 0.8, t)), waveK: 0.7 });
        camMove(t, T.s3[0], T.makanan3, [0.4, 0.2, 6.6], [0, 0, 0], [0.3, 0.2, 6.0], [0, 0, 0], 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('geser', 'BERGESER 🔥', t, T.bergeser - 0.2, T.panas1 - 0.06, COL.ORANGE);
        K.topTag('panas', 'JADI PANAS! 🌡️', t, T.panas1, T.makanan3 - 0.06, COL.RED);
        return pw;
      }],
      // "Makanan pun panas!"
      [T.makanan3 - 0.04, T.tahu[0] - 0.04, (t) => {
        cut.set(t, { magK: 1, waveK: 0.5, draw: 1, spin: t * 0.5, hot: 1, steamK: easeOut(inv(T.makanan3, T.makanan3 + 0.5, t)) });
        const b = cut.bowlAt();
        camMove(t, T.makanan3, T.tahu[0], [b.x + 0.4, b.y + 1.0, b.z + 3.8], [b.x, b.y + 0.2, b.z], [b.x + 0.3, b.y + 0.9, b.z + 3.3], [b.x, b.y + 0.2, b.z], 46);
        K.flash(1 - inv(T.makanan3 - 0.04, T.makanan3 + 0.22, t));
        K.bubble('makanan', 'MAKANAN\nPUN PANAS! 🍚', t, T.makanan3 + 0.05, T.tahu[0] - 0.06, 430, 110, HOT);
        return cut;
      }],
      // "Tahu tak? Pinggan yang ada hiasan besi tak boleh masuk microwave, nanti keluar percikan api!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        cut.set(t, { magK: t > T.nanti - 0.3 ? 1 : 0, waveK: easeOut(inv(T.nanti - 0.3, T.nanti, t)) * 0.7, draw: 1, spin: 0.4 + t * 0.3, fancyK: 1, spark: easeOut(inv(T.nanti + 0.3, T.percikan, t)) });
        const p = cut.plateAt();
        camMove(t, T.tahu[0], T.waah, [p.x + 0.3, p.y + 1.9, p.z + 3.9], [p.x, p.y - 0.1, p.z], [p.x + 0.25, p.y + 1.8, p.z + 3.6], [p.x, p.y - 0.1, p.z], 46);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tahu[0] + 0.85, COL.ORANGE);
        K.pinTag('besi', 'HIASAN BESI ⚠️', scr(cut.rimAt()), t, T.besi - 0.1, T.waah - 0.06, { bg: COL.GOLD }, 130);
        K.topTag('jangan', 'TAK BOLEH MASUK MICROWAVE!', t, T.masuk - 0.4, T.waah - 0.06, COL.RED);
        cross(scr(p.clone().add(V(0, 0.15, 0))), easeOut(inv(T.masuk - 0.4, T.masuk, t)) * (1 - inv(T.nanti - 0.3, T.nanti, t)));
        K.bubble('api', 'PERCIKAN API! ⚠️', t, T.percikan - 0.2, T.waah - 0.06, 1270, 110, { top: '#fff0f0', bot: '#ff4d5e' });
        return cut;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'MICROWAVE GONCANG ZARAH\nAIR DALAM MAKANAN!', 68],
        tip: [T.tip, 'MINTA TOLONG ORANG DEWASA, YA! 🙋'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    cut.set(2.0, { magK: 1, waveK: 1, draw: 1, spin: 0.6, hot: 1, steamK: 1 });
    K.lookCam(V(0.3, 2.0, 7.6), V(0, 1.3, 0), 46);
    return { world: cut, badge: 'EPISOD 156', title: 'MACAM MANA MICROWAVE', title2: 'PANASKAN MAKANAN?', style2: WAVE, size1: 82, size2: 90, y: 250 };
  },
});
