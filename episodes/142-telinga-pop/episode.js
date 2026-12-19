// THE CURIOUS AFFAN — Episode 142: "Kenapa Telinga Rasa Pop dalam Kapal Terbang?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark142, buildCabin142, buildSky142, buildEar142, A_PK, A_CB, CANAL, DRUM_X } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const pk = buildPark142();
const cab = buildCabin142();
const sky = buildSky142();
const ear = buildEar142();
const EARS = { top: '#fff0f6', bot: '#ff5c9a' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove, keys, lerp, POSES, blinkAt, pop } = K;
    const A = A_PK;
    const kit = affanKit(K, pk, A, 0.2);
    const o = {
      num: 142, world: pk, style: EARS, head: kit.head, close: kit.close,
      set: (t, p = {}) => kit.set(t, p),
      wide: (t, a, b) => camMove(t, a, b, [A.x + 0.4, 1.9, A.z + 5.8], [A.x - 0.1, 1.2, A.z], [A.x + 0.3, 1.8, A.z + 4.9], [A.x - 0.1, 1.2, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA TELINGA RASA POP\nDALAM KAPAL TERBANG?', 74], jom: T.jom,
      zoom: () => { const h = kit.head(); return [h.clone().add(V(-1.25, 0.0, 0.75)), h.clone().add(V(-0.75, -0.05, 0))]; },
    });

    // ---------------------------------------------------------------- sky
    const skySet = (t, y = 0, pitch = 0) => {
      const P = sky.plane;
      P.root.position.set(0, y + 0.1 * Math.sin(t * 1.2), 0);
      P.root.rotation.set(0.03 * Math.sin(t * 0.9), 0, pitch);
      P.gear.visible = false;
      P.root.updateMatrixWorld(true);
      sky.clouds.forEach((c) => {
        const u = c.userData;
        let x = u.x - 7 * (t - 14);
        x = ((x + 40) % 80 + 80) % 80 - 40;
        c.position.set(x, u.y, u.z);
      });
      return P.root.position.clone();
    };
    // ---------------------------------------------------------------- cabin
    const cabHead = () => cab.aff.parts.head.getWorldPosition(V());
    const cabEar = () => cab.aff.parts.head.localToWorld(V(-0.83, -0.06, 0));
    const cabSet = (t, p = {}) => {
      cab.tex.offset.x = t * 0.06;
      const a = cab.aff;
      a.root.position.copy(A_CB);
      a.pose({ yaw: Math.PI, ...POSES.seated, blink: blinkAt(t, 7), talk: K.talk(t), smile: 1, ...p });
      a.root.updateMatrixWorld(true);
      cab.belt.position.copy(a.root.localToWorld(V(0, 1.12, 0.5)));
      cab.belt.rotation.set(0, Math.PI, 0);
      cab.halfL.position.x = -0.16;
      cab.halfR.position.x = 0.16;
      cab.buckle.visible = true;
    };
    const cabCam = (t, a, b, d0 = 3.6, d1 = 3.2) => {
      const h = cabHead();
      const d = lerp(d0, d1, easeInOut(inv(a, b, t)));
      lookCam(h.clone().add(V(0.7, 0.05, -d)), h.clone().add(V(0.1, -0.7, 0)), 48);
    };
    // hand up beside the right ear
    const earHand = (k) => ({ armR: { reach: K.mix3([-0.55, 0.3, 0.3], [-0.86, 1.62, 0.1], k), pole: [-1, -0.7, -0.1], point: 0 } });
    const popBurst = (id, p, t, a, b, size = 120) => {
      const q = pop(t, a, b, { from: 2 });
      if (q.o > 0) K.ov.bubble(id, 'POP!', { x: K.clamp(p.x, 230, 850), y: K.clamp(p.y, 420, 1300), o: q.o, s: q.s, r: -8 }, { size, top: '#fff3b0', bot: '#ff4d5e' });
    };
    // ---------------------------------------------------------------- ear model
    const earCam = (t, a, b, p0, l0, p1, l1, fov = 46) => camMove(t, a, b, p0, l0, p1, l1, fov);
    const W0 = [[-0.2, -0.45, 11.6], [-0.2, -0.55, 0]];
    const W1 = [[-0.15, -0.45, 11.0], [-0.15, -0.55, 0]];
    // three arrows of outside air pushing on the eardrum
    const pushArrows = (k, t) => {
      if (k <= 0.01) return;
      [0.6, 1.0].forEach((y, i) => {
        const wob = 0.05 * Math.sin(t * 6 + i);
        const p = scr(ear.at(CANAL.x0 + 0.75 + wob, y)), q = scr(ear.at(DRUM_X - 0.2 + wob, y));
        K.arrow(p, q, k, COL.BLUE, 10);
      });
    };

    const tS = T.s3[0], tE = T.tahu[0];
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook (1) — "Dalam kapal terbang,"
      [T.hook[0] - 0.04, T.hook[0] + 1.24, (t) => {
        const p = skySet(t, 0, 0.06);
        camMove(t, T.hook[0], T.hook[0] + 1.3, [7.5, 1.2, 12.5], [p.x + 0.6, 0.6, 0], [6.8, 1.0, 11.2], [p.x + 0.6, 0.6, 0], 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('kt', 'DALAM KAPAL TERBANG ✈️', t, T.hook[0] + 0.1, T.hook[0] + 1.22, COL.BLUE);
        return sky;
      }],
      // hook (2) — "telinga Affan rasa pop!"
      [T.hook[0] + 1.24, T.q[0] - 0.04, (t) => {
        const tp = T.hook[1] - 0.4; // "pop!"
        const k = easeOut(inv(T.hook[0] + 1.3, tp - 0.15, t));
        const w = keys(t, [[tp - 0.05, 0], [tp + 0.1, 1], [tp + 0.6, 1], [tp + 0.8, 0.3]]);
        cabSet(t, { ...earHand(k), wow: w, brow: 0.5 + 0.4 * w, talk: w > 0.3 ? 0 : K.talk(t), headRoll: 0.12 * k, lookX: -0.3 * k });
        cabCam(t, T.hook[0] + 1.24, T.q[0], 4.4, 4.0);
        K.flash(1 - inv(T.hook[0] + 1.24, T.hook[0] + 1.44, t));
        K.pinTag('tel', 'TELINGA 👂', scr(cabEar().add(V(0, 0.55, 0))), t, T.hook[0] + 1.35, tp - 0.06, { bg: COL.PINK, pointer: 'down' }, -40);
        const e = scr(cabEar());
        popBurst('pop1', { x: e.x - 150, y: e.y - 230 }, t, tp, T.q[0] - 0.06, 130);
        return cab;
      }],
      ...intro.slice(2).map(asShot),
      // s1 — "Dalam telinga ada gegendang telinga, dan ruang kecil berisi udara di belakangnya."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        const hi = keys(t, [[T.gegendang - 0.1, 0], [T.gegendang + 0.2, 1], [T.ruang - 0.2, 1], [T.ruang + 0.1, 0.2]]);
        const nIn = Math.round(16 * easeOut(inv(T.udara1 - 0.2, T.udara1 + 0.5, t)));
        ear.set(t, { nOut: 16, nIn, drumHi: hi + 0.3 * Math.sin(t * 8) * hi });
        earCam(t, T.s1[0], T.s2[0], W0[0], W0[1], W1[0], W1[1]);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('dalam', 'DALAM TELINGA 👂', t, T.s1[0] + 0.1, T.s2[0] - 0.06, COL.PINK);
        K.pinTag('drum', 'GEGENDANG TELINGA', scr(ear.drumPos().add(V(0, 0.55, 0))), t, T.gegendang, T.ruang - 0.06, { bg: COL.PINK, pointer: 'down' }, -50);
        K.pinTag('ruang', 'RUANG KECIL BERISI UDARA', scr(ear.chPos().add(V(0, 0.75, 0))), t, T.ruang, T.s2[0] - 0.06, { bg: COL.BLUE, pointer: 'down' }, -50);
        return ear;
      }],
      // s2 (1) — "Bila kapal terbang naik atau turun,"
      [T.s2[0] - 0.04, T.tekanan - 0.04, (t) => {
        const pitch = keys(t, [[T.s2[0], 0.0], [T.s2[0] + 0.4, 0.22], [T.turun - 0.15, 0.22], [T.turun + 0.3, -0.22]]);
        const y = keys(t, [[T.s2[0], -1.0], [T.turun, 0.9], [T.tekanan, -0.4]]);
        const p = skySet(t, y, pitch);
        lookCam(V(8.0, 1.0 + p.y * 0.4, 13.0), V(0.6, 0.3 + p.y * 0.6, 0), 46);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('naik', 'NAIK ⬆️', t, T.naik - 0.3, T.turun - 0.06, COL.GREEN);
        K.topTag('turun', 'ATAU TURUN ⬇️', t, T.turun, T.tekanan - 0.06, COL.ORANGE);
        return sky;
      }],
      // s2 (2) — "tekanan udara di luar berubah, tapi udara dalam telinga belum berubah!"
      [T.tekanan - 0.04, tS - 0.04, (t) => {
        const ch = easeInOut(inv(T.luar, T.berubah1 + 0.4, t));
        const nOut = Math.round(16 + 28 * ch);
        const bow = easeInOut(inv(T.berubah1, T.berubah1 + 0.8, t)) * (1 + 0.04 * Math.sin(t * 9));
        ear.set(t, { nOut, nIn: 16, bow, drumHi: 0.3 * bow });
        earCam(t, T.tekanan, tS, W1[0], W1[1], [-0.15, -0.45, 10.6], [-0.15, -0.55, 0]);
        K.flash(1 - inv(T.tekanan - 0.04, T.tekanan + 0.22, t));
        pushArrows(easeOut(inv(T.berubah1, T.berubah1 + 0.4, t)), t);
        K.topTag('tek', 'TEKANAN UDARA DI LUAR BERUBAH', t, T.tekanan + 0.05, T.tapi - 0.06, COL.ORANGE);
        K.topTag('dlm', 'UDARA DALAM TELINGA', t, T.tapi + 0.1, tS - 0.06, COL.BLUE);
        K.pinTag('belum', 'BELUM BERUBAH ⏳', scr(ear.chPos().add(V(0.15, 0.75, 0))), t, T.belum - 0.1, tS - 0.06, { bg: COL.PURPLE, pointer: 'down' }, -50);
        return ear;
      }],
      // s3 (1) — "Bila kita menelan,"
      [tS - 0.04, T.saluran - 0.04, (t) => {
        const g = keys(t, [[T.menelan - 0.05, 0], [T.menelan + 0.2, 1], [T.menelan + 0.5, 1], [T.menelan + 0.75, 0]]);
        cabSet(t, { headPitch: 0.18 * g, talk: g > 0.2 ? 0 : K.talk(t), smile: 0.8, brow: 0.4, lookY: -0.2 * g });
        cabCam(t, tS, T.saluran, 4.2, 3.9);
        K.flash(1 - inv(tS - 0.04, tS + 0.22, t));
        K.topTag('telan', 'BILA KITA MENELAN 😋', t, tS + 0.1, T.saluran - 0.06, COL.GREEN);
        const h = scr(cabHead().add(V(-0.9, -0.8, 0)));
        const q = pop(t, T.menelan + 0.05, T.saluran - 0.06, { from: 2 });
        if (q.o > 0) K.ov.bubble('glup', 'GLUP!', { x: K.clamp(h.x, 230, 850), y: K.clamp(h.y, 450, 1250), o: q.o, s: q.s, r: 6 }, { size: 90, top: '#e6fff0', bot: '#2fbf5f' });
        return cab;
      }],
      // s3 (2) — "saluran kecil terbuka, udara jadi seimbang, dan pop!"
      [T.saluran - 0.04, tE - 0.04, (t) => {
        const open = easeOut(inv(T.terbuka - 0.1, T.terbuka + 0.5, t));
        const flow = t > T.terbuka + 0.3 ? (t - T.terbuka) * 0.7 : -1;
        const fill = easeInOut(inv(T.udara2 - 0.2, T.seimbang + 0.4, t));
        const snap = T.pop2 - 0.02;
        const bow = t < snap ? lerp(1, 0.55, easeInOut(inv(T.udara2, snap, t))) : 0.06 * Math.sin((t - snap) * 30) * Math.exp(-(t - snap) * 6);
        const pp = inv(snap, snap + 0.5, t);
        ear.set(t, { nOut: 44, nIn: Math.round(16 + 28 * fill), nNose: 22, bow, open, flow, glow: 0.6 * keys(t, [[T.saluran, 0], [T.saluran + 0.3, 1], [T.udara2, 1], [T.udara2 + 0.4, 0]]), pop: t > snap ? pp : 0, drumHi: t > snap ? 1 - pp : 0 });
        earCam(t, T.saluran, tE, [-0.1, -0.45, 11.0], [-0.1, -0.55, 0], [-0.05, -0.45, 10.6], [-0.05, -0.55, 0]);
        K.flash(1 - inv(T.saluran - 0.04, T.saluran + 0.22, t));
        K.pinTag('sal', 'SALURAN KECIL', scr(ear.tubePos(0.5).add(V(-1.05, 0, 0))), t, T.saluran + 0.05, tE - 0.06, { bg: COL.PURPLE }, 0);
        K.topTag('buka', 'TERBUKA! 🔓', t, T.terbuka - 0.05, T.seimbang - 0.06, COL.PURPLE);
        K.topTag('imbang', 'UDARA JADI SEIMBANG ⚖️', t, T.seimbang, tE - 0.06, COL.GREEN);
        const d = scr(ear.drumPos());
        popBurst('pop2', { x: d.x + 330, y: d.y - 60 }, t, snap, tE - 0.06, 120);
        return ear;
      }],
      // tahu — "Tahu tak? Saluran kecil itu menyambungkan telinga dengan belakang hidung!"
      [tE - 0.04, T.waah - 0.04, (t) => {
        ear.set(t, { nOut: 44, nIn: 44, nNose: 22, open: 1, flow: (t - tE) * 0.5, glow: 0.4 + 0.6 * easeOut(inv(T.saluran2 - 0.2, T.saluran2 + 0.4, t)) });
        earCam(t, tE, T.waah, [1.6, -0.5, 11.0], [0.0, -0.55, 0], [1.3, -0.5, 10.4], [0.0, -0.55, 0], 46);
        K.flash(1 - inv(tE - 0.04, tE + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, tE, T.saluran2 - 0.06, COL.ORANGE);
        K.topTag('sambung', 'MENYAMBUNGKAN 🔗', t, T.menyambung - 0.1, T.waah - 0.06, COL.PURPLE);
        K.pinTag('sal2', 'SALURAN KECIL', scr(ear.tubePos(0.12).add(V(1.2, 0.05, 0))), t, T.saluran2, T.waah - 0.06, { bg: COL.PURPLE }, 0);
        K.pinTag('tel3', 'TELINGA 👂', scr(ear.chPos().add(V(0, 0.75, 0))), t, T.telinga3 - 0.1, T.waah - 0.06, { bg: COL.PINK, pointer: 'down' }, -50);
        K.pinTag('hid', 'BELAKANG HIDUNG 👃', scr(ear.nosePos().add(V(0, 0.5, 0))), t, T.hidung, T.waah - 0.06, { bg: COL.ORANGE, pointer: 'down' }, -45);
        return ear;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'POP ITU TANDA UDARA\nSUDAH SEIMBANG!', 82],
        tip: [T.tip, 'KUNYAH ATAU MINUM AIR 🥤', {}, (t) => {
          o.close(3.7);
          K.tagAt('tip2', 'BILA KAPAL TERBANG TURUN ✈️', K.W / 2, 450, t, T.tip + 1.6, T.apa - 0.06, COL.BLUE, true);
        }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V, POSES } = K;
    const a = cab.aff;
    a.root.position.copy(A_CB);
    a.pose({ yaw: Math.PI, ...POSES.seated, smile: 1, wow: 1, brow: 0.9, headRoll: 0.12, lookX: -0.3, armR: { reach: [-0.86, 1.62, 0.1], pole: [-1, -0.7, -0.1] } });
    a.root.updateMatrixWorld(true);
    cab.belt.position.copy(a.root.localToWorld(V(0, 1.12, 0.5)));
    cab.belt.rotation.set(0, Math.PI, 0);
    const h = a.parts.head.getWorldPosition(V());
    K.lookCam(h.clone().add(V(0.8, 0.1, -5.2)), h.clone().add(V(0.12, 0.22, 0)), 48);
    const e = K.scr(a.parts.head.localToWorld(V(-0.83, -0.06, 0)));
    return {
      world: cab, badge: 'EPISOD 142', title: 'KENAPA TELINGA RASA POP', title2: 'DALAM KAPAL TERBANG?', style2: EARS, size1: 78, size2: 86, y: 250,
      after: (K2) => K2.ov.bubble('thPop', 'POP!', { x: Math.max(230, e.x - 110), y: e.y - 190, r: -8 }, { size: 140, top: '#fff3b0', bot: '#ff4d5e' }),
    };
  },
});
