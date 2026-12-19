// THE CURIOUS AFFAN — Episode 144: "Apa Itu Tahi Bintang?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark144, buildSpace144, A_PK, MAMA_P } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const pk = buildPark144();
const sp = buildSpace144();
const NIGHT = { top: '#fff6d0', bot: '#6a5af0' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, easeIn, scr, lookCam, camMove, lerp, cam } = K;
    const A = A_PK;
    const kit = affanKit(K, pk, A, 0.2);
    pk.skyG.position.copy(A).add(V(0, 1.5, 6));
    const parkSet = (t, p = {}) => {
      kit.set(t, p);
      pk.night(t);
      pk.mama.root.visible = false;
      pk.met.set(V(), V(1, 0, 0), 1, 1, 0);
      pk.setGrain(t, 0);
    };
    // a point in the sky in front of the camera: x right, y up (at distance D)
    const skyPt = (x, y, D = 60) => {
      const f = V(0, 0, -1).applyQuaternion(cam.quaternion), r = V(1, 0, 0).applyQuaternion(cam.quaternion), u = V(0, 1, 0).applyQuaternion(cam.quaternion);
      return cam.position.clone().addScaledVector(f, D).addScaledVector(r, x).addScaledVector(u, y);
    };
    const UP = { armL: { reach: [0.85, 1.75, 0.55], pole: [1, -0.3, -0.5], point: 1 } };
    const o = {
      num: 144, world: pk, style: NIGHT, head: kit.head, close: kit.close,
      set: (t, p = {}) => parkSet(t, p),
      wide: (t, a, b) => camMove(t, a, b, [A.x + 0.4, 1.9, A.z + 5.8], [A.x - 0.1, 1.4, A.z], [A.x + 0.3, 1.8, A.z + 4.9], [A.x - 0.1, 1.4, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'APA ITU\nTAHI BINTANG?', 110], jom: T.jom,
      zoom: () => [A.clone().add(V(0.3, 2.6, 2.2)), A.clone().add(V(0, 8, -6))],
    });
    // Affan looking up and pointing at the sky, low camera
    const skyCam = (t, a, b) => camMove(t, a, b, [A.x + 1.2, 0.5, A.z + 4.6], [A.x - 0.5, 2.4, A.z - 2.5], [A.x + 1.05, 0.55, A.z + 4.2], [A.x - 0.5, 2.5, A.z - 2.5], 50);
    const lookUp = (t, k) => ({ ...UP, armL: { ...UP.armL, reach: K.mix3([0.6, 0.25, 0.2], UP.armL.reach, k) }, headPitch: -0.35 * k, lookY: 0.5 * k, lookX: 0.15 * k, brow: 0.6, smile: 1 });
    // a big red cross drawn over a screen point
    const cross = (p, k, r = 150) => {
      if (k <= 0.01) return;
      const g = K.ov.g;
      g.save();
      g.translate(p.x, p.y);
      g.scale(0.6 + 0.4 * easeOut(k), 0.6 + 0.4 * easeOut(k));
      g.globalAlpha = Math.min(1, k * 2);
      g.lineCap = 'round';
      for (const [col, w] of [['#ffffff', 50], ['#ff3d4e', 32]]) {
        g.strokeStyle = col;
        g.lineWidth = w;
        g.beginPath();
        g.moveTo(-r, -r);
        g.lineTo(r, r);
        g.moveTo(r, -r);
        g.lineTo(-r, r);
        g.stroke();
      }
      g.restore();
    };
    const ring = (p, k, rad = 90) => {
      if (k <= 0) return;
      const g = K.ov.g;
      g.save();
      g.globalAlpha = k;
      g.strokeStyle = '#ffd23a';
      g.lineWidth = 10;
      g.shadowColor = '#ffd23a';
      g.shadowBlur = 24;
      g.beginPath();
      g.arc(p.x, p.y, rad * (1.4 - 0.4 * k), 0, Math.PI * 2);
      g.stroke();
      g.restore();
    };

    // the rock's path for s2/s3
    const D2 = V(1, -0.72, 0).normalize();
    const PA = V(-36, 22, 0), PB = V(-6.5, 2.4, 0);
    const D3 = V(1, -0.06, 0).normalize();
    const rockAt = (t) => {
      if (t < T.lalu) return PA.clone().lerp(PB, easeOut(inv(T.s2[0], T.lalu, t)) * 0.92 + 0.08 * inv(T.s2[0], T.lalu, t));
      return PB.clone().addScaledVector(D3, 1.6 * (t - T.lalu));
    };
    const tS1b = T.tapi - 0.04, tS2b = T.lalu - 0.04, tS3b = T.itulah - 0.04;
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Ada cahaya laju melintas di langit malam!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const k = easeOut(inv(T.cahaya - 0.2, T.laju0 + 0.2, t));
        parkSet(t, { ...lookUp(t, k), talk: K.talk(t) });
        skyCam(t, T.hook[0], T.q[0]);
        pk.streak(skyPt(-14, 18), skyPt(10, 4), inv(T.cahaya, T.langit + 0.6, t), 2.2, 18);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('laju', 'CAHAYA LAJU! ✨', t, T.cahaya, T.langit - 0.06, COL.ORANGE);
        K.topTag('malam', 'DI LANGIT MALAM 🌙', t, T.langit, T.q[0] - 0.06, COL.PURPLE);
        return pk;
      }],
      ...intro.slice(2).map(asShot),
      // s1 (1) — "Tahi bintang sebenarnya bukan bintang,"
      [T.s1[0] - 0.04, tS1b, (t) => {
        sp.set(t, { rockK: 0 });
        const S = sp.starAt();
        camMove(t, T.s1[0], tS1b, [S.x - 4, S.y - 2, 30], [S.x, S.y - 1, 0], [S.x - 3, S.y - 2, 26], [S.x, S.y - 1, 0], 46);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('tb', 'TAHI BINTANG...', t, T.s1[0] + 0.1, T.bukan - 0.06, COL.PURPLE);
        K.pinTag('bin', 'BINTANG ⭐', scr(S.clone().add(V(0, -5.5, 0))), t, T.sebenarnya - 0.1, tS1b - 0.06, { bg: COL.GOLD, pointer: 'up' }, 20);
        cross(scr(S), easeOut(inv(T.bukan, T.bukan + 0.3, t)));
        K.topTag('bukan', 'BUKAN BINTANG! ❌', t, T.bukan, tS1b - 0.06, COL.RED);
        return sp;
      }],
      // s1 (2) — "tapi batu kecil dari angkasa."
      [tS1b, T.s2[0] - 0.04, (t) => {
        const R0 = V(-40, 26, 2);
        sp.set(t, { pos: R0.clone().add(V(0.3 * (t - tS1b), 0.05 * Math.sin(t), 0)), starK: 1 });
        const r = R0.clone().add(V(0.3 * (t - tS1b), 0, 0));
        camMove(t, tS1b, T.s2[0], [r.x + 0.9, r.y + 0.1, r.z + 4.2], [r.x, r.y - 0.3, r.z], [r.x + 0.7, r.y + 0.1, r.z + 3.3], [r.x, r.y - 0.3, r.z], 46);
        K.flash(1 - inv(tS1b, tS1b + 0.22, t));
        K.topTag('kecil', 'BATU KECIL DARI ANGKASA', t, T.batu - 0.1, T.s2[0] - 0.06, COL.PURPLE);
        K.pinTag('batu', 'BATU ANGKASA', scr(sp.rock.position.clone().add(V(0, -0.75, 0))), t, T.batu + 0.1, T.s2[0] - 0.06, { bg: COL.GREY, pointer: 'up' }, 40);
        return sp;
      }],
      // s2 (1) — "Batu itu masuk ke udara Bumi dengan sangat laju,"
      [T.s2[0] - 0.04, tS2b, (t) => {
        const p = rockAt(t);
        const inAir = easeOut(inv(T.bumi - 0.3, T.bumi + 0.3, t));
        sp.set(t, { pos: p, dir: D2, speed: 1, heat: 0.25 * inAir, starK: 0, size: 2.2 });
        const lk = V(-12, 6, 0).lerp(p, 0.55);
        lookCam(lk.clone().add(V(2, 3, 22)), lk, 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('masuk', 'MASUK KE UDARA BUMI', t, T.masuk - 0.1, T.sangat - 0.06, COL.BLUE);
        K.pinTag('udara', 'UDARA BUMI 🌍', scr(V(-20, 3.4, 0)), t, T.udara, tS2b - 0.06, { bg: COL.TEAL, pointer: 'down' }, -40);
        K.topTag('sangat', 'SANGAT LAJU! 💨', t, T.sangat, tS2b - 0.06, COL.ORANGE);
        return sp;
      }],
      // s2 (2) — "lalu bergeser dengan udara dan jadi panas!"
      [tS2b, T.s3[0] - 0.04, (t) => {
        const p = rockAt(t);
        const heat = 0.25 + 0.75 * easeInOut(inv(T.bergeser, T.panas + 0.3, t));
        sp.set(t, { pos: p, dir: D3, air: 1, heat, starK: 0 });
        lookCam(p.clone().add(V(-0.7, 0.8, 4.6)), p.clone().add(V(-0.1, -0.1, 0)), 46);
        K.flash(1 - inv(tS2b, tS2b + 0.22, t));
        K.topTag('geser', 'BERGESER DENGAN UDARA', t, T.bergeser - 0.1, T.panas - 0.06, COL.BLUE);
        K.topTag('panas', 'JADI PANAS! 🔥', t, T.panas, T.s3[0] - 0.06, COL.RED);
        return sp;
      }],
      // s3 (1) — "Batu itu terbakar dan bercahaya, lalu hilang."
      [T.s3[0] - 0.04, tS3b, (t) => {
        const p = rockAt(t);
        const burn = easeOut(inv(T.terbakar - 0.2, T.bercahaya + 0.3, t));
        const size = 1 - easeIn(inv(T.lalu3 - 0.6, T.hilang + 0.1, t));
        const fade = 1 - inv(T.hilang + 0.1, T.hilang + 0.6, t);
        sp.set(t, { pos: p, dir: D3, air: 0.6 * size, heat: size > 0.02 ? 1 : 0, burn: burn * Math.max(size, fade * 0.8), size, starK: 0 });
        const k = easeInOut(inv(T.s3[0], tS3b, t));
        lookCam(p.clone().add(V(lerp(-1.2, -2.4, k), lerp(0.9, 1.6, k), lerp(6.0, 10.5, k))), p.clone().add(V(lerp(-0.6, -1.6, k), 0, 0)), 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('bakar', 'TERBAKAR 🔥', t, T.terbakar - 0.1, T.bercahaya - 0.06, COL.RED);
        K.topTag('cahaya', 'BERCAHAYA ✨', t, T.bercahaya, T.hilang - 0.06, COL.ORANGE);
        K.topTag('hilang', 'LALU HILANG!', t, T.hilang, tS3b - 0.06, COL.PURPLE);
        return sp;
      }],
      // s3 (2) — "Itulah tahi bintang!"
      [tS3b, T.tahu[0] - 0.04, (t) => {
        parkSet(t, { ...lookUp(t, 1), talk: K.talk(t) });
        skyCam(t, tS3b, T.tahu[0]);
        pk.streak(skyPt(-14, 16), skyPt(10, 2), inv(T.itulah - 0.1, T.tahu[0] - 0.2, t), 2.2, 18);
        K.flash(1 - inv(tS3b, tS3b + 0.22, t));
        K.topTag('itu', 'ITULAH TAHI BINTANG! 🌠', t, T.itulah + 0.05, T.tahu[0] - 0.06, COL.PURPLE);
        return pk;
      }],
      // tahu — "Tahu tak? Kebanyakan tahi bintang hanya sebesar butir pasir!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const up = easeOut(inv(T.tahu[0], T.tahu[0] + 0.6, t));
        parkSet(t, { yaw: 0.2, smile: 1, brow: 0.7, talk: K.talk(t), headPitch: 0.1 * up, lookX: -0.25 * up, lookY: -0.15 * up, armR: { reach: K.mix3([-0.55, 0.3, 0.3], [-0.95, 1.35, 0.6], up), pole: [-1, -0.8, -0.2], point: up } });
        pk.setGrain(t, easeOut(inv(T.kebanyakan + 0.2, T.kebanyakan + 0.6, t)));
        const f = pk.tip();
        const k = easeInOut(inv(T.tahu[0] + 0.3, T.butir, t));
        lookCam(f.clone().add(V(lerp(0.55, -0.06, k), lerp(0.3, 0.05, k), lerp(2.6, 0.34, k))), f.clone().add(V(lerp(0.35, 0, k), lerp(0.2, -0.02, k), 0)), 46);
        pk.streak(skyPt(-10, 10), skyPt(8, 4), inv(T.kebanyakan - 0.2, T.hanya + 0.2, t), 1.4, 12);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.kebanyakan - 0.06, COL.ORANGE);
        K.topTag('kebanyakan', 'KEBANYAKAN TAHI BINTANG', t, T.kebanyakan, T.hanya - 0.06, COL.PURPLE);
        K.topTag('pasir', 'HANYA SEBESAR BUTIR PASIR!', t, T.hanya, T.waah - 0.06, COL.BROWN);
        const g = scr(pk.grain.position);
        ring(g, easeOut(inv(T.butir - 0.1, T.butir + 0.3, t)), 100);
        K.tagAt('butir', 'BUTIR PASIR', g.x, g.y - 190, t, T.butir, T.waah - 0.06, COL.BROWN);
        return pk;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'TAHI BINTANG IALAH BATU KECIL\nYANG TERBAKAR DI LANGIT!', 54],
        tip: [T.tip, 'TENGOK LANGIT MALAM 🌙', {}, (t) => {
          const m = pk.mama;
          const k = easeOut(inv(T.tip + 0.3, T.tip + 0.9, t));
          kit.set(t, { ...lookUp(t, k), talk: K.talk(t), yaw: 0.35 });
          m.root.visible = true;
          m.root.position.copy(MAMA_P);
          m.pose({ yaw: -0.3, smile: 1, brow: 0.5, blink: K.blinkAt(t, 4), headPitch: -0.3 * k, lookY: 0.4 * k, armR: { reach: [-0.35, 0.75, 0.45], pole: [-1, -0.6, -0.2] } });
          m.root.updateMatrixWorld(true);
          const mid = A.clone().add(MAMA_P).multiplyScalar(0.5);
          camMove(t, T.tip, T.apa, [mid.x + 0.4, 0.75, mid.z + 4.4], [mid.x - 0.1, 1.75, mid.z - 1.5], [mid.x + 0.3, 0.8, mid.z + 4.0], [mid.x - 0.1, 1.8, mid.z - 1.5], 50);
          pk.streak(skyPt(-12, 17), skyPt(9, 9), inv(T.tip + 1.0, T.tip + 2.2, t), 1.2, 12);
          K.tagAt('tip2', 'BERSAMA KELUARGA ❤️', K.W / 2, 450, t, T.bersama, T.apa - 0.06, COL.PINK, true);
        }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    const A = A_PK;
    const a = pk.aff;
    a.root.position.copy(A);
    a.pose({ yaw: 0.2, smile: 1, wow: 0.6, brow: 0.8, headPitch: -0.35, lookY: 0.5, lookX: 0.15, armL: { reach: [0.85, 1.75, 0.55], pole: [1, -0.3, -0.5], point: 1 } });
    a.root.updateMatrixWorld(true);
    pk.setGrain(0, 0);
    pk.night(3.0);
    pk.mama.root.visible = false;
    K.lookCam(V(A.x + 1.0, 0.45, A.z + 3.6), V(A.x - 0.4, 2.2, A.z - 2.5), 52);
    const cam = K.cam;
    const sp2 = (x, y, D = 60) => {
      const f = V(0, 0, -1).applyQuaternion(cam.quaternion), r = V(1, 0, 0).applyQuaternion(cam.quaternion), u = V(0, 1, 0).applyQuaternion(cam.quaternion);
      return cam.position.clone().addScaledVector(f, D).addScaledVector(r, x).addScaledVector(u, y);
    };
    pk.streak(sp2(-4, 13), sp2(18, 4), 0.72, 2.8, 16);
    return { world: pk, badge: 'EPISOD 144', title: 'APA ITU', title2: 'TAHI BINTANG?', style2: NIGHT, size1: 110, size2: 120, y: 250 };
  },
});
