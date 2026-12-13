// THE CURIOUS AFFAN — Episode 121: "Kenapa Kaki Rasa Semut-Semut?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildRoom121, buildLeg, buildBodyNerves, crossLegs, A_LR } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const room = buildRoom121();
const leg = buildLeg();
const bod = buildBodyNerves();
const GOLD = { top: '#fff8d8', bot: '#ffb21f' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_LR;
    const kit = affanKit(K, room, A, 0.12);
    const aff = room.aff;
    const STAND0 = T.kaki + 0.05, STAND1 = T.kaki + 1.0;
    // sitting amount: cross-legged until "kaki Affan", then he gets up
    const sitAt = (t) => (t < STAND0 ? 1 : t < T.q[0] ? 1 - easeInOut(inv(STAND0, STAND1, t)) : 0);
    const KNEES = { armL: { reach: [0.6, 0.14, 0.44], pole: [1, 0, -0.6] }, armR: { reach: [-0.6, 0.14, 0.44], pole: [-1, 0, -0.6] } };
    const footAt = (s) => aff.parts.legs[s].knee.localToWorld(V(0, -0.5, 0.12));
    const setAff = (t, p = {}) => {
      const sit = p.sit ?? sitAt(t);
      const arms = p.armL || p.armR ? {} : sit > 0.5 ? KNEES : {};
      // a wobbly stand-up on tingly feet
      const wob = t > STAND0 && t < T.q[0] ? Math.sin(Math.PI * inv(STAND0, T.q[0] - 0.1, t)) : 0;
      const wiggle = p.wiggle ? { legL: { x: -0.32 + 0.12 * Math.sin(t * 4.5), knee: 0.35 + 0.15 * Math.sin(t * 4.5 + 1) } } : {};
      kit.set(t, { ...arms, ...(wob > 0.01 ? { tilt: 0.09 * wob * Math.sin(t * 9), lean: 0.05 * wob * Math.sin(t * 6), armL: { z: 0.12 + 1.0 * wob, el: -0.3 }, armR: { z: -0.12 - 1.0 * wob, el: -0.3 } } : {}), ...wiggle, ...p });
      crossLegs(aff, sit);
      aff.root.updateMatrixWorld(true);
      room.ants.forEach((a) => (a.visible = false));
    };
    const o = {
      num: 121, world: room, style: GOLD, head: kit.head, d: 3.6,
      set: setAff,
      close: (d = 3.6) => {
        const h = kit.head();
        lookCam(h.clone().add(V(0.35, 0.15, d)), h.clone().add(V(0, -0.4, 0)), 46);
      },
      wide: (t, a, b) => window.DBGCAM ? lookCam(V(A.x + window.DBGCAM[0], window.DBGCAM[1], A.z + window.DBGCAM[2]), V(A.x, 0.8, A.z), 40) : camMove(t, a, b, [A.x + 0.9, 2.9, A.z + 7.4], [A.x - 0.1, 1.4, A.z], [A.x + 0.7, 2.7, A.z + 6.4], [A.x - 0.1, 1.4, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA KAKI RASA\nSEMUT-SEMUT?', 92], jom: T.jom,
    });
    // tingle sparks round both feet
    const tingles = (t, a, b, k = 1, n = 7) => {
      if (t < a || t > b) return;
      const fade = inv(a, a + 0.25, t) * (1 - inv(b - 0.2, b, t)) * k;
      ['L', 'R'].forEach((s, j) => {
        const f = scr(footAt(s));
        for (let i = 0; i < n; i++) {
          const ph = t * (7 + i) + i * 2.1 + j;
          const r = 50 + 40 * ((i * 37) % 7) / 7;
          const ang = i * 2.4 + t * 2 * (i % 2 ? 1 : -1);
          K.ov.star(f.x + Math.cos(ang) * r, f.y - 20 + Math.sin(ang) * r * 0.6, 22 * (0.6 + 0.4 * Math.sin(ph)), fade * (0.6 + 0.4 * Math.sin(ph * 1.3)), ['#fff6c8', '#ffd84a', '#ff9ec4'][i % 3], ph);
        }
      });
    };
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Lepas duduk bersila, kaki Affan rasa semut-semut!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const up = easeInOut(inv(STAND0, STAND1, t));
        setAff(t, { brow: 0.4 + 0.4 * up, smile: 1 - 0.7 * up, wow: 0.6 * up * (t < T.hook[1] ? 1 : 0.4) });
        const h = A.clone();
        lookCam(h.clone().add(V(0.7, lerp(2.2, 2.6, up), lerp(5.0, 6.4, up))), h.clone().add(V(-0.05, lerp(1.1, 1.75, up), 0)), 50);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('sila', 'DUDUK BERSILA 🧘', t, T.hook[0] + 0.1, STAND0 - 0.06, COL.GREEN);
        tingles(t, STAND0 + 0.3, T.q[0] - 0.04);
        K.topTag('semut', 'KAKI SEMUT-SEMUT! ⚡', t, T.kaki + 0.5, T.q[0] - 0.06, COL.RED);
        return room;
      }],
      ...intro.slice(2).map(asShot),
      // "Bila kita duduk bersila lama, saraf di kaki tertekan."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        const pk = easeInOut(inv(T.bersila - 0.4, T.bersila + 0.6, t));
        leg.set(t, { press: pk });
        camMove(t, T.s1[0], T.s2[0], [-0.6, 4.4, 16.2], [-0.4, 2.1, 0], [-0.2, 3.8, 14.4], [-0.2, 2.0, 0], 50);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('lama', 'DUDUK BERSILA LAMA ⏰', t, T.s1[0] + 0.1, T.saraf - 0.06, COL.GREEN);
        K.pinTag('saraf', 'SARAF', scr(leg.at(0.08).add(V(0.3, 0.2, 0))), t, T.saraf, T.s2[0] - 0.06, { bg: COL.GOLD }, -110);
        K.topTag('tekan', 'SARAF TERTEKAN! ⬇️', t, T.tertekan - 0.05, T.s2[0] - 0.06, COL.RED);
        return leg;
      }],
      // "Mesej dari kaki ke otak tersekat, jadi kaki rasa kebas!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        const numb = easeInOut(inv(T.kebas - 0.5, T.kebas + 0.3, t));
        leg.set(t, { press: 1, mode: 'stuck', since: T.mesej - 0.2, n: 9, numb });
        camMove(t, T.s2[0], T.s3[0], [0.6, 4.2, 15.0], [-0.3, 2.1, 0], [0.9, 4.0, 14.2], [-0.2, 2.0, 0], 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('mesej', 'MESEJ DARI KAKI KE OTAK 💬', t, T.mesej + 0.05, T.tersekat - 0.06, COL.BLUE);
        K.pinTag('otak', 'OTAK 🧠', scr(leg.brain.g.position.clone().add(V(1.6, 0.4, 0))), t, T.otak, T.s3[0] - 0.06, { bg: COL.PINK }, 0);
        K.topTag('sekat', 'MESEJ TERSEKAT! 🚧', t, T.tersekat, T.kebas - 0.06, COL.RED);
        K.bubble('kebas', 'KEBAS!', t, T.kebas, T.s3[0] - 0.06, 470, 130, { top: '#f0f6ff', bot: '#7aa8ff' });
        return leg;
      }],
      // "Bila kita bangun, saraf hidup semula dan hantar banyak mesej sekali gus."
      [T.s3[0] - 0.04, T.rasa - 0.04, (t) => {
        const lift = easeInOut(inv(T.bangun - 0.3, T.bangun + 0.5, t));
        const numb = 1 - easeInOut(inv(T.hidup - 0.2, T.hidup + 0.6, t));
        const rush = t > T.banyak - 0.45;
        leg.set(t, rush ? { press: 1 - lift, numb, mode: 'rush', since: T.banyak - 0.45, n: 40, brainK: easeOut(inv(T.banyak + 0.2, T.banyak + 0.8, t)) } : { press: 1 - lift, numb, mode: 'stuck', since: T.s3[0] - 6, n: 9 });
        camMove(t, T.s3[0], T.rasa, [-0.2, 4.6, 15.6], [-0.4, 2.2, 0], [-0.6, 4.4, 14.8], [-0.4, 2.2, 0], 50);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('bangun', 'BANGUN! ⬆️', t, T.bangun - 0.2, T.hidup - 0.06, COL.GREEN);
        K.topTag('hidup', 'SARAF HIDUP SEMULA ✨', t, T.hidup, T.banyak - 0.06, COL.GOLD);
        K.topTag('banyak', 'BANYAK MESEJ SEKALI GUS! ⚡', t, T.banyak, T.rasa - 0.06, COL.ORANGE);
        return leg;
      }],
      // "Rasa macam semut menggigit!"
      [T.rasa - 0.04, T.tahu[0] - 0.04, (t) => {
        setAff(t, { sit: 0, wow: 0.5, brow: 0.9, smile: 0.6, talk: 0, tilt: 0.05 * Math.sin(t * 7), armL: { z: 0.7, el: -0.4 }, armR: { z: -0.7, el: -0.4 } });
        // ants crawl round and over the shoes
        room.ants.forEach((a, i) => {
          const s = i % 2 ? 'L' : 'R';
          const f = footAt(s);
          const ang = t * (1.6 + 0.2 * (i % 3)) * (i % 2 ? 1 : -1) + i * 1.7;
          const r = 0.28 + 0.05 * (i % 3);
          const onTop = i % 3 === 0;
          a.visible = true;
          a.position.set(f.x + Math.cos(ang) * (onTop ? 0.08 : r), onTop ? f.y + 0.12 : 0.01, f.z + Math.sin(ang) * (onTop ? 0.15 : r * 1.2));
          a.rotation.set(0, -ang + (i % 2 ? 0 : Math.PI), 0);
          a.userData.update(t * 14 + i, t, { seed: i });
        });
        const f = footAt('L').lerp(footAt('R'), 0.5);
        lookCam(f.clone().add(V(0.5, 1.5, 3.0)), f.clone().add(V(0, 0.55, 0)), 50);
        K.flash(1 - inv(T.rasa - 0.04, T.rasa + 0.2, t));
        tingles(t, T.rasa, T.tahu[0] - 0.04, 1, 8);
        K.bubble('gigit', 'RASA MACAM\nSEMUT MENGGIGIT! 🐜', t, T.semut - 0.1, T.tahu[0] - 0.06, 470, 84, GOLD);
        return room;
      }],
      // "Tahu tak? Saraf ialah wayar halus yang membawa mesej antara badan dan otak!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        bod.set(t, { draw: easeInOut(inv(T.saraf2 - 0.2, T.wayar + 0.6, t)), flow: easeOut(inv(T.membawa - 0.2, T.membawa + 0.4, t)), brainK: easeOut(inv(T.otak2 - 0.2, T.otak2 + 0.3, t)) });
        camMove(t, T.tahu[0], T.waah, [0.0, 3.0, 17.6], [0, 2.0, 0], [0.4, 2.8, 16.2], [0, 2.1, 0], 50);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.saraf2 + 0.4, COL.ORANGE);
        K.topTag('wayar', 'SARAF = WAYAR HALUS 〰️', t, T.wayar - 0.2, T.waah - 0.06, COL.GOLD);
        K.pinTag('badan', 'BADAN', scr(V(1.8, 0.6, 0)), t, T.badan, T.waah - 0.06, { bg: COL.BLUE }, 0);
        K.pinTag('otak2', 'OTAK 🧠', scr(V(1.8, 6.6, 0)), t, T.otak2, T.waah - 0.06, { bg: COL.PINK }, 0);
        return bod;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'KAKI SEMUT-SEMUT\nSEBAB SARAF TERTEKAN!', 80],
        tip: [T.tip, 'GERAKKAN KAKI PERLAHAN-LAHAN!', { wiggle: 1 }, (t) => {
          const h = kit.head();
          lookCam(h.clone().add(V(0.6, -0.6, 6.4)), h.clone().add(V(0, -1.55, 0)), 50);
        }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    const t = 26.0;
    room.aff.root.position.copy(A_LR);
    room.aff.pose({ yaw: 0.12, wow: 0.8, brow: 0.9, smile: 0.6, tilt: 0.06, armL: { z: 0.9, el: -0.4 }, armR: { z: -0.9, el: -0.4 } });
    room.aff.root.updateMatrixWorld(true);
    const foot = (s) => room.aff.parts.legs[s].knee.localToWorld(V(0, -0.5, 0.12));
    room.ants.forEach((a, i) => {
      const f = foot(i % 2 ? 'L' : 'R');
      const ang = i * 1.9;
      a.visible = true;
      a.position.set(f.x + Math.cos(ang) * 0.3, 0.01, f.z + Math.sin(ang) * 0.36);
      a.rotation.set(0, -ang, 0);
      a.userData.update(i, t, { seed: i });
    });
    K.lookCam(A_LR.clone().add(V(0.4, 2.0, 7.2)), A_LR.clone().add(V(0, 1.05, 0)), 50);
    return {
      world: room, badge: 'EPISOD 121', title: 'KENAPA KAKI RASA', title2: 'SEMUT-SEMUT?', style2: GOLD, size1: 96, size2: 120, y: 250,
      after: (K2) => {
        ['L', 'R'].forEach((s, j) => {
          const f = K2.scr(foot(s));
          for (let i = 0; i < 8; i++) K2.ov.star(f.x + Math.cos(i * 0.8 + j) * (60 + (i % 3) * 25), f.y - 30 + Math.sin(i * 0.8 + j) * 45, 26 - (i % 3) * 5, 1, ['#fff6c8', '#ffd84a', '#ff9ec4'][i % 3], i);
        });
      },
    };
  },
});
