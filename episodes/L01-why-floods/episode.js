// THE CURIOUS AFFAN — YouTube episode L01 (16:9): "Why Do Floods Happen?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import {
  buildKampung, buildStudio, buildCycle2, buildMonsoon, buildDroplets2, buildGround, buildRiver, buildExperiment,
  A_KP, A_ST, A_EX, STILT, slipAt, HOUSE_AT, CLOUD_AT, geo, SOIL_AT, TOWN_AT, BANK, MOUTH_X, SPONGE_AT, PLATE_AT, TABLE_Y,
} from './worlds.js';

const OUTRO = 312.4;
const kp = buildKampung();
const st = buildStudio();
const cyc = buildCycle2();
const map = buildMonsoon();
const drop = buildDroplets2();
const gnd = buildGround();
const riv = buildRiver();
const ex = buildExperiment();
const RAIN = { top: '#eaf6ff', bot: '#2f9bff' };
const FLOOD = { top: '#fff4e0', bot: '#ff7a2f' };
const DANGER = BUB.red;

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, POSES, blinkAt, lookCam, camMove, scr, sm, W } = K;
    const flashIn = (t, a, c) => K.flash(1 - inv(a, a + 0.3, t), c);
    // a bubble at any x (K.bubble is always centred)
    const bubbleAt = (id, text, x, y, t, a, b, size = 110, style = {}, r = -2) => {
      const q = K.pop(t, a, b, { from: 2 });
      if (q.o > 0) K.ov.bubble(id, text, { x, y, o: q.o, s: q.s, r }, { size, ...style });
    };
    const title = (id, text, t, a, b, style = {}, size = 110, y = 230) => K.bubble(id, text, t, a, b, y, size, style);
    const count = (t, ts, x = 1500, y = 470) => ts.forEach((a, i) => bubbleAt('n' + i, String(3 - i), x, y, t, a, Math.min(a + 0.75, ts[i + 1] ?? a + 0.75), 300, BUB.sky, i % 2 ? 6 : -6));
    const secret = (t, n, text, a, b, style = RAIN) => {
      flashIn(t, a);
      K.tagAt('sec' + n, 'SECRET #' + n, W / 2, 140, t, a + 0.05, b, COL.PINK);
      title('secT' + n, text, t, a + 0.5, b, style, 120, 300);
      K.ov.sparkles(t, { n: 26, seed: 50 + n, y: 60, h: 500, a: inv(a, a + 0.4, t) * (1 - inv(b - 0.4, b, t)) });
    };

    // ---- Affan helpers
    const headOf = (a) => a.parts.head.getWorldPosition(V());
    const poseAt = (a, at, t, p = {}, yaw = 0, seed = 1) => {
      a.root.position.copy(at);
      a.pose({ yaw, blink: blinkAt(t, seed), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
    };
    const closeOn = (a, d = 3.4, side = 0, fov = 40, up = 0.1) => {
      const h = headOf(a), s = a.root.scale.x;
      lookCam(h.clone().add(V((0.35 + side) * s, up * s, d * s)), h.clone().add(V(side * s, -0.35 * s, 0)), fov);
    };
    // the kampung, with Affan on the verandah
    const KP = (t, p = {}, w = {}, yaw = 0.1) => {
      kp.set(t, { level: 1.0, rain: 1, ...w });
      poseAt(kp.aff, A_KP, t, p, yaw, 1);
      return kp;
    };
    const ST = (t, p = {}, w = {}, at = A_ST, yaw = 0) => {
      st.set(t, w);
      st.aff.root.scale.setScalar(1);
      poseAt(st.aff, at, t, p, yaw, 2);
      return st;
    };
    const EX = (t, p = {}, w = {}) => {
      ex.set(t, w);
      ex.aff.root.scale.setScalar(0.62);
      poseAt(ex.aff, A_EX, t, p, 0.75, 3);
      return ex;
    };
    // tiny Affan riding a bubble in the water cycle
    const ride = (t, pos, p = {}, s = 1) => {
      cyc.rider.scale.setScalar(s);
      cyc.rider.position.copy(pos);
      cyc.rider.rotation.y = Math.sin(t * 0.8) * 0.3;
      cyc.aff.pose({ blink: blinkAt(t, 4), talk: K.talk(t), smile: 1, ...p });
      cyc.rider.updateMatrixWorld(true);
    };
    const SEA0 = V(6.5, 0.4, 1.8), CLOUD0 = V(CLOUD_AT.x + 1.2, CLOUD_AT.y - 1.4, 1.6);
    const armsUp = { armL: { reach: [0.55, 1.95, 0.3], pole: [1, -0.3, -0.5] }, armR: { reach: [-0.55, 1.95, 0.3], pole: [-1, -0.3, -0.5] } };
    const point = (x, y, z) => ({ armR: { reach: [x, y, z], pole: [-1, -0.5, -0.3], point: 1 } });
    const wide = () => lookCam(V(5.5, 3.4, 12.5), V(0, 2.3, -2.2), 45);

    return [
      // ------------------------------------------------------------ COLD OPEN
      // "Whoa!"
      [0, 1.72, (t) => {
        KP(t, { wow: keys(t, [[0, 0], [0.2, 1], [1.4, 1], [1.7, 0.3]]), brow: 0.8, talk: 0 }, { level: 0.8 });
        camMove(t, 0, 1.72, [9, 5.5, 18], [0, 2.4, -2.5], [6.5, 3.8, 14], [0, 2.3, -2.2], 45);
        K.epTag(t, 1);
        return kp;
      }],
      // "It's been raining for three whole days at Atuk's house... and look!"
      [1.72, 6.42, (t) => {
        const pt = sm(5.4, 5.8, t);
        KP(t, { brow: -0.4, smile: 0.3, headPitch: lerp(0, 0.35, pt), ...(pt > 0.05 ? point(-0.2, lerp(1.2, 0.7, pt), 0.7) : {}) }, { level: lerp(0.8, 0.85, inv(1.72, 6.42, t)) });
        if (t < 5.4) closeOn(kp.aff, lerp(5.8, 5.1, inv(1.72, 5.4, t)), 0.8, 40);
        else camMove(t, 5.4, 6.42, [1.6, 2.9, 2.6], [0.8, 1.6, -1], [2.2, 2.6, 4.2], [0.35, 1.1, 0.4], 45);
        K.topTag('days', 'RAIN, RAIN, RAIN... FOR 3 WHOLE DAYS!', t, 2.4, 5.3, COL.BLUE);
        return kp;
      }],
      // "The water is climbing up the stairs!"
      [6.42, 8.94, (t) => {
        KP(t, { brow: 0.6, wow: 0.4 }, { level: lerp(0.85, 1.1, sm(6.5, 8.6, t)) });
        camMove(t, 6.42, 8.94, [2.8, 1.0, 4.6], [0.35, 0.9, 0.6], [2.4, 1.15, 3.9], [0.35, 1.0, 0.4], 45);
        K.pinTag('rise', 'THE WATER IS RISING!', scr(V(0.35, 1.3, 0.9)), t, 7.2, 8.9, { bg: COL.ORANGE }, -160);
        if (t > 7.2) K.arrow(scr(V(1.4, 0.6, 1.4)), scr(V(1.4, 1.5, 1.0)), easeOut(inv(7.2, 7.8, t)), COL.ORANGE);
        return kp;
      }],
      // "My slipper is floating away!"
      [8.94, 11.26, (t) => {
        const slip = inv(8.94, 13, t);
        KP(t, { brow: 0.8, wow: 0.3, armR: { reach: [-0.5, 1.2, 0.8], pole: [-1, -0.5, -0.3] } }, { level: 1.1, slip });
        const sp = slipAt(slip);
        lookCam(V(sp.x - 1.6, 2.3, sp.z + 3.6), V(sp.x - 0.9, 1.3, sp.z - 1.6), 45);
        bubbleAt('slip', 'MY SLIPPER!', 1380, 250, t, 9.2, 11.2, 110, RAIN, 4);
        return kp;
      }],
      // "Where did ALL this water come from?"
      [11.26, 13.56, (t) => {
        KP(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 }, { level: 1.1, slip: inv(8.94, 13, t) });
        closeOn(kp.aff, 5.28, -0.9, 40);
        K.qm3(t, scr(headOf(kp.aff).add(V(0.2, 0.45, 0))), 11.3, 13.54);
        bubbleAt('where', 'WHERE DID ALL THIS\nWATER COME FROM?', 1300, 240, t, 11.4, 13.54, 92, RAIN, 3);
        return kp;
      }],
      // "Why do floods happen?"
      [13.56, 15.34, (t) => {
        KP(t, { ...armsUp, brow: 0.6, smile: 1 }, { level: 1.15 });
        camMove(t, 13.56, 15.34, [3.5, 2.8, 8], [0, 2.4, -2.2], [6.5, 4.2, 15], [0, 2.6, -2.2], 45);
        flashIn(t, 13.56);
        title('why', 'WHY DO FLOODS\nHAPPEN?', t, 13.7, 15.32, FLOOD, 150, 220);
        return kp;
      }],

      // ---------------------------------------------------------------- INTRO
      // "Hi, I'm Affan! And today, we're going on a giant adventure."
      [15.34, 20.4, (t) => {
        ST(t, { ...(t < 17.2 ? POSES.waveR(t) : {}), smile: 1, brow: 0.5 });
        camMove(t, 15.34, 20.4, [0.3, 1.9, 5.4], [0.9, 1.4, 0], [0.3, 1.8, 4.6], [0.8, 1.4, 0], 40);
        flashIn(t, 15.34);
        bubbleAt('hi', "HI, I'M AFFAN!", 1350, 300, t, 15.5, 18.4, 120, BUB.orange, 3);
        bubbleAt('adv', 'A GIANT ADVENTURE!', 1350, 300, t, 18.6, 20.38, 110, RAIN, -3);
        return st;
      }],
      // "I'm going to shrink down... smaller than a raindrop..."
      [20.4, 24.4, (t) => {
        const k = sm(21.2, 22.6, t), c = sm(22.7, 24.2, t);
        ST(t, { brow: 0.6, smile: 1, ...(t > 21.6 ? armsUp : {}) });
        st.aff.root.scale.setScalar(lerp(1, 0.08, k));
        st.aff.root.updateMatrixWorld(true);
        lookCam(V(lerp(0.4, 0.06, c), lerp(2.4, 0.3, c), lerp(7.5, 0.9, c)), V(0, lerp(1.6, 0.14, c), 0), 40);
        K.ov.swirl(t, W / 2, 520, inv(21.2, 23.4, t) * (1 - inv(23.5, 24.3, t)));
        bubbleAt('shrink', 'SHRINK!', 1400, 260, t, 21.3, 22.9, 130, BUB.purple, 5);
        bubbleAt('drop', 'SMALLER THAN\nA RAINDROP!', 1400, 260, t, 23.0, 24.38, 100, RAIN, -3);
        return st;
      }],
      // "...and ride the water all the way from the sea, up into the clouds, and right back to Atuk's front door!"
      [24.4, 30.68, (t) => {
        const k = sm(24.6, 29.6, t);
        cyc.set(t, { vapour: 1, form: 1, dark: 0.2, river: 1 });
        ride(t, SEA0.clone().lerp(CLOUD0, k), { ...armsUp }, 3.2);
        camMove(t, 24.4, 30.68, [3, 6, 30], [1, 6, 0], [-1, 6.5, 28], [0, 6.5, 0], 50);
        flashIn(t, 24.4);
        K.pinTag('sea', 'THE SEA', scr(V(8, 0.4, 1)), t, 26.3, 30.6, { bg: COL.BLUE }, 0);
        K.pinTag('clouds', 'THE CLOUDS', scr(CLOUD_AT.clone().add(V(0, 1.2, 0))), t, 27.5, 30.6, { bg: COL.PURPLE }, -60);
        K.topTag('door', "...AND BACK TO ATUK'S FRONT DOOR!", t, 28.3, 30.64, COL.ORANGE);
        return cyc;
      }],
      // "Ready? Let's go!"
      [30.68, 32.82, (t) => {
        const up = keys(t, [[31.5, 0], [31.7, 1], [32.4, 1]], easeOut);
        ST(t, { smile: 1, brow: 0.7, ...(up > 0 ? { armL: { reach: [0.6, lerp(0.3, 2.0, up), lerp(0.2, 0.35, up)], pole: [1, -0.3, -0.5] } } : POSES.thumbsUpR) });
        closeOn(st.aff, 3.3, 0, 40);
        bubbleAt('ready', 'READY?', 1400, 300, t, 30.7, 31.5, 130, BUB.orange, 4);
        bubbleAt('go', "LET'S GO!", 1400, 300, t, 31.54, 32.8, 140, BUB.green, -4);
        K.ov.swirl(t, W / 2, 520, inv(32.0, 32.82, t));
        return st;
      }],

      // ---------------------------------------------------------------- GUESS
      // "But first, let's guess! Why do you think floods happen?"
      [32.82, 37.28, (t) => {
        ST(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 });
        closeOn(st.aff, 3.6, -0.9, 40);
        flashIn(t, 32.82);
        bubbleAt('guess', "LET'S GUESS!", 1300, 260, t, 33.6, 35.0, 120, BUB.orange, -3);
        bubbleAt('why2', 'WHY DO FLOODS\nHAPPEN?', 1300, 260, t, 35.0, 37.26, 110, FLOOD, 3);
        return st;
      }],
      // "Think hard... three... two... one!"
      [37.28, 41.62, (t) => {
        ST(t, { ...POSES.thinkR, brow: -0.4, smile: 0.5, headRoll: 0.1 });
        closeOn(st.aff, 4.2, -1.0, 40);
        K.qmarks(t, scr(headOf(st.aff).add(V(0, 0.45, 0))), 37.3, 41.6, [[37.32, -220, -60, '#ffcf33', -12], [37.6, 200, -120, '#3fa2ff', 10], [37.9, -260, 160, '#ff8a3d', -8]]);
        K.tagAt('think', 'THINK HARD!', 560, 140, t, 37.3, 38.7, COL.PURPLE);
        count(t, [38.78, 39.48, 40.66], 1450, 470);
        return st;
      }],
      // "Did you say, because it rains a lot? That's right!"
      [41.62, 45.82, (t) => {
        ST(t, { smile: 1, brow: 0.6, ...(t > 44.8 ? POSES.thumbsUpR : {}) });
        closeOn(st.aff, 3.4, -0.9, 40);
        bubbleAt('lot', 'BECAUSE IT\nRAINS A LOT?', 1300, 260, t, 42.4, 44.78, 110, RAIN, 3);
        bubbleAt('right', "THAT'S RIGHT!", 1300, 300, t, 44.8, 45.8, 130, BUB.green, -3);
        K.ov.sparkles(t, { n: 20, seed: 7, x: 900, y: 100, w: 900, h: 500, a: inv(44.8, 45.0, t) });
        return st;
      }],
      // "...but that's not the whole story! There are three secret reasons. Let's find them!"
      [45.82, 52.0, (t) => {
        ST(t, { ...(t < 48.4 ? POSES.wagR(t) : POSES.thinkR), brow: 0.3, smile: 0.8 });
        camMove(t, 45.82, 52.0, [0.3, 2.7, 6.8], [0, 2.6, 0], [0.3, 2.8, 7.6], [0, 2.75, 0], 40);
        K.topTag('story', "...BUT THAT'S NOT THE WHOLE STORY!", t, 45.9, 48.3, COL.ORANGE);
        ['#ff5c9a', '#2f9bff', '#2fbf5f'].forEach((c, i) => {
          const a = 48.44 + i * 0.25;
          const [qx, qy] = [[400, 330], [1460, 260], [1720, 470]][i];
          bubbleAt('q' + i, '?', qx, qy, t, a, 51.98, 170, { top: '#ffffff', bot: c }, (i - 1) * 6);
        });
        K.tagAt('secrets', '3 SECRET REASONS', W / 2, 140, t, 48.96, 51.98, COL.PINK);
        return st;
      }],

      // ------------------------------------------------------------- SECRET 1
      // "Secret number one... the water comes from the sea! Look,"
      [52.0, 56.1, (t) => {
        cyc.set(t, { vapour: 0, form: 0, river: 0.8 });
        ride(t, SEA0, {}, 2.6);
        camMove(t, 52.0, 56.1, [4, 5, 30], [2, 5, 0], [5, 4, 24], [4, 3.5, 0], 50);
        secret(t, 1, 'THE WATER COMES\nFROM THE SEA!', 52.0, 56.08);
        return cyc;
      }],
      // "the Sun is shining on the ocean. The warm water slowly turns into an invisible gas, called water vapour."
      [56.1, 63.58, (t) => {
        cyc.set(t, { vapour: sm(59.2, 61.5, t) * 0.8, river: 0.8 });
        ride(t, SEA0, { headPitch: -0.3, lookY: 0.5 }, 2.2);
        camMove(t, 56.1, 63.58, [9, 6, 24], [8, 8, 0], [7, 3.2, 16], [6, 2.5, 0], 50);
        K.pinTag('sun', 'THE SUN', scr(V(9, 14, -4)), t, 56.3, 59.0, { bg: COL.GOLD }, 120);
        K.topTag('warm', 'THE SUN WARMS THE SEA', t, 56.4, 59.0, COL.GOLD);
        K.topTag('gas', 'WARM WATER TURNS INTO AN INVISIBLE GAS', t, 59.1, 62.2, COL.TEAL);
        K.pinTag('vap', 'WATER VAPOUR', scr(V(8, 3.2, 1)), t, 62.3, 63.56, { bg: COL.TEAL }, 0);
        return cyc;
      }],
      // "It floats up, up, up into the sky. That's called evaporation!"
      [63.58, 69.3, (t) => {
        cyc.set(t, { vapour: 1, form: sm(64, 69, t) * 0.25, river: 0.8 });
        ride(t, SEA0, { headPitch: -0.4, lookY: 0.6 }, 2.2);
        camMove(t, 63.58, 69.3, [6, 2.5, 18], [6, 2.5, 0], [4, 8, 22], [3, 8, 0], 48);
        ['up1', 'up2', 'up3'].forEach((id, i) => K.tagAt(id, 'UP!', 1200 + i * 120, 700 - i * 220, t, 64.54 + i * 0.6, 67.0, COL.TEAL));
        title('evap', 'EVAPORATION!', t, 67.8, 69.28, BUB.green, 130, 230);
        return cyc;
      }],
      // "Wheee! I'm floating up with it!"
      [69.3, 72.14, (t) => {
        const k = easeIn(inv(69.3, 72.2, t)) * 0.65;
        cyc.set(t, { vapour: 1, form: 0.3, river: 0.8 });
        const p = SEA0.clone().lerp(CLOUD0, k);
        ride(t, p, { ...armsUp, wow: t < 70.2 ? 0.8 : 0 });
        lookCam(p.clone().add(V(0.6, 0.6, 3.4)), p.clone().add(V(0, 0.4, 0)), 42);
        bubbleAt('whee', 'WHEEE!', 1380, 260, t, 69.35, 70.6, 150, BUB.pink, 6);
        return cyc;
      }],
      // "High in the sky, the air is cold. The vapour cools down and turns into tiny, tiny water droplets."
      [72.14, 79.64, (t) => {
        const k = 0.65 + 0.35 * sm(72.14, 76, t);
        cyc.set(t, { vapour: 1, form: 0.3 + 0.3 * sm(74.6, 79.6, t), river: 0.8 });
        const p = SEA0.clone().lerp(CLOUD0, k);
        ride(t, p, { brow: 0.3, armL: { reach: [0.4, 0.9, 0.3], pole: [1, -0.5, -0.3] }, armR: { reach: [-0.4, 0.9, 0.3], pole: [-1, -0.5, -0.3] } });
        camMove(t, 72.14, 79.64, [CLOUD_AT.x + 4, CLOUD_AT.y - 3, 12], [CLOUD_AT.x + 1.5, CLOUD_AT.y - 1, 0], [CLOUD_AT.x + 2.5, CLOUD_AT.y - 2, 9], [CLOUD_AT.x + 1, CLOUD_AT.y - 0.8, 0], 48);
        K.topTag('cold', 'HIGH IN THE SKY, THE AIR IS COLD', t, 72.2, 74.6, COL.TEAL);
        K.topTag('drops', 'VAPOUR → TINY WATER DROPLETS', t, 74.7, 79.6, COL.BLUE);
        bubbleAt('brr', 'BRRR!', 1450, 330, t, 73.6, 75.2, 110, RAIN, 6);
        return cyc;
      }],
      // "Millions of droplets crowd together... and make a cloud! That's called condensation."
      [79.64, 85.9, (t) => {
        cyc.set(t, { vapour: 1, form: 0.6 + 0.4 * sm(79.7, 83.1, t), river: 0.8 });
        ride(t, CLOUD0, { smile: 1, brow: 0.5 }, 1.6);
        camMove(t, 79.64, 85.9, [CLOUD_AT.x + 2, CLOUD_AT.y - 1.5, 9], [CLOUD_AT.x + 1, CLOUD_AT.y - 0.5, 0], [CLOUD_AT.x + 1, CLOUD_AT.y - 1, 19], [CLOUD_AT.x + 0.5, CLOUD_AT.y - 0.5, 0], 48);
        K.topTag('mil', 'MILLIONS OF DROPLETS CROWD TOGETHER', t, 79.7, 82.6, COL.BLUE);
        bubbleAt('cloud', 'A CLOUD!', 1450, 330, t, 82.7, 84.2, 120, RAIN, 4);
        title('cond', 'CONDENSATION!', t, 84.3, 85.88, BUB.purple, 130, 230);
        return cyc;
      }],
      // "In Malaysia, from November to March, strong winds called the northeast monsoon blow across the South China Sea."
      [85.9, 93.56, (t) => {
        map.set(t, { blow: 0, dark: 0.3, wind: sm(89.0, 89.8, t) });
        camMove(t, 85.9, 93.56, [2, 19, 9], [2, 0, -1], [4, 17, 8], [4, 0, -1.5], 50);
        flashIn(t, 85.9);
        K.pinTag('my', 'MALAYSIA', scr(geo(102, 4.2, 0.2)), t, 86.2, 93.5, { bg: COL.GREEN }, 0);
        K.pinTag('myb', 'MALAYSIA', scr(geo(115, 3.4, 0.2)), t, 86.4, 93.5, { bg: COL.GREEN }, 0);
        K.topTag('nov', 'NOVEMBER → MARCH', t, 87.1, 93.5, COL.PURPLE);
        K.pinTag('nem', 'NORTHEAST MONSOON WINDS', scr(geo(116, 12.5, 0.6)), t, 89.6, 93.5, { bg: COL.BLUE }, -40);
        K.pinTag('scs', 'SOUTH CHINA SEA', scr(geo(110, 8, 0)), t, 92.4, 93.5, { bg: COL.TEAL }, 60);
        return map;
      }],
      // "They push huge, dark rain clouds towards the east coast. That's the monsoon season!"
      [93.56, 99.62, (t) => {
        map.set(t, { blow: sm(93.6, 97.4, t), dark: 0.85, wind: 1, rain: sm(96.6, 97.6, t) });
        camMove(t, 93.56, 99.62, [4, 17, 8], [4, 0, -1.5], [-0.5, 10, 6.5], [-1.5, 0, -0.5], 50);
        K.topTag('dark', 'HUGE, DARK RAIN CLOUDS', t, 94.4, 96.8, '#5a6476');
        K.pinTag('ec', 'EAST COAST', scr(geo(103.6, 4.3, 0.3)), t, 96.9, 99.6, { bg: COL.ORANGE }, -10);
        title('mons', 'MONSOON SEASON!', t, 98.4, 99.6, RAIN, 120, 230);
        return map;
      }],
      // "But wait... these clouds are getting heavier... and darker..."
      [99.62, 104.5, (t) => {
        cyc.set(t, { vapour: 0.6, form: 1, dark: sm(100.5, 104.2, t), river: 0.8 });
        ride(t, CLOUD0, { brow: -0.5, smile: 0.2, headPitch: -0.3, lookY: 0.5 });
        camMove(t, 99.62, 104.5, [CLOUD_AT.x + 1.6, CLOUD_AT.y - 2.2, 6], [CLOUD_AT.x + 1, CLOUD_AT.y - 0.5, 0], [CLOUD_AT.x + 1.4, CLOUD_AT.y - 2.4, 4.6], [CLOUD_AT.x + 0.9, CLOUD_AT.y - 0.3, 0], 48);
        flashIn(t, 99.62, '40,46,60');
        bubbleAt('wait', 'BUT WAIT...', 1400, 260, t, 99.7, 101.3, 110, BUB.orange, 4);
        bubbleAt('dark2', 'HEAVIER...\nAND DARKER!', 1400, 260, t, 101.4, 104.48, 105, { top: '#e8ecf4', bot: '#5a6476' }, -3);
        return cyc;
      }],

      // ------------------------------------------------------------- SECRET 2
      // "Secret number two... the ground gets full!"
      [104.5, 108.3, (t) => {
        gnd.set(t, {});
        camMove(t, 104.5, 108.3, [0, 4.5, 13], [0, -0.6, 0], [0, 3.8, 11], [0, -0.6, 0], 45);
        secret(t, 2, 'THE GROUND\nGETS FULL!', 104.5, 108.28, BUB.green);
        return gnd;
      }],
      // "Inside the cloud, tiny droplets bump into each other and join together. They grow bigger and bigger, until they're too heavy to float."
      [108.3, 116.94, (t) => {
        drop.set(t, sm(109.8, 115.6, t), 0);
        drop.aff.root.position.set(-2.8, 3.2, 1.5);
        drop.aff.pose({ yaw: 0.6, blink: blinkAt(t, 5), talk: K.talk(t), smile: 0.9, brow: 0.5, ...POSES.thinkR });
        camMove(t, 108.3, 116.94, [-0.6, 4.4, 11], [-0.6, 3.9, 0], [-0.4, 4.2, 9.5], [-0.4, 3.9, 0], 48);
        flashIn(t, 108.3);
        K.topTag('inside', 'INSIDE THE CLOUD', t, 108.4, 109.7, COL.PURPLE);
        K.topTag('join', 'DROPLETS BUMP AND JOIN TOGETHER', t, 109.8, 113.2, COL.BLUE);
        K.topTag('big', 'BIGGER... AND BIGGER!', t, 113.26, 115.5, COL.ORANGE);
        bubbleAt('heavy', 'TOO HEAVY\nTO FLOAT!', 1480, 330, t, 115.5, 116.92, 100, BUB.orange, 4);
        return drop;
      }],
      // "Then... SPLASH!"
      [116.94, 119.04, (t) => {
        drop.set(t, 1, sm(117.3, 118.6, t));
        drop.aff.root.position.set(-2.8, 3.2, 1.5);
        drop.aff.pose({ yaw: 0.6, blink: 0, talk: K.talk(t), wow: 0.9, brow: 0.9, ...armsUp });
        lookCam(V(-0.4, 3.6, 10), V(-0.4, 2.2, 0), 50);
        title('splash', 'SPLASH!', t, 118.0, 119.02, RAIN, 170, 260);
        K.flash(inv(118.0, 118.2, t) * (1 - inv(118.2, 118.6, t)) * 0.6, '220,240,255');
        return drop;
      }],
      // "They fall as rain!"
      [119.04, 120.98, (t) => {
        cyc.set(t, { vapour: 0.3, form: 1, dark: 1, rain: 1, river: 0.9 });
        lookCam(V(CLOUD_AT.x + 2, 6.5, 24), V(CLOUD_AT.x + 1.5, 6.5, 0), 50);
        cyc.rider.position.set(0, -50, 0);
        title('rain', 'RAIN!', t, 119.6, 120.96, RAIN, 150, 230);
        return cyc;
      }],
      // "When rain lands on the ground, the soil soaks it up, just like a sponge. Trees and grass drink it too."
      [120.98, 127.42, (t) => {
        gnd.set(t, { rain: 1, soak: 0.35 * sm(121.6, 127.4, t) });
        camMove(t, 120.98, 127.42, [-3.2, 2.6, 8.5], [-3.2, -0.6, 0], [-3.4, 2.0, 6.6], [-3.2, -0.5, 0], 45);
        flashIn(t, 120.98);
        K.pinTag('soil', 'SOIL', scr(V(-4.8, -1.0, 1.5)), t, 122.8, 127.4, { bg: COL.BROWN }, 0);
        title('sponge', 'JUST LIKE A SPONGE!', t, 124.2, 125.9, BUB.orange, 100, 200);
        K.topTag('drink', 'TREES AND GRASS DRINK IT TOO', t, 126.0, 127.4, COL.GREEN);
        return gnd;
      }],
      // "But when it rains for days and days, the soil gets completely full. It can't soak up any more!"
      [127.42, 134.54, (t) => {
        gnd.set(t, { rain: 1, soak: 0.35 + 0.65 * sm(128, 131.9, t) });
        camMove(t, 127.42, 134.54, [-3.4, 2.0, 6.6], [-3.2, -0.5, 0], [-3.0, 1.6, 6.0], [-3.2, -0.7, 0], 45);
        K.topTag('days2', 'RAIN FOR DAYS AND DAYS...', t, 127.5, 130.4, COL.BLUE);
        title('full', 'COMPLETELY FULL!', t, 130.9, 134.52, BUB.orange, 110, 200);
        K.measure(scr(V(-0.5, -2.2, 1.6)), scr(V(-0.5, -0.05, 1.6)), 'FULL!', sm(131.0, 131.9, t), COL.BLUE);
        return gnd;
      }],
      // "So the water runs over the top of the ground instead."
      [134.54, 137.74, (t) => {
        gnd.set(t, { rain: 1, soak: 1, run: sm(134.6, 135.6, t) });
        camMove(t, 134.54, 137.74, [-2.4, 2.4, 6.2], [-2.6, 0, 0], [-1.6, 2.2, 5.8], [-1.8, 0, 0], 45);
        K.topTag('runs', 'THE WATER RUNS OVER THE TOP!', t, 135.4, 137.7, COL.BLUE);
        if (t > 135.5) K.arrow(scr(V(-5, 0.6, 1.5)), scr(V(-0.6, 0.6, 1.5)), easeOut(inv(135.5, 136.5, t)), COL.BLUE);
        return gnd;
      }],
      // "And in towns, there are roads, car parks and concrete everywhere. Water can't sink into them at all!"
      [137.74, 145.02, (t) => {
        gnd.set(t, { rain: 0.5, soak: 1, run: 0.6, townRain: 1, pool: 0.4 * sm(142.4, 145, t) });
        camMove(t, 137.74, 145.02, [0, 3.2, 9.5], [0.5, -0.5, 0], [3.2, 2.4, 6.6], [3.2, -0.4, 0], 45);
        K.topTag('towns', 'IN TOWNS...', t, 137.8, 139.4, COL.GREY);
        K.pinTag('roads', 'ROADS', scr(V(TOWN_AT.x - 1.4, 0.1, 0.4)), t, 139.7, 145, { bg: '#3a3e48' }, -60);
        K.pinTag('cp', 'CAR PARKS', scr(V(TOWN_AT.x + 1.3, 0.1, -0.9)), t, 140.46, 145, { bg: COL.GREY }, -120);
        K.pinTag('conc', 'CONCRETE', scr(V(TOWN_AT.x, -1.1, 1.5)), t, 141.28, 145, { bg: COL.GREY }, 0);
        title('sink', "WATER CAN'T SINK IN!", t, 142.6, 145.0, RAIN, 100, 200);
        return gnd;
      }],
      // "And if the drains are blocked with rubbish, the water has nowhere to go."
      [145.02, 149.88, (t) => {
        gnd.set(t, { rain: 0.3, soak: 1, run: 0.6, townRain: 1, pool: 0.4 + 0.6 * sm(146.6, 149.6, t) });
        camMove(t, 145.02, 149.88, [5.0, 1.6, 4.4], [4.0, 0, 1.2], [4.6, 1.9, 4.8], [3.6, 0.1, 1.0], 45);
        K.pinTag('drain', 'BLOCKED DRAIN!', scr(V(TOWN_AT.x + 1.5, 0.15, 1.25)), t, 146.1, 149.86, { bg: COL.RED }, -110);
        title('nowhere', 'NOWHERE TO GO!', t, 148.1, 149.86, DANGER, 110, 200);
        return gnd;
      }],
      // "So where does all that water go? It all flows... to the river!"
      [149.88, 155.22, (t) => {
        riv.set(t, { level: 0.5, inflow: sm(152.6, 153.6, t), rain: 0.7 });
        camMove(t, 149.88, 155.22, [-6, 13, 17], [-2, 0, 0], [-3, 10, 14], [-1, 0, 0], 50);
        flashIn(t, 149.88);
        bubbleAt('wgo', 'WHERE DOES ALL\nTHAT WATER GO?', 1300, 240, t, 150.0, 152.7, 95, RAIN, 3);
        title('toriv', 'TO THE RIVER!', t, 153.9, 155.2, RAIN, 130, 230);
        return riv;
      }],

      // ------------------------------------------------------------- SECRET 3
      // "Secret number three... the river overflows!"
      [155.22, 159.02, (t) => {
        riv.set(t, { level: 0.5, inflow: 0.5, rain: 0.5 });
        camMove(t, 155.22, 159.02, [-3, 10, 14], [-1, 0, 0], [-1, 9, 12], [0, 0, 0], 50);
        secret(t, 3, 'THE RIVER\nOVERFLOWS!', 155.22, 159.0);
        return riv;
      }],
      // "A river is like a giant pipe, carrying water from the hills down to the sea."
      [159.02, 163.74, (t) => {
        riv.set(t, { level: 0.5, inflow: 0, rain: 0.2, speed: 0.12 });
        camMove(t, 159.02, 163.74, [-20, 7, 9], [-12, 0.5, 0], [6, 6.5, 9], [14, 0.5, 0], 50);
        K.topTag('pipe', 'A RIVER IS LIKE A GIANT PIPE', t, 159.1, 163.7, COL.BLUE);
        K.pinTag('hills', 'HILLS', scr(V(-36, 6, -9)), t, 162.3, 163.72, { bg: COL.GREEN }, 0);
        K.pinTag('seaR', 'SEA', scr(V(MOUTH_X + 6, 0.5, 0)), t, 163.3, 163.72, { bg: COL.BLUE }, -40);
        return riv;
      }],
      // "But during the monsoon, water pours into the river faster than the river can carry it away."
      [163.74, 169.6, (t) => {
        riv.set(t, { level: lerp(0.5, 0.65, inv(163.74, 169.6, t)), inflow: sm(165.8, 166.6, t), rain: 1 });
        camMove(t, 163.74, 169.6, [-4, 10, 13], [-2, 0, 0], [-2, 8.5, 11], [-1, 0.3, 0], 50);
        flashIn(t, 163.74, '60,70,90');
        K.topTag('mon2', 'DURING THE MONSOON...', t, 163.8, 166.0, COL.PURPLE);
        K.topTag('faster', 'WATER POURS IN FASTER THAN IT CAN FLOW AWAY', t, 166.1, 169.58, COL.ORANGE);
        return riv;
      }],
      // "The river gets higher... and higher... until it spills over its banks!"
      [169.6, 175.08, (t) => {
        riv.set(t, { level: lerp(0.65, BANK + 0.22, sm(169.8, 174.4, t)), inflow: 1, rain: 1 });
        camMove(t, 169.6, 175.08, [-1, 5.0, 9], [-1, 0.5, 0], [0, 6.5, 11.5], [-1, 0.5, 0], 48);
        K.tagAt('h1', 'HIGHER...', 560, 140, t, 170.3, 175.06, COL.BLUE);
        K.tagAt('h2', '...AND HIGHER!', 1360, 140, t, 171.9, 175.06, COL.ORANGE);
        title('spill', 'IT SPILLS OVER ITS BANKS!', t, 173.3, 175.06, FLOOD, 100, 290);
        return riv;
      }],
      // "And sometimes, the sea has a very high tide. Then the river can't flow out to the sea quickly, so the water backs up even more."
      [175.08, 183.58, (t) => {
        riv.set(t, { level: BANK + 0.22 + 0.13 * sm(178.6, 183, t), inflow: 1, rain: 0.8, tide: sm(176.6, 178.4, t) });
        camMove(t, 175.08, 183.58, [9, 6.5, 12], [MOUTH_X + 1, 0.3, 0], [5, 7, 13], [MOUTH_X - 3, 0.5, 0], 48);
        K.pinTag('tide', 'VERY HIGH TIDE!', scr(V(MOUTH_X + 5, 0.6, -2)), t, 177.5, 183.5, { bg: COL.TEAL }, -80);
        K.topTag('cant', "THE RIVER CAN'T FLOW OUT QUICKLY", t, 178.7, 181.3, COL.BLUE);
        title('back', 'THE WATER BACKS UP!', t, 181.4, 183.56, RAIN, 100, 260);
        if (t > 181.4) K.arrow(scr(V(MOUTH_X - 1, 1.6, 0)), scr(V(MOUTH_X - 8, 1.6, 0)), easeOut(inv(181.4, 182.2, t)), COL.ORANGE);
        return riv;
      }],
      // "And that... is a FLOOD!"
      [183.58, 186.62, (t) => {
        riv.set(t, { level: BANK + 0.4 * sm(183.6, 185.6, t) + 0.35, inflow: 1, rain: 1, tide: 1 });
        camMove(t, 183.58, 186.62, [-2, 7, 13], [-1, 0, 0], [-4, 11, 19], [-1, 0, 0], 50);
        title('flood', 'AND THAT IS\nA FLOOD!', t, 185.0, 186.6, FLOOD, 150, 230);
        K.flash(inv(185.0, 185.15, t) * (1 - inv(185.15, 185.6, t)) * 0.5);
        return riv;
      }],

      // ------------------------------------------------------------ BACK HOME
      // "Now I understand why the water reached Atuk's stairs! And guess what?"
      [186.62, 190.6, (t) => {
        KP(t, { smile: 1, brow: 0.6, ...(t > 189.4 ? POSES.thinkR : {}) }, { level: 1.05, rain: 0.6 });
        closeOn(kp.aff, 5.44, -0.9, 40);
        flashIn(t, 186.62);
        bubbleAt('und', 'NOW I UNDERSTAND!', 1300, 260, t, 186.8, 189.3, 105, BUB.green, -3);
        bubbleAt('gw', 'GUESS WHAT?', 1300, 260, t, 189.4, 190.58, 115, BUB.orange, 3);
        return kp;
      }],
      // "Atuk's house stands on tall wooden legs, called stilts."
      [190.6, 194.48, (t) => {
        KP(t, { smile: 1 }, { level: 0.85, rain: 0.5 });
        camMove(t, 190.6, 194.48, [-6.5, 1.6, 6], [-2.5, 1.2, -2], [-5.5, 1.3, 4.8], [-2.2, 1.0, -2], 45);
        const s = scr(V(HOUSE_AT.x - 3.3, 1.2, HOUSE_AT.z + 2.4));
        K.pinTag('stilts', 'STILTS', s, t, 193.4, 194.46, { bg: COL.BROWN }, -170);
        K.topTag('legs', 'TALL WOODEN LEGS', t, 191.6, 194.46, COL.BROWN);
        if (t > 193.4) K.arrow({ x: s.x, y: s.y - 130 }, { x: s.x, y: s.y - 20 }, easeOut(inv(193.4, 193.9, t)), COL.BROWN);
        return kp;
      }],
      // "Traditional Malay houses are built up high, so floodwater can flow underneath. Clever, right?"
      [194.48, 200.62, (t) => {
        KP(t, { smile: 1, ...(t > 198.9 ? POSES.thumbsUpR : {}) }, { level: 0.85, rain: 0.4 });
        if (t < 198.9) camMove(t, 194.48, 198.9, [9, 2.2, 6], [0, 1.6, -3], [8, 3.0, 9], [0, 1.8, -2.5], 45);
        else closeOn(kp.aff, 4.8, -0.9, 40);
        K.topTag('high', 'BUILT UP HIGH!', t, 194.6, 197.1, COL.BROWN);
        if (t > 197.1 && t < 198.9) {
          const q = inv(197.1, 198.0, t);
          K.arrow(scr(V(-5, 0.95, -1.0)), scr(V(5, 0.95, -1.0)), easeOut(q), COL.BLUE);
          K.tagAt('under', 'FLOODWATER FLOWS UNDERNEATH', W / 2, 140, t, 197.2, 198.88, COL.BLUE);
        }
        bubbleAt('clever', 'CLEVER, RIGHT?', 1300, 280, t, 199.0, 200.6, 115, BUB.green, 3);
        return kp;
      }],

      // ----------------------------------------------------------- EXPERIMENT
      // "Now, let's try an experiment at home! Ask a grown-up to help you. You need a sponge, a plate, and a cup of water."
      [200.62, 208.22, (t) => {
        EX(t, { smile: 1, brow: 0.5, ...(t < 203 ? POSES.waveR(t) : {}) }, { cupK: 1 });
        camMove(t, 200.62, 208.22, [0.2, 2.4, 5.2], [0.1, 1.2, 0], [0.4, 2.1, 4.2], [0.3, 1.1, 0], 45);
        flashIn(t, 200.62);
        K.topTag('try', "LET'S TRY AN EXPERIMENT!", t, 200.8, 203.0, COL.GREEN);
        K.topTag('grown', 'ASK A GROWN-UP TO HELP YOU', t, 203.0, 204.8, COL.PINK);
        K.pinTag('spg', 'SPONGE', scr(V(SPONGE_AT.x, TABLE_Y + 0.4, SPONGE_AT.z)), t, 205.5, 208.2, { bg: COL.GOLD }, -90);
        K.pinTag('plt', 'PLATE', scr(V(PLATE_AT.x, TABLE_Y + 0.1, PLATE_AT.z)), t, 206.5, 208.2, { bg: COL.BLUE }, -90);
        K.pinTag('cup', 'CUP OF WATER', scr(V(SPONGE_AT.x - 0.35, TABLE_Y + 1.2, SPONGE_AT.z)), t, 207.3, 208.2, { bg: COL.TEAL }, -80);
        return ex;
      }],
      // "First, pour a little water onto a dry sponge. See? It soaks it all up, just like the soil!"
      [208.22, 214.78, (t) => {
        const pour = keys(t, [[209.0, 0], [209.5, 0.75], [211.2, 0.75], [211.6, 0]]);
        EX(t, { smile: 0.9, brow: 0.4, headPitch: 0.25 }, { target: 'sponge', pour, wet: 0.5 * sm(209.5, 211.4, t) });
        camMove(t, 208.22, 214.78, [-0.1, 1.95, 2.3], [-0.2, 1.15, 0.1], [0.0, 1.8, 2.0], [-0.2, 1.1, 0.1], 42);
        K.topTag('dry', 'POUR A LITTLE WATER ON A DRY SPONGE', t, 208.3, 211.4, COL.GOLD);
        title('soaks', 'IT SOAKS IT ALL UP!', t, 212.3, 214.0, BUB.green, 100, 220);
        K.tagAt('likesoil', '= JUST LIKE THE SOIL!', W / 2, 400, t, 213.9, 214.76, COL.BROWN);
        return ex;
      }],
      // "Now keep pouring... The sponge gets full, and the water starts running off! That's what happens when it rains for days."
      [214.78, 222.4, (t) => {
        const pour = keys(t, [[214.9, 0], [215.4, 0.8], [219.6, 0.8], [220.0, 0]]);
        EX(t, { wow: keys(t, [[218.3, 0], [218.5, 0.8], [219.3, 0.8], [219.6, 0]]), brow: 0.6 }, { target: 'sponge', pour, wet: 0.5 + 0.5 * sm(215.4, 217.6, t), over: sm(217.8, 219.2, t) });
        camMove(t, 214.78, 222.4, [0.0, 1.8, 2.0], [-0.2, 1.1, 0.1], [0.4, 1.9, 2.6], [0.0, 1.0, 0.3], 42);
        K.topTag('keep', 'KEEP POURING...', t, 214.9, 217.5, COL.BLUE);
        title('runoff', 'FULL! THE WATER RUNS OFF!', t, 217.6, 219.8, RAIN, 100, 220);
        K.topTag('daysR', 'THAT\'S WHAT HAPPENS WHEN IT RAINS FOR DAYS', t, 219.9, 222.38, COL.ORANGE);
        return ex;
      }],
      // "Now pour some water onto the plate. The water runs straight off! That's just like the roads and concrete in a town. Easy!"
      [222.4, 231.42, (t) => {
        const pour = keys(t, [[222.9, 0], [223.4, 0.8], [226.0, 0.8], [226.4, 0]]);
        EX(t, { smile: 1, brow: 0.5, ...(t > 230.2 ? POSES.thumbsUpR : {}) }, { target: 'plate', pour, wet: 1, plateRun: sm(223.6, 225.4, t) });
        if (t < 230.2) camMove(t, 222.4, 230.2, [1.5, 1.85, 2.3], [1.3, 1.05, 0.1], [1.6, 1.75, 2.0], [1.4, 1.0, 0.2], 42);
        else camMove(t, 230.2, 231.42, [0.0, 2.2, 4.6], [-0.3, 1.2, 0], [0.0, 2.1, 4.2], [-0.4, 1.2, 0], 42);
        K.topTag('plate', 'NOW POUR WATER ON THE PLATE', t, 222.5, 224.6, COL.BLUE);
        title('straight', 'IT RUNS STRAIGHT OFF!', t, 224.7, 226.7, RAIN, 100, 220);
        K.topTag('roadsC', '= JUST LIKE ROADS AND CONCRETE!', t, 226.8, 230.0, COL.GREY);
        bubbleAt('easy', 'EASY!', 1350, 280, t, 230.2, 231.4, 140, BUB.green, 4);
        return ex;
      }],

      // --------------------------------------------------------------- SAFETY
      // "But remember, floods can be dangerous. Never play or swim in floodwater."
      [231.42, 236.84, (t) => {
        KP(t, { ...(t > 234.2 ? POSES.wagR(t) : {}), brow: -0.3, smile: 0.3 }, { level: 1.05, rain: 0.6 });
        camMove(t, 231.42, 236.84, [3.0, 2.8, 7.5], [0.3, 2.3, -1.5], [1.5, 2.9, 4.2], [0.3, 2.4, -1.3], 42);
        flashIn(t, 231.42, '255,220,220');
        K.topTag('dang', 'FLOODS CAN BE DANGEROUS', t, 231.6, 234.2, COL.RED);
        title('never', 'NEVER PLAY OR SWIM\nIN FLOODWATER!', t, 234.24, 236.82, DANGER, 100, 220);
        return kp;
      }],
      // "The water can flow very fast, and it can hide sharp things, germs, electric wires, and even snakes!"
      [236.84, 244.8, (t) => {
        KP(t, { brow: 0.4, smile: 0.2 }, { level: 1.05, rain: 0.5 });
        camMove(t, 236.84, 244.8, [6, 2.4, 11], [2, 0.8, 3], [3, 2.0, 10], [0, 0.8, 3], 45);
        const items = [['fast', 'FAST WATER', 237.88, 420, 230, COL.BLUE], ['sharp', 'SHARP THINGS', 239.92, 1500, 230, COL.ORANGE], ['germs', 'GERMS', 240.9, 420, 470, COL.GREEN], ['wires', 'ELECTRIC WIRES', 242.22, 1500, 470, COL.GOLD], ['snakes', 'SNAKES!', 243.64, W / 2, 330, COL.RED]];
        items.forEach(([id, text, a, x, y, c]) => K.tagAt(id, '⚠ ' + text, x, y, t, a, 244.78, c));
        return kp;
      }],
      // "Always stay with your family, listen to the grown-ups, and move to a safe place when they tell you."
      [244.8, 250.26, (t) => {
        ST(t, { smile: 0.9, brow: 0.3, ...(t > 248.4 ? POSES.thumbsUpR : {}) });
        closeOn(st.aff, 3.6, -1.1, 40);
        flashIn(t, 244.8);
        K.tagAt('fam', 'STAY WITH YOUR FAMILY', 1300, 200, t, 245.0, 250.24, COL.GREEN);
        K.tagAt('lis', 'LISTEN TO THE GROWN-UPS', 1300, 340, t, 246.4, 250.24, COL.BLUE);
        K.tagAt('safe', 'MOVE TO A SAFE PLACE', 1300, 480, t, 248.5, 250.24, COL.ORANGE);
        return st;
      }],
      // "Grown-ups can also pack an emergency bag, with a torch, drinking water, medicine and dry clothes."
      [250.26, 256.5, (t) => {
        const n = [253.18, 253.96, 254.92, 255.58].reduce((s, a) => s + easeOut(inv(a - 0.1, a + 0.4, t)), 0);
        ST(t, { smile: 1, brow: 0.4, armR: { reach: [-0.7, 1.1, 0.6], pole: [-1, -0.5, -0.3] } }, { bagK: easeOut(inv(251.6, 252.2, t)), items: n }, A_ST, 0.35);
        camMove(t, 250.26, 256.5, [1.0, 2.0, 5.6], [1.1, 1.3, 0], [1.6, 2.0, 4.8], [1.6, 1.4, 0], 42);
        K.tagAt('bag', 'EMERGENCY BAG', W / 2, 110, t, 251.7, 256.48, COL.RED);
        const it = (i) => scr(V(1.15 + i * 0.8, 1.75 + (i % 2) * 0.25, 0.55));
        [['torch', 'TORCH', 253.18], ['water', 'DRINKING WATER', 253.96], ['med', 'MEDICINE', 254.92], ['cloth', 'DRY CLOTHES', 255.58]].forEach(([id, text, a], i) => {
          K.pinTag(id, text, it(i), t, a + 0.1, 256.48, { bg: [COL.GOLD, COL.BLUE, COL.RED, COL.GREEN][i] }, i % 2 ? 110 : -110);
        });
        return st;
      }],

      // ----------------------------------------------------------------- QUIZ
      // "Quiz time!"
      [256.5, 258.26, (t) => {
        ST(t, { ...armsUp, smile: 1, brow: 0.8 });
        camMove(t, 256.5, 258.26, [0, 2.6, 8], [0, 1.6, 0], [0, 2.2, 6.2], [0, 1.5, 0], 40);
        flashIn(t, 256.5);
        title('quiz', 'QUIZ TIME!', t, 256.55, 258.24, BUB.purple, 170, 250);
        K.ov.sparkles(t, { n: 34, seed: 9, y: 60, h: 900, a: inv(256.5, 256.8, t) });
        return st;
      }],
      // Q1 "What is the rainy season with strong winds called? ... Three... two... one... The monsoon!"
      [258.26, 266.8, (t) => {
        ST(t, { ...(t < 262 ? POSES.thinkR : t > 264.9 ? POSES.thumbsUpR : {}), smile: 0.9, brow: 0.4 });
        closeOn(st.aff, 5.4, -1.9, 40);
        flashIn(t, 258.26);
        K.tagAt('q1', 'QUESTION 1', 600, 120, t, 258.3, 266.78, COL.PURPLE);
        bubbleAt('q1t', 'WHAT IS THE RAINY\nSEASON WITH STRONG\nWINDS CALLED?', 600, 220, t, 259.1, 262.2, 80, RAIN, 0);
        count(t, [262.32, 263.18, 264.26], 600, 520);
        bubbleAt('a1', 'THE MONSOON!', 600, 330, t, 264.94, 266.78, 115, BUB.green, -3);
        K.ov.sparkles(t, { n: 20, seed: 11, x: 200, y: 100, w: 900, h: 600, a: inv(264.94, 265.2, t) });
        return st;
      }],
      // Q2 "Why do towns flood so quickly? ... Because roads and concrete can't soak up water!"
      [266.8, 275.82, (t) => {
        ST(t, { ...(t < 270 ? POSES.thinkR : t > 272.6 ? POSES.thumbsUpR : {}), smile: 0.9, brow: 0.4 });
        closeOn(st.aff, 5.4, -1.9, 40);
        flashIn(t, 266.8);
        K.tagAt('q2', 'QUESTION 2', 600, 120, t, 266.85, 275.8, COL.PURPLE);
        bubbleAt('q2t', 'WHY DO TOWNS FLOOD\nSO QUICKLY?', 600, 230, t, 267.7, 270.1, 90, RAIN, 0);
        count(t, [270.18, 271.02, 272.22], 600, 470);
        bubbleAt('a2', "ROADS AND CONCRETE\nCAN'T SOAK UP WATER!", 600, 300, t, 272.6, 275.8, 90, BUB.green, -2);
        return st;
      }],
      // Q3 "Can we play in floodwater? ... NO WAY!"
      [275.82, 284.6, (t) => {
        ST(t, { ...(t < 279 ? POSES.thinkR : t > 282 ? POSES.wagR(t) : {}), smile: 0.9, brow: t > 282 ? -0.2 : 0.4 });
        closeOn(st.aff, 5.4, -1.9, 40);
        flashIn(t, 275.82);
        K.tagAt('q3', 'QUESTION 3', 600, 120, t, 275.9, 284.58, COL.PURPLE);
        bubbleAt('q3t', 'CAN WE PLAY\nIN FLOODWATER?', 600, 230, t, 276.6, 279.3, 100, RAIN, 0);
        count(t, [279.4, 280.2, 281.24], 600, 470);
        bubbleAt('a3', 'NO WAY!', 600, 300, t, 282.0, 284.58, 170, DANGER, -4);
        return st;
      }],

      // ---------------------------------------------------------- DID YOU KNOW
      // "Did you know?"
      [284.6, 286.12, (t) => {
        ST(t, { ...POSES.thinkR, smile: 0.8, brow: 0.6 }, { balK: easeOut(inv(285.0, 286.0, t)) }, V(0, 0, 2.6));
        lookCam(V(0, 4.4, 17), V(0, 3.6, -2), 45);
        flashIn(t, 284.6);
        title('dyk', 'DID YOU KNOW?', t, 284.65, 286.1, BUB.orange, 130, 200);
        return st;
      }],
      // "Even one small, fluffy cloud can hold water as heavy as about one hundred elephants! That's why heavy rain can bring SO much water!"
      [286.12, 295.86, (t) => {
        const ele = sm(288.6, 291.1, t);
        ST(t, { wow: keys(t, [[291.0, 0], [291.2, 1], [292.3, 1], [292.6, 0]]), smile: 1, brow: 0.7 }, { balK: 1, eleK: ele, tilt: lerp(0.18, 0, sm(290.4, 291.4, t)) }, V(0, 0, 2.6));
        camMove(t, 286.12, 295.86, [0, 4.4, 17], [0, 3.6, -2], [0, 4.0, 15], [0, 3.4, -2], 45);
        K.pinTag('one', '1 SMALL CLOUD', scr(V(-5, 5.4, -2)), t, 286.7, 295.84, { bg: COL.BLUE }, -40);
        K.pinTag('ele', '≈ 100 ELEPHANTS!', scr(V(5, 5.4, -2)), t, 290.5, 295.84, { bg: COL.PURPLE }, -40);
        K.topTag('why', "THAT'S WHY HEAVY RAIN BRINGS SO MUCH WATER!", t, 292.66, 295.84, COL.ORANGE);
        return st;
      }],

      // ----------------------------------------------------------------- WRAP
      // "Waaah! So floods happen when lots of rain falls, the ground gets full, and the river overflows!"
      [295.86, 302.76, (t) => {
        KP(t, { wow: keys(t, [[295.86, 0], [296.0, 1], [296.5, 1], [296.7, 0]]), smile: 1, brow: 0.7, ...(t > 301.5 ? POSES.thumbsUpR : {}) }, { level: -0.3, rain: 0, sun: 1 });
        camMove(t, 295.86, 302.76, [4.5, 3.2, 10.5], [0, 2.4, -2], [3.2, 2.9, 8.0], [0.2, 2.5, -1.8], 42);
        flashIn(t, 295.86);
        bubbleAt('waah', 'WAAAH!', 1400, 280, t, 295.9, 297.2, 150, BUB.orange, 5);
        [['r1', '1 · LOTS OF RAIN', 298.46, 420, COL.BLUE], ['r2', '2 · THE GROUND GETS FULL', 299.92, W / 2, COL.BROWN], ['r3', '3 · THE RIVER OVERFLOWS', 301.3, 1500, COL.ORANGE]].forEach(([id, text, a, x, c]) => K.tagAt(id, text, x, 140, t, a, 302.74, c));
        return kp;
      }],
      // "Little questions... big discoveries!"
      [302.76, 305.44, (t) => {
        KP(t, { ...armsUp, smile: 1, brow: 0.8 }, { level: -0.3, rain: 0, sun: 1 });
        closeOn(kp.aff, 5.44, -0.9, 40);
        title('tag', 'LITTLE QUESTIONS...\nBIG DISCOVERIES!', t, 302.8, 305.42, BUB.orange, 100, 230);
        K.ov.sparkles(t, { n: 30, seed: 13, y: 60, h: 900, a: inv(302.8, 303.1, t) });
        return kp;
      }],
      // "Next time, I'm going to shrink down and travel inside my own tummy!"
      [305.44, 310.08, (t) => {
        KP(t, { smile: 1, brow: 0.6, armR: { reach: [-0.15, 0.85, 0.5], pole: [-1, -0.5, -0.3] }, armL: { reach: [0.15, 0.85, 0.5], pole: [1, -0.5, -0.3] } }, { level: -0.3, rain: 0, sun: 1 });
        closeOn(kp.aff, 6.08, -1.0, 40, -0.2);
        bubbleAt('next', 'NEXT TIME:\nINSIDE MY TUMMY!', 1300, 260, t, 305.5, 310.06, 100, BUB.pink, 3);
        return kp;
      }],
      // "What should we wonder about next?"
      [310.08, OUTRO, (t) => {
        KP(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 }, { level: -0.3, rain: 0, sun: 1 });
        closeOn(kp.aff, 5.6, -0.9, 40);
        K.qmarks(t, scr(headOf(kp.aff).add(V(0, 0.45, 0))), 310.1, OUTRO - 0.05, [[310.12, -260, -100, '#ffcf33', -12], [310.42, 250, -160, '#3fa2ff', 10], [310.72, 300, 60, '#ffcf33', 14]]);
        return kp;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    kp.set(1.5, { level: 1.1, rain: 1, slip: 0.3 });
    kp.aff.root.position.copy(A_KP);
    kp.aff.pose({ yaw: 0.1, wow: 1, brow: 0.9, armL: { reach: [0.55, 1.95, 0.3], pole: [1, -0.3, -0.5] }, armR: { reach: [-0.55, 1.95, 0.3], pole: [-1, -0.3, -0.5] } });
    kp.aff.root.updateMatrixWorld(true);
    K.lookCam(V(-1.5, 3.0, 9.5), V(-3.6, 2.0, -1.5), 45);
    return { world: kp, badge: 'THE CURIOUS AFFAN', title: 'WHY DO', title2: 'FLOODS\nHAPPEN?', style2: FLOOD, size1: 150, size2: 170, x: 520, y: 140, logo: false };
  },
});
void STILT; void SOIL_AT;
