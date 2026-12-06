// Shared shot builders for Episodes 094-114. Every episode opens and closes
// the same way (wide establishing shot, "Papa!", the question with question
// marks, "Jom ikut Affan", then "Waaah" with the answer bubble, a safety or
// kindness tip and the closing question marks), so those shots live here and
// each episode only writes its own hook and science shots.
//
// o = {
//   num,                 episode number for the tag
//   world,               the world returned by the shots
//   set(t, pose),        poses Affan (and anything else in the world) at t
//   head(),              Affan's head world position
//   close(d),            close-up camera on Affan, d = distance
//   wide(t, a, b),       establishing camera move for t in [a, b]
//   style,               bubble gradient for the question / answer
// }
export const POINT = { armL: { reach: [0.55, 1.15, 0.6], pole: [1, -0.5, -0.3], point: 1 } };

export function introShots(K, o, { papa: [pa, pb], hookAt, q: [qa, qb, qText, qSize = 96], jom: [ja, jb], zoom }) {
  const { V, lerp, inv, keys, easeOut, easeIn, POSES, scr } = K;
  return [
    [0, pa - 0.04, (t) => {
      o.set(t, { talk: 0 });
      o.wide(t, 0, pa - 0.04);
      K.epTag(t, o.num);
      return o.world;
    }],
    [pa - 0.04, hookAt, (t) => {
      o.set(t, { brow: 0.6, smile: 1, ...POINT });
      o.close(o.d ?? 3.4);
      K.papa(t, pa, pb);
      return o.world;
    }],
    { at: qa - 0.04, end: ja - 0.04, fn: (t) => {
      o.set(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 });
      o.close(o.d ?? 3.4);
      K.flash(1 - inv(qa - 0.04, qa + 0.2, t));
      K.qm3(t, scr(o.head().add(V(0, 0.45, 0))), qa, qb);
      K.bubble('kenapa', qText, t, qa + 0.04, ja - 0.06, 430, qSize, o.style);
      return o.world;
    } },
    { at: ja - 0.04, end: jb, fn: (t) => {
      const up = keys(t, [[ja, 0], [ja + 0.22, 1], [ja + 1.0, 1], [ja + 1.3, 0.6]], easeOut);
      o.set(t, { smile: 1, brow: 0.6, armL: { reach: [lerp(0.6, 0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [1, -0.3, -0.5] } });
      const h = o.head();
      const d = o.d ?? 3.4;
      const k = easeIn(inv(jb - 0.9, jb, t));
      const p0 = h.clone().add(V(0.35, 0.1, d)), l0 = h.clone().add(V(0, -0.35, 0));
      const [zp, zl] = zoom ? zoom() : [p0, l0];
      K.lookCam(p0.lerp(zp, k), l0.lerp(zl, k), 46);
      K.ov.swirl(t, K.W / 2, 820, inv(ja + 0.1, jb - 0.15, t));
      K.flash(inv(jb - 0.35, jb, t) ** 2, '255,248,236');
      return o.world;
    } },
  ];
}

export function outroShots(K, o, { waah: [wa, sumAt, sumText, sumSize = 100], tip: [ta, tipText, tipPose = {}, tipCam], apa: aa, OUTRO }) {
  const { V, inv, keys, POSES, scr } = K;
  const d = o.d ?? 3.4;
  return [
    [wa - 0.04, ta - 0.04, (t) => {
      const w = keys(t, [[wa, 0], [wa + 0.2, 1], [wa + 0.7, 1], [wa + 0.9, 0]]);
      o.set(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > wa + 0.9 ? POSES.thumbsUpR : {}) });
      o.close(t < wa + 0.9 ? d : d + 0.7);
      K.flash(1 - inv(wa - 0.04, wa + 0.22, t));
      K.bubble('waah', 'WAAAH!', t, wa + 0.02, wa + 0.84, 430, 140);
      K.bubble('jawab', sumText, t, sumAt, ta - 0.06, 430, sumSize, o.style);
      return o.world;
    }],
    [ta - 0.04, aa - 0.04, (t) => {
      o.set(t, { smile: 0.9, brow: 0.3, ...tipPose });
      if (tipCam) tipCam(t);
      else o.close(d + 0.3);
      K.tagAt('tip', tipText, K.W / 2, 360, t, ta, aa - 0.06, K.COL_TIP ?? '#2fbf5f', tipText.length > 24);
      return o.world;
    }],
    [aa - 0.04, OUTRO, (t) => {
      o.set(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 });
      o.close(d + 0.1);
      K.qmarks(t, scr(o.head().add(V(0, 0.45, 0))), aa, OUTRO - 0.05, [[aa + 0.05, -260, -100, '#ffcf33', -12], [aa + 0.35, 250, -160, '#3fa2ff', 10], [aa + 0.65, 300, 60, '#ffcf33', 14]]);
      return o.world;
    }],
  ];
}

// introShots returns two shot objects for the question and "Jom" so an episode
// can splice its hook shots in between; this turns them back into arrays.
export const asShot = (s) => (Array.isArray(s) ? s : [s.at, s.end, s.fn]);
