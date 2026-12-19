// THE CURIOUS AFFAN — Episode 153: "Macam Mana Pensel Boleh Menulis?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildRoom153, buildStudio, buildLayers, buildWrite, buildLine, A_SOFA } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot, POINT } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const room = buildRoom153();
const studio = buildStudio();
const ly = buildLayers();
const wr = buildWrite();
const ln = buildLine();
const PENCIL = { top: '#fffbe8', bot: '#ffb21a' };
const SEATED = { legL: { x: -1.5, knee: 1.45 }, legR: { x: -1.5, knee: 1.45 } };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_SOFA;
    const kit = affanKit(K, room, A, 0);
    const aff = room.aff;
    const doodleAt = (t) => (t < T.waah ? Math.min(1, Math.max(0, (t - 0.3) / 8.6)) : 1);
    // Affan at the desk: the right hand holds the pencil while it draws (or holds it up)
    const desk = (t, p = {}, { boxK = 0 } = {}) => {
      kit.set(t, { ...SEATED, headPitch: 0.25, lookY: -0.4, ...p });
      if (p.armR) {
        room.set(t, { doodle: doodleAt(t), hand: aff.parts.arms.R.hand.getWorldPosition(V()) });
        return;
      }
      room.set(t, { doodle: doodleAt(t), boxK });
      const reach = aff.toTorso(room.grip());
      kit.set(t, { ...SEATED, headPitch: 0.25, lookY: -0.4, ...p, armR: { reach, pole: [-1, -0.6, -0.2], wx: 0.3 } });
      room.set(t, { doodle: doodleAt(t), boxK });
    };
    const o = {
      num: 153, world: room, style: PENCIL, head: kit.head, d: 3.6,
      close: (d = 3.6) => {
        const h = kit.head();
        lookCam(h.clone().add(V(0.3, 0.3, d + 2.2)), h.clone().add(V(0, -0.35, 0)), 48);
      },
      set: (t, p = {}) => desk(t, { headPitch: 0, lookY: 0, ...p }, { boxK: t > T.tip ? easeInOut(inv(T.tip + 0.3, T.tip + 1.3, t)) : 0 }),
      wide: (t, a, b) => camMove(t, a, b, [A.x + 1.8, 3.6, A.z + 8.0], [A.x + 0.2, 2.0, A.z + 0.6], [A.x + 1.5, 3.4, A.z + 7.0], [A.x + 0.2, 2.0, A.z + 0.6], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'MACAM MANA PENSEL\nBOLEH MENULIS?', 88], jom: T.jom,
      zoom: () => [room.paper().add(V(0, 1.6, 0.6)), room.paper()],
    });
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Affan conteng kertas dengan pensel!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        desk(t, { smile: 1, brow: 0.3 });
        const pp = room.paper();
        camMove(t, T.hook[0], T.q[0], [pp.x + 0.5, pp.y + 3.4, pp.z + 5.0], [pp.x, pp.y + 0.75, pp.z - 0.6], [pp.x + 0.45, pp.y + 3.2, pp.z + 4.4], [pp.x, pp.y + 0.7, pp.z - 0.6], 44);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('conteng', 'AFFAN CONTENG KERTAS ✏️', t, T.hook[0] + 0.1, T.q[0] - 0.06, COL.ORANGE);
        K.pinTag('pensel', 'PENSEL', scr(room.grip().add(V(0, 0.25, 0))), t, T.pensel - 0.1, T.q[0] - 0.06, { bg: COL.GOLD }, -60);
        return room;
      }],
      ...intro.slice(2).map(asShot),
      // "Isi pensel bukan plumbum, tapi grafit yang dicampur tanah liat."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        const lead = easeOut(inv(T.bukan - 0.1, T.plumbum + 0.2, t)) * (1 - easeInOut(inv(T.tapi - 0.1, T.tapi + 0.3, t)));
        studio.set(t, {
          coreGlow: easeOut(inv(T.grafit - 0.2, T.grafit + 0.3, t)),
          piles: easeOut(inv(T.grafit - 0.1, T.grafit + 0.4, t)),
          mix: easeOut(inv(T.dicampur - 0.2, T.dicampur + 0.3, t)),
          lead,
        });
        camMove(t, T.s1[0], T.s2[0], [1.2, 5.6, 8.4], [0.2, 0.9, -0.4], [1.0, 5.3, 7.6], [0.2, 0.9, -0.4], 50);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.pinTag('isi', 'ISI PENSEL', scr(studio.core().add(V(0.4, -0.3, 0.4))), t, T.isi + 0.1, T.s2[0] - 0.06, { bg: COL.GREY }, 110);
        K.topTag('bukan', 'BUKAN PLUMBUM ❌', t, T.bukan - 0.1, T.tapi - 0.06, COL.RED);
        K.topTag('campur', 'GRAFIT + TANAH LIAT', t, T.tapi, T.s2[0] - 0.06, COL.PURPLE);
        K.pinTag('grafit', 'GRAFIT', scr(studio.gPile().add(V(0, 0.9, 0))), t, T.grafit, T.s2[0] - 0.06, { bg: COL.GREY }, -40);
        K.pinTag('liat', 'TANAH LIAT', scr(studio.cPile().add(V(0, 0.9, 0))), t, T.tanah - 0.1, T.s2[0] - 0.06, { bg: COL.BROWN }, -40);
        return studio;
      }],
      // "Grafit terdiri daripada lapisan nipis yang mudah tergelincir!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        ly.set(t, { spread: easeInOut(inv(T.lapisan - 0.3, T.lapisan + 0.4, t)), slide: easeOut(inv(T.mudah - 0.2, T.mudah + 0.4, t)), push: easeInOut(inv(T.gelincir, T.s2[1] + 0.3, t)) });
        camMove(t, T.s2[0], T.s3[0], [3.0, 4.2, 7.0], [0, 1.0, 0], [2.7, 3.9, 6.3], [0, 1.0, 0], 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('grafit2', 'GRAFIT 🔍', t, T.s2[0] + 0.1, T.lapisan - 0.06, COL.GREY);
        K.topTag('lapisan', 'LAPISAN NIPIS 📄', t, T.lapisan, T.mudah - 0.06, COL.BLUE);
        K.topTag('gelincir', 'MUDAH TERGELINCIR! ↔️', t, T.mudah, T.s3[0] - 0.06, COL.PURPLE);
        return ly;
      }],
      // "Bila kita tulis, lapisan grafit tertanggal dan melekat pada kertas. Jadilah tulisan!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        const k = easeInOut(inv(T.tulis - 0.2, T.tulisan + 0.3, t));
        wr.set(t, { k, flakesK: easeOut(inv(T.tanggal - 0.2, T.tanggal + 0.3, t)) * (1 - inv(T.tulisan + 0.2, T.tulisan + 0.5, t)), lift: inv(T.tulisan + 0.25, T.tulisan + 0.6, t) });
        const tp = wr.tip();
        const out = easeInOut(inv(T.jadilah - 0.2, T.jadilah + 0.5, t));
        const cx = (-0.3 + 0.55 * tp.x) * (1 - out);
        lookCam(V(cx + 0.6, 2.9 + 1.0 * out, 3.9 + 1.0 * out), V(cx, 0, 0.1), 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('tulis', 'BILA KITA TULIS ✏️', t, T.s3[0] + 0.1, T.tanggal - 0.06, COL.ORANGE);
        K.topTag('tanggal', 'LAPISAN GRAFIT TERTANGGAL', t, T.tanggal, T.melekat - 0.06, COL.GREY);
        K.topTag('melekat', 'MELEKAT PADA KERTAS 📄', t, T.melekat, T.jadilah - 0.06, COL.BLUE);
        K.bubble('tulisan', 'JADILAH\nTULISAN!', t, T.jadilah, T.tahu[0] - 0.06, 470, 110, PENCIL);
        return wr;
      }],
      // "Tahu tak? Satu pensel boleh lukis garisan lebih lima puluh kilometer!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const d = t < T.lukis - 0.2 ? 0 : Math.min(1400, 0.6 * (Math.exp(2.7 * (t - T.lukis + 0.2)) - 1));
        ln.set(t, { d });
        lookCam(V(1.1, 2.0, 6.6), V(0, 0.3, -12), 50);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.satu - 0.06, COL.ORANGE);
        K.topTag('satu', 'SATU PENSEL ✏️', t, T.satu, T.lima - 0.06, COL.GOLD);
        K.pinTag('garis', 'GARISAN', scr(V(0.5, 0.02, -2.5)), t, T.garisan, T.lima - 0.06, { bg: COL.GREY }, -40);
        K.bubble('km', '50 KM+', t, T.lima, T.waah - 0.06, 470, 160, PENCIL);
        return ln;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'PENSEL MENULIS DENGAN\nLAPISAN GRAFIT!', 84],
        tip: [T.tip, 'SIMPAN PENSEL DALAM KOTAK PENSEL, YA!', { ...POINT }, (t) => {
          const pp = room.paper();
          camMove(t, T.tip, T.apa, [pp.x + 0.9, pp.y + 2.6, pp.z + 3.8], [pp.x - 0.2, pp.y + 0.6, pp.z - 0.5], [pp.x + 0.8, pp.y + 2.4, pp.z + 3.4], [pp.x - 0.2, pp.y + 0.6, pp.z - 0.5], 50);
        }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    wr.set(21.5, { k: 0.97, flakesK: 1 });
    K.lookCam(V(0.7, 3.9, 4.9), V(0.15, 0.55, 0.1), 46);
    return { world: wr, badge: 'EPISOD 153', title: 'MACAM MANA PENSEL', title2: 'BOLEH MENULIS?', style2: PENCIL, size1: 92, size2: 104, y: 250 };
  },
});
