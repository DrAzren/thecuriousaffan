// THE CURIOUS AFFAN — Episode 095: "Macam Mana Luka Boleh Sembuh Sendiri?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark95, buildSkin, A_PK } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const park = buildPark95();
const skin = buildSkin();
const HEAL = { top: '#fff0f2', bot: '#ff6b6b' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, easeOut, easeInOut, scr, sm, lookCam, camMove } = K;
    const A = A_PK;
    const kit = affanKit(K, park, A);
    const o = {
      num: 95, world: park, style: HEAL, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        kit.set(t, p);
        const plaster = t >= T.tip - 0.04;
        park.scrape.visible = !plaster;
        park.plaster.visible = plaster;
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 0.6, 2.2, A.z + 6.2], [A.x - 0.6, 1.0, A.z], [A.x + 0.4, 2.0, A.z + 5.2], [A.x - 0.6, 0.9, A.z], 50),
    };
    const knee = () => park.aff.parts.legs.R.knee.getWorldPosition(V());
    const skinCam = (k = 0) => lookCam(V(0.3, 3.9 - 0.3 * k, 7.8 - 1.2 * k), V(0, 2.4, 0), 46);
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'MACAM MANA LUKA\nBOLEH SEMBUH?', 96], jom: T.jom,
      zoom: () => [knee().add(V(0.15, 0.2, 0.6)), knee()],
    });
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Lutut Affan luka sebab jatuh basikal!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        o.set(t, { smile: 0.2, brow: 0.8, wow: 0.3, talk: 0, armR: { reach: [-0.35, 0.25, 0.55], pole: [-1, -0.2, -0.5], point: 1 } });
        const kn = knee();
        const k = easeInOut(inv(T.hook[0], T.hook[1], t));
        lookCam(kn.clone().add(V(lerp(1.6, 0.5, k), lerp(1.0, 0.3, k), lerp(2.6, 1.3, k))), kn.clone().add(V(-0.2, lerp(0.2, 0, k), 0)), 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.pinTag('luka', 'LUTUT LUKA!', scr(kn.clone().add(V(0, 0.25, 0.1))), t, T.hook[0] + 0.4, T.q[0] - 0.06, { bg: COL.RED }, -40);
        return park;
      }],
      ...intro.slice(2).map(asShot),
      // "Bila kulit luka, darah keluar, lepas tu cepat-cepat jadi beku untuk tutup luka."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        skin.set(t, { blood: easeOut(inv(T.s1[0] + 0.6, T.s1[0] + 2.0, t)), clot: easeInOut(inv(T.beku - 0.3, T.beku + 1.0, t)) });
        skinCam(easeOut(inv(T.s1[0], T.s2[0], t)));
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('darah', 'DARAH KELUAR', t, T.s1[0] + 0.6, T.beku - 0.1, COL.RED);
        K.topTag('beku', 'JADI BEKU, TUTUP LUKA', t, T.beku, T.s2[0] - 0.06, COL.ORANGE);
        return skin;
      }],
      // "Darah beku tu kering jadi kudis, macam plaster semula jadi. Di bawahnya, kulit baru tumbuh sedikit demi sedikit!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        skin.set(t, { blood: 1, clot: 1, scab: easeOut(inv(T.s2[0] + 0.4, T.s2[0] + 1.8, t)), grow: easeInOut(inv(T.grow - 0.2, T.s2[1], t)) });
        skinCam(1);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.pinTag('kudis', 'KUDIS = PLASTER SEMULA JADI', scr(V(0, 3.6, 1.5)), t, T.s2[0] + 0.8, T.s3[0] - 0.06, { bg: COL.BROWN }, -40);
        K.pinTag('baru', 'KULIT BARU', scr(V(1.2, 2.4, 1.7)), t, T.grow, T.s3[0] - 0.06, { bg: COL.PINK }, 40);
        return skin;
      }],
      // "Sel darah putih pula datang lawan kuman yang cuba masuk ke dalam luka!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        skin.set(t, { blood: 1, clot: 1, scab: 1, grow: 1, germ: easeOut(inv(T.s3[0], T.s3[0] + 1.6, t)), fight: easeInOut(inv(T.s3[0] + 1.2, T.tahu[0] - 0.3, t)) });
        lookCam(V(0.2, 4.0, 7.2), V(0, 2.8, 0), 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('putih', 'SEL DARAH PUTIH LAWAN KUMAN!', t, T.s3[0] + 0.1, T.tahu[0] - 0.06, COL.BLUE);
        return skin;
      }],
      // "Tahu tak? Kalau kita kopek kudis, luka jadi lambat sembuh!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const pk = easeOut(inv(T.kopek, T.kopek + 1.2, t));
        skin.set(t, { blood: 1, clot: 1, scab: 1, grow: lerp(1, 0.35, pk), peel: pk });
        lookCam(V(0.3, 4.2, 8.0), V(0, 2.9, 0), 46);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.kopek - 0.1, COL.ORANGE);
        K.topTag('kopek', 'JANGAN KOPEK KUDIS!', t, T.kopek, T.waah - 0.06, COL.RED);
        K.bubble('lambat', 'LAMBAT\nSEMBUH!', t, T.lambat, T.waah - 0.06, 1250, 120, HEAL);
        return skin;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'BADAN KITA PANDAI\nBAIKI DIRI SENDIRI!', 88],
        tip: [T.tip, 'CUCI LUKA & TAMPAL PLASTER!', {}, (t) => {
          o.set(t, { smile: 1, brow: 0.3, ...{ armR: { reach: [-0.35, 0.25, 0.55], pole: [-1, -0.2, -0.5], point: 1 } } });
          const kn = knee();
          lookCam(kn.clone().add(V(0.6, 0.5, 1.6)), kn.clone().add(V(-0.1, 0.25, 0)), 46);
        }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    skin.set(0, { blood: 1, clot: 1, scab: 1, grow: 0.6, germ: 1, fight: 0.4 });
    K.lookCam(V(0.3, 4.6, 8.4), V(0, 2.6, 0), 48);
    return { world: skin, badge: 'EPISOD 95', title: 'MACAM MANA LUKA', title2: 'BOLEH SEMBUH?', style2: HEAL, size1: 96, size2: 110, y: 250 };
  },
});
