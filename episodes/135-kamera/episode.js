// THE CURIOUS AFFAN — Episode 135: "Macam Mana Kamera Ambil Gambar?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark135, buildLab135, A_PK, TRI, CAM_H, MAMA_P, AXY, LX, SX, OBJX, EYE, PIX } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const pk = buildPark135();
const lab = buildLab135();
const CAMS = { top: '#eaf6ff', bot: '#2f6fff' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove, keys, lerp, POSES } = K;
    const A = A_PK;
    const kit = affanKit(K, pk, A, 0.2);
    const toCam = Math.atan2(TRI.x - A.x, TRI.z - A.z);
    // direction from Affan to the tripod camera (its back screen faces away from him)
    const dIn = V(TRI.x - A.x, 0, TRI.z - A.z).normalize();
    const parkSet = (t, p = {}) => {
      kit.set(t, p);
      pk.cam.set({ photo: t > T.gambar0 ? 1 : 0 });
      pk.mama.root.visible = false;
      pk.hcam.root.visible = false;
      pk.tri.visible = true;
      pk.cam.root.visible = true;
    };
    // over-the-camera views of its back screen
    const screenCam = (t, a, b, k0 = 0) => {
      const S = pk.cam.screen();
      const p0 = S.clone().addScaledVector(dIn, 1.3).add(V(0.15, 0.32, 0)), l0 = S.clone().addScaledVector(dIn, -1.0).add(V(0, 0.02, 0));
      const p1 = S.clone().addScaledVector(dIn, 0.92).add(V(0.02, 0.12, 0)), l1 = S.clone().add(V(0, -0.07, 0));
      const k = k0 + (1 - k0) * easeInOut(inv(a, b, t));
      lookCam(p0.lerp(p1, k), l0.lerp(l1, k), 42);
    };
    const o = {
      num: 135, world: pk, style: CAMS, head: kit.head, close: kit.close,
      set: (t, p = {}) => parkSet(t, p),
      wide: (t, a, b) => camMove(t, a, b, [A.x - 0.3, 1.9, A.z + 5.8], [A.x - 0.2, 1.3, A.z], [A.x - 0.1, 1.8, A.z + 4.9], [A.x - 0.1, 1.3, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'MACAM MANA KAMERA\nAMBIL GAMBAR?', 88], jom: T.jom,
      zoom: () => { const S = pk.cam.screen(); return [S.clone().addScaledVector(dIn, 0.22), S]; },
    });
    const pose0 = (t) => ({ ...POSES.thumbsUpR, yaw: toCam, smile: 1, brow: 0.6 });
    // a magnifier ring drawn round one dot of the sensor
    const ring = (p, k, rad = 60) => {
      if (k <= 0) return;
      const s = scr(p), g = K.ov.g;
      g.save();
      g.globalAlpha = k;
      g.strokeStyle = '#ffd23a';
      g.lineWidth = 10;
      g.shadowColor = '#ffd23a';
      g.shadowBlur = 24;
      g.beginPath();
      g.arc(s.x, s.y, rad * (1.4 - 0.4 * k), 0, Math.PI * 2);
      g.stroke();
      g.restore();
    };
    const tipCam = (t) => {
      const raise = easeInOut(inv(T.tip + 1.6, T.tip + 2.0, t));
      const hold = (sd) => ({ reach: [sd * lerp(0.15, 0.13, raise), lerp(0.7, 1.08, raise), lerp(0.42, 0.5, raise)], pole: [sd, -1, -0.3] });
      kit.set(t, { yaw: 1.0, smile: 1, brow: 0.5, headPitch: -0.05, talk: K.talk(t), armL: hold(1), armR: hold(-1) });
      const a = pk.aff;
      const hl = a.parts.arms.L.hand.getWorldPosition(V()), hr = a.parts.arms.R.hand.getWorldPosition(V());
      const fwd = V(Math.sin(1.0), 0, Math.cos(1.0));
      pk.hcam.root.visible = true;
      pk.hcam.root.position.copy(hl.add(hr).multiplyScalar(0.5)).addScaledVector(fwd, 0.07).add(V(0, 0.03, 0));
      const nod = keys(t, [[T.tip + 0.9, 0], [T.tip + 1.05, 1], [T.tip + 1.2, 0], [T.tip + 1.35, 1], [T.tip + 1.5, 0]]);
      const m = pk.mama;
      m.root.visible = true;
      m.root.position.copy(MAMA_P);
      m.pose({ yaw: -1.0, smile: 1, brow: 0.5, headPitch: 0.16 * nod, blink: K.blinkAt(t, 4) });
      m.root.updateMatrixWorld(true);
      pk.hcam.root.lookAt(m.parts.head.getWorldPosition(V()));
      pk.hcam.set({ flash: keys(t, [[T.tip + 2.15, 0], [T.tip + 2.2, 1], [T.tip + 2.45, 0]]) });
      pk.tri.visible = false;
      pk.cam.root.visible = false;
      camMove(t, T.tip, T.apa, [A.x + 0.7, 1.8, A.z + 6.4], [A.x + 0.7, 1.22, A.z], [A.x + 0.7, 1.76, A.z + 5.9], [A.x + 0.7, 1.22, A.z], 46);
      K.flash(0.5 * keys(t, [[T.tip + 2.15, 0], [T.tip + 2.2, 1], [T.tip + 2.4, 0]]));
      K.bubble('boleh', 'BOLEH, MAMA? 📸', t, T.tip + 0.1, T.tip + 1.0, 1240, 84, CAMS);
      K.bubble('boleh2', 'BOLEH! 😊', t, T.tip + 1.05, T.tip + 2.1, 1240, 96, { top: '#fff0f6', bot: '#ff7aa8' });
    };
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Klik!": the camera on the tripod flashes
      [T.hook[0] - 0.04, T.gambar0 - 0.04, (t) => {
        parkSet(t, { ...pose0(t), talk: 0 });
        pk.cam.set({ flash: keys(t, [[T.klik + 0.02, 0], [T.klik + 0.07, 1], [T.klik + 0.45, 0]]), timer: 1 });
        const perp = V(dIn.z, 0, -dIn.x), lensP = V(TRI.x, CAM_H - 0.05, TRI.z);
        const hp = A.clone().addScaledVector(perp, 1.05).addScaledVector(dIn, -0.35).add(V(0, 1.42, 0));
        camMove(t, T.hook[0], T.gambar0, hp.toArray(), lensP.toArray(), hp.clone().addScaledVector(dIn, 0.25).toArray(), lensP.toArray(), 44);
        K.flash(0.85 * keys(t, [[T.klik + 0.02, 0], [T.klik + 0.08, 1], [T.klik + 0.4, 0]]));
        K.topTag('klik', 'KLIK! 📸', t, T.klik + 0.05, T.gambar0 - 0.06, COL.ORANGE);
        return pk;
      }],
      // "Gambar Affan masuk dalam kamera!" — the photo pops up on the back screen
      [T.gambar0 - 0.04, T.q[0] - 0.04, (t) => {
        parkSet(t, { ...pose0(t), talk: 0 });
        pk.cam.set({ photo: K.backOut(inv(T.gambar0, T.gambar0 + 0.45, t)) });
        screenCam(t, T.gambar0, T.q[0]);
        K.topTag('gambar', 'GAMBAR AFFAN! 🖼️', t, T.gambar0 + 0.3, T.q[0] - 0.06, COL.BLUE);
        return pk;
      }],
      ...intro.slice(2).map(asShot),
      // "Cahaya dari objek masuk melalui kanta kamera."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        lab.set(t, { ray1: easeInOut(inv(T.cahaya, T.kanta + 0.2, t)) });
        camMove(t, T.s1[0], T.s2[0] - 0.3, [OBJX + 0.7, 1.25, 4.6], [OBJX + 0.55, 0.9, 0], [-0.9, 1.2, 9.7], [-0.9, 0.9, 0], 48);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('cahaya', 'CAHAYA ✨', t, T.cahaya, T.masuk - 0.06, COL.GOLD);
        K.pinTag('objek', 'OBJEK', scr(V(OBJX - 0.1, 2.35, 0)), t, T.objek, T.s2[0] - 0.06, { bg: COL.PINK }, 0);
        K.topTag('masuk', 'CAHAYA MASUK MELALUI KANTA', t, T.masuk, T.s2[0] - 0.06, COL.BLUE);
        K.pinTag('kanta', 'KANTA 🔍', scr(V(LX - 0.2, AXY + 0.75, 0)), t, T.kanta, T.s2[0] - 0.06, { bg: COL.TEAL }, 0);
        return lab;
      }],
      // "Kanta membengkokkan cahaya, supaya gambar jatuh tepat di atas sensor."
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        lab.set(t, { ray1: 1, ray2: easeInOut(inv(T.bengkok - 0.1, T.supaya, t)), img: easeOut(inv(T.jatuh - 0.2, T.jatuh + 0.4, t)) });
        const k = easeInOut(inv(T.supaya - 0.2, T.jatuh + 0.5, t));
        const p0 = V(0.4, 1.1, 5.4), l0 = V(0.4, 0.8, 0);
        const p1 = V(-0.55, 1.2, 2.5), l1 = V(SX - 0.1, AXY - 0.05, 0);
        lookCam(p0.lerp(p1, k), l0.lerp(l1, k), 46);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('bengkok', 'KANTA MEMBENGKOKKAN CAHAYA', t, T.bengkok, T.supaya - 0.06, COL.TEAL);
        K.topTag('tepat', 'TEPAT DI ATAS SENSOR! 🎯', t, T.jatuh, T.s3[0] - 0.06, COL.PURPLE);
        K.pinTag('sensor', 'SENSOR', scr(V(SX + 0.05, AXY - 0.5, 0.3)), t, T.sensor, T.s3[0] - 0.06, { bg: COL.PURPLE }, 0);
        return lab;
      }],
      // "Sensor ada jutaan titik kecil, yang merekod warna dan cahaya."
      [T.s3[0] - 0.04, T.jadilah - 0.04, (t) => {
        lab.set(t, { mode: 'pix' });
        lab.pixSet(t, { on: [T.jutaan - 0.3, T.titik + 0.7], light: [T.merekod - 0.1, T.merekod + 0.9], fill: [T.warna - 0.1, T.jadilah - 0.5] });
        const k = easeInOut(inv(T.titik + 0.4, T.warna + 1.2, t));
        const face = PIX.clone().add(V(0.05, -0.25, 0));
        const p0 = face.clone().add(V(0.25, 0.12, 1.25)), p1 = PIX.clone().add(V(0, -0.55, 10.0));
        lookCam(p0.lerp(p1, k), face.lerp(PIX.clone().add(V(0, -0.55, 0)), k), 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('sensor3', 'SENSOR 🔲', t, T.sensor3, T.jutaan - 0.06, COL.PURPLE);
        K.topTag('jutaan', 'JUTAAN TITIK KECIL ✨', t, T.jutaan, T.merekod - 0.06, COL.BLUE);
        ring(lab.cellAt(22, 16), easeOut(inv(T.titik, T.titik + 0.3, t)) * (1 - inv(T.titik + 0.9, T.titik + 1.2, t)));
        K.topTag('rekod', 'MEREKOD WARNA & CAHAYA 🌈', t, T.merekod, T.jadilah - 0.06, COL.ORANGE);
        return lab;
      }],
      // "Jadilah gambar!" — back to the camera screen
      [T.jadilah - 0.04, T.tahu[0] - 0.04, (t) => {
        parkSet(t, { ...pose0(t), talk: 0 });
        screenCam(t, T.jadilah, T.tahu[0], 0.75);
        K.flash(1 - inv(T.jadilah - 0.04, T.jadilah + 0.22, t));
        K.topTag('jadi', 'JADILAH GAMBAR! 📸', t, T.jadilah, T.tahu[0] - 0.06, COL.GREEN);
        return pk;
      }],
      // "Tahu tak? Mata kita pun macam kamera, ada kanta dan retina!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        lab.set(t, { mode: 'tahu', tahu: easeInOut(inv(T.tahu[0] + 0.2, T.kamera4, t)) });
        camMove(t, T.tahu[0], T.waah, [0.4, 1.75, 8.0], [0.4, 1.68, 0], [0.4, 1.72, 7.4], [0.4, 1.66, 0], 46);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.mata - 0.06, COL.ORANGE);
        K.topTag('mata', 'MATA MACAM KAMERA! 👁️', t, T.mata, T.waah - 0.06, COL.BLUE);
        const el = lab.eye.lens(), re = lab.eye.retina();
        K.pinTag('kantaE', 'KANTA', scr(el.clone().add(V(0, 0.42, 0))), t, T.kanta4, T.waah - 0.06, { bg: COL.TEAL }, 0);
        K.pinTag('kantaC', 'KANTA', scr(V(LX, AXY + 0.62, 0)), t, T.kanta4, T.waah - 0.06, { bg: COL.TEAL }, 0);
        K.pinTag('retina', 'RETINA', scr(re.clone().add(V(0.05, 0.62, 0))), t, T.retina, T.waah - 0.06, { bg: COL.RED }, 0);
        K.pinTag('sensorC', 'SENSOR', scr(V(SX + 0.1, AXY + 0.85, 0)), t, T.retina, T.waah - 0.06, { bg: COL.RED }, 0);
        return lab;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'KAMERA MENANGKAP\nCAHAYA! 📷', 92],
        tip: [T.tip, 'MINTA IZIN DULU, YA! 📸', {}, tipCam],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    const t = 4.6;
    const kit = affanKit(K, pk, A_PK, 0.2);
    const hold = (sd) => ({ reach: [sd * 0.14, 0.82, 0.5], pole: [sd, -1, -0.3] });
    kit.set(t, { yaw: 0.12, smile: 1, brow: 0.7, talk: 0, blink: 0, armL: hold(1), armR: hold(-1) });
    pk.tri.visible = false;
    pk.cam.root.visible = false;
    const a = pk.aff;
    const hl = a.parts.arms.L.hand.getWorldPosition(V()), hr = a.parts.arms.R.hand.getWorldPosition(V());
    const h = kit.head();
    const eye = h.clone().add(V(0.25, -0.15, 2.6));
    pk.hcam.root.visible = true;
    pk.hcam.root.position.copy(hl.add(hr).multiplyScalar(0.5)).add(V(Math.sin(0.12) * 0.07, 0.03, Math.cos(0.12) * 0.07));
    pk.hcam.root.lookAt(eye);
    pk.hcam.set({ flash: 0.45 });
    K.lookCam(eye, h.clone().add(V(0, -0.22, 0)), 46);
    return { world: pk, badge: 'EPISOD 135', title: 'MACAM MANA KAMERA', title2: 'AMBIL GAMBAR?', style2: CAMS, size1: 88, size2: 104, y: 250 };
  },
});
