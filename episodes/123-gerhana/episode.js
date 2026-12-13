// THE CURIOUS AFFAN — Episode 123: "Apa Itu Gerhana Matahari?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark123, buildSpace123, buildScale, SC, A_PK, SUN_SKY } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const pk = buildPark123();
const sp = buildSpace123();
const sc = buildScale();
const SKY = { top: '#fff6d8', bot: '#ffb238' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_PK;
    const kit = affanKit(K, pk, A, 0);
    const HP = Math.PI / 2;
    // how much the moon covers the sun in the park, over the whole episode
    const cover = (t) => {
      if (t < T.langit - 0.3) return 0;
      if (t < T.jom[0]) return easeInOut(inv(T.langit - 0.3, T.gelap + 0.5, t));
      if (t < T.s1[0]) return 1 - easeInOut(inv(T.jom[0], T.jom[1], t));
      if (t < T.s3[0]) return 0;
      if (t < T.tahu0) return lerp(0.5, 1, easeInOut(inv(T.s3[0], T.menutup + 0.8, t))) - 0.08 * easeInOut(inv(T.gelap2 + 0.6, T.tahu0, t));
      if (t < T.tip) return 0;
      return 0.55;
    };
    const setPark = (t, p = {}) => {
      kit.set(t, p);
      pk.glasses.visible = !!p.glasses;
      pk.setEclipse(t, p.cover ?? cover(t));
    };
    const o = {
      num: 123, world: pk, style: SKY, head: kit.head, d: 4.0,
      set: setPark,
      close: (d = 4.0) => {
        const h = kit.head();
        lookCam(h.clone().add(V(0.0, 0.15, d)), h.clone().add(V(-0.35, -0.4, 0)), 46);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x - 0.2, 2.6, A.z + 7.0], [A.x - 0.6, 1.8, A.z], [A.x - 0.3, 2.5, A.z + 6.0], [A.x - 0.6, 1.8, A.z], 50),
    };
    // low camera behind Affan's shoulder, looking up past him at the sun
    const upCam = (t, a, b) => camMove(t, a, b, [A.x + 1.6, 0.7, A.z + 3.4], [A.x - 1.8, 5.5, A.z - 12], [A.x + 1.3, 0.6, A.z + 2.9], [A.x - 2.4, 6.5, A.z - 12], 56);
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'APA ITU GERHANA\nMATAHARI?', 92], jom: T.jom,
    });
    // ---- space: the earth along its orbit and the moon round the earth
    const W_M = 1.9;
    const a0 = W_M * T.s2[0];
    let tgt = -HP;
    while (tgt < a0 + 1.6) tgt += 2 * Math.PI;
    const aM = (t) => (t < T.s2[0] ? W_M * t : t < T.antara ? lerp(a0, tgt, easeOut(inv(T.s2[0], T.antara, t))) : tgt);
    const aE = (t) => {
      const x = Math.max(0, T.antara - t);
      return HP - (x > 1 ? 0.32 * (x - 0.5) : 0.16 * x * x);
    };
    const E = () => sp.at.earth();
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Siang-siang, langit tiba-tiba jadi gelap!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const w = easeOut(inv(T.gelap - 0.2, T.gelap + 0.3, t));
        setPark(t, { wow: 0.8 * w, brow: 0.9, talk: 0, headYaw: lerp(0, 0.35, w), smile: 0.2, armL: { reach: [0.75, lerp(0.2, 0.9, w), 0.45], pole: [1, -0.3, 0.2] }, armR: { reach: [-0.75, lerp(0.2, 0.9, w), 0.45], pole: [-1, -0.3, 0.2] } });
        upCam(t, T.hook[0], T.q[0]);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('siang', 'SIANG-SIANG ☀️', t, T.hook[0] + 0.05, T.langit - 0.06, COL.ORANGE);
        K.topTag('gelap', 'LANGIT JADI GELAP! 🌑', t, T.gelap, T.q[0] - 0.06, COL.PURPLE);
        return pk;
      }],
      ...intro.slice(2).map(asShot),
      // "Bulan mengelilingi Bumi, dan Bumi mengelilingi matahari."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        sp.set(t, { aE: aE(t), aM: aM(t), ringK: easeOut(inv(T.bumi2 - 0.2, T.bumi2 + 0.6, t)), mRingK: 1 });
        const e = E();
        const k = easeInOut(inv(T.bumi2 - 0.3, T.bumi2 + 1.2, t));
        const pos = e.clone().add(V(0, 2.3, 3.1)).lerp(V(0, 13.5, 15.5), k);
        const look = e.clone().add(V(0, -0.1, 0)).lerp(V(0, 0, 1.0), k);
        lookCam(pos, look, lerp(50, 55, k));
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.pinTag('bulan', 'BULAN 🌙', scr(sp.at.moon()), t, T.bulan + 0.05, T.bumi2 - 0.3, { bg: COL.BLUE }, -70);
        K.pinTag('bumi', 'BUMI 🌍', scr(e), t, T.bumi1, T.bumi2 - 0.3, { bg: COL.GREEN }, 110);
        K.topTag('bkb', 'BULAN MENGELILINGI BUMI', t, T.bulan + 0.3, T.bumi2 - 0.06, COL.BLUE);
        K.topTag('bkm', 'BUMI MENGELILINGI MATAHARI', t, T.bumi2 + 0.3, T.s2[0] - 0.06, COL.GREEN);
        K.pinTag('mth', 'MATAHARI ☀️', scr(V(0, 0, 0)), t, T.matahari1, T.s2[0] - 0.06, { bg: COL.ORANGE }, -150);
        return sp;
      }],
      // "Kadang-kadang, bulan lalu betul-betul di antara matahari dan Bumi."
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        sp.set(t, { aE: aE(t), aM: aM(t), ringK: 1 - 0.6 * inv(T.antara, T.antara + 0.6, t), mRingK: 1, line: easeOut(inv(T.antara, T.antara + 0.4, t)) });
        camMove(t, T.s2[0], T.antara + 0.4, [0, 13.5, 15.5], [0, 0, 1.0], [0, 9.5, 10.8], [0, 0, 2.8], 52);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.pinTag('bulan2', 'BULAN 🌙', scr(sp.at.moon()), t, T.lalu, T.s3[0] - 0.06, { bg: COL.BLUE }, 0);
        const lbl = (id, p, text, bg, at) => K.pinTag(id, text, scr(p), t, at, T.s3[0] - 0.06, { bg }, 0);
        lbl('mth2', V(0, 0, 0), 'MATAHARI ☀️', COL.ORANGE, T.matahari2);
        lbl('bumi2', E(), 'BUMI 🌍', COL.GREEN, T.bumi3);
        K.topTag('antara', 'BETUL-BETUL DI ANTARA!', t, T.antara, T.s3[0] - 0.06, COL.PURPLE);
        return sp;
      }],
      // "Bulan menutup matahari, ..." — the sun in the sky, covered
      [T.s3[0] - 0.04, T.bayang - 0.04, (t) => {
        setPark(t, {});
        const eye = A.clone().add(V(0, 1.5, 0));
        lookCam(eye, SUN_SKY.clone().add(V(0, -0.6, 0)), lerp(15, 13, inv(T.s3[0], T.bayang, t)));
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('tutup', 'BULAN MENUTUP MATAHARI! 🌑', t, T.menutup, T.bayang - 0.06, COL.PURPLE);
        return pk;
      }],
      // "... dan bayang bulan jatuh ke Bumi."
      [T.bayang - 0.04, T.siang - 0.04, (t) => {
        sp.set(t, { aE: HP, aM: tgt, ringK: 0.4, mRingK: 0.6, line: 0, beamK: 1, shadow: easeOut(inv(T.bayang, T.jatuh + 0.3, t)) });
        const e = E();
        camMove(t, T.bayang, T.siang, e.clone().add(V(0.6, 3.6, 3.2)).toArray(), e.clone().add(V(0, 0, -1.1)).toArray(), e.clone().add(V(0.5, 3.0, 2.6)).toArray(), e.clone().add(V(0, 0, -0.9)).toArray(), 50);
        K.flash(1 - inv(T.bayang - 0.04, T.bayang + 0.22, t));
        K.topTag('bayang', 'BAYANG BULAN JATUH KE BUMI', t, T.bayang + 0.05, T.siang - 0.06, COL.PURPLE);
        K.pinTag('bulan3', 'BULAN 🌙', scr(sp.at.moon()), t, T.bayang + 0.2, T.siang - 0.06, { bg: COL.BLUE }, -70);
        K.pinTag('bumi3', 'BUMI 🌍', scr(e), t, T.jatuh, T.siang - 0.06, { bg: COL.GREEN }, 150);
        return sp;
      }],
      // "Siang jadi gelap seketika!"
      [T.siang - 0.04, T.tahu0 - 0.04, (t) => {
        const w = easeOut(inv(T.siang, T.siang + 0.4, t));
        setPark(t, { wow: 0.7 * w, brow: 0.9, talk: 0, headYaw: 0.3 * Math.sin((t - T.siang) * 2.2), smile: 0.2, armL: { reach: [0.75, 0.9, 0.45], pole: [1, -0.3, 0.2] }, armR: { reach: [-0.75, 0.9, 0.45], pole: [-1, -0.3, 0.2] } });
        upCam(t, T.siang - 0.6, T.tahu0 + 0.8);
        K.flash(1 - inv(T.siang - 0.04, T.siang + 0.22, t));
        K.topTag('gelap2', 'GELAP SEKETIKA! 🌑', t, T.gelap2, T.tahu0 - 0.06, COL.PURPLE);
        return pk;
      }],
      // "Tahu tak? Matahari 400 kali lebih besar daripada bulan, tapi 400 kali lebih jauh!"
      [T.tahu0 - 0.04, T.waah - 0.04, (t) => {
        sc.set(t, { lineK: easeOut(inv(T.tapi, T.tapi + 0.5, t)), moonBar: easeOut(inv(T.jauh - 1.4, T.jauh - 1.0, t)), sunBar: easeOut(inv(T.jauh - 1.0, T.jauh - 0.6, t)), grow: 1 + 0.12 * Math.sin(Math.PI * inv(T.besar - 0.4, T.besar + 0.5, t)) });
        camMove(t, T.tahu0, T.waah, [0, 1.6, 19.5], [0, 1.6, 0], [0, 1.5, 18.6], [0, 1.5, 0], 50);
        K.flash(1 - inv(T.tahu0 - 0.04, T.tahu0 + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu0, T.matahari3 + 0.4, COL.ORANGE);
        K.pinTag('sun', 'MATAHARI ☀️', scr(SC.S.clone().add(V(0, -SC.sR, 0))), t, T.matahari3, T.waah - 0.06, { bg: COL.ORANGE }, 70);
        K.pinTag('besar', '400× LEBIH BESAR', scr(SC.S.clone().add(V(0, SC.sR, 0))), t, T.matahari3 + 0.64, T.waah - 0.06, { bg: '#ff6b3d' }, -70);
        K.pinTag('moon', 'BULAN 🌙', scr(SC.M.clone().add(V(-1.7, 0, 0))), t, T.bulan4, T.waah - 0.06, { bg: COL.BLUE }, 0);
        K.pinTag('bumi', 'BUMI 🌍', scr(SC.E.clone().add(V(-2.0, -0.2, 0))), t, T.tahu0 + 0.2, T.waah - 0.06, { bg: COL.GREEN }, 0);
        K.pinTag('jauh', '400× LEBIH JAUH', scr(V(2.9, 2.4, 0.3)), t, T.tapi + 0.5, T.waah - 0.06, { bg: '#2f8fe0' }, 0);
        return sc;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'GERHANA BERLAKU BILA\nBULAN MENUTUP MATAHARI!', 74],
        tip: [T.tip, 'GUNA CERMIN MATA KHAS, JANGAN TENGOK TERUS!', { glasses: 1, headPitch: -0.38, lookY: 0.5, smile: 1, armL: { reach: [0.62, 1.55, 0.55], pole: [1, -0.2, 0.2] } }, (t) => {
          const h = kit.head();
          camMove(t, T.tip, T.apa, h.clone().add(V(0.9, -0.2, 3.6)).toArray(), h.clone().add(V(0.1, 0.05, 0)).toArray(), h.clone().add(V(0.7, -0.25, 3.0)).toArray(), h.clone().add(V(0.1, 0.05, 0)).toArray(), 46);
          K.pinTag('khas', 'CERMIN MATA GERHANA 🕶️', scr(h.clone().add(V(0, -1.05, 0.6))), t, T.cermin, T.apa - 0.06, { bg: COL.PURPLE }, 0);
        }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    pk.setEclipse(1, 0.8);
    pk.aff.root.position.copy(A_PK);
    pk.aff.pose({ wow: 0.9, brow: 0.9, headYaw: 0.25, armL: { z: 0.9, el: -0.4 }, armR: { z: -0.9, el: -0.4 } });
    pk.aff.root.updateMatrixWorld(true);
    pk.glasses.visible = false;
    const A = A_PK;
    K.lookCam(V(A.x + 1.4, 0.9, A.z + 3.6), V(A.x - 1.8, 5.2, A.z - 12), 56);
    return { world: pk, badge: 'EPISOD 123', title: 'APA ITU', title2: 'GERHANA MATAHARI?', style2: SKY, size1: 100, size2: 92, y: 250 };
  },
});
