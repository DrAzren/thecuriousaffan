// THE CURIOUS AFFAN — Episode 092: "Kenapa Kita Ada Pusat?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildNursery, buildWomb92, buildPets, A_NUR, MAMA_NUR } from './worlds.js';

const OUTRO = 44.15;
const nur = buildNursery();
const womb = buildWomb92();
const pets = buildPets();
const PINK = { top: '#fff0f6', bot: '#ff5c9a' };
const MILK = { top: '#ffffff', bot: '#ffcf33' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, keys, easeOut, easeIn, easeInOut, POSES, blinkAt, lookCam, camMove, scr, sm } = K;
    const affHead = () => nur.aff.parts.head.getWorldPosition(V());
    const nurSet = (t, p = {}, { mama = true, mamaP = {}, yaw = -0.3 } = {}) => {
      nur.baby.userData.breathe(t);
      nur.mobile.rotation.y = t * 0.35;
      nur.flag.visible = false;
      const a = nur.aff;
      a.root.position.copy(A_NUR);
      a.pose({ yaw, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
      const m = nur.mama;
      m.root.visible = mama;
      m.root.position.copy(MAMA_NUR);
      m.pose({ yaw: 0.6, blink: blinkAt(t, 5), smile: 1, headPitch: 0.1, ...mamaP });
      m.root.updateMatrixWorld(true);
    };
    const close = (dz = 4.0) => {
      const ah = affHead();
      lookCam(ah.clone().add(V(0.15, 0.25, dz + 0.9)), ah.clone().add(V(0, -0.55, 0)), 48);
    };
    const tummy = () => nur.aff.parts.torso.localToWorld(V(0, 0.32, 0.62));
    const navelScr = () => scr(womb.navel);
    return [
      // S1 — the nursery: Affan, Mama and the baby
      [0, 2.1, (t) => {
        nurSet(t, { talk: 0 });
        camMove(t, 0, 2.1, [0.6, 3.2, 8.2], [-0.2, 1.6, -0.2], [0.6, 3.0, 7.2], [-0.2, 1.6, -0.2], 50);
        K.epTag(t, 92);
        return nur;
      }],
      // S2 — "Papa!"
      [2.1, 3.0, (t) => {
        nurSet(t, { brow: 0.6, smile: 1, armL: { reach: [0.55, 1.15, 0.6], pole: [1, -0.5, -0.3], point: 1 } }, { yaw: 0 });
        close(4.0);
        K.papa(t, 2.12, 2.96);
        return nur;
      }],
      // S3 — "Ada lubang kecil di tengah perut Affan!"
      [3.0, 5.46, (t) => {
        nurSet(t, { wow: 0.5, brow: 0.7, smile: 0.6, talk: 0, headPitch: 0.25, armR: { reach: [-0.12, 0.5, 0.75], pole: [-1, -0.6, -0.2], point: 1 } }, { yaw: 0 });
        const tm = tummy();
        lookCam(tm.clone().add(V(0.5, 0.6, 3.4)), tm.clone().add(V(0, 0.55, 0)), 46);
        K.flash(1 - inv(3.0, 3.24, t));
        K.pinTag('pusat0', 'LUBANG KECIL DI TENGAH PERUT!', scr(tm.clone().add(V(0, 0.35, 0.2))), t, 3.5, 5.44, { bg: COL.ORANGE }, -40);
        return nur;
      }],
      // S4 — "Kenapa kita ada pusat?"
      [5.46, 7.1, (t) => {
        nurSet(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 }, { yaw: 0 });
        close(4.0);
        K.flash(1 - inv(5.46, 5.7, t));
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 5.48, 7.08);
        K.bubble('kenapa', 'KENAPA KITA\nADA PUSAT?', t, 5.52, 7.08, 430, 110, PINK);
        return nur;
      }],
      // S5 — "Jom ikut Affan cari jawapan!"
      [7.1, 8.94, (t) => {
        const up = keys(t, [[7.12, 0], [7.34, 1], [8.1, 1], [8.4, 0.6]], easeOut);
        nurSet(t, { smile: 1, brow: 0.6, armL: { reach: [lerp(0.6, 0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [1, -0.3, -0.5] } }, { yaw: 0 });
        const ah = affHead();
        const k = easeIn(inv(8.2, 8.94, t));
        lookCam(ah.clone().add(V(0.15, 0.25, 4.9)).lerp(nur.baby.getWorldPosition(V()).add(V(0, 0.4, 0.8)), k), ah.clone().add(V(0, -0.55, 0)).lerp(nur.baby.getWorldPosition(V()), k), 48);
        K.ov.swirl(t, K.W / 2, 820, inv(7.2, 8.8, t));
        K.flash(inv(8.6, 8.94, t) ** 2, '255,236,244');
        return nur;
      }],
      // S6 — "Masa dalam perut ibu, bayi dapat makanan dan oksigen melalui tali pusat."
      [8.94, 14.16, (t) => {
        womb.set(t, { flow: easeOut(inv(10.8, 11.4, t)) });
        camMove(t, 8.94, 14.16, [0.1, 3.0, 9.4], [-0.1, 2.9, 0], [0.1, 3.0, 8.0], [-0.1, 2.9, 0], 50);
        K.flash(1 - inv(8.94, 9.2, t));
        K.topTag('perut', 'DALAM PERUT IBU', t, 8.98, 11.1, COL.PINK);
        K.tagAt('makanan', 'MAKANAN', 300, 1200, t, 11.2, 14.14, COL.GOLD, true);
        K.tagAt('oksigen', 'OKSIGEN', 780, 1200, t, 12.0, 14.14, COL.BLUE, true);
        K.topTag('tali', 'MELALUI TALI PUSAT', t, 13.14, 14.14, COL.ORANGE);
        return womb;
      }],
      // S7 — "Tali pusat bersambung dari perut bayi ke uri ibu, macam paip yang hantar makanan!"
      [14.16, 19.62, (t) => {
        womb.set(t, { flow: 1 });
        camMove(t, 14.16, 19.62, [-0.4, 2.8, 7.6], [0.0, 2.9, 0], [0.5, 3.4, 7.2], [0.3, 3.2, 0], 50);
        K.flash(1 - inv(14.16, 14.42, t));
        K.pinTag('tali2', 'TALI PUSAT', scr(womb.curve.getPointAt(0.45).add(V(0.4, 0.1, 0))), t, 14.4, 19.6, { bg: COL.ORANGE }, -20);
        K.pinTag('bayi', 'PERUT BAYI', scr(womb.navel.clone().add(V(0, -0.25, 0.2))), t, 15.76, 19.6, { bg: COL.BLUE }, 60);
        K.pinTag('uri', 'URI', scr(womb.PLAC.clone().add(V(0, 0.75, 0))), t, 16.62, 19.6, { bg: COL.PINK }, -20);
        K.bubble('paip', 'MACAM PAIP!', t, 17.62, 19.6, 1250, 130, PINK);
        return womb;
      }],
      // S8 — "Bila bayi lahir, bayi boleh bernafas dan menyusu sendiri."
      [19.62, 23.74, (t) => {
        womb.set(t, { flow: 1 - sm(19.7, 20.2, t), born: easeInOut(inv(19.7, 20.6, t)), breathe: sm(21.3, 21.6, t), milk: easeOut(inv(22.4, 23.0, t)) });
        const nv = womb.navel;
        lookCam(V(0.0, 3.0, 7.6), V(-0.3, 2.6, 0), 48);
        K.flash(1 - inv(19.62, 19.88, t));
        K.topTag('lahir', 'BILA BAYI LAHIR...', t, 19.66, 21.2, COL.PINK);
        K.topTag('nafas', 'BERNAFAS SENDIRI', t, 21.28, 22.36, COL.BLUE);
        K.bubble('susu', 'MENYUSU\nSENDIRI!', t, 22.4, 23.72, 1250, 120, MILK);
        return womb;
      }],
      // S9 — "Tali pusat pun dipotong, tak sakit langsung, dan bakinya jadi pusat!"
      [23.74, 28.58, (t) => {
        womb.set(t, { born: 1, cut: inv(24.1, 25.4, t), stubK: easeInOut(inv(26.9, 27.9, t)) });
        const nv = womb.navel;
        lookCam(nv.clone().add(V(0.4, 0.5, 3.4)), nv.clone().add(V(0.3, 0.45, 0)), 46);
        K.flash(1 - inv(23.74, 24.0, t));
        K.topTag('potong', 'TALI PUSAT DIPOTONG', t, 23.78, 25.4, COL.ORANGE);
        K.bubble('sakit', 'TAK SAKIT\nLANGSUNG!', t, 25.44, 26.66, 430, 120, PINK);
        if (t > 25.5) K.hearts(t, K.W / 2, 1000, 25.5, 26.66, 5, 92);
        K.pinTag('pusat', 'PUSAT!', navelScr(), t, 27.8, 28.56, { bg: COL.ORANGE }, -60);
        return womb;
      }],
      // S10 — "Tahu tak? Kucing dan anjing pun ada pusat, cuma kecil dan tersorok di bawah bulu!"
      [28.58, 34.94, (t) => {
        pets.cat.pose({ t, breathe: 1 });
        camMove(t, 28.58, 34.94, [0, 2.4, 7.8], [0, 1.0, 0], [0, 2.0, 6.8], [0, 0.9, 0], 48);
        K.flash(1 - inv(28.58, 28.84, t));
        K.topTag('tahu', 'TAHU TAK?', t, 28.62, 29.76, COL.ORANGE);
        K.topTag('pets', 'KUCING & ANJING PUN ADA PUSAT', t, 29.8, 32.0, COL.PINK);
        K.pinTag('kucing', 'KUCING', scr(pets.cat.root.position.clone().add(V(0, 1.3, 0))), t, 29.8, 34.92, { bg: COL.ORANGE }, -20);
        K.pinTag('anjing', 'ANJING', scr(pets.dog.root.position.clone().add(V(0, 2.0, 0))), t, 30.28, 34.92, { bg: COL.BROWN }, -20);
        K.bubble('bulu', 'KECIL & TERSOROK\nBAWAH BULU!', t, 32.06, 34.92, 1250, 100, PINK);
        return pets;
      }],
      // S11 — "Waaah, rupanya pusat ialah tanda kita pernah bersambung dengan ibu!"
      [34.94, 40.18, (t) => {
        const w = keys(t, [[34.96, 0], [35.16, 1], [35.66, 1], [35.86, 0]]);
        nurSet(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 35.86 ? POSES.thumbsUpR : {}) }, { yaw: 0 });
        close(t < 35.86 ? 4.0 : 4.8);
        K.flash(1 - inv(34.94, 35.2, t));
        K.bubble('waah', 'WAAAH!', t, 34.98, 35.8, 430, 140);
        K.bubble('tanda', 'TANDA KITA PERNAH\nBERSAMBUNG DENGAN IBU!', t, 37.08, 40.16, 430, 80, PINK);
        return nur;
      }],
      // S12 — "Sayang ibu selalu, ya."
      [40.18, 41.94, (t) => {
        nurSet(t, { smile: 1, brow: 0.4, talk: 0, armL: { reach: [0.75, 1.2, 0.45], pole: [1, -0.4, -0.3] }, armR: { reach: [-0.75, 1.2, 0.45], pole: [-1, -0.4, -0.3] } }, { yaw: -1.1, mamaP: { yaw: 0.9 } });
        lookCam(V(-0.45, 3.0, 9.0), V(-0.45, 1.6, 0), 58);
        K.tagAt('sayang', 'SAYANG IBU SELALU!', K.W / 2, 360, t, 40.2, 41.92, COL.PINK);
        K.hearts(t, K.W / 2, 760, 40.3, 41.92, 6, 921);
        return nur;
      }],
      // S13 — "Apa lagi kita nak belajar lepas ni?"
      [41.94, OUTRO, (t) => {
        nurSet(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 }, { yaw: 0 });
        close(4.2);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 41.98, OUTRO - 0.05, [[42.0, -260, -100, '#ffcf33', -12], [42.3, 250, -160, '#3fa2ff', 10], [42.6, 300, 60, '#ffcf33', 14]]);
        return nur;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    womb.set(1.2, { flow: 1 });
    K.lookCam(V(0.4, 3.0, 8.6), V(0.2, 2.6, 0), 50);
    return { world: womb, badge: 'EPISOD 92', title: 'KENAPA KITA', title2: 'ADA PUSAT?', style2: PINK, size1: 110, size2: 130, y: 250 };
  },
});
