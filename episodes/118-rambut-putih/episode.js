// THE CURIOUS AFFAN — Episode 118: "Kenapa Rambut Atuk Jadi Putih?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark118, buildStrand, buildScalp, buildRuler, A_PK, BULB_Y, CM } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const pk = buildPark118();
const hs = buildStrand();
const sc = buildScalp();
const ru = buildRuler();
const HAIR = { top: '#ffffff', bot: '#a0683a' };
const SILVER = { top: '#ffffff', bot: '#7a8aa8' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove, blinkAt } = K;
    const A = A_PK;
    const kit = affanKit(K, pk, A, 0.2);
    const at = pk.atuk;
    // Atuk's pose; hug 0..1 brings Affan in for a cuddle
    const setAtuk = (t, p = {}) => {
      at.pose({ yaw: 0.4, blink: blinkAt(t, 5), smile: 1, brow: 0.3, lookX: 0.35, headYaw: 0.15, armL: { z: 0.2, el: -0.3 }, armR: { z: -0.2, el: -0.3 }, ...p });
      at.root.updateMatrixWorld(true);
    };
    const setBoth = (t, p = {}) => {
      const { hug = 0, ...rest } = p;
      setAtuk(t);
      kit.set(t, rest);
      if (hug > 0) {
        // side hug: Affan at Atuk's left, his right arm round Atuk's waist, Atuk's hand on his shoulder
        const aff = pk.aff;
        const c = at.root.position;
        const P = { yaw: -0.35, blink: blinkAt(t, 1), smile: 1, brow: 0.4, headRoll: 0.2, headYaw: -0.1, lookX: -0.3, lookY: 0.3, talk: rest.talk ?? 0 };
        aff.root.position.copy(c).add(V(0.78, 0, 0.3));
        aff.pose(P);
        aff.root.updateMatrixWorld(true);
        const reachR = aff.toTorso(c.clone().add(V(0.28, 0.98, 0.05)));
        aff.pose({ ...P, armR: { reach: reachR, pole: [-0.3, -0.6, 1] }, armL: { z: 0.15, el: -0.3 } });
        aff.root.updateMatrixWorld(true);
        setAtuk(t, { yaw: 0.25 });
        const sh = at.toTorso(aff.root.position.clone().add(V(0.22, 1.12, 0.2)));
        setAtuk(t, { yaw: 0.25, headRoll: -0.12, headPitch: 0.12, lookX: 0.4, lookY: -0.3, armL: { reach: sh, pole: [1, -0.5, -0.5] } });
      }
    };
    // a tag near a screen point, kept well inside the frame
    const tagNear = (id, text, p, dy, t, a, b, bg) => {
      if (!p.visible) return;
      K.tagAt(id, text, Math.min(720, Math.max(360, p.x)), Math.min(1300, Math.max(300, p.y + dy)), t, a, b, bg);
    };
    const both = () => kit.head().add(pk.atukHead()).multiplyScalar(0.5);
    const o = {
      num: 118, world: pk, style: HAIR, head: kit.head, close: kit.close,
      set: (t, p = {}) => setBoth(t, p),
      wide: (t, a, b) => camMove(t, a, b, [A.x + 0.1, 2.2, A.z + 6.6], [A.x - 0.65, 1.5, A.z - 0.2], [A.x - 0.05, 2.1, A.z + 5.7], [A.x - 0.65, 1.5, A.z - 0.2], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA RAMBUT\nATUK JADI PUTIH?', 92], jom: T.jom,
      zoom: () => [kit.head().add(V(0.3, 0.4, 1.6)), kit.head().add(V(0, 0.4, 0))],
    });
    const pigOld = (x) => 1 - easeOut(inv(T.kurang - 0.4, T.kurang + 0.6, x));
    const cellsOld = (t) => 5 - 5 * easeInOut(inv(T.kurang - 0.9, T.kurang + 0.6, t));
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Rambut Atuk putih, rambut Affan hitam!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const own = easeOut(inv(T.rambut2 - 0.2, T.rambut2 + 0.3, t));
        setBoth(t, { headYaw: -0.35 * (1 - own), headPitch: -0.2 * (1 - own), lookX: -0.7 * (1 - own), lookY: 0.4 * (1 - own), brow: 0.7, smile: 1, ...(own > 0.5 ? { armL: { reach: [0.4, 1.6, 0.45], pole: [1, -0.3, -0.4], point: 1 } } : { armR: { reach: [-0.6, 1.3, 0.55], pole: [-1, -0.5, -0.3], point: 1 } }) });
        const m = both();
        camMove(t, T.hook[0], T.q[0], [m.x + 0.2, m.y + 0.1, m.z + 6.2], [m.x, m.y + 0.05, m.z], [m.x + 0.15, m.y + 0.1, m.z + 5.6], [m.x, m.y + 0.05, m.z], 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        tagNear('atuk', 'RAMBUT ATUK PUTIH 👴', scr(pk.atukHead().add(V(0, 1.05, 0))), -40, t, T.hook[0] + 0.1, T.q[0] - 0.06, COL.GREY);
        tagNear('affan', 'RAMBUT AFFAN HITAM 👦', scr(kit.head()), -250, t, T.rambut2, T.q[0] - 0.06, '#3a2a20');
        return pk;
      }],
      ...intro.slice(2).map(asShot),
      // "Rambut dapat warna daripada pigmen, namanya melanin."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        hs.set(t, { pig: easeOut(inv(T.pigmen - 0.3, T.pigmen + 0.9, t)), hi: inv(T.melanin - 0.2, T.melanin + 0.2, t) });
        camMove(t, T.s1[0], T.s2[0], [-0.8, -1.2, 9.5], [0, 0, 0], [0.4, 0.5, 6.4], [0.2, 0.3, 0], 46);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('warna', 'WARNA RAMBUT 🎨', t, T.s1[0] + 0.2, T.pigmen - 0.06, COL.ORANGE);
        K.pinTag('pigmen', 'PIGMEN', scr(hs.hero()), t, T.pigmen + 0.1, T.s2[0] - 0.06, { bg: COL.BROWN }, -80);
        K.bubble('melanin', 'MELANIN', t, T.melanin, T.s2[0] - 0.06, 430, 130, HAIR);
        return hs;
      }],
      // "Pigmen itu dibuat oleh sel-sel kecil di akar rambut."
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        sc.set(t, { speed: 1.4 });
        camMove(t, T.s2[0], T.akar, [0.2, -1.0, 10.5], [0, -1.2, 0], [0.8, BULB_Y + 0.6, 5.6], [0, BULB_Y + 0.1, 0], 46);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('dibuat', 'DIBUAT OLEH SEL-SEL KECIL', t, T.dibuat - 0.1, T.s3[0] - 0.06, COL.PURPLE);
        K.pinTag('sel', 'SEL PIGMEN', scr(sc.cellAt(1).add(V(0.2, 0.3, 0))), t, T.sel, T.s3[0] - 0.06, { bg: COL.PURPLE }, -60);
        K.pinTag('akar', 'AKAR RAMBUT', scr(V(0, BULB_Y - 0.6, 0.6)), t, T.akar, T.s3[0] - 0.06, { bg: COL.GREEN }, 70);
        return sc;
      }],
      // "Bila kita makin tua, ..."
      [T.s3[0] - 0.04, T.tua + 0.56, (t) => {
        setBoth(t, { lookX: -0.5, headYaw: -0.3, headPitch: -0.15, smile: 0.8 });
        setAtuk(t, { lookX: 0.2, headYaw: 0.05, smile: 1, brow: 0.4 });
        const h = pk.atukHead();
        camMove(t, T.s3[0], T.tua + 0.6, [h.x + 0.5, h.y + 0.05, h.z + 3.6], [h.x, h.y - 0.35, h.z], [h.x + 0.4, h.y + 0.05, h.z + 3.0], [h.x, h.y - 0.3, h.z], 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('tua', 'MAKIN TUA ⏳', t, T.s3[0] + 0.2, T.tua + 0.5, COL.PURPLE);
        return pk;
      }],
      // "... sel itu makin kurang."
      [T.tua + 0.56, T.baru - 0.04, (t) => {
        sc.set(t, { speed: 1.4, cellsK: cellsOld(t), pigAt: pigOld });
        lookCam(V(0.6, BULB_Y + 0.5, 5.4), V(0, BULB_Y + 0.05, 0), 46);
        K.flash(1 - inv(T.tua + 0.56, T.tua + 0.75, t));
        K.topTag('kurang', 'SEL PIGMEN MAKIN KURANG ⬇️', t, T.tua + 0.7, T.baru - 0.06, COL.RED);
        return sc;
      }],
      // "Rambut baru tumbuh tanpa warna, jadi nampak putih!"
      [T.baru - 0.04, T.tahu[0] - 0.04, (t) => {
        sc.set(t, { speed: 1.4, cellsK: cellsOld(t), pigAt: pigOld });
        camMove(t, T.baru, T.putih3, [0.6, BULB_Y + 0.6, 6.0], [0, BULB_Y + 0.3, 0], [0.9, 0.6, 7.6], [0, 0.4, 0], 46);
        K.flash(1 - inv(T.baru - 0.04, T.baru + 0.2, t));
        K.topTag('baru', 'RAMBUT BARU TUMBUH', t, T.baru, T.tanpa - 0.06, COL.GREEN);
        K.topTag('tanpa', 'TANPA WARNA ⚪', t, T.tanpa, T.tahu[0] - 0.06, COL.GREY);
        K.bubble('putih', 'NAMPAK PUTIH!', t, T.putih3, T.tahu[0] - 0.06, 560, 120, SILVER);
        return sc;
      }],
      // "Tahu tak? Rambut kita tumbuh lebih kurang satu sentimeter setiap bulan!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const g = easeInOut(inv(T.tumbuh4, T.satu + 1.0, t));
        ru.set(t, { h: 1 + g, flip: easeInOut(inv(T.bulan - 0.3, T.bulan + 0.4, t)) });
        camMove(t, T.tahu[0], T.waah, [-0.4, 2.9, 9.4], [-0.15, 2.5, 0], [-0.3, 2.9, 8.6], [-0.15, 2.5, 0], 46);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tumbuh4 - 0.3, COL.ORANGE);
        K.topTag('tumbuh', 'RAMBUT TUMBUH 📏', t, T.tumbuh4 - 0.2, T.bulan - 0.16, COL.BROWN);
        K.topTag('bulan', 'SETIAP BULAN 📅', t, T.bulan - 0.1, T.waah - 0.06, COL.RED);
        K.measure(scr(V(-0.45, 0.5 + CM, 0.05)), scr(V(-0.45, 0.5 + 2 * CM, 0.05)), '1 CM', inv(T.tumbuh4, T.satu + 1.0, t), COL.BLUE);
        return ru;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'RAMBUT ATUK PUTIH SEBAB\nPIGMEN MAKIN KURANG!', 76],
        tip: [T.tip, 'SAYANGI ATUK DAN NENEK, YA! ❤️', { hug: 1 }, (t) => {
          const m = both();
          lookCam(V(m.x + 0.3, m.y - 0.1, m.z + 5.8), V(m.x, m.y - 0.25, m.z), 46);
          K.hearts(t, 560, 820, T.tip + 0.3, T.apa - 0.1, 6, 3);
        }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    const A = A_PK;
    pk.aff.root.position.copy(A);
    pk.aff.pose({ yaw: 0.2, smile: 1, brow: 0.7, headYaw: -0.3, headPitch: -0.2, lookX: -0.7, lookY: 0.4, armR: { reach: [-0.6, 1.3, 0.55], pole: [-1, -0.5, -0.3], point: 1 } });
    pk.aff.root.updateMatrixWorld(true);
    pk.atuk.pose({ yaw: 0.4, smile: 1, brow: 0.4, lookX: 0.35, headYaw: 0.15, armL: { z: 0.2, el: -0.3 }, armR: { z: -0.2, el: -0.3 } });
    pk.atuk.root.updateMatrixWorld(true);
    const m = pk.aff.parts.head.getWorldPosition(V()).add(pk.atukHead()).multiplyScalar(0.5);
    K.lookCam(V(m.x + 0.25, m.y + 0.2, m.z + 6.6), V(m.x + 0.05, m.y + 0.42, m.z), 46);
    return { world: pk, badge: 'EPISOD 118', title: 'KENAPA RAMBUT', title2: 'ATUK JADI PUTIH?', style2: SILVER, size1: 100, size2: 96, y: 250, logoY: 1660 };
  },
});
