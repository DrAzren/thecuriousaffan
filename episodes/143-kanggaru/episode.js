// THE CURIOUS AFFAN — Episode 143: "Kenapa Kanggaru Ada Kantung?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark143, buildOutback, buildMacro, buildPouch, A_PK, MAMA_P, POUCH_Z } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const pk = buildPark143();
const ob = buildOutback();
const mc = buildMacro();
const po = buildPouch();
const ROO = { top: '#fff3dc', bot: '#e0782f' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove, keys, lerp, clamp } = K;
    const A = A_PK;
    const kit = affanKit(K, pk, A, 0.2);
    const parkSet = (t, p = {}) => {
      kit.set(t, p);
      pk.mama.root.visible = false;
    };
    const o = {
      num: 143, world: pk, style: ROO, head: kit.head, close: kit.close,
      set: (t, p = {}) => parkSet(t, p),
      wide: (t, a, b) => camMove(t, a, b, [A.x + 0.4, 1.9, A.z + 5.8], [A.x - 0.1, 1.2, A.z], [A.x + 0.3, 1.8, A.z + 4.9], [A.x - 0.1, 1.2, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA KANGGARU\nADA KANTUNG?', 96], jom: T.jom,
      zoom: () => { const h = kit.head(); return [h.clone().add(V(0.2, 1.2, 1.4)), h.clone().add(V(0, 3, -4))]; },
    });
    const roo = ob.roo;
    // a little flip calendar drawn on the overlay
    const calendar = (t, a, b, x, y, nMax = 6) => {
      const q = K.pop(t, a, b);
      if (q.o <= 0) return;
      const u = clamp((t - a - 0.15) / 0.22);
      const n = Math.min(nMax, 1 + Math.floor(u * 0 + Math.max(0, t - a - 0.15) / 0.2));
      const fr = (Math.max(0, t - a - 0.15) / 0.2) % 1;
      const bump = n < nMax ? 1 + 0.08 * Math.max(0, 1 - fr * 3) : 1;
      const g = K.ov.g;
      g.save();
      g.globalAlpha = q.o;
      g.translate(x, y);
      g.scale(q.s * bump, q.s * bump);
      g.rotate(0.06);
      g.shadowColor = 'rgba(0,0,0,0.3)';
      g.shadowBlur = 16;
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.roundRect(-95, -95, 190, 200, 26);
      g.fill();
      g.shadowBlur = 0;
      g.fillStyle = '#ff5c5c';
      g.beginPath();
      g.roundRect(-95, -95, 190, 58, [26, 26, 0, 0]);
      g.fill();
      g.fillStyle = '#ffffff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '800 36px "Baloo 2"';
      g.fillText('BULAN', 0, -64);
      g.fillStyle = '#2a2a50';
      g.font = '800 110px "Baloo 2"';
      g.fillText(String(n), 0, 38);
      g.restore();
    };

    const tS1 = T.s1[0], tS2 = T.s2[0], tS3 = T.s3[0], tE = T.tahu[0];
    const tIn = T.minum - 0.4; // cut to inside the pouch
    // newborn path on the fur: from beside the bean to the pouch doorway
    const crawlPos = (t) => {
      const k = easeInOut(inv(tS2 + 0.1, T.kantung2 + 0.3, t));
      const z = lerp(0.1, POUCH_Z + 0.35, k);
      const y = 0.48 + 0.75 * easeInOut(inv(T.kantung2 - 0.5, T.kantung2 + 0.4, t));
      const zIn = z - 0.8 * easeIn(inv(T.kantung2 + 0.1, T.kantung2 + 0.6, t));
      return V(-0.7 * (1 - k), y, zIn);
    };
    const easeIn = K.easeIn;
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Ada anak kanggaru mengintai dari kantung ibunya!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const peek = easeOut(inv(T.anak + 0.1, T.mengintai + 0.2, t));
        roo.set(t, { peek, look: 0.15 * Math.sin(t * 0.7), nod: 0.4 * peek });
        camMove(t, T.hook[0], T.q[0], [1.9, 1.75, 4.8], [0.25, 1.3, 0], [1.35, 1.55, 3.7], [0.25, 1.3, 0], 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('aus', 'AUSTRALIA 🌏', t, T.hook[0] + 0.1, T.anak + 0.2, COL.ORANGE);
        K.pinTag('anak', 'ANAK KANGGARU', scr(roo.joeyHead().add(V(0, 0.35, 0))), t, T.mengintai, T.q[0] - 0.06, { bg: COL.ORANGE, pointer: 'down' }, -50);
        { const pp = scr(roo.pouchTop()); K.tagAt('kant', 'KANTUNG 👜', clamp(pp.x + 250, 250, 830), pp.y + 60, t, T.kantung0, T.q[0] - 0.06, COL.GOLD); }
        return ob;
      }],
      ...intro.slice(2).map(asShot),
      // s1 — "Anak kanggaru lahir sangat kecil, sebesar biji kacang!"
      [tS1 - 0.04, tS2 - 0.04, (t) => {
        mc.joey.set(0);
        mc.joey.root.position.set(-0.55, 0.48, 0.1);
        mc.wall.visible = false;
        mc.joey.root.rotation.set(0, 0.3 + 0.08 * Math.sin(t * 1.2), 0);
        mc.joey.root.scale.setScalar(1);
        mc.joey.blink(t);
        mc.joey.crawl(t, 0.3);
        const bk = easeOut(inv(T.sebesar - 0.1, T.sebesar + 0.35, t));
        mc.bean.visible = bk > 0.01;
        mc.bean.position.set(0.68, 0.32, 0.15);
        mc.bean.rotation.set(0.35, -0.35, 0.05);
        mc.bean.scale.setScalar(Math.max(0.001, bk));
        mc.inGlow.material.opacity = 0;
        camMove(t, tS1, tS2, [0.1, 2.6, 6.6], [0.05, 0.35, 0], [0.08, 1.9, 5.5], [0.05, 0.4, 0], 46);
        K.flash(1 - inv(tS1 - 0.04, tS1 + 0.22, t));
        K.topTag('lahir', 'BARU LAHIR 🍼', t, T.lahir - 0.1, T.kecil - 0.06, COL.PINK);
        K.topTag('kecil', 'SANGAT KECIL!', t, T.kecil, T.sebesar - 0.06, COL.RED);
        K.topTag('kacang', 'SEBESAR BIJI KACANG!', t, T.sebesar, tS2 - 0.06, COL.BROWN);
        K.pinTag('jb', 'ANAK KANGGARU', scr(mc.joey.root.position.clone().add(V(0, 0.75, 0))), t, T.lahir + 0.1, tS2 - 0.06, { bg: COL.ORANGE, pointer: 'down' }, -30);
        K.pinTag('bj', 'BIJI KACANG', scr(mc.bean.position.clone().add(V(0, 0.45, 0))), t, T.biji, tS2 - 0.06, { bg: COL.BROWN, pointer: 'down' }, -30);
        return mc;
      }],
      // s2 (1) — "Ia merangkak masuk ke dalam kantung ibu,"
      [tS2 - 0.04, tIn, (t) => {
        const p = crawlPos(t);
        mc.joey.set(0);
        mc.joey.root.position.copy(p);
        mc.joey.root.rotation.set(-0.35 * inv(T.kantung2 - 0.5, T.kantung2, t), Math.PI, 0);
        mc.joey.crawl(t, 1);
        mc.joey.blink(t);
        mc.bean.visible = false;
        mc.wall.visible = true;
        mc.bean.scale.setScalar(1);
        mc.inGlow.material.opacity = 0.6 * easeOut(inv(T.masuk, T.kantung2, t));
        const c = V(p.x, 0.6, Math.max(p.z, POUCH_Z + 0.5));
        lookCam(c.clone().add(V(4.2, 2.2, 2.4)), c.clone().add(V(0, 0.3, -0.8)), 46);
        K.flash(1 - inv(tS2 - 0.04, tS2 + 0.22, t));
        K.topTag('rangkak', 'MERANGKAK 🐾', t, T.merangkak - 0.1, T.kantung2 - 0.06, COL.GREEN);
        K.topTag('masuk', 'MASUK KE DALAM KANTUNG IBU', t, T.kantung2, tIn - 0.06, COL.GOLD);
        return mc;
      }],
      // s2 (2) — "lalu minum susu dan membesar di situ!"
      [tIn, tS3 - 0.04, (t) => {
        const grow = easeInOut(inv(T.membesar - 0.1, tS3 - 0.15, t));
        po.set(t, { grow, drink: easeOut(inv(T.minum, T.minum + 0.3, t)) * (1 - inv(T.membesar + 0.3, T.membesar + 0.6, t)) });
        const jc = po.center();
        camMove(t, tIn, tS3, [jc.x + 0.5, jc.y + 0.4, 2.0], [jc.x + 0.35, jc.y + 0.2, -0.8], [jc.x + 0.4, jc.y + 0.7, 2.9], [jc.x + 0.3, jc.y + 0.45, -0.8], 46);
        K.flash(1 - inv(tIn, tIn + 0.24, t));
        K.topTag('dlm', 'DALAM KANTUNG', t, tIn + 0.05, T.minum - 0.06, COL.GOLD);
        K.topTag('susu', 'MINUM SUSU 🍼', t, T.minum, T.membesar - 0.06, COL.BLUE);
        K.topTag('besar', 'MEMBESAR! ⬆️', t, T.membesar, tS3 - 0.06, COL.GREEN);
        return po;
      }],
      // s3 — "Kantung itu macam rumah yang hangat dan selamat, selama beberapa bulan!"
      [tS3 - 0.04, tE - 0.04, (t) => {
        roo.set(t, { peek: 1, glowK: easeOut(inv(T.hangat - 0.2, T.hangat + 0.4, t)), look: -0.1, nod: 0.6 });
        camMove(t, tS3, tE, [1.6, 1.75, 3.4], [0.2, 1.2, 0], [1.3, 1.65, 2.9], [0.2, 1.2, 0], 46);
        K.flash(1 - inv(tS3 - 0.04, tS3 + 0.22, t));
        K.topTag('rumah', 'MACAM RUMAH 🏠', t, T.rumah - 0.2, T.selama - 0.06, COL.ORANGE);
        const pp = scr(roo.pouchTop());
        K.tagAt('hangat', 'HANGAT 🔥', clamp(pp.x - 280, 170, 830), pp.y + 210, t, T.hangat, tE - 0.06, COL.RED);
        K.tagAt('selamat', 'SELAMAT 🛡️', clamp(pp.x + 260, 250, 910), pp.y + 210, t, T.selamat, tE - 0.06, COL.BLUE);
        K.topTag('bulan', 'SELAMA BEBERAPA BULAN', t, T.selama, tE - 0.06, COL.PURPLE);
        calendar(t, T.selama + 0.05, tE - 0.06, 840, 600);
        return ob;
      }],
      // tahu — "Tahu tak? Anak kanggaru dipanggil joey!"
      [tE - 0.04, T.waah - 0.04, (t) => {
        roo.set(t, { peek: 1, look: 0.1, nod: 0.6 });
        const j = roo.joeyHead();
        camMove(t, tE, T.waah, [j.x + 0.9, j.y + 0.25, j.z + 2.1], [j.x, j.y - 0.15, j.z], [j.x + 0.7, j.y + 0.2, j.z + 1.7], [j.x, j.y - 0.12, j.z], 46);
        K.flash(1 - inv(tE - 0.04, tE + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, tE, T.anak3 - 0.06, COL.ORANGE);
        K.pinTag('anak3', 'ANAK KANGGARU', scr(j.clone().add(V(0, 0.45, 0))), t, T.anak3, T.joey - 0.06, { bg: COL.ORANGE, pointer: 'down' }, -40);
        K.bubble('joey', 'JOEY! 🦘', t, T.joey - 0.05, T.waah - 0.06, 470, 150, ROO);
        return ob;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'KANTUNG IALAH RUMAH SELAMAT\nUNTUK ANAK KANGGARU!', 60],
        tip: [T.tip, 'PELUK IBU HARI INI, YA! 🤗', { yaw: Math.PI / 2 - 0.4, lean: 0.1, headRoll: -0.1, smile: 1, brow: 0.5, armL: { reach: [0.3, 0.95, 0.85], pole: [1, -0.6, -0.2] }, armR: { reach: [-0.3, 0.95, 0.85], pole: [-1, -0.6, -0.2] } }, (t) => {
          const m = pk.mama;
          m.root.visible = true;
          m.root.position.copy(MAMA_P);
                    m.pose({ yaw: -Math.PI / 2 + 0.4, lean: 0.1, smile: 1, brow: 0.5, blink: K.blinkAt(t, 4), headRoll: 0.08, armL: { reach: [0.35, 0.95, 0.7], pole: [1, -0.6, -0.2] }, armR: { reach: [-0.35, 0.95, 0.7], pole: [-1, -0.6, -0.2] } });
          m.root.updateMatrixWorld(true);
          const mid = A.clone().add(MAMA_P).multiplyScalar(0.5);
          camMove(t, T.tip, T.apa, [mid.x, 1.4, mid.z + 4.8], [mid.x, 1.0, mid.z], [mid.x, 1.35, mid.z + 4.4], [mid.x, 1.0, mid.z], 46);
          const hp = scr(mid.clone().add(V(0, 1.55, 0)));
          K.hearts(t, hp.x, hp.y, T.tip + 0.3, T.apa - 0.06, 6, 3);
        }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    ob.roo.set(2.0, { peek: 1, look: 0.1, nod: 0.6, glowK: 0.5 });
    K.lookCam(V(1.2, 1.95, 4.3), V(0.18, 1.8, 0), 50);
    return { world: ob, badge: 'EPISOD 143', title: 'KENAPA KANGGARU', title2: 'ADA KANTUNG?', style2: ROO, size1: 96, size2: 118, y: 250, logoY: 1700 };
  },
});
