// THE CURIOUS AFFAN — Episode 091: "Kenapa Kena Basuh Tangan dengan Sabun?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildKitchen91, buildHand, buildSoap, AFF_POS, MAMA_POS, BASIN, GERM_AT } from './worlds.js';

const OUTRO = 44.53;
const kit = buildKitchen91();
const hd = buildHand();
const sp = buildSoap();
const SOAP = { top: '#f4ecff', bot: '#7a5cf0' };
const WATER = { top: '#eaf8ff', bot: '#2f9bff' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, easeInOut, POSES, blinkAt, lookCam, camMove, scr, sm } = K;
    const affHead = () => kit.aff.parts.head.getWorldPosition(V());
    const front = (d, side = 0.35) => affHead().add(V(side * 0.5, 0.06, d));
    const WASH = { armL: { reach: [0.12, 1.3, 0.8], pole: [1, -0.6, -0.2] }, armR: { reach: [-0.12, 1.25, 0.8], pole: [-1, -0.6, -0.2] }, headPitch: 0.3, lookY: -0.5 };
    const mamaSet = (t, p = {}) => {
      const m = kit.mama;
      m.root.position.copy(MAMA_POS);
      m.pose({ yaw: 0.35, lean: 0.1, blink: blinkAt(t, 5), smile: 1, brow: 0.2, ...p });
      m.root.updateMatrixWorld(true);
    };
    const affSet = (t, p = {}, foam = 0) => {
      const a = kit.aff;
      a.root.position.copy(AFF_POS);
      a.pose({ yaw: 0.3, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
      const l = a.parts.arms.L.hand.getWorldPosition(V()), r = a.parts.arms.R.hand.getWorldPosition(V());
      kit.setFoam(t, foam, l.add(r).multiplyScalar(0.5));
    };
    const close = (d = 1.9) => lookCam(front(d), affHead().add(V(0, -0.2, 0)), 46);
    const wide = (t, a, b) => camMove(t, a, b, [2.4, 2.3, 3.6], [1.1, 1.5, -0.9], [2.2, 2.2, 3.1], [1.1, 1.5, -0.9], 50);
    // a timer bubble 1..20
    const timer = (t, a, b) => {
      const n = Math.max(1, Math.min(20, Math.floor(1 + 19 * inv(a + 0.2, b - 0.4, t))));
      K.tagAt('tm' + n, `${n} SAAT`, K.W / 2, 1180, t, a, b, n >= 20 ? COL.GREEN : COL.ORANGE);
    };
    const notes = (t, a, b) => {
      if (t < a || t > b) return;
      const g = K.ov.g;
      g.save();
      g.font = '800 90px sans-serif';
      for (let i = 0; i < 4; i++) {
        const u = ((t - a) * 0.5 + i / 4) % 1;
        g.globalAlpha = Math.sin(u * Math.PI);
        g.fillStyle = ['#ff7ab8', '#3fa2ff', '#ffcf33', '#5fe08a'][i];
        g.fillText(i % 2 ? '♪' : '♫', 220 + i * 190, 900 - u * 300);
      }
      g.restore();
    };
    return [
      // S1 — the kitchen: Mama and Affan by the basin
      [0, 2.1, (t) => {
        mamaSet(t);
        affSet(t, { talk: 0 });
        wide(t, 0, 2.1);
        K.epTag(t, 91);
        return kit;
      }],
      // S2 — "Papa! Mama suruh Affan basuh tangan dengan sabun!"
      [2.1, 5.78, (t) => {
        mamaSet(t, { talk: t > 3.1 && t < 5.7 ? 0.5 + 0.5 * Math.sin(t * 14) : 0 });
        if (t < 3.08) {
          affSet(t, { brow: 0.7, smile: 1, armL: { reach: [0.55, 1.15, 0.6], pole: [1, -0.5, -0.3], point: 1 } });
          close(1.9);
          K.papa(t, 2.14, 3.06);
          return kit;
        }
        affSet(t, { talk: 0, headYaw: -0.4, smile: 0.7 });
        camMove(t, 3.08, 5.78, [2.3, 2.2, 2.8], [0.6, 1.6, -1.5], [2.1, 2.15, 2.4], [0.6, 1.6, -1.5], 46);
        K.flash(1 - inv(3.08, 3.3, t));
        K.pinTag('mama', 'MAMA', scr(kit.mama.parts.head.getWorldPosition(V()).add(V(0, 0.5, 0))), t, 3.12, 4.7, { bg: COL.PINK }, -20);
        K.pinTag('sabun', 'SABUN', scr(kit.soap.position.clone().add(V(0, 0.12, 0))), t, 4.82, 5.76, { bg: COL.PURPLE }, -30);
        K.bubble('basuh', 'BASUH TANGAN\nDENGAN SABUN!', t, 4.3, 5.76, 430, 100, SOAP);
        return kit;
      }],
      // S3 — "Kenapa air saja tak cukup?"
      [5.78, 7.88, (t) => {
        mamaSet(t);
        affSet(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 });
        close(1.9);
        K.qm3(t, scr(affHead().add(V(0, 0.25, 0))), 5.8, 7.86);
        K.bubble('cukup', 'KENAPA AIR SAJA\nTAK CUKUP?', t, 5.84, 7.86, 430, 96, WATER);
        return kit;
      }],
      // S4 — "Jom ikut Affan cari jawapan!"
      [7.88, 9.84, (t) => {
        mamaSet(t);
        const up = keys(t, [[7.9, 0], [8.12, 1], [8.9, 1], [9.2, 0.6]], easeOut);
        affSet(t, { smile: 1, brow: 0.6, armR: { reach: [lerp(-0.6, -0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [-1, -0.3, -0.5] } });
        const ah = affHead();
        const k = easeIn(inv(9.0, 9.84, t));
        lookCam(front(1.9).lerp(ah.clone().add(V(0, -0.3, 0.6)), k), ah.clone().add(V(0, -0.2, 0)).lerp(ah.clone().add(V(0, -0.6, 0)), k), 46);
        K.ov.swirl(t, K.W / 2, 820, inv(8.0, 9.7, t));
        K.flash(inv(9.5, 9.84, t) ** 2, '240,235,255');
        return kit;
      }],
      // S5 — "Kuman tersorok dalam minyak dan kotoran di tangan. Air saja tak boleh tanggalkan minyak."
      [9.84, 15.82, (t) => {
        hd.set(t, { water: sm(13.6, 13.9, t) });
        camMove(t, 9.84, 15.82, [0, 0.9, 10], [0, 0.6, 0], [0.2, 0.8, 8.6], [0, 0.7, 0], 50);
        K.flash(1 - inv(9.84, 10.1, t));
        K.pinTag('kuman', 'KUMAN', scr(hd.germs[3].position.clone().add(V(0, 0.45, 0))), t, 9.86, 11.6, { bg: COL.RED }, -20);
        K.topTag('minyak', 'TERSOROK DALAM MINYAK & KOTORAN', t, 11.2, 13.6, COL.ORANGE);
        K.topTag('air', 'AIR SAJA TAK BOLEH TANGGALKAN!', t, 13.64, 15.8, COL.BLUE);
        return hd;
      }],
      // S6 — "Sabun ada zarah kecil dengan dua hujung. Satu hujung suka air, satu hujung lagi suka minyak!"
      [15.82, 22.48, (t) => {
        sp.set(t, { one: 1, headOn: sm(19.4, 19.7, t), tailOn: sm(21.3, 21.6, t) });
        camMove(t, 15.82, 22.48, [0, 2.0, 9], [0, 1.9, 0], [0, 1.9, 7.6], [0, 1.9, 0], 50);
        K.flash(1 - inv(15.82, 16.1, t));
        K.topTag('zarah', 'ZARAH SABUN: DUA HUJUNG', t, 16.54, 19.3, COL.PURPLE);
        K.pinTag('kepala', 'SUKA AIR', scr(V(0.7, 3.0, 0)), t, 19.46, 22.46, { bg: COL.BLUE }, 0);
        K.pinTag('ekor', 'SUKA MINYAK', scr(V(0.7, 0.2, 0)), t, 21.36, 22.46, { bg: COL.ORANGE }, 0);
        return sp;
      }],
      // S7 — "Hujung yang suka minyak cucuk dan pecahkan kulit kuman. Air pun bilas semuanya pergi!"
      [22.48, 28.28, (t) => {
        sp.set(t, { attack: 1, close: easeInOut(inv(22.6, 23.9, t)), poke: sm(23.84, 24.4, t) * (1 - sm(25.2, 25.4, t)), burst: sm(25.0, 25.5, t), rinse: easeIn(inv(26.6, 28.2, t)) });
        camMove(t, 22.48, 28.28, [0, 1.3, 13], [0, 1.2, 0], [0, 1.3, 11.5], [0, 1.2, 0], 50);
        K.flash(1 - inv(22.48, 22.75, t));
        K.topTag('cucuk', 'CUCUK KULIT KUMAN', t, 23.84, 25.0, COL.ORANGE);
        K.bubble('pecah', 'PECAH!', t, 25.1, 26.4, 1250, 150, BUB.red);
        K.topTag('bilas', 'AIR BILAS SEMUANYA PERGI!', t, 26.42, 28.26, COL.BLUE);
        return sp;
      }],
      // S8 — "Tahu tak? Gosok tangan dengan sabun sekurang-kurangnya 20 saat, macam nyanyi lagu selamat hari jadi dua kali!"
      [28.28, 36.92, (t) => {
        mamaSet(t, { smile: 1 });
        const rub = Math.sin(t * 9) * 0.06;
        affSet(t, { ...WASH, armL: { reach: [0.12 + rub, 1.3, 0.8], pole: [1, -0.6, -0.2] }, armR: { reach: [-0.12 + rub, 1.25, 0.8], pole: [-1, -0.6, -0.2] }, talk: K.talk(t), smile: 1 }, sm(29.6, 30.2, t));
        const ah = affHead();
        lookCam(ah.clone().add(V(0.25, -0.15, 2.4)), ah.clone().add(V(0, -0.45, 0)), 48);
        K.flash(1 - inv(28.28, 28.55, t));
        K.topTag('tahu', 'TAHU TAK?', t, 28.3, 29.56, COL.ORANGE);
        K.topTag('gosok', 'GOSOK DENGAN SABUN', t, 29.62, 31.1, COL.PURPLE);
        if (t > 31.12) timer(t, 31.12, 36.9);
        notes(t, 33.6, 36.9);
        K.tagAt('lagu', 'LAGU SELAMAT HARI JADI × 2', K.W / 2, 330, t, 33.62, 36.9, COL.PINK);
        return kit;
      }],
      // S9 — "Waaah, rupanya sabun pecahkan kuman!"
      [36.92, 40.26, (t) => {
        mamaSet(t);
        const w = keys(t, [[36.94, 0], [37.14, 1], [37.64, 1], [37.84, 0]]);
        affSet(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 37.84 ? POSES.thumbsUpR : {}) });
        close(t < 37.84 ? 1.9 : 2.4);
        K.flash(1 - inv(36.92, 37.2, t));
        K.bubble('waah', 'WAAAH!', t, 36.96, 37.8, 430, 140);
        K.bubble('kuman', 'SABUN PECAHKAN\nKUMAN!', t, 38.64, 40.24, 430, 100, SOAP);
        return kit;
      }],
      // S10 — "Basuh tangan sebelum makan, ya."
      [40.26, 42.34, (t) => {
        mamaSet(t, { smile: 1 });
        affSet(t, { smile: 1, brow: 0.3, armL: { reach: [0.45, 1.6, 0.7], pole: [1, -0.5, -0.2] }, armR: { reach: [-0.45, 1.6, 0.7], pole: [-1, -0.5, -0.2] } });
        wide(t, 40.26, 42.34);
        K.tagAt('makan', 'BASUH TANGAN SEBELUM MAKAN!', K.W / 2, 360, t, 40.3, 42.32, COL.GREEN);
        K.hearts(t, K.W / 2, 1000, 40.5, 42.2, 4, 91);
        return kit;
      }],
      // S11 — "Apa lagi kita nak belajar lepas ni?"
      [42.34, OUTRO, (t) => {
        mamaSet(t);
        affSet(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 });
        close(2.0);
        K.qmarks(t, scr(affHead().add(V(0, 0.25, 0))), 42.38, OUTRO - 0.05, [[42.44, -260, -100, '#ffcf33', -12], [42.74, 250, -160, '#3fa2ff', 10], [43.04, 300, 60, '#ffcf33', 14]]);
        return kit;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    sp.set(1.0, { attack: 1, close: 1, poke: 0.6 });
    K.lookCam(V(0, 1.0, 14), V(0, 2.0, 0), 50);
    return { world: sp, badge: 'EPISOD 91', title: 'KENAPA KENA', title2: 'GUNA SABUN?', style2: SOAP, size2: 116, y: 250 };
  },
});
