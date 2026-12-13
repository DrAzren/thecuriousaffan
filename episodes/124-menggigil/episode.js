// THE CURIOUS AFFAN — Episode 124: "Kenapa Kita Menggigil Bila Sejuk?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildRoom124, buildBody124, buildMuscle124, buildSkin124, A_LR } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const room = buildRoom124();
const bd = buildBody124();
const mu = buildMuscle124();
const sk = buildSkin124();
const COLD = { top: '#ffffff', bot: '#3fa2ff' };
// Affan hugs himself to keep warm
const HUG = {
  armL: { reach: [-0.22, 0.82, 0.62], pole: [1, -0.4, 0.2] },
  armR: { reach: [0.24, 0.7, 0.64], pole: [-1, -0.4, 0.2] },
};

// frosty blue edges over the picture
function frost(K, k) {
  if (k <= 0.01) return;
  const g = K.ov.g;
  const gr = g.createRadialGradient(K.W / 2, K.H / 2, K.H * 0.28, K.W / 2, K.H / 2, K.H * 0.62);
  gr.addColorStop(0, 'rgba(160,215,255,0)');
  gr.addColorStop(1, `rgba(150,210,255,${0.6 * k})`);
  g.save();
  g.fillStyle = gr;
  g.fillRect(0, 0, K.W, K.H);
  g.restore();
}
// little shake lines either side of a screen point
function shakeLines(K, p, k, t, spread = 230, h = 120) {
  if (k <= 0.01) return;
  const g = K.ov.g;
  g.save();
  g.globalAlpha = k;
  g.lineCap = 'round';
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const x = p.x + s * (spread + i * 34 + 8 * Math.sin(t * 40 + i));
      const y = p.y - h / 2 + i * 10;
      for (const [col, lw] of [['#ffffff', 16], ['#3fa2ff', 8]]) {
        g.strokeStyle = col;
        g.lineWidth = lw;
        g.beginPath();
        g.moveTo(x, y + i * 6);
        g.quadraticCurveTo(x + s * 22, y + h / 2, x, y + h - i * 6);
        g.stroke();
      }
    }
  }
  g.restore();
}

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove, keys } = K;
    const A = A_LR;
    const kit = affanKit(K, room, A, 0.1);
    const shiver = (t, k) => {
      room.aff.root.position.x += 0.03 * k * Math.sin(t * 71);
      room.aff.root.position.z += 0.015 * k * Math.sin(t * 53 + 1);
      room.aff.root.updateMatrixWorld(true);
    };
    const o = {
      num: 124, world: room, style: COLD, head: kit.head, d: 4.0,
      close: (d = 4.0) => {
        const h = kit.head();
        lookCam(h.clone().add(V(0.2, 0.25, d + 0.9)), h.clone().add(V(0, -0.6, 0)), 48);
      },
      set: (t, p = {}) => {
        const warm = t >= T.tip - 0.04;
        room.set(t, { towelK: warm ? 0 : 1, wet: warm ? 0 : 1, sweater: warm ? 1 : 0 });
        kit.set(t, p);
        if (!warm) shiver(t, 0.35);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 1.2, 3.4, A.z + 8.4], [A.x - 0.3, 2.2, A.z], [A.x + 1.0, 3.2, A.z + 7.2], [A.x - 0.3, 2.2, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA KITA MENGGIGIL\nBILA SEJUK?', 88], jom: T.jom,
      zoom: () => [kit.head().add(V(0, -1.3, 1.0)), kit.head().add(V(0, -1.5, 0))],
    });
    const qShot = intro[2];
    const qFn = qShot.fn;
    qShot.fn = (t) => {
      const w = qFn(t);
      frost(K, 0.5);
      return w;
    };
    // body camera: whole figure
    const bodyCam = (t, a, b) => camMove(t, a, b, [0.3, 3.4, 12.4], [0, 2.9, 0], [0.2, 3.6, 10.8], [0, 3.0, 0], 50);
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Lepas mandi, badan Affan terketar-ketar!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const hug = easeOut(inv(T.hook[0], T.hook[0] + 0.5, t));
        room.set(t, { towelK: 1, wet: 1, sweater: 0 });
        kit.set(t, { ...(hug > 0.5 ? HUG : {}), brow: -0.4, smile: 0.1, talk: Math.abs(Math.sin(t * 30)) * 0.35, headRoll: 0.04 * Math.sin(t * 45) });
        const sh = 0.4 + 1.2 * easeOut(inv(T.terketar - 0.4, T.terketar, t));
        shiver(t, sh);
        const h = kit.head();
        const k = easeInOut(inv(T.hook[0], T.q[0], t));
        lookCam(h.clone().add(V(0.25, 0.0 - 0.2 * k, 5.0 - 1.0 * k)), h.clone().add(V(0, -0.9, 0)), 48);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        frost(K, 0.45 + 0.4 * inv(T.terketar - 0.4, T.terketar, t));
        K.topTag('mandi', 'LEPAS MANDI 🛁', t, T.hook[0] + 0.1, T.terketar - 0.06, COL.BLUE);
        K.topTag('ketar', 'TERKETAR-KETAR! 🥶', t, T.terketar - 0.2, T.q[0] - 0.06, COL.PURPLE);
        shakeLines(K, scr(h.clone().add(V(0, -1.2, 0))), inv(T.terketar - 0.4, T.terketar, t), t, 300, 150);
        return room;
      }],
      { ...qShot, at: qShot.at }, intro[3],
    ].map(asShot).concat([
      // "Bila badan sejuk, otak hantar mesej kepada otot."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        bd.set(t, {
          cold: 1,
          brainK: easeOut(inv(T.otak - 0.1, T.otak + 0.3, t)),
          msg: easeOut(inv(T.mesej - 0.2, T.mesej + 0.3, t)),
          hit: t > T.otot - 0.1 ? 0.5 + 0.5 * Math.sin(t * 25) : 0,
        });
        bodyCam(t, T.s1[0], T.s2[0]);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('sejuk', 'BADAN SEJUK ❄️', t, T.s1[0] + 0.1, T.mesej - 0.06, COL.BLUE);
        K.pinTag('otak', 'OTAK 🧠', scr(bd.brain().add(V(0, 1.0, 0))), t, T.otak - 0.1, T.s2[0] - 0.06, { bg: COL.PINK }, -30);
        K.topTag('mesej', 'OTAK ➜ OTOT ⚡', t, T.mesej, T.s2[0] - 0.06, COL.ORANGE);
        K.pinTag('otot', 'OTOT 💪', scr(bd.arm().add(V(-0.9, -0.3, 0))), t, T.otot - 0.1, T.s2[0] - 0.06, { bg: COL.RED }, 60);
        return bd;
      }],
      // "Otot mengecut dan mengendur dengan sangat laju, berulang-ulang!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        let c;
        if (t < T.kendur - 0.05) c = easeInOut(inv(T.kecut - 0.1, T.kecut + 0.35, t));
        else if (t < T.laju - 0.1) c = 1 - easeInOut(inv(T.kendur - 0.05, T.kendur + 0.3, t));
        else c = 0.5 - 0.5 * Math.cos((t - T.laju + 0.1) * Math.PI * 2 * 4.5);
        const fast = t >= T.laju - 0.1;
        mu.set(t, { c, msg: 1, shake: fast ? 1 : 0 });
        const k = easeInOut(inv(T.s2[0], T.s3[0], t));
        lookCam(V(0.2, 0.6, 9.6 - 1.0 * k), V(0, 0.5, 0), 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        const top = scr(mu.top());
        const L = scr(mu.arm.localToWorld(V(-2.0, 0.25, 0.1))), Rr = scr(mu.arm.localToWorld(V(2.0, 0.25, 0.1)));
        const mid = { x: (L.x + Rr.x) / 2, y: (L.y + Rr.y) / 2 };
        if (!fast) {
          const kec = t < T.kendur - 0.05;
          const a = kec ? easeOut(inv(T.kecut - 0.1, T.kecut + 0.3, t)) : easeOut(inv(T.kendur - 0.05, T.kendur + 0.25, t));
          const off = 150;
          if (kec) {
            K.arrow({ x: L.x - off, y: L.y + 120 }, { x: L.x + 40, y: L.y + 100 }, a, COL.ORANGE);
            K.arrow({ x: Rr.x + off, y: Rr.y + 120 }, { x: Rr.x - 40, y: Rr.y + 100 }, a, COL.ORANGE);
          } else {
            K.arrow({ x: mid.x - 120, y: mid.y + 260 }, { x: mid.x - 330, y: mid.y + 300 }, a, COL.TEAL);
            K.arrow({ x: mid.x + 120, y: mid.y + 220 }, { x: mid.x + 330, y: mid.y + 180 }, a, COL.TEAL);
          }
        }
        shakeLines(K, { x: mid.x, y: mid.y + 20 }, fast ? 1 : 0, t, 330, 160);
        K.topTag('otot2', 'OTOT 💪', t, T.s2[0] + 0.05, T.kecut - 0.06, COL.RED);
        K.pinTag('kecut', 'KECUT!', top, t, T.kecut - 0.1, T.kendur - 0.1, { bg: COL.ORANGE }, -140);
        K.pinTag('kendur', 'KENDUR!', top, t, T.kendur - 0.05, T.laju - 0.15, { bg: COL.TEAL }, -140);
        K.topTag('laju', 'SANGAT LAJU! ⚡', t, T.laju - 0.1, T.ulang - 0.06, COL.ORANGE);
        K.topTag('ulang', 'BERULANG-ULANG! 🔁', t, T.ulang - 0.06, T.s3[0] - 0.06, COL.PURPLE);
        K.pinTag('kk', fast ? (Math.sin((t - T.laju + 0.1) * Math.PI * 2 * 1.5) > 0 ? 'KECUT!' : 'KENDUR!') : '', top, t, T.laju - 0.1, T.s3[0] - 0.06, { bg: COL.RED }, -140);
        return mu;
      }],
      // "Gerakan laju itu menghasilkan haba, untuk memanaskan badan kita!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        const heat = easeInOut(inv(T.haba - 0.5, T.haba + 0.5, t));
        bd.set(t, {
          cold: 1 - heat,
          brainK: 0.4,
          msg: 0.7,
          quiver: 1,
          heat,
          thermo: 1,
          temp: 0.08 + 0.84 * easeInOut(inv(T.haba - 0.4, T.s3[1], t)),
        });
        camMove(t, T.s3[0], T.tahu[0], [1.1, 3.4, 12.2], [0.6, 2.9, 0], [1.0, 3.4, 11.4], [0.6, 2.9, 0], 50);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('gerak', 'GERAKAN LAJU 💨', t, T.s3[0] + 0.1, T.haba - 0.06, COL.PURPLE);
        K.topTag('haba', 'HASILKAN HABA 🔥', t, T.haba, T.panaskan - 0.06, COL.ORANGE);
        K.topTag('panas', 'BADAN JADI PANAS! ☀️', t, T.panaskan, T.tahu[0] - 0.06, COL.RED);
        K.pinTag('haba2', 'HABA', scr(bd.thermo().add(V(0, 0.4, 0))), t, T.haba + 0.2, T.tahu[0] - 0.06, { bg: COL.RED }, -40);
        return bd;
      }],
      // "Tahu tak? Bulu roma kita pun berdiri bila sejuk, untuk perangkap udara panas!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const up = easeOut(inv(T.berdiri - 0.2, T.berdiri + 0.5, t));
        const warmK = easeInOut(inv(T.perangkap - 0.2, T.udara + 0.3, t));
        sk.set(t, { up, warmK, cold: 1 });
        const k = easeInOut(inv(T.tahu[0], T.waah, t));
        lookCam(V(0.3, 2.9 - 0.3 * k, 6.6 - 0.6 * k), V(0, 0.35, 0), 50);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.bulu - 0.06, COL.ORANGE);
        K.topTag('bulu', 'BULU ROMA', t, T.bulu, T.berdiri - 0.06, COL.PURPLE);
        K.topTag('berdiri', 'BULU ROMA BERDIRI! ⬆️', t, T.berdiri, T.perangkap - 0.06, COL.PURPLE);
        K.topTag('perangkap', 'PERANGKAP UDARA PANAS 🔥', t, T.perangkap, T.waah - 0.06, COL.ORANGE);
        K.pinTag('sejukA', 'UDARA SEJUK ❄️', scr(V(-0.6, 2.6, 0)), t, T.tahu[0] + 0.6, T.waah - 0.06, { bg: COL.BLUE }, 0);
        K.pinTag('panasA', 'UDARA PANAS', scr(V(0.2, 0.3, 1.6)), t, T.udara, T.waah - 0.06, { bg: COL.ORANGE }, 110);
        return sk;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'MENGGIGIL IALAH CARA\nBADAN BUAT HABA!', 86],
        tip: [T.tip, 'BILA SEJUK, PAKAI BAJU TEBAL, YA!', { ...HUG, smile: 1, brow: 0.4 }],
        apa: T.apa, OUTRO,
      }),
    ]);
  },
  thumbnail: (K) => {
    const { V } = K;
    const kit = affanKit(K, room, A_LR, 0.1);
    room.set(1.2, { towelK: 1, wet: 1 });
    kit.set(1.2, { ...HUG, brow: -0.4, smile: 0.1, talk: 0.3 });
    const h = kit.head();
    K.lookCam(h.clone().add(V(0.25, -0.3, 4.6)), h.clone().add(V(0, -1.05, 0)), 50);
    return {
      world: room, badge: 'EPISOD 124', title: 'KENAPA KITA', title2: 'MENGGIGIL BILA SEJUK?', style2: COLD, size1: 100, size2: 84, y: 250,
      after: (K2) => frost(K2, 0.7),
    };
  },
});
