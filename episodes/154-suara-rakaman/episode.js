// THE CURIOUS AFFAN — Episode 154: "Kenapa Suara Kita Lain Bila Dengar Rakaman?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark154, buildStudio, A_PK } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const pk = buildPark154();
const st = buildStudio();
const SOUND = { top: '#fff4fb', bot: '#ff5c9a' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove, lerp } = K;
    const A = A_PK;
    const kit = affanKit(K, pk, A, 0.2);
    const o = {
      num: 154, world: pk, style: SOUND, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        kit.set(t, p);
        pk.setTab(false);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 0.4, 1.9, A.z + 5.8], [A.x - 0.1, 1.2, A.z], [A.x + 0.3, 1.8, A.z + 4.9], [A.x - 0.1, 1.2, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA SUARA KITA LAIN\nBILA DENGAR RAKAMAN?', 78], jom: T.jom,
      zoom: () => { const h = kit.head(); return [h.clone().add(V(0.9, 0.0, 0.5)), h.clone().add(V(0.3, -0.05, 0))]; },
    });
    // studio camera: three-quarter view of Affan's face and right ear
    const sHead = () => st.head();
    const blink = (t) => K.blinkAt(t, 4);
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Suara Affan dalam video lain bunyinya!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const puzzle = easeOut(inv(T.lain - 0.2, T.lain + 0.3, t));
        kit.set(t, { yaw: 0.2, armL: { reach: [0.72, 1.42, 0.55], pole: [1, -0.5, -0.3] }, headYaw: 0.35, lookX: 0.7, lookY: -0.1, brow: lerp(0.3, -0.6, puzzle), smile: lerp(0.8, 0.2, puzzle), talk: 0, headRoll: 0.12 * puzzle });
        const h = kit.head();
        const c = h.clone().add(V(0.35, -0.1, 2.6));
        lookCam(c, h.clone().add(V(0.32, -0.12, 0)), 46);
        pk.setTab(true, c.clone().sub(pk.aff.parts.arms.L.hand.getWorldPosition(V())).normalize());
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('video', 'SUARA AFFAN DALAM VIDEO 📱', t, T.hook[0] + 0.1, T.q[0] - 0.06, COL.BLUE);
        K.bubble('eh', 'EH? 🤔', t, T.lain, T.q[0] - 0.06, 560, 110, SOUND, 4);
        return pk;
      }],
      ...intro.slice(2).map(asShot),
      // "Bila kita bercakap, bunyi masuk ke telinga melalui udara."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        st.set(t, {
          pose: { talk: K.talk(t), blink: blink(t), smile: 0.8, brow: 0.4, lookX: -0.2 },
          air: easeOut(inv(T.bercakap - 0.2, T.bercakap + 0.4, t)),
          airTubeK: easeOut(inv(T.telinga - 0.3, T.telinga + 0.3, t)),
        });
        const h = sHead();
        camMove(t, T.s1[0], T.s2[0], [h.x + 4.0, h.y + 0.3, h.z + 3.9], [h.x + 0.1, h.y - 0.5, h.z], [h.x + 3.5, h.y + 0.2, h.z + 3.4], [h.x + 0.05, h.y - 0.45, h.z], 44);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('cakap', 'BILA KITA BERCAKAP 🗣️', t, T.s1[0] + 0.1, T.udara1 - 0.46, COL.PINK);
        K.pinTag('telinga', 'TELINGA 👂', scr(st.ear()), t, T.telinga, T.s2[0] - 0.06, { bg: COL.GREEN }, -110);
        K.topTag('udara', 'MELALUI UDARA 💨', t, T.udara1 - 0.4, T.s2[0] - 0.06, COL.BLUE);
        return st;
      }],
      // "Bunyi juga bergetar melalui tulang kepala kita, dan buat suara kedengaran lebih garau!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        const bone = easeOut(inv(T.bergetar - 0.3, T.bergetar + 0.3, t));
        st.set(t, {
          pose: { talk: K.talk(t), blink: blink(t), smile: 0.8, brow: 0.5, lookX: -0.2 },
          air: 0.5, airTubeK: 0.5,
          skullK: easeOut(inv(T.s2[0] + 0.1, T.bergetar, t)),
          bone, buzz: bone,
        });
        const h = sHead();
        camMove(t, T.s2[0], T.s3[0], [h.x + 3.4, h.y + 0.2, h.z + 3.8], [h.x + 0.0, h.y - 0.45, h.z], [h.x + 3.0, h.y + 0.1, h.z + 3.3], [h.x + 0.0, h.y - 0.4, h.z], 44);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('getar', 'BUNYI JUGA BERGETAR 〰️', t, T.bergetar - 0.2, T.tulang - 0.06, COL.ORANGE);
        K.topTag('tulang', 'MELALUI TULANG KEPALA 🦴', t, T.tulang, T.s3[0] - 0.06, COL.ORANGE);
        K.bubble('garau', 'LEBIH GARAU! 🎵', t, T.garau, T.s3[0] - 0.06, 1270, 110, { top: '#f3e6ff', bot: '#7a5cf0' });
        return st;
      }],
      // "Rakaman hanya tangkap bunyi melalui udara."
      [T.s3[0] - 0.04, T.itulah - 0.04, (t) => {
        st.set(t, {
          pose: { talk: K.talk(t), blink: blink(t), smile: 0.8, brow: 0.4, lookX: 0.3 },
          mic: easeOut(inv(T.s3[0] - 0.1, T.s3[0] + 0.4, t)),
          toMic: easeOut(inv(T.s3[0] + 0.5, T.s3[0] + 1.0, t)),
        });
        const h = sHead(), m = st.mic.top();
        const cx = (h.x + m.x) / 2;
        camMove(t, T.s3[0], T.itulah, [cx + 0.6, h.y - 0.1, 7.2], [cx, h.y - 0.7, 0], [cx + 0.5, h.y - 0.15, 6.4], [cx, h.y - 0.7, 0], 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.pinTag('rakam', 'RAKAMAN 🎙️', scr(st.mic.top().add(V(0, 0.25, 0))), t, T.s3[0] + 0.3, T.itulah - 0.06, { bg: COL.PINK }, -80);
        K.topTag('hanya', 'HANYA TANGKAP BUNYI UDARA 💨', t, T.udara2 - 0.6, T.itulah - 0.06, COL.BLUE);
        return st;
      }],
      // "Itulah suara kita yang orang lain dengar!"
      [T.itulah - 0.04, T.tahu[0] - 0.04, (t) => {
        st.set(t, {
          pose: { talk: K.talk(t), blink: blink(t), smile: 0.9, brow: 0.5, lookX: 0.3 },
          mic: 1, toMic: 1, mama: 1,
          toMama: easeOut(inv(T.itulah, T.itulah + 0.5, t)),
        });
        camMove(t, T.itulah, T.tahu[0], [1.1, 3.4, 12.2], [1.0, 3.3, 0], [1.0, 3.4, 11.4], [1.0, 3.3, 0], 46);
        K.flash(1 - inv(T.itulah - 0.04, T.itulah + 0.22, t));
        K.bubble('dengar', 'SUARA YANG ORANG\nLAIN DENGAR! 👂', t, T.itulah + 0.2, T.tahu[0] - 0.06, 400, 88, SOUND);
        return st;
      }],
      // "Tahu tak? Ada fon kepala khas yang hantar bunyi melalui tulang pipi!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const ph = easeOut(inv(T.fon - 0.3, T.fon + 0.3, t));
        const pad = easeOut(inv(T.hantar - 0.2, T.hantar + 0.3, t));
        st.set(t, {
          pose: { talk: 0, blink: pad > 0.5 ? 0.85 : blink(t), smile: lerp(0.7, 1, pad), brow: 0.5, lookX: -0.2, headRoll: 0.06 * Math.sin(t * 3) * pad },
          phones: ph, padK: pad, skullK: 0.55 * pad,
        });
        const h = sHead();
        camMove(t, T.tahu[0], T.waah, [h.x + 3.4, h.y + 0.3, h.z + 3.8], [h.x + 0.0, h.y - 0.4, h.z], [h.x + 2.9, h.y + 0.2, h.z + 3.2], [h.x + 0.0, h.y - 0.35, h.z], 44);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tahu[0] + 1.0, COL.ORANGE);
        K.topTag('fon', 'FON KEPALA KHAS 🎧', t, T.fon - 0.2, T.hantar - 0.06, COL.TEAL);
        K.topTag('hantar', 'BUNYI MELALUI TULANG PIPI 🦴', t, T.hantar, T.waah - 0.06, COL.ORANGE);
        K.pinTag('pipi', 'TULANG PIPI', scr(st.pad()), t, T.tulang2, T.waah - 0.06, { bg: COL.PINK }, 150);
        return st;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'KITA DENGAR SUARA SENDIRI\nMELALUI UDARA DAN TULANG!', 74],
        tip: [T.tip, 'BERCAKAP DENGAN SUARA YANG LEMBUT, YA!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    st.set(2.3, { pose: { talk: 0.7, smile: 0.9, brow: 0.6, lookX: -0.2 }, air: 1, airTubeK: 1, skullK: 1, bone: 1, buzz: 0 });
    const h = st.head();
    K.lookCam(h.clone().add(V(3.3, 0.2, 3.4)), h.clone().add(V(0.15, 0.12, 0)), 46);
    return { world: st, badge: 'EPISOD 154', title: 'KENAPA SUARA KITA LAIN', title2: 'BILA DENGAR RAKAMAN?', style2: SOUND, size1: 78, size2: 84, y: 250 };
  },
});
