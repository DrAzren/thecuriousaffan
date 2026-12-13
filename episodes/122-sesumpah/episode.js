// THE CURIOUS AFFAN — Episode 122: "Kenapa Sesumpah Boleh Tukar Warna?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark122, buildCell, PERCH, HEX, A_PK } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const pk = buildPark122();
const ce = buildCell();
const GREEN = { top: '#f0ffe0', bot: '#3cc44a' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_PK;
    const kit = affanKit(K, pk, A, 0.05);
    const AWAY = A.clone().add(V(0.9, 0, 1.4));
    // the chameleon's colour over the whole episode (park shots)
    const chamK = (t) => (t < T.tukar ? 0 : t < T.q[0] ? easeInOut(inv(T.tukar, T.hook[1] + 0.1, t)) : t < T.tip ? 0 : 0);
    const setPark = (t, p = {}) => {
      kit.set(t, p);
      pk.aff.root.visible = !p.hide;
      if (p.away) {
        pk.aff.root.position.copy(AWAY);
        pk.aff.root.updateMatrixWorld(true);
      }
      pk.cham.set(t, { k: p.chamK ?? chamK(t) });
      pk.cham2.root.visible = false;
    };
    const o = {
      num: 122, world: pk, style: GREEN, head: kit.head, d: 4.0,
      set: setPark,
      close: (d = 4.0) => {
        const h = kit.head();
        lookCam(h.clone().add(V(0.0, 0.15, d)), h.clone().add(V(-0.35, -0.4, 0)), 46);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x - 0.2, 2.6, A.z + 7.0], [A.x - 0.6, 1.8, A.z], [A.x - 0.3, 2.5, A.z + 6.0], [A.x - 0.6, 1.8, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA SESUMPAH\nBOLEH TUKAR WARNA?', 84], jom: T.jom,
    });
    const P = PERCH.clone();
    // colour flag tags for kuning / oren / merah
    const colTag = (t, id, text, y, a, b, bg) => K.tagAt(id, text, 190, y, t, a, b, bg);
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Sesumpah ni tukar warna!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        setPark(t, { headYaw: -0.45, lookX: -0.6, wow: 0.6 * easeOut(inv(T.tukar + 0.2, T.tukar + 0.6, t)), brow: 0.8, talk: 0 });
        camMove(t, T.hook[0], T.q[0], P.clone().add(V(0.4, 0.45, 3.4)).toArray(), P.clone().add(V(0.4, 0.3, 0)).toArray(), P.clone().add(V(0.38, 0.42, 3.0)).toArray(), P.clone().add(V(0.4, 0.3, 0)).toArray(), 50);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.pinTag('ses', 'SESUMPAH 🦎', scr(P.clone().add(V(0, 0.75, 0))), t, T.hook[0] + 0.1, T.tukar - 0.06, { bg: COL.GREEN }, -40);
        K.topTag('tukar', 'TUKAR WARNA! 🌈', t, T.tukar, T.q[0] - 0.06, COL.ORANGE);
        return pk;
      }],
      ...intro.slice(2).map(asShot),
      // "Bawah kulit sesumpah, ..." — a close look at the skin
      [T.s1[0] - 0.04, T.sel - 0.04, (t) => {
        setPark(t, { chamK: 0 });
        const k = easeInOut(inv(T.s1[0], T.sel, t));
        const c = pk.cham.body.localToWorld(V(-0.05, 0.34, 0.2));
        lookCam(c.clone().add(V(lerp(0.4, 0.15, k), lerp(0.25, 0.08, k), lerp(1.7, 0.85, k))), c, 50);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.flash(inv(T.sel - 0.3, T.sel - 0.04, t) ** 2);
        K.topTag('kulit', 'BAWAH KULIT SESUMPAH 🔍', t, T.kulit, T.sel - 0.06, COL.GREEN);
        return pk;
      }],
      // "... ada sel yang penuh dengan kristal yang sangat kecil."
      [T.sel - 0.04, T.s2[0] - 0.04, (t) => {
        ce.set(t, { spread: 0, k: 0, cellK: lerp(0.3, 1, easeOut(inv(T.sel - 0.04, T.sel + 0.6, t))), miniK: 0 });
        camMove(t, T.sel, T.s2[0], [0, 2.6, 9.6], [0, 2.3, 0], [0.2, 2.5, 8.6], [0, 2.3, 0], 50);
        K.flash(1 - inv(T.sel - 0.04, T.sel + 0.25, t));
        K.pinTag('sel', 'SEL 🫧', scr(V(-1.6, 0.55, 0)), t, T.sel, T.s2[0] - 0.06, { bg: COL.PURPLE }, 0);
        K.pinTag('kulit2', 'KULIT', scr(V(-1.6, 4.1, 0)), t, T.sel + 0.1, T.s2[0] - 0.06, { bg: COL.GREEN }, 0);
        if (t > T.kristal - 0.1) K.ov.sparkles(t, { n: 26, seed: 122, x: 300, y: 820, w: 480, h: 320, a: inv(T.kristal - 0.1, T.kristal + 0.3, t), size: 20, colors: ['#ffffff', '#bff0ff', '#fff6c8'] });
        K.topTag('kristal', 'KRISTAL KECIL ✨', t, T.kristal, T.s2[0] - 0.06, COL.BLUE);
        return ce;
      }],
      // "Bila sesumpah tenang, kristal duduk rapat, dan memantulkan warna hijau."
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        ce.set(t, { spread: 0, k: 0, inK: easeOut(inv(T.memantul - 0.5, T.memantul, t)), outK: easeOut(inv(T.memantul, T.memantul + 0.5, t)), miniK: 1 });
        camMove(t, T.s2[0], T.s3[0], [0.2, 2.7, 9.4], [0, 2.4, 0], [0, 2.7, 9.0], [0, 2.4, 0], 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('tenang', 'SESUMPAH TENANG 😌', t, T.s2[0] + 0.1, T.kristal2 - 0.06, COL.GREEN);
        K.topTag('rapat', 'KRISTAL DUDUK RAPAT', t, T.kristal2, T.memantul - 0.06, COL.BLUE);
        K.topTag('pantul', 'MEMANTULKAN CAHAYA ✨', t, T.memantul, T.hijau - 0.06, COL.PURPLE);
        K.pinTag('hijau', 'HIJAU 💚', scr(ce.outTo()), t, T.hijau - 0.1, T.s3[0] - 0.06, { bg: HEX.hijau }, 60);
        return ce;
      }],
      // "Bila ia teruja, kristal menjauh, dan memantulkan warna kuning, oren dan merah!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        const k = t < T.kuning - 0.3 ? 0 : t < T.oren - 0.2 ? 0.333 * easeOut(inv(T.kuning - 0.3, T.kuning + 0.1, t)) : t < T.merah - 0.2 ? 0.333 + 0.333 * easeOut(inv(T.oren - 0.2, T.oren + 0.2, t)) : 0.666 + 0.334 * easeOut(inv(T.merah - 0.2, T.merah + 0.2, t));
        const on = easeOut(inv(T.memantul2 - 0.3, T.memantul2 + 0.2, t));
        ce.set(t, { spread: easeInOut(inv(T.menjauh - 0.3, T.menjauh + 0.6, t)), k, inK: on, outK: on, miniK: 1 });
        camMove(t, T.s3[0], T.tahu[0], [0, 2.7, 9.0], [0, 2.4, 0], [-0.2, 2.7, 9.4], [0, 2.4, 0], 50);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('teruja', 'SESUMPAH TERUJA 🤩', t, T.s3[0] + 0.1, T.menjauh - 0.06, COL.ORANGE);
        K.topTag('jauh', 'KRISTAL MENJAUH ↔️', t, T.menjauh - 0.05, T.tahu[0] - 0.06, COL.BLUE);
        colTag(t, 'kuning', 'KUNING', 560, T.kuning, T.tahu[0] - 0.06, '#e0a800');
        colTag(t, 'oren', 'OREN', 660, T.oren, T.tahu[0] - 0.06, HEX.oren);
        colTag(t, 'merah', 'MERAH', 760, T.merah, T.tahu[0] - 0.06, HEX.merah);
        return ce;
      }],
      // "Tahu tak? Sesumpah tukar warna untuk berbual dengan sesumpah lain!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        setPark(t, { chamK: 0, hide: 1 });
        pk.cham2.root.visible = true;
        const talk = t > T.sesumpah4 - 0.2;
        const ph = (t - T.sesumpah4) * 2.4;
        pk.cham.set(t, { k: talk ? 0.5 + 0.5 * Math.sin(ph) : 0, nod: talk ? Math.max(0, Math.sin(ph)) : 0, look: 0.4 });
        pk.cham2.set(t, { k: talk ? 0.5 - 0.5 * Math.sin(ph) : 0.1, nod: talk ? Math.max(0, -Math.sin(ph)) : 0, look: 0.4 });
        const mid = P.clone().add(V(0.45, 0.25, 0));
        camMove(t, T.tahu[0], T.waah, mid.clone().add(V(0.0, 0.5, 2.6)).toArray(), mid.toArray(), mid.clone().add(V(0.1, 0.45, 2.2)).toArray(), mid.toArray(), 50);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.sesumpah4 + 0.6, COL.ORANGE);
        K.topTag('kawan', 'TUKAR WARNA UNTUK BERBUAL', t, T.sesumpah4 + 0.6, T.waah - 0.06, COL.PINK);
        // speech bubbles hop between the two
        if (talk) {
          const a = Math.sin(ph) > 0;
          const h1 = scr(pk.cham.head.localToWorld(V(0.1, 0.35, 0))), h2 = scr(pk.cham2.head.localToWorld(V(0.1, 0.35, 0)));
          const h = a ? h1 : h2;
          K.ov.html('chat', '<div style="font-size:84px">💬</div>', { x: h.x, y: h.y - 70 + 8 * Math.sin(t * 8), o: Math.min(1, Math.abs(Math.sin(ph)) * 3), s: 1 });
        }
        K.bubble('bual', 'BERBUAL! 🦎💬🦎', t, T.berbual, T.waah - 0.06, 1180, 96, { top: '#fff0f6', bot: '#ff7aa8' });
        return pk;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'KRISTAL KECIL BUAT\nSESUMPAH TUKAR WARNA!', 76],
        tip: [T.tip, 'TENGOK DARI JAUH, JANGAN TANGKAP!', { away: 1, yaw: -1.75, smile: 1, headPitch: -0.15, armL: { reach: [0.3, 0.25, -0.5], pole: [1, -0.4, 0.2] }, armR: { reach: [-0.3, 0.25, -0.5], pole: [-1, -0.4, 0.2] } }, (t) => {
          const look = AWAY.clone().add(V(0, 0.9, 0)).lerp(P, 0.4).add(V(0, -0.35, 0));
          camMove(t, T.tip, T.apa, AWAY.clone().add(V(3.4, 3.4, 5.8)).toArray(), look.toArray(), AWAY.clone().add(V(3.0, 3.3, 5.2)).toArray(), look.toArray(), 50);
        }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    pk.aff.root.visible = false;
    pk.cham.set(1.0, { k: 0.08 });
    pk.cham2.root.visible = true;
    pk.cham2.set(1.3, { k: 0.95 });
    const mid = PERCH.clone().add(V(0.45, 0.25, 0));
    K.lookCam(mid.clone().add(V(0, 0.4, 3.0)), mid.clone().add(V(0, -0.05, 0)), 46);
    return { world: pk, badge: 'EPISOD 122', title: 'KENAPA SESUMPAH', title2: 'BOLEH TUKAR WARNA?', style2: GREEN, size1: 96, size2: 92, y: 250 };
  },
});
