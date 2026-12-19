// THE CURIOUS AFFAN — Episode 140: "Kenapa Kelawar Tidur Terbalik?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildCave140, buildFoot, A_CV, PERCH, LOW, GROUND_BAT } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const cv = buildCave140();
const ft = buildFoot();
const BATS = { top: '#f3e6ff', bot: '#7a5cf0' };
const DROP = `<svg width="90" height="120" viewBox="0 0 90 120"><path d="M45 8 C60 40 80 60 80 80 A35 35 0 0 1 10 80 C10 60 30 40 45 8 Z" fill="#7ad0ff" stroke="#17256b" stroke-width="8" stroke-linejoin="round"/></svg>`;

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeIn, easeInOut, scr, lookCam, camMove, keys, lerp, clamp, POSES, ICONS } = K;
    const A = A_CV;
    const kit = affanKit(K, cv, A, 0.1);
    const caveSet = (t, p = {}, cfg = {}, affOn = true) => {
      cv.setDark(0);
      cv.setAir(false);
      kit.set(t, p);
      cv.aff.root.visible = affOn;
      cv.set(t, cfg);
    };
    const zzz = (t, p, a, b) => {
      if (t < a || t > b) return;
      for (let i = 0; i < 3; i++) {
        const u = ((t - a) * 0.45 + i / 3) % 1;
        const o = Math.sin(u * Math.PI) * clamp((t - a) / 0.4) * clamp((b - t) / 0.3);
        K.ov.html('z' + i, `<div style="font:800 ${60 + i * 18}px 'Baloo 2';color:#e6dcff;-webkit-text-stroke:6px #17256b;paint-order:stroke">Z</div>`, { x: p.x + 60 + u * 120 + i * 20, y: p.y - 40 - u * 220, o, s: 0.8 + u * 0.4, r: -10 + i * 8 });
      }
    };
    const o = {
      num: 140, world: cv, style: BATS, head: kit.head, close: kit.close,
      set: (t, p = {}) => caveSet(t, p),
      wide: (t, a, b) => camMove(t, a, b, [A.x + 0.6, 2.9, A.z + 7.4], [A.x, 3.0, A.z - 1], [A.x + 0.5, 2.8, A.z + 6.6], [A.x, 3.0, A.z - 1], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA KELAWAR\nTIDUR TERBALIK?', 96], jom: T.jom,
      zoom: () => [V(0.3, PERCH.y - 0.6, PERCH.z + 1.6), V(0, PERCH.y - 0.4, PERCH.z)],
    });
    // the low-branch bat: hang, let go, drop, open wings, fly away
    const hangY = LOW.y - 0.11 - 0.5;
    const flyerS2 = (t) => (b) => {
      const tl = T.kaki + 0.05, tOpen = T.jatuh + 0.35;
      const drop = easeIn(inv(tl, tOpen, t));
      const fly = easeInOut(inv(tOpen, T.s3[0], t));
      const u = Math.max(0, t - tOpen);
      b.root.scale.setScalar(1);
      b.root.position.set(LOW.x - 0.25 - 1.5 * u, hangY - 1.1 * drop + 1.5 * fly, LOW.z + 0.3 * u);
      b.root.rotation.set(0, -0.6 * fly, Math.PI + Math.PI * fly + (t < tl ? 0.05 * Math.sin(t * 1.3) : 0));
      b.pose(t, { fold: 1 - easeOut(inv(tOpen - 0.1, tOpen + 0.25, t)), sleep: t < T.bila, flap: 1.2 });
    };
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Kelawar tidur terbalik di dalam gua!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        caveSet(t, { headPitch: -0.3 }, {}, false);
        camMove(t, T.hook[0], T.q[0], [0.9, 3.6, -3.4], [0, PERCH.y - 0.6, PERCH.z], [0.6, 3.9, -4.3], [0, PERCH.y - 0.5, PERCH.z], 50);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        zzz(t, scr(V(1.0, PERCH.y - 1.0, PERCH.z)), T.hook[0] + 0.3, T.q[0] - 0.06);
        K.topTag('terbalik', 'KELAWAR TIDUR TERBALIK! 🦇', t, T.hook[0] + 0.1, T.q[0] - 0.06, COL.PURPLE);
        K.topTag('gua', 'DI DALAM GUA!', t, T.gua, T.q[0] - 0.06, COL.BROWN, 440);
        return cv;
      }],
      ...intro.slice(2).map(asShot),
      // "Sayap kelawar tak cukup kuat untuk terbang terus dari tanah."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        const yawB = Math.atan2(GROUND_BAT.x - A.x, GROUND_BAT.z - A.z);
        caveSet(t, { yaw: yawB, smile: 0.6, brow: -0.2 }, {
          ground: (b) => {
            const hop = 0.18 * Math.abs(Math.sin(t * 6.5)) * (t > T.s1[0] + 0.3 ? 1 : 0);
            b.root.scale.setScalar(1.2);
            b.root.position.copy(GROUND_BAT).add(V(0, 0.6 + hop, 0));
            b.root.rotation.set(0.1, -0.35, 0.08 * Math.sin(t * 6.5));
            b.pose(t, { flap: 1.3, fold: 0 });
          },
        }, false);
        camMove(t, T.s1[0], T.s2[0], [GROUND_BAT.x - 0.4, 1.3, GROUND_BAT.z + 3.6], [GROUND_BAT.x, 0.9, GROUND_BAT.z], [GROUND_BAT.x - 0.3, 1.2, GROUND_BAT.z + 3.0], [GROUND_BAT.x, 0.9, GROUND_BAT.z], 48);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        const hb = scr(GROUND_BAT.clone().add(V(0.45, 1.4, 0)));
        K.icon('drop', DROP, hb.x, hb.y + 20 * Math.sin(t * 3), t, T.tak, T.s2[0] - 0.06, 0.6, 15);
        K.topTag('sayap', 'SAYAP KELAWAR 🦇', t, T.sayap, T.tak - 0.06, COL.PURPLE);
        K.topTag('kuat', 'TAK CUKUP KUAT 😓', t, T.tak, T.terbang1 - 0.06, COL.ORANGE);
        K.topTag('tanah', 'TERBANG TERUS DARI TANAH?', t, T.terbang1, T.s2[0] - 0.06, COL.BROWN);
        const xb = scr(GROUND_BAT.clone().add(V(0, 0.7, 0)));
        K.icon('x', ICONS.cross(), xb.x + 230, xb.y - 230, t, T.tanah, T.s2[0] - 0.06, 0.7);
        return cv;
      }],
      // "Jadi kelawar bergantung tinggi. Bila nak terbang, ia lepaskan kaki, jatuh, dan terus terbang!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        caveSet(t, { yaw: 0.5, headPitch: -0.3, smile: 1, brow: 0.5 }, { flyer: flyerS2(t) }, false);
        const bp = cv.flyer.root.position;
        const cx = lerp(LOW.x - 0.3, bp.x, 0.6), cy = lerp(3.1, bp.y, 0.5);
        lookCam(V(cx + 0.4, cy, LOW.z + 5.4), V(cx, cy, LOW.z), 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('gantung', 'BERGANTUNG TINGGI ⬆️', t, T.bergantung - 0.2, T.bila - 0.06, COL.GREEN);
        K.topTag('nak', 'BILA NAK TERBANG...', t, T.bila, T.lepaskan - 0.06, COL.BLUE);
        K.topTag('lepas', 'LEPASKAN KAKI 🦶', t, T.lepaskan, T.jatuh - 0.06, COL.ORANGE);
        K.topTag('jatuh', 'JATUH ⬇️', t, T.jatuh, T.terus - 0.06, COL.RED);
        K.topTag('terbang', 'TERUS TERBANG! 🦇', t, T.terus, T.s3[0] - 0.06, COL.PURPLE);
        return cv;
      }],
      // "Kakinya ada urat khas yang mengunci kuku."
      [T.s3[0] - 0.04, T.kelawar3 - 0.04, (t) => {
        const grip = easeInOut(inv(T.mengunci - 0.2, T.mengunci + 0.4, t));
        ft.set(t, { grip, glowK: easeOut(inv(T.urat - 0.1, T.urat + 0.4, t)) });
        camMove(t, T.s3[0], T.kelawar3, [0.9, 0.15, 3.9], [0, -0.35, 0], [0.75, 0.15, 3.4], [0, -0.3, 0], 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('kaki', 'KAKI KELAWAR 🦶', t, T.s3[0] + 0.05, T.urat - 0.06, COL.PURPLE);
        K.pinTag('urat', 'URAT KHAS', scr(ft.tendonAt(1).add(V(0.45, -0.1, 0))), t, T.urat, T.kelawar3 - 0.06, { bg: COL.ORANGE }, 0);
        K.topTag('kunci', 'KUNCI! 🔒', t, T.mengunci, T.kelawar3 - 0.06, COL.GOLD);
        K.pinTag('kuku', 'KUKU', scr(ft.clawAt(0).add(V(-0.45, 0.0, 0.3))), t, T.kuku, T.kelawar3 - 0.06, { bg: COL.BLUE }, 0);
        return ft;
      }],
      // "Kelawar tak penat bergantung!"
      [T.kelawar3 - 0.04, T.tahu[0] - 0.04, (t) => {
        ft.set(t, { grip: 1, glowK: 1 });
        camMove(t, T.kelawar3, T.tahu[0] - 0.4, [0.75, 0.15, 3.4], [0, -0.3, 0], [1.2, -0.9, 7.6], [0, -1.5, 0], 46);
        zzz(t, scr(ft.head()), T.kelawar3 + 0.2, T.tahu[0] - 0.06);
        K.topTag('kunci2', 'KUNCI! 🔒', t, T.kelawar3 - 0.04, T.penat - 0.06, COL.GOLD);
        K.topTag('penat', 'TAK PENAT BERGANTUNG! 😴', t, T.penat - 0.1, T.tahu[0] - 0.06, COL.GREEN);
        return ft;
      }],
      // "Tahu tak? Kelawar ialah satu-satunya mamalia yang boleh terbang!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const C = V(0.1, 3.75, -4.3);
        const ang = (t - T.tahu[0]) * 1.1;
        const bp = C.clone().add(V(Math.cos(ang) * 1.15, 0.15 * Math.sin(ang * 2), Math.sin(ang) * 0.6));
        caveSet(t, { headPitch: -0.35, smile: 1, brow: 0.6, wow: keys(t, [[T.mamalia, 0], [T.mamalia + 0.2, 1], [T.mamalia + 0.8, 0]]), talk: 0 }, {
          flyer: (b) => {
            b.root.scale.setScalar(0.9);
            b.root.position.copy(bp);
            b.root.rotation.set(0.15, ang + Math.PI, -0.3);
            b.pose(t, { flap: 1, fold: 0 });
          },
        }, false);
        camMove(t, T.tahu[0], T.waah, [0.6, 3.0, 1.4], [0.1, 4.3, -6], [0.5, 3.1, 0.8], [0.1, 4.4, -6], 50);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.kelawar4 - 0.06, COL.ORANGE);
        K.pinTag('kel4', 'KELAWAR 🦇', scr(bp.clone().add(V(0, 0.8, 0))), t, T.kelawar4, T.mamalia - 0.06, { bg: COL.PURPLE }, 0);
        K.topTag('mamalia', 'MAMALIA 🐾', t, T.mamalia - 0.1, T.waah - 0.06, COL.RED);
        K.bubble('satu', 'SATU-SATUNYA MAMALIA\nYANG BOLEH TERBANG!', t, T.terbang4 - 0.4, T.waah - 0.06, 1250, 74, BATS);
        return cv;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'TIDUR TERBALIK BANTU\nKELAWAR TERBANG CEPAT!', 78],
        tip: [T.tip, 'JANGAN KACAU KELAWAR YANG SEDANG TIDUR, YA! 🤫', { ...POSES.thinkR, smile: 0.8 }, (t) => camMove(t, T.tip, T.apa, [A.x + 0.5, 3.0, A.z + 7.0], [A.x, 3.4, A.z - 1], [A.x + 0.4, 2.9, A.z + 6.4], [A.x, 3.3, A.z - 1], 50)],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    const kit = affanKit(K, cv, A_CV, 0.1);
    cv.setDark(0);
    cv.setAir(false);
    kit.set(3.0, { headPitch: -0.3, smile: 1, brow: 0.8, wow: 0.6, talk: 0, blink: 0 });
    cv.set(3.0, {});
    cv.aff.root.visible = true;
    const A = A_CV;
    K.lookCam(V(A.x + 1.0, 2.6, A.z + 6.4), V(A.x + 0.2, 3.9, A.z - 1), 50);
    return { world: cv, badge: 'EPISOD 140', title: 'KENAPA KELAWAR', title2: 'TIDUR TERBALIK?', style2: BATS, size1: 100, size2: 110, y: 250 };
  },
});
