// THE CURIOUS AFFAN — Episode 145: "Kenapa Air Liur Keluar bila Nampak Makanan?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildKitchen145, buildHead145, A_KT, BOTTLE_AT, EYE, NOSE } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const kt = buildKitchen145();
const hd = buildHead145();
const SALIVA = { top: '#ffffff', bot: '#2f9bff' };
const YUM = { top: '#ffffff', bot: '#ff8a3d' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, keys, easeOut, easeInOut, scr, lookCam, camMove, blinkAt } = K;
    const A = A_KT;
    const aff = kt.aff;
    kt.setBlink((t) => blinkAt(t, 4));
    const kit = affanKit(K, kt, A, 0.1);
    const headPt = (x, y, z) => aff.parts.head.localToWorld(V(x, y, z));
    // hold the drumstick in the right hand, in front of the mouth
    const HOLD = { armR: { reach: [-0.2, 1.05, 0.72], pole: [-1, -0.6, -0.2] } };
    const holdStick = (t, chew = 0) => {
      const hand = aff.parts.arms.R.hand.getWorldPosition(V());
      kt.set(t, { stickAt: hand, stickRot: -2.0 + 0.08 * Math.sin(t * 5) * chew });
    };
    const o = {
      num: 145, world: kt, style: SALIVA, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        kt.set(t, {});
        if (t > T.tip - 0.04 && t < T.apa - 0.04) {
          // the tip: chew slowly
          const chew = Math.max(0, Math.sin((t - T.tip) * 5.5));
          kit.set(t, { ...p, ...HOLD, talk: 0.35 * chew, smile: 0.9 });
          holdStick(t, 1);
        } else kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x - 0.9, 2.3, A.z + 5.4], [A.x - 0.85, 1.45, A.z - 0.9], [A.x - 0.95, 2.2, A.z + 4.6], [A.x - 0.85, 1.45, A.z - 0.9], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA AIR LIUR KELUAR\nBILA NAMPAK MAKANAN?', 76], jom: T.jom,
      zoom: () => [headPt(0, -0.39, 1.0), headPt(0, -0.39, 0.6)],
    });
    const nose = () => headPt(0, -0.18, 0.85);
    // camera on the head cut-away: centre (cx, cy), visible height h
    const headCam = (cx, cy, h, dx = 0) => lookCam(V(cx + dx, cy, h / (2 * Math.tan((25 * Math.PI) / 180))), V(cx, cy, 0), 50);
    const mixCam = (t, a, b, c0, c1) => {
      const k = easeInOut(inv(a, b, t));
      headCam(c0[0] + (c1[0] - c0[0]) * k, c0[1] + (c1[1] - c0[1]) * k, c0[2] + (c1[2] - c0[2]) * k);
    };
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Bau ayam goreng Mama, ..."
      [T.hook[0] - 0.04, T.mulut - 0.04, (t) => {
        kit.set(t, { yaw: -0.35, headYaw: -0.35, lookX: -0.7, lookY: 0.1, smile: 1, brow: 0.6, talk: 0 });
        kt.set(t, { smellK: easeOut(inv(T.hook[0], T.hook[0] + 0.6, t)), nose: nose() });
        const pp = kt.platePos();
        camMove(t, T.hook[0], T.mulut, [pp.x - 0.15, pp.y + 0.45, pp.z + 3.1], [pp.x + 0.15, pp.y + 0.2, pp.z], [pp.x - 0.1, pp.y + 0.4, pp.z + 2.75], [pp.x + 0.15, pp.y + 0.2, pp.z], 50);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.pinTag('ayam', 'AYAM GORENG 🍗', scr(pp.clone().add(V(0, -0.15, 0.2))), t, T.ayam - 0.1, T.mulut - 0.06, { bg: COL.ORANGE }, 110);
        return kt;
      }],
      // "... mulut Affan terus berair!"
      [T.mulut - 0.04, T.q[0] - 0.04, (t) => {
        const dk = easeInOut(inv(T.mulut + 0.1, T.berair + 0.6, t));
        kit.set(t, { yaw: -0.1, headYaw: -0.15, lookX: -0.6, lookY: 0.15, smile: 1, brow: 0.8, wow: 0, talk: 0, blink: Math.max(0.35, blinkAt(t, 1)) });
        kt.set(t, { smellK: 1, nose: nose(), droolK: dk });
        const h = kit.head();
        camMove(t, T.mulut, T.q[0], [h.x - 0.35, h.y - 0.05, h.z + 2.1], [h.x - 0.05, h.y - 0.3, h.z], [h.x - 0.3, h.y - 0.1, h.z + 1.75], [h.x - 0.05, h.y - 0.32, h.z], 46);
        K.flash(1 - inv(T.mulut - 0.04, T.mulut + 0.2, t));
        K.topTag('berair', 'MULUT BERAIR! 🤤', t, T.berair - 0.15, T.q[0] - 0.06, COL.BLUE);
        return kt;
      }],
      ...intro.slice(2).map(asShot),
      // "Mata dan hidung hantar mesej ke otak: ada makanan sedap!"
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        hd.set(t, {
          see: easeInOut(inv(T.hidung + 0.2, T.otak + 0.1, t)),
          sendIn: easeOut(inv(T.mesej - 0.1, T.mesej + 0.3, t)),
          brainK: easeOut(inv(T.otak - 0.1, T.otak + 0.4, t)),
          happy: easeOut(inv(T.ada - 0.1, T.ada + 0.3, t)),
        });
        mixCam(t, T.s1[0], T.s2[0], [0.9, 0.7, 10.5], [0.6, 0.6, 11.6]);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.pinTag('mata', 'MATA 👀', scr(EYE.clone().add(V(0.4, 0.5, 0.3))), t, T.mata, T.s2[0] - 0.06, { bg: COL.BLUE }, -40);
        K.pinTag('hidung', 'HIDUNG 👃', scr(NOSE.clone().add(V(0.4, -0.3, 0.3))), t, T.hidung, T.s2[0] - 0.06, { bg: COL.GREEN }, 40);
        K.topTag('mesej', 'MESEJ KE OTAK 🧠', t, T.mesej, T.ada - 0.06, COL.PINK);
        K.bubble('sedap', 'ADA MAKANAN\nSEDAP! 😋', t, T.ada, T.s2[0] - 0.06, 420, 88, YUM);
        return hd;
      }],
      // "Otak terus suruh kelenjar air liur di dalam mulut bekerja!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        hd.set(t, {
          see: 1, brainK: 1, happy: 1 - 0.6 * inv(T.s2[0], T.s2[0] + 0.5, t),
          out: easeInOut(inv(T.otak2 + 0.1, T.kelenjar + 0.3, t)),
          sendOut: easeOut(inv(T.suruh - 0.1, T.suruh + 0.4, t)),
          glandK: easeOut(inv(T.kelenjar - 0.1, T.kelenjar + 0.4, t)),
          sal: easeOut(inv(T.mulut2 - 0.4, T.mulut2 + 0.2, t)),
          poolK: easeOut(inv(T.mulut2, T.s3[0], t)),
        });
        mixCam(t, T.s2[0], T.s3[0], [0.25, 0.1, 11.8], [0.35, -0.2, 11.0]);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('suruh', 'OTAK SURUH! ⚡', t, T.otak2, T.kelenjar - 0.06, COL.PINK);
        K.topTag('kelenjar', 'KELENJAR AIR LIUR', t, T.kelenjar, T.bekerja - 0.16, COL.GOLD);
        K.topTag('kerja', 'AIR LIUR KELUAR! 💧', t, T.bekerja - 0.1, T.s3[0] - 0.06, COL.BLUE);
        return hd;
      }],
      // "Air liur bantu lembutkan dan cerna makanan."
      [T.s3[0] - 0.04, T.mulut3 - 0.04, (t) => {
        hd.set(t, {
          brainK: 0.6, glandK: 0.8, sal: 1, poolK: 1,
          biteK: easeOut(inv(T.s3[0], T.s3[0] + 0.4, t)), wet: easeOut(inv(T.s3[0] + 0.3, T.lembut, t)),
          softK: easeInOut(inv(T.lembut - 0.1, T.lembut + 0.6, t)),
          split: easeInOut(inv(T.cerna, T.cerna + 1.0, t)),
        });
        mixCam(t, T.s3[0], T.mulut3, [1.55, -1.55, 4.6], [1.6, -1.6, 4.0]);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('liur3', 'AIR LIUR 💧', t, T.s3[0] + 0.1, T.lembut - 0.06, COL.BLUE);
        K.topTag('lembut', 'LEMBUTKAN MAKANAN', t, T.lembut - 0.05, T.cerna - 0.06, COL.ORANGE);
        K.topTag('cerna', 'CERNA MAKANAN ✨', t, T.cerna, T.mulut3 - 0.06, COL.PURPLE);
        return hd;
      }],
      // "Mulut sudah bersedia!"
      [T.mulut3 - 0.04, T.tahu[0] - 0.04, (t) => {
        kit.set(t, { ...HOLD, smile: 1, brow: 0.7, lookX: 0.1, talk: K.talk(t) });
        holdStick(t);
        const h = kit.head();
        camMove(t, T.mulut3, T.tahu[0], [h.x - 0.6, h.y + 0.2, h.z + 3.5], [h.x - 0.15, h.y - 0.15, h.z], [h.x - 0.5, h.y + 0.15, h.z + 3.2], [h.x - 0.15, h.y - 0.15, h.z], 46);
        K.flash(1 - inv(T.mulut3 - 0.04, T.mulut3 + 0.22, t));
        K.bubble('sedia', 'MULUT SUDAH\nBERSEDIA! 😋', t, T.mulut3 + 0.05, T.tahu[0] - 0.06, 430, 100, YUM);
        return kt;
      }],
      // "Tahu tak? Kita hasilkan air liur hampir satu liter sehari!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        kit.set(t, { yaw: -0.25, headYaw: -0.3, lookX: -0.7, lookY: -0.3, smile: 1, brow: 0.6, wow: 0.6 * easeOut(inv(T.liter - 0.1, T.liter + 0.3, t)) * (1 - inv(T.sehari + 0.4, T.sehari + 0.7, t)) });
        kt.set(t, { mamaOn: false, bottleK: easeOut(inv(T.tahu[0] + 0.3, T.tahu[0] + 0.8, t)), fill: 0.95 * easeInOut(inv(T.hasil, T.sehari + 0.5, t)) });
        const b = V(0.9, 1.55, -0.15);
        camMove(t, T.tahu[0], T.waah, [b.x + 0.05, b.y + 0.3, b.z + 3.3], [b.x, b.y, b.z], [b.x + 0.05, b.y + 0.25, b.z + 2.95], [b.x, b.y, b.z], 50);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.hasil - 0.06, COL.ORANGE);
        K.topTag('sehari', 'AIR LIUR SEHARI 💧', t, T.hasil, T.waah - 0.06, COL.BLUE);
        K.bubble('liter', 'HAMPIR\n1 LITER!', t, T.liter, T.waah - 0.06, 500, 110, SALIVA);
        return kt;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'AIR LIUR IALAH PERSEDIAAN\nBADAN UNTUK MAKAN!', 70],
        tip: [T.tip, 'KUNYAH MAKANAN PERLAHAN-LAHAN, YA!', {}, (t) => {
          const h = kit.head();
          lookCam(h.clone().add(V(-0.5, 0.05, 2.7)), h.clone().add(V(-0.2, -0.4, 0)), 46);
        }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    kt.set(5.5, { droolK: 0.9, smellK: 1 });
    const aff = kt.aff;
    aff.root.position.copy(A_KT);
    aff.pose({ yaw: -0.05, headYaw: -0.1, lookX: -0.5, lookY: -0.3, smile: 1, brow: 0.8, blink: 0.35 });
    aff.root.updateMatrixWorld(true);
    const h = aff.parts.head.getWorldPosition(V());
    // the plate of chicken in front of Affan for the cover
    kt.plate.position.copy(h).add(V(-0.5, -0.5, 0.6));
    K.lookCam(h.clone().add(V(-0.25, 0.3, 3.1)), h.clone().add(V(-0.1, 0.12, 0)), 46);
    return { world: kt, badge: 'EPISOD 145', title: 'KENAPA AIR LIUR KELUAR', title2: 'BILA NAMPAK MAKANAN?', style2: SALIVA, size1: 80, size2: 84, y: 250, logoY: 1610 };
  },
});
