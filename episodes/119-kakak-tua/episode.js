// THE CURIOUS AFFAN — Episode 119: "Kenapa Burung Kakak Tua Boleh Bercakap?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildRoom119, buildJungleTree, buildBeak, buildAlex, speechSVG, A_LR } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const room = buildRoom119();
const jg = buildJungleTree();
const bk = buildBeak();
const ax = buildAlex();
const JUNGLE = { top: '#ffffff', bot: '#2fbf5f' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, clamp, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_LR;
    const kit = affanKit(K, room, A, 0.15);
    const pr = room.parrot;
    // jaw flapping while a word is said in [a, b]
    const say = (t, a, b) => (t > a && t < b ? 0.35 + 0.65 * Math.abs(Math.sin((t - a) * 13)) : 0);
    const setParrot = (t, p = {}) => {
      pr.set(t, { bob: 0.5 * Math.sin(t * 2.1), turn: 0.15 * Math.sin(t * 0.8), tilt: 0.12 * Math.sin(t * 1.1 + 1), ...p });
      pr.root.updateMatrixWorld(true);
    };
    const setRoom = (t, p = {}) => {
      const { parrot = {}, feed = 0, ...rest } = p;
      room.treat.visible = false;
      setParrot(t, parrot);
      kit.set(t, rest);
      if (feed > 0) {
        // Affan holds a piece of apple up to the parrot's beak
        const target = pr.beakAt().add(V(0.12, -0.06, 0.1));
        setParrot(t, { lean: 0.25, turn: 0.25, bob: 0.3 * Math.sin(t * 3), talk: 0.4 * Math.max(0, Math.sin(t * 6)), ...parrot });
        const reach = room.aff.toTorso(target);
        kit.set(t, { ...rest, yaw: -0.25, headYaw: -0.25, lookX: -0.6, lookY: 0.3, armR: { reach, pole: [-1, -0.6, -0.2] } });
        room.treat.visible = true;
        room.treat.position.copy(room.aff.parts.arms.R.hand.getWorldPosition(V())).add(V(-0.04, 0.06, 0.05));
      }
    };
    const pHead = () => pr.headAt();
    const both = () => kit.head().add(pHead()).multiplyScalar(0.5);
    const sb = (id, text, p, t, a, b, col, w = 300, fs = 70, dx = 140, dy = -150, s = 0.8) => K.icon(id, speechSVG(text, col, w, fs), p.x + dx, p.y + dy, t, a, b, s);
    const o = {
      num: 119, world: room, style: JUNGLE, head: kit.head, close: kit.close,
      set: (t, p = {}) => setRoom(t, p),
      wide: (t, a, b) => camMove(t, a, b, [A.x - 0.2, 2.0, A.z + 5.6], [A.x - 0.5, 1.3, A.z - 0.2], [A.x - 0.3, 1.9, A.z + 4.8], [A.x - 0.5, 1.3, A.z - 0.2], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA BURUNG KAKAK\nTUA BOLEH BERCAKAP?', 80], jom: T.jom,
      zoom: () => [pHead().add(V(0.4, 0.2, 1.2)), pHead()],
    });
    // the copying chain in the jungle: each parrot repeats the call of the one before
    const ORDER = [0, 3, 1, 4, 2, 5];
    const CALL0 = T.meniru - 0.25, STEP = 0.36;
    const caller = (t) => {
      const k = Math.floor((t - CALL0) / STEP);
      return k >= 0 ? { k, i: ORDER[k % 6], a: CALL0 + k * STEP } : null;
    };
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Burung kakak tua ni cakap helo!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const w = easeOut(inv(T.helo + 0.2, T.helo + 0.5, t));
        setRoom(t, { parrot: { talk: say(t, T.helo - 0.1, T.helo + 0.55), turn: 0.4 }, yaw: -0.2, headYaw: -0.3, lookX: -0.7, lookY: 0.2, wow: w * 0.8, brow: 0.9, talk: w > 0.2 ? 0 : K.talk(t), smile: 0.8 });
        const m = both();
        camMove(t, T.hook[0], T.q[0], [m.x + 0.3, m.y + 0.15, m.z + 3.8], [m.x, m.y - 0.15, m.z], [m.x + 0.25, m.y + 0.15, m.z + 3.2], [m.x, m.y - 0.1, m.z], 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('kt', 'BURUNG KAKAK TUA 🦜', t, T.hook[0] + 0.1, T.q[0] - 0.06, COL.GREEN);
        sb('helo', 'HELO!', scr(pr.beakAt()), t, T.helo - 0.1, T.q[0] - 0.06, COL.RED, 300, 76, 60, -170);
        return room;
      }],
      ...intro.slice(2).map(asShot),
      // "Kakak tua hidup berkumpulan, dan suka meniru bunyi kawan-kawannya."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        const c = caller(t);
        jg.flock.forEach((p, i) => {
          const talking = c && t < T.s2[0] - 0.1 && ORDER.indexOf(i) === c.k % 6 ? say(t, c.a, c.a + 0.3) : 0;
          p.set(t, { talk: talking, bob: 0.5 * Math.sin(t * 2.3 + i), turn: 0.4 * Math.sin(t * 0.9 + i * 1.7), tilt: 0.15 * Math.sin(t * 1.4 + i), flap: i === 3 && t < T.berkumpulan ? 0.5 : 0 });
        });
        camMove(t, T.s1[0], T.s2[0], [0.0, 4.9, 10.0], [-0.3, 4.9, 0], [-0.2, 4.8, 8.6], [-0.3, 4.8, 0], 46);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('kump', 'HIDUP BERKUMPULAN 🦜🦜🦜', t, T.hidup - 0.2, T.meniru - 0.36, COL.BLUE);
        K.topTag('tiru', 'MENIRU BUNYI KAWAN 🔁', t, T.meniru - 0.3, T.s2[0] - 0.06, COL.PINK);
        if (c && t < T.s2[0] - 0.1) {
          for (let back = 0; back < 2; back++) {
            const k = c.k - back;
            if (k < 0) continue;
            const i = ORDER[k % 6], a = CALL0 + k * STEP;
            const chain = Math.floor(k / 6);
            const p = scr(jg.flock[i].headAt());
            sb('call' + (k % 3), chain % 2 ? '♫♫' : '♪♪', p, t, a, a + 0.62, chain % 2 ? COL.BLUE : COL.RED, 200, 80, 50, -105, 1);
          }
        }
        return jg;
      }],
      // "Bila tinggal dengan manusia, ia tiru suara kita, supaya rasa macam satu keluarga!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        const affSay = [T.manusia + 0.2, T.tiru + 0.1];
        const pSay = [T.suara - 0.05, T.suara + 0.6];
        setRoom(t, { parrot: { talk: say(t, ...pSay), turn: 0.35 }, yaw: -0.15, headYaw: -0.35, lookX: -0.6, lookY: 0.2, talk: t > affSay[0] && t < affSay[1] ? say(t, ...affSay) : K.talk(t), smile: 1, brow: 0.5 });
        const m = both();
        camMove(t, T.s2[0], T.s3[0], [m.x - 0.4, m.y + 0.3, m.z + 3.9], [m.x, m.y - 0.15, m.z], [m.x - 0.2, m.y + 0.2, m.z + 3.4], [m.x, m.y - 0.1, m.z], 46);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('rumah', 'TINGGAL DENGAN MANUSIA 🏠', t, T.tinggal - 0.2, T.tiru - 0.06, COL.ORANGE);
        K.topTag('suara', 'TIRU SUARA KITA 🗣️', t, T.tiru, T.satu - 0.36, COL.PINK);
        sb('affHelo', 'HELO!', scr(kit.head()), t, affSay[0], T.satu - 0.36, COL.BLUE, 300, 76, 0, -290);
        sb('pHelo', 'HELO!', scr(pr.beakAt()), t, pSay[0], T.satu - 0.36, COL.RED, 300, 76, -60, -170);
        K.bubble('kel', 'SATU KELUARGA! ❤️', t, T.satu - 0.3, T.s3[0] - 0.06, 430, 100, { top: '#fff0f6', bot: '#ff5c9a' });
        K.hearts(t, 540, 900, T.satu, T.s3[0] - 0.1, 7, 2);
        return room;
      }],
      // "Lidahnya tebal dan bulat, jadi ia boleh bentuk bunyi macam perkataan!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        const open = 0.25 + 0.55 * easeOut(inv(T.s3[0], T.lidah + 0.4, t));
        const shaping = t > T.bentuk - 0.2;
        bk.p.set(t, { gape: 0.25 * open, talk: shaping ? open * (0.75 + 0.25 * Math.abs(Math.sin(t * 9))) : open, tongue: shaping ? Math.sin(t * 11) : 0.4 * Math.sin(t * 2.5), bob: 0.1 * Math.sin(t * 1.5) });
        bk.p.root.updateMatrixWorld(true);
        const tg = bk.p.tongue.getWorldPosition(V());
        const h = bk.p.headAt();
        camMove(t, T.s3[0], T.bentuk, [h.x + 4.2, h.y + 0.8, h.z + 4.2], [h.x + 0.1, h.y - 0.25, h.z + 0.95], [h.x + 3.5, h.y + 0.6, h.z + 3.9], [h.x + 0.05, h.y - 0.3, h.z + 1.05], 46);
        bk.ring.position.copy(tg);
        bk.ring.material.opacity = 0.7 * inv(T.tebal - 0.2, T.tebal + 0.2, t) * (1 - inv(T.bentuk - 0.3, T.bentuk, t));
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('lidah', 'LIDAH TEBAL DAN BULAT 👅', t, T.lidah - 0.05, T.bentuk - 0.26, COL.PINK);
        const ps = scr(tg);
        if (ps.visible) K.tagAt('lidahP', 'LIDAH 👅', ps.x + 190, ps.y + 170, t, T.tebal, T.bentuk - 0.26, COL.PINK);
        K.topTag('bentuk', 'BENTUK BUNYI 🔊', t, T.bentuk - 0.2, T.tahu[0] - 0.06, COL.PURPLE);
        sb('word', 'HELO!', scr(bk.p.beakAt()), t, T.perkataan - 0.1, T.tahu[0] - 0.06, COL.RED, 300, 76, 170, -330, 1);
        K.bubble('perk', 'MACAM PERKATAAN!', t, T.perkataan, T.tahu[0] - 0.06, 1320, 90, JUNGLE);
        return bk;
      }],
      // "Tahu tak? Seekor kakak tua kelabu bernama Alex tahu lebih seratus perkataan!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        ax.set(t, { cardsK: easeOut(inv(T.lebih5 - 0.4, T.seratus + 0.4, t)), talk: say(t, T.alex + 0.5, T.alex + 1.1) });
        camMove(t, T.tahu[0], T.waah, [0.5, 3.4, 5.6], [0, 2.6, 0], [0.4, 3.2, 4.8], [0, 2.5, 0], 46);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.kelabu - 0.26, COL.ORANGE);
        K.topTag('kelabu', 'KAKAK TUA KELABU', t, T.kelabu - 0.2, T.waah - 0.06, COL.GREY);
        K.pinTag('alex', 'ALEX', scr(ax.alex.headAt().add(V(0.75, 0.1, 0))), t, T.alex, T.waah - 0.06, { bg: COL.BLUE }, 0);
        const n = Math.round(100 * easeInOut(inv(T.lebih5, T.seratus + 0.5, t)));
        if (t > T.lebih5 - 0.05) K.bubble('count', n >= 100 ? '100+ PERKATAAN!' : `${n} PERKATAAN`, t, T.lebih5 - 0.05, T.waah - 0.06, 1300, 100, { top: '#ffffff', bot: '#2f9bff' }, 0);
        return ax;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'KAKAK TUA MENIRU BUNYI\nUNTUK BERKAWAN!', 78],
        tip: [T.tip, 'SAYANGI HAIWAN PELIHARAAN KITA, YA! 🦜', { feed: 1 }, (t) => {
          const m = both();
          lookCam(V(m.x + 0.1, m.y + 0.1, m.z + 3.6), V(m.x, m.y - 0.2, m.z), 46);
        }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    room.aff.root.position.copy(A_LR);
    room.aff.pose({ yaw: -0.2, headYaw: -0.3, lookX: -0.7, lookY: 0.2, wow: 0.8, brow: 0.9, smile: 0.8 });
    room.aff.root.updateMatrixWorld(true);
    room.parrot.set(1.0, { talk: 0.8, turn: 0.4, bob: 0.2 });
    room.parrot.root.updateMatrixWorld(true);
    const m = room.aff.parts.head.getWorldPosition(V()).add(room.parrot.headAt()).multiplyScalar(0.5);
    K.lookCam(V(m.x + 0.3, m.y - 0.05, m.z + 3.7), V(m.x, m.y + 0.08, m.z), 46);
    return {
      world: room, badge: 'EPISOD 119', title: 'KENAPA BURUNG KAKAK', title2: 'TUA BOLEH BERCAKAP?', style2: JUNGLE, size1: 84, size2: 84, y: 250, logoY: 1660,
      after: (K2) => {
        const p = K2.scr(room.parrot.beakAt());
        K2.ov.html('thHelo', speechSVG('HELO!', COL.RED, 300, 76), { x: p.x + 60, y: p.y - 170, o: 1, s: 0.9 });
      },
    };
  },
});
