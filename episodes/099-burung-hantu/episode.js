// THE CURIOUS AFFAN — Episode 099: "Kenapa Burung Hantu Boleh Pusing Kepala Jauh?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildRiver99, buildNeck, buildNight, A_RV, BRANCH } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot, POINT } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const riv = buildRiver99();
const neck = buildNeck();
const night = buildNight();
const OWL = { top: '#f0f0ff', bot: '#7a5cf0' };

// a 3/4 turn arc drawn on the overlay
function arc(g, x, y, r, k, o) {
  if (o <= 0) return;
  g.save();
  g.globalAlpha = o;
  g.strokeStyle = '#ffcf33';
  g.lineWidth = 16;
  g.lineCap = 'round';
  g.beginPath();
  g.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 1.5);
  g.stroke();
  const a = -Math.PI / 2 + k * Math.PI * 1.5;
  g.fillStyle = '#ffcf33';
  g.translate(x + Math.cos(a) * r, y + Math.sin(a) * r);
  g.rotate(a + Math.PI / 2);
  g.beginPath();
  g.moveTo(22, 0);
  g.lineTo(-14, -18);
  g.lineTo(-14, 18);
  g.fill();
  g.restore();
}

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_RV;
    const kit = affanKit(K, riv, A, 0.2);
    const o = {
      num: 99, world: riv, style: OWL, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        riv.setFlies(t, 0, 0.5);
        riv.owl.set(t, { turn: 0.4 * Math.sin(t * 0.7) });
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 1.6, 2.2, A.z + 6.4], [A.x - 0.9, 1.8, A.z - 2], [A.x + 1.2, 2.0, A.z + 5.4], [A.x - 0.9, 1.9, A.z - 2], 52),
    };
    const owlHead = () => riv.owl.head.getWorldPosition(V());
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA BURUNG HANTU\nBOLEH PUSING KEPALA?', 84], jom: T.jom,
      zoom: () => [owlHead().add(V(0.2, 0.1, 1.4)), owlHead()],
    });
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Burung hantu tu pusing kepala sampai ke belakang!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        kit.set(t, { ...POINT, yaw: -0.4, wow: 0.6, brow: 0.8, smile: 0.4, talk: 0 });
        riv.setFlies(t, 0, 0.5);
        riv.owl.set(t, { turn: Math.PI * easeInOut(inv(T.hook[0] + 0.6, T.hook[1] - 0.4, t)) });
        const h = owlHead();
        lookCam(h.clone().add(V(0.9, 0.1, 2.4)), h.clone().add(V(0, -0.15, 0)), 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('belakang', 'PUSING SAMPAI KE BELAKANG!', t, T.hook[0] + 1.2, T.q[0] - 0.06, COL.PURPLE);
        return riv;
      }],
      ...intro.slice(2).map(asShot),
      // "Mata burung hantu besar, tapi tak boleh bergerak ke kiri dan kanan macam mata kita."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        neck.set(t, { show: 0 });
        neck.owl.root.position.set(0, 0, 0);
        neck.owl.root.scale.setScalar(1);
        neck.owl.set(t, {});
        lookCam(V(0, 1.85, 3.4), V(0, 1.75, 0), 46);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('besar', 'MATA BESAR', t, T.s1[0] + 0.3, T.tapi - 0.06, COL.GOLD);
        K.topTag('tak', 'TAK BOLEH GERAK KIRI-KANAN', t, T.tapi, T.s2[0] - 0.06, COL.RED);
        return neck;
      }],
      // "Jadi ia pusing kepala untuk melihat. Lehernya ada empat belas tulang, dua kali ganda tulang leher kita!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        neck.owl.root.position.set(-1.6, 5.6, 0);
        neck.owl.root.scale.setScalar(0.55);
        neck.set(t, { show: easeOut(inv(T.leher - 0.3, T.leher + 1.6, t)), twist: t < T.leher ? 0.5 * Math.sin((t - T.s2[0]) * 2) : 0 });
        lookCam(V(0, 4.0, 11.5), V(0, 3.6, 0), 48);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('pusing', 'PUSING KEPALA UNTUK MELIHAT', t, T.s2[0] + 0.2, T.leher - 0.06, COL.PURPLE);
        K.pinTag('14', '14 TULANG', scr(V(-1.6, 6.6, 0.5)), t, T.empat - 0.1, T.s3[0] - 0.06, { bg: COL.PURPLE }, -20);
        K.pinTag('7', 'KITA: 7', scr(V(1.6, 6.6, 0.5)), t, T.ganda - 0.1, T.s3[0] - 0.06, { bg: COL.ORANGE }, -20);
        return neck;
      }],
      // "Burung hantu boleh pusing kepala sampai tiga perempat bulatan, tanpa rasa sakit!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        const k = easeInOut(inv(T.s3[0] + 0.8, T.tiga + 1.4, t));
        neck.set(t, { show: 0 });
        neck.owl.root.position.set(0, 0, 0);
        neck.owl.root.scale.setScalar(1);
        neck.owl.set(t, { turn: k * Math.PI * 1.5 });
        lookCam(V(0, 3.4, 3.8), V(0, 1.6, 0), 50);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        arc(K.ov.g, K.W / 2, 760, 330, k, 1);
        K.topTag('34', '3/4 BULATAN!', t, T.tiga, T.tahu[0] - 0.06, COL.GOLD);
        K.bubble('sakit', 'TAK SAKIT!', t, T.sakit, T.tahu[0] - 0.06, 1250, 130, OWL);
        return neck;
      }],
      // "Tahu tak? Burung hantu terbang tanpa bunyi, sebab bulu sayapnya lembut macam baldu!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const u = inv(T.tahu[0], T.waah, t);
        night.owl.root.position.set(lerp(-6, 6, u), 4.4 + 0.5 * Math.sin(u * 6), -6);
        night.owl.root.rotation.set(0.2, Math.PI / 2, 0);
        night.owl.root.scale.setScalar(1.7);
        night.owl.set(t, { flap: 1, spread: 1 });
        lookCam(V(0, 3.2, 8), V(0, 4.4, -6), 50);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tahu[0] + 1.0, COL.ORANGE);
        K.topTag('senyap', 'TERBANG TANPA BUNYI... SHHH!', t, T.tahu[0] + 1.0, T.waah - 0.06, COL.PURPLE);
        K.bubble('baldu', 'BULU LEMBUT\nMACAM BALDU!', t, T.baldu - 1.0, T.waah - 0.06, 1250, 110, OWL);
        return night;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'LEHER BURUNG HANTU\nSANGAT LENTUR!', 86],
        tip: [T.tip, 'JANGAN GANGGU BURUNG HANTU TIDUR!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    neck.set(0, { show: 0 });
    neck.owl.root.position.set(0, 0, 0);
    neck.owl.root.scale.setScalar(1);
    neck.owl.set(0, { turn: 2.4 });
    K.lookCam(V(0, 2.6, 5.2), V(0, 1.6, 0), 48);
    return { world: neck, badge: 'EPISOD 99', title: 'KENAPA BURUNG HANTU', title2: 'PUSING KEPALA JAUH?', style2: OWL, size1: 84, size2: 84, y: 250 };
  },
});
