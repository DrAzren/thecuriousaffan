// THE CURIOUS AFFAN — Episode 116: "Kenapa Ketam Berjalan Mengiring?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildBeach116, A_BEACH, ROCKS, ARMY, GAP_H } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot, POINT } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const beach = buildBeach116();
const SEA = { top: '#e8fbff', bot: '#2a9ad8' };
const CS = 0.3; // crab scale on the beach

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, easeOut, easeInOut, scr, lookCam, camMove, POSES } = K;
    const A = A_BEACH;
    const kit = affanKit(K, beach, A, 0.15);
    const crab = beach.crab;
    const IDLE = A.clone().add(V(0.75, 0, 0.65));
    // place the crab: position, facing (yaw), scale and its own pose
    const putCrab = (t, p, yaw = 0, pose = {}, s = CS) => {
      crab.root.position.copy(p);
      crab.root.rotation.set(0, yaw, 0);
      crab.root.scale.setScalar(s);
      crab.set(t, { pinch: 0.5 + 0.5 * Math.sin(t * 3), raise: 0.45, ...pose });
      crab.root.updateMatrixWorld(true);
    };
    const world = (t) => {
      beach.sea.userData.update(t);
      beach.setFoam(t);
    };
    const o = {
      num: 116, world: beach, style: SEA, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        world(t);
        beach.setArmy(t, { on: 0 });
        const { crabPose, wag, ...rest } = p;
        putCrab(t, IDLE, -0.3, crabPose || {});
        kit.set(t, { ...rest, ...(wag ? POSES.wagR(t) : {}) });
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 1.4, 2.0, A.z + 6.2], [A.x - 0.3, 1.0, A.z - 3], [A.x + 1.1, 1.8, A.z + 5.2], [A.x - 0.3, 1.0, A.z - 3], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA KETAM\nBERJALAN MENGIRING?', 86], jom: T.jom,
      zoom: () => [IDLE.clone().add(V(0, 0.45, 0.8)), IDLE.clone().add(V(0, 0.12, 0))],
    });
    const H0 = T.hook[0] - 0.04;
    // crab spots on the sand
    const C1 = V(-1.5, 0, 5.6);
    const RUN_Z = 5.6, RUN_X0 = -9.0, RUN_V = 1.6;
    const R0 = ROCKS.clone().add(V(1.7, 0, 0.45));
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Ketam ni jalan mengiring!"
      [H0, T.q[0] - 0.04, (t) => {
        world(t);
        beach.setArmy(t, { on: 0 });
        const x = lerp(A.x - 1.9, IDLE.x, inv(H0, T.q[0], t));
        putCrab(t, V(x, 0, IDLE.z), -0.3, { gait: t * 14, side: 1 });
        kit.set(t, { ...POINT, yaw: 0.5, brow: 0.8, smile: 1, lookY: -0.4, lookX: 0.2, headPitch: 0.15 });
        camMove(t, H0, T.q[0], [A.x + 0.3, 1.35, A.z + 4.8], [A.x, 0.45, A.z + 0.5], [A.x + 0.4, 1.3, A.z + 4.3], [A.x + 0.1, 0.45, A.z + 0.5], 46);
        K.flash(1 - inv(H0, H0 + 0.2, t));
        K.pinTag('ketam', 'KETAM 🦀', scr(crab.root.position.clone().add(V(0, 0.45, 0))), t, T.hook[0] + 0.1, T.q[0] - 0.06, { bg: COL.ORANGE }, -40);
        K.topTag('iring', 'JALAN MENGIRING! ↔️', t, T.mengiring - 0.1, T.q[0] - 0.06, COL.BLUE);
        const c = scr(crab.root.position.clone().add(V(0, 0.15, 0)));
        K.ov.speedLines(t, { y0: c.y - 60, y1: c.y + 60, n: 6, a: 0.7 * inv(H0 + 0.2, H0 + 0.5, t), dir: 1, seed: 116 });
        return beach;
      }],
      ...intro.slice(2).map(asShot),
      // "Sendi kaki ketam membengkok ke tepi,"
      [T.s1[0] - 0.04, T.bukan - 0.04, (t) => {
        world(t);
        beach.setArmy(t, { on: 0 });
        putCrab(t, C1, 0, { bend: easeInOut(inv(T.sendi + 0.2, T.membengkok, t)), glow: easeOut(inv(T.sendi + 0.2, T.sendi + 0.7, t)) });
        kit.set(t, {});
        camMove(t, T.s1[0], T.bukan, C1.clone().add(V(0.25, 0.7, 2.7)).toArray(), C1.clone().add(V(0, 0.22, 0)).toArray(), C1.clone().add(V(0.1, 0.55, 2.35)).toArray(), C1.clone().add(V(0, 0.2, 0)).toArray(), 46);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('sendi', 'SENDI KAKI KETAM', t, T.sendi, T.membengkok - 0.08, COL.ORANGE);
        K.topTag('tepi', 'MEMBENGKOK KE TEPI ↔️', t, T.membengkok - 0.04, T.bukan - 0.06, COL.BLUE);
        K.pinTag('sendiP', 'SENDI', scr(crab.knee(5).add(V(0, 0.12, 0))), t, T.sendi + 0.4, T.bukan - 0.06, { bg: COL.GOLD }, -70);
        const c = scr(C1.clone().add(V(0, 0.24, 0)));
        const k = easeOut(inv(T.tepi - 0.1, T.tepi + 0.35, t)) * (1 - inv(T.bukan - 0.2, T.bukan - 0.04, t));
        K.arrow({ x: c.x - 150, y: c.y + 260 }, { x: c.x - 380, y: c.y + 260 }, k, COL.BLUE);
        K.arrow({ x: c.x + 150, y: c.y + 260 }, { x: c.x + 380, y: c.y + 260 }, k, COL.BLUE);
        return beach;
      }],
      // "bukan ke depan macam kaki kita."
      [T.bukan - 0.04, T.s2[0] - 0.04, (t) => {
        world(t);
        beach.setArmy(t, { on: 0 });
        const CP = A.clone().add(V(1.65, 0, -0.3));
        putCrab(t, CP, 0, { bend: 1, glow: 0.6 }, 0.42);
        const m = inv(T.depan - 0.3, T.depan, t);
        const k = m * (0.5 - 0.5 * Math.cos((t - T.depan + 0.3) * 4.2));
        kit.set(t, { yaw: Math.PI / 2, smile: 0.9, legR: { x: -1.3 * k, knee: 1.6 * k }, armL: { x: 0.5 * k, z: 0.1 }, armR: { x: -0.5 * k, z: -0.1 } });
        camMove(t, T.bukan, T.s2[0], [A.x + 3.0, 1.0, A.z + 6.2], [A.x + 0.85, 0.6, A.z], [A.x + 2.8, 0.95, A.z + 5.8], [A.x + 0.85, 0.58, A.z], 46);
        K.flash(1 - inv(T.bukan - 0.04, T.bukan + 0.2, t));
        K.pinTag('ketamT', 'KETAM: KE TEPI ↔️', scr(CP.clone()), t, T.bukan, T.s2[0] - 0.06, { bg: COL.BLUE }, 90);
        const kn = beach.aff.parts.legs.R.knee.getWorldPosition(V(0, 0, 0));
        K.pinTag('kita', 'KITA: KE DEPAN ➜', scr(kn.clone().add(V(0.1, 0.55, 0))), t, T.depan - 0.1, T.s2[0] - 0.06, { bg: COL.PINK }, -40);
        const ks = scr(kn);
        K.arrow({ x: ks.x + 40, y: ks.y }, { x: ks.x + 230, y: ks.y }, easeOut(inv(T.depan, T.depan + 0.35, t)), COL.PINK);
        return beach;
      }],
      // "Jadi, paling mudah dan paling laju kalau ketam bergerak ke sisi!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        world(t);
        beach.setArmy(t, { on: 0 });
        kit.set(t, {});
        const go = easeIn2(inv(T.s2[0], T.s2[0] + 0.6, t));
        const x = RUN_X0 + RUN_V * Math.max(0, t - T.s2[0] - 0.3) * (0.6 + 0.4 * go);
        putCrab(t, V(x, 0, RUN_Z), 0, { gait: t * 16, side: go });
        lookCam(V(x + 0.35, 0.75, RUN_Z + 3.1), V(x + 0.25, 0.28, RUN_Z), 46);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('mudah', 'PALING MUDAH 👍', t, T.mudah - 0.36, T.laju - 0.06, COL.GREEN);
        K.topTag('laju', 'PALING LAJU 💨', t, T.laju - 0.04, T.sisi - 0.06, COL.ORANGE);
        K.bubble('sisi', 'KE SISI! ↔️', t, T.sisi - 0.04, T.s3[0] - 0.06, 430, 130, SEA);
        const c = scr(V(x, 0.2, RUN_Z));
        K.ov.speedLines(t, { y0: c.y - 160, y1: c.y + 120, n: 12, a: 0.75 * go, dir: 1, seed: 1161 });
        return beach;
      }],
      // "Badannya leper dan lebar, senang menyelit di celah batu!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        world(t);
        beach.setArmy(t, { on: 0 });
        kit.set(t, {});
        const into = easeInOut(inv(T.senang, T.celah + 0.5, t));
        const p = R0.clone().add(V(-1.75 * into, 0, 0));
        const moving = inv(T.senang - 0.1, T.senang + 0.2, t) * (1 - inv(T.celah + 0.4, T.celah + 0.6, t));
        putCrab(t, p, 0, { gait: t * 14, side: moving, squash: easeInOut(inv(T.menyelit - 0.2, T.menyelit + 0.3, t)), pinch: 0.6 });
        camMove(t, T.s3[0], T.tahu[0], R0.clone().add(V(0.0, 0.55, 2.4)).toArray(), R0.clone().add(V(0, 0.22, 0)).toArray(), ROCKS.clone().add(V(0.8, 0.85, 3.4)).toArray(), ROCKS.clone().add(V(0.5, 0.35, 0.3)).toArray(), 46, (k) => easeInOut(inv(0.42, 0.75, k)));
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('badan', 'BADAN LEPER & LEBAR', t, T.s3[0] + 0.05, T.senang - 0.08, COL.PURPLE);
        const mk = inv(T.senang - 0.3, T.senang - 0.06, t);
        const w0 = scr(R0.clone().add(V(-0.3, 0.03, 0.25))), w1 = scr(R0.clone().add(V(0.3, 0.03, 0.25)));
        K.measure(w0, w1, 'LEBAR', easeOut(inv(T.lebar - 0.2, T.lebar + 0.2, t)) * (1 - mk), COL.GREEN);
        const h0 = scr(R0.clone().add(V(0.64, 0.12, 0.1))), h1 = scr(R0.clone().add(V(0.64, 0.34, 0.1)));
        K.measure({ x: h0.x, y: h0.y }, { x: h1.x, y: h1.y }, 'LEPER', easeOut(inv(T.leper - 0.2, T.leper + 0.2, t)) * (1 - mk), COL.ORANGE);
        K.topTag('celah', 'SENANG MENYELIT DI CELAH BATU! 🪨', t, T.senang - 0.04, T.tahu[0] - 0.06, COL.BROWN);
        return beach;
      }],
      // "Tahu tak? Ketam askar boleh berjalan ke depan, macam kita!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        world(t);
        kit.set(t, {});
        putCrab(t, V(-30, 0, 0), 0);
        const walk = inv(T.berjalan - 0.3, T.berjalan, t);
        const from = T.berjalan - 0.3;
        beach.setArmy(t, { on: 1, walk, from });
        const dz = walk > 0 ? 0.55 * (t - from) * walk : 0;
        camMove(t, T.tahu[0], T.waah, [ARMY.x + 0.5, 0.75, ARMY.z + 3.3], [ARMY.x, 0.15, ARMY.z - 0.4], [ARMY.x + 0.3, 0.7, ARMY.z + 3.0], [ARMY.x, 0.15, ARMY.z - 0.4], 46);
        K.cam.position.z += dz;
        K.cam.lookAt(V(ARMY.x, 0.15, ARMY.z - 0.4 + dz));
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.askar - 0.4, COL.ORANGE);
        const lead = beach.army[4].c.root.position;
        K.pinTag('askar', 'KETAM ASKAR 💙', scr(lead.clone().add(V(0, 0.45, 0))), t, T.askar - 0.3, T.waah - 0.06, { bg: COL.BLUE }, -40);
        K.topTag('depan', 'BOLEH BERJALAN KE DEPAN!', t, T.berjalan - 0.1, T.macam2 - 0.06, COL.GREEN);
        const ls = scr(lead.clone().add(V(0, 0.1, 0.35)));
        K.arrow({ x: ls.x, y: ls.y + 20 }, { x: ls.x, y: ls.y + 230 }, easeOut(inv(T.berjalan, T.berjalan + 0.4, t)), COL.GREEN);
        K.topTag('macam', 'MACAM KITA! 🚶', t, T.macam2 - 0.04, T.waah - 0.06, COL.PINK);
        return beach;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'KAKI KETAM MEMBENGKOK\nKE TEPI!', 80],
        tip: [T.tip, 'JANGAN PEGANG KETAM, NANTI KENA SEPIT, YA! 🦀', { wag: 1, smile: 0.7, brow: 0.4, crabPose: { raise: 1 } }, (t) => {
          const s = Math.sin(t * 9);
          beach.crab.set(t, { raise: 1, pinch: s > 0 ? 1 : 0 });
          lookCam(A.clone().add(V(0.7, 1.1, 4.6)), A.clone().add(V(0.4, 0.78, 0.4)), 46);
        }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    const C1 = V(3.4, 0, 6.0);
    beach.sea.userData.update(1);
    beach.setFoam(1);
    beach.setArmy(1, { on: 0 });
    const c = beach.crab;
    c.root.position.copy(C1);
    c.root.rotation.set(0, -0.25, 0);
    c.root.scale.setScalar(CS);
    c.set(1, { raise: 1, pinch: 0.2, glow: 0 });
    const kit = affanKit(K, beach, A_BEACH, 0.15);
    kit.set(1, { ...POINT, smile: 1, brow: 0.6 });
    K.lookCam(C1.clone().add(V(0.3, 0.45, 2.8)), C1.clone().add(V(0, 0.2, 0)), 46);
    return { world: beach, badge: 'EPISOD 116', title: 'KENAPA KETAM', title2: 'BERJALAN MENGIRING? 🦀', style2: SEA, size1: 100, size2: 74, y: 250 };
  },
});

function easeIn2(k) {
  return k * k;
}
void GAP_H;
