// THE CURIOUS AFFAN — Episode 101: "Kenapa Katak Berbunyi Bila Hujan?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark101, buildPuddle, A_PK, PUD } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot, POINT } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const park = buildPark101();
const pd = buildPuddle();
const FROG = { top: '#f0ffe0', bot: '#3fae4a' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_PK;
    const kit = affanKit(K, park, A, 0.15);
    const parkLife = (t, loud = 0.5) => {
      park.setRain(t, 0.25);
      park.frogs.forEach((f, i) => f.set(t, { croak: loud * Math.max(0, Math.sin(t * 2.2 + i * 2.1)) }));
    };
    const o = {
      num: 101, world: park, style: FROG, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        parkLife(t, 0.4);
        park.rings(t, 0, V());
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x - 0.6, 2.6, A.z + 7.2], [A.x - 0.9, 1.2, A.z], [A.x - 0.5, 2.4, A.z + 6.2], [A.x - 0.9, 1.3, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA KATAK BERBUNYI\nBILA HUJAN?', 84], jom: T.jom,
      zoom: () => [PUD.clone().add(V(0, 1.2, 2.6)), PUD.clone().add(V(0, 0.2, 0))],
    });
    const sacAt = (f) => f.sac.getWorldPosition(V());
    const pose = (f, x, z, yaw, s = 1, y = 0.02) => {
      f.root.position.set(x, y, z);
      f.root.rotation.y = yaw;
      f.root.scale.setScalar(s);
    };
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Lepas hujan, bunyi katak riuh satu kampung!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        kit.set(t, { ...POINT, yaw: -0.5, wow: 0.4, brow: 0.8, smile: 0.8, talk: 0 });
        parkLife(t, 1);
        const f0 = park.frogs[0];
        park.rings(t, 1, sacAt(f0), f0.root.rotation.y, 0.35);
        camMove(t, T.hook[0], T.q[0], [A.x - 0.4, 1.7, A.z + 4.6], [A.x - 1.3, 0.7, A.z + 0.3], [A.x - 0.9, 1.3, A.z + 3.6], [PUD.x, 0.3, PUD.z], 48);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.pinTag('krok', 'KROK! KROK!', scr(PUD.clone().add(V(-0.5, 0.8, 0))), t, T.hook[0] + 0.5, T.q[0] - 0.06, { bg: COL.GREEN }, -20);
        K.pinTag('krok2', 'KRUK! KRUK!', scr(PUD.clone().add(V(0.7, 0.7, 0.4))), t, T.hook[0] + 1.3, T.q[0] - 0.06, { bg: COL.ORANGE }, 20);
        return park;
      }],
      ...intro.slice(2).map(asShot),
      // "Katak jantan berbunyi untuk panggil katak betina."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        pd.setRain(t, 0, 1);
        pd.setEggs(0);
        pd.setDrops(t, 0, V());
        pose(pd.male, -0.9, 0.3, -0.5);
        pd.male.set(t, { croak: Math.max(0, Math.sin(t * 2.4)) * 0.8 + 0.2 });
        pd.rings(t, 1, sacAt(pd.male), -0.5, 0.6);
        const u = inv(T.s1[0] + 0.3, T.betina + 0.6, t);
        const hop = Math.abs(Math.sin(u * Math.PI * 3));
        pose(pd.female, lerp(3.6, 1.0, u), 0.4, Math.PI + 0.4, 1.1, 0.02 + 0.5 * hop * (u < 1 ? 1 : 0));
        pd.female.set(t, { hop: u < 1 ? hop : 0 });
        lookCam(V(0.1, 1.7, 6.8), V(0.1, 0.6, 0), 50);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.pinTag('jantan', 'JANTAN', scr(V(-0.9, 1.5, 0.3)), t, T.s1[0] + 0.3, T.s2[0] - 0.06, { bg: COL.BLUE }, -20);
        K.pinTag('betina', 'BETINA', scr(V(pd.female.root.position.x, 1.6, 0.4)), t, T.betina - 0.1, T.s2[0] - 0.06, { bg: COL.PINK ?? COL.RED }, -20);
        return pd;
      }],
      // "Bila hujan, banyak lopak air terbentuk. Katak bertelur dalam air, jadi hujan ialah masa yang paling sesuai!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        pd.setRain(t, 1 - 0.7 * inv(T.bertelur, T.bertelur + 1, t), lerp(0.45, 1.0, easeOut(inv(T.s2[0], T.bertelur, t))));
        pd.setEggs(easeOut(inv(T.bertelur, T.bertelur + 1.6, t)));
        pd.setDrops(t, 0, V());
        pose(pd.male, -1.0, 0.1, -0.3, 0.9);
        pd.male.set(t, {});
        pd.rings(t, 0, V());
        pose(pd.female, 0.3, 0.3, -0.6, 1.0);
        pd.female.set(t, {});
        lookCam(V(0.3, 4.0, 6.6), V(0.3, 0, 0), 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('lopak', 'BANYAK LOPAK AIR!', t, T.lopak - 0.1, T.bertelur - 0.06, COL.BLUE);
        K.pinTag('telur', 'TELUR KATAK', scr(V(1.2, 0.5, 0.5)), t, T.bertelur + 0.4, T.s3[0] - 0.06, { bg: COL.GREEN }, 20);
        K.bubble('sesuai', 'MASA PALING\nSESUAI!', t, T.s3[0] - 2.2, T.s3[0] - 0.06, 1250, 120, FROG);
        return pd;
      }],
      // "Katak kembungkan kantung suara di lehernya macam belon, supaya bunyinya kuat!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        pd.setRain(t, 0, 1);
        pd.setEggs(1);
        pd.setDrops(t, 0, V());
        pose(pd.male, 0, 0.6, -0.9);
        pose(pd.female, -30, 0, 0);
        const c = easeOut(inv(T.s3[0] + 0.3, T.belon, t));
        pd.male.set(t, { croak: c });
        pd.rings(t, t > T.kuat - 0.3 ? 1 : 0, sacAt(pd.male), -0.9, 0.5);
        lookCam(V(1.6, 1.0, 3.6), V(0.35, 0.5, 0.6), 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.pinTag('kantung', 'KANTUNG SUARA', scr(sacAt(pd.male).add(V(0.1, -0.35, 0))), t, T.s3[0] + 0.5, T.tahu[0] - 0.06, { bg: COL.GOLD }, 30);
        K.topTag('belon', 'KEMBUNG MACAM BELON!', t, T.belon - 0.1, T.kuat - 0.06, COL.ORANGE);
        K.topTag('kuat', 'BUNYI JADI KUAT!', t, T.kuat - 0.06, T.tahu[0] - 0.06, COL.GREEN);
        return pd;
      }],
      // "Tahu tak? Katak minum air melalui kulitnya, bukan dengan mulut!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        pd.setRain(t, 0, 1);
        pd.setEggs(0);
        pose(pd.male, 0, 0.3, -1.15, 1, 0.0);
        pose(pd.female, -30, 0, 0);
        pd.male.set(t, {});
        pd.rings(t, 0, V());
        pd.setDrops(t, t > T.kulit - 0.3 ? 1 : 0, V(0.05, 0.5, 0.3));
        lookCam(V(0.3, 1.4, 3.6), V(0.1, 0.45, 0.3), 48);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tahu[0] + 1.0, COL.ORANGE);
        K.topTag('kulit', 'MINUM AIR MELALUI KULIT!', t, T.kulit - 0.3, T.waah - 0.06, COL.BLUE);
        K.bubble('mulut', 'BUKAN DENGAN\nMULUT!', t, T.bukan, T.waah - 0.06, 1250, 120, FROG);
        return pd;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'KATAK MENYANYI\nUNTUK CARI KAWAN!', 90],
        tip: [T.tip, 'JANGAN BALING BATU PADA KATAK!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    pd.setRain(0.3, 1, 1);
    pd.setEggs(0);
    pd.setDrops(0, 0, V());
    pd.male.root.position.set(0, 0.02, 0.6);
    pd.male.root.rotation.y = -0.9;
    pd.male.root.scale.setScalar(1);
    pd.male.set(0, { croak: 1 });
    pd.female.root.position.set(-30, 0, 0);
    pd.rings(0.3, 1, pd.male.sac.getWorldPosition(V()), -0.9, 0.5);
    K.lookCam(V(1.4, 1.0, 4.6), V(0.3, 0.25, 0.6), 48);
    return { world: pd, badge: 'EPISOD 101', title: 'KENAPA KATAK', title2: 'BERBUNYI BILA HUJAN?', style2: FROG, size1: 100, size2: 84, y: 250 };
  },
});
