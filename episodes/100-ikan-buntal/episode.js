// THE CURIOUS AFFAN — Episode 100: "Kenapa Ikan Buntal Boleh Kembung?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildRoom100, buildReef, A_LR, TANK_AT } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot, POINT } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const room = buildRoom100();
const reef = buildReef();
const SEA = { top: '#e8fbff', bot: '#2a9ae0' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_LR;
    const kit = affanKit(K, room, A, -0.3);
    const tankLife = (t, puff = 0) => {
      const p = room.puffer;
      p.root.position.set(0.35 * Math.sin(t * 0.6), 0.62 + 0.06 * Math.sin(t * 1.3), 0.05);
      p.root.rotation.y = -0.5 + 0.3 * Math.sin(t * 0.6);
      p.set(t, { puff });
      room.bubbles.forEach((b, i) => {
        const u = (t * 0.35 + i / room.bubbles.length) % 1;
        b.position.set(0.75 + 0.04 * Math.sin(i * 3 + t * 4), 0.15 + u * 1.0, 0.2);
      });
    };
    const o = {
      num: 100, world: room, style: SEA, head: kit.head, d: 3.6,
      close: kit.close,
      set: (t, p = {}) => {
        tankLife(t, 0);
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 1.4, 2.8, A.z + 6.8], [A.x - 1.0, 1.6, A.z - 1.0], [A.x + 1.0, 2.6, A.z + 5.8], [A.x - 0.9, 1.6, A.z - 1.0], 50),
    };
    const pufWorld = () => room.puffer.root.getWorldPosition(V());
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA IKAN BUNTAL\nBOLEH KEMBUNG?', 88], jom: T.jom,
      zoom: () => [TANK_AT.clone().add(V(0, 0.65, 1.2)), TANK_AT.clone().add(V(0, 0.6, 0))],
    });
    const pf = reef.puffer;
    const mouthW = () => pf.body.localToWorld(V(0.64, -0.05, 0));
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Ikan buntal tu tiba-tiba jadi bulat macam bola!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        kit.set(t, { ...POINT, yaw: -0.9, wow: 0.7, brow: 0.8, smile: 0.4, talk: 0 });
        tankLife(t, easeOut(inv(T.hook[0] + 0.9, T.hook[0] + 1.8, t)));
        const pw = pufWorld();
        lookCam(V(-0.3, 1.75, 1.9), pw.clone().add(V(0.15, 0, 0)), 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.pinTag('bola', 'JADI BULAT MACAM BOLA!', scr(pw.clone().add(V(0, 0.55, 0))), t, T.hook[0] + 1.4, T.q[0] - 0.06, { bg: COL.ORANGE }, -30);
        return room;
      }],
      ...intro.slice(2).map(asShot),
      // "Bila ikan buntal rasa takut, ia cepat-cepat telan banyak air."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        pf.root.position.set(0, 0.6, 0);
        pf.root.rotation.y = -0.35;
        const p = 0.45 * easeOut(inv(T.telan, T.s2[0] + 0.3, t));
        pf.set(t, { puff: p });
        reef.big.root.position.set(lerp(-9, -4.4, easeOut(inv(T.s1[0], T.telan, t))), 0.9, -2.5);
        reef.big.root.rotation.y = 0.25;
        reef.big.set(t, 1);
        reef.big.mouthOpen(0.6);
        reef.setDrops(t, t > T.telan - 0.2 ? 1 : 0, mouthW());
        lookCam(V(-0.8, 1.4, 7.2), V(-0.6, 0.6, 0), 50);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('takut', 'TAKUT!', t, T.s1[0] + 0.4, T.telan - 0.06, COL.RED);
        K.topTag('air', 'TELAN BANYAK AIR!', t, T.telan, T.s2[0] - 0.06, COL.BLUE);
        return reef;
      }],
      // "Perutnya boleh mengembang sangat besar, jadi badannya bulat dan susah ditelan pemangsa!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        pf.root.position.set(0.8, 0.8, 0);
        pf.root.rotation.y = -0.35;
        pf.set(t, { puff: lerp(0.45, 1, easeInOut(inv(T.s2[0], T.badan + 0.4, t))) });
        reef.setDrops(t, t < T.badan ? 1 : 0, mouthW());
        const back = easeInOut(inv(T.susah + 0.6, T.s3[0], t));
        reef.big.root.position.set(lerp(-6, -2.6, easeOut(inv(T.s2[0], T.badan, t))) - 3 * back, 0.9 + 0.4 * back, -1.0);
        reef.big.root.rotation.y = 0.1 + Math.PI * back;
        reef.big.set(t, 1);
        reef.big.mouthOpen(1 - back);
        lookCam(V(0, 1.6, 10), V(0, 0.7, 0), 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('kembang', 'PERUT MENGEMBANG!', t, T.s2[0] + 0.2, T.susah - 0.06, COL.GOLD);
        K.bubble('susah', 'BESAR SANGAT...\nTAK MUAT!', t, T.susah, T.s3[0] - 0.06, 1300, 110, SEA);
        return reef;
      }],
      // "Ada ikan buntal yang badannya penuh duri tajam bila kembung!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        reef.big.root.position.set(-30, 0, 0);
        reef.setDrops(t, 0, V());
        pf.root.position.set(0, 0.8, 0);
        pf.root.rotation.y = -0.6 + 0.3 * Math.sin(t * 0.8);
        pf.set(t, { puff: 1, spike: easeOut(inv(T.duri - 0.6, T.duri + 0.4, t)) });
        lookCam(V(0.3, 1.5, 7.4), V(0, 0.8, 0), 48);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('duri', 'PENUH DURI TAJAM!', t, T.duri - 0.3, T.tahu[0] - 0.06, COL.RED);
        return reef;
      }],
      // "Tahu tak? Ikan buntal ada racun yang sangat kuat, jadi jangan sentuh atau makan ikan buntal sembarangan!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        reef.big.root.position.set(-30, 0, 0);
        reef.setDrops(t, 0, V());
        pf.root.position.set(lerp(-0.6, 0.6, inv(T.tahu[0], T.waah, t)), 0.7 + 0.15 * Math.sin(t * 1.4), 0);
        pf.root.rotation.y = -0.5;
        pf.set(t, { puff: 0 });
        lookCam(V(0, 1.2, 5.6), V(0, 0.55, 0), 48);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tahu[0] + 1.0, COL.ORANGE);
        K.topTag('racun', 'ADA RACUN KUAT! ☠️', t, T.racun - 0.2, T.waah - 0.06, COL.PURPLE);
        K.bubble('jangan', 'JANGAN SENTUH\nATAU MAKAN!', t, T.jangan, T.waah - 0.06, 1300, 110, { top: '#ffffff', bot: '#ff4a4a' });
        return reef;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'IKAN BUNTAL KEMBUNG\nUNTUK SELAMATKAN DIRI!', 82],
        tip: [T.tip, 'TENGOK HAIWAN LAUT DARI JAUH!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    reef.big.root.position.set(-30, 0, 0);
    reef.setDrops(0, 0, V());
    reef.puffer.root.position.set(0, 0.6, 0);
    reef.puffer.root.rotation.y = -0.5;
    reef.puffer.set(0.4, { puff: 1, spike: 1 });
    K.lookCam(V(0.2, 1.6, 10.5), V(0, 1.2, 0), 48);
    return { world: reef, badge: 'EPISOD 100', title: 'KENAPA IKAN BUNTAL', title2: 'BOLEH KEMBUNG?', style2: SEA, size1: 84, size2: 100, y: 250 };
  },
});
