// Episode 135 sets:
//  - the Episode 052 park with a little camera on a tripod in front of
//    Affan (self-timer light, flash, a back screen where his photo pops up),
//    a small hand-held camera and Mama (v1 cast) for the tip;
//  - the light lab: a big cut-away camera seen from the side (lens barrel,
//    glass lens, the dark box and the sensor at the back) with Affan
//    standing in front as the object; rays of light leave his head (yellow)
//    and his feet (pink), go into the lens, bend and meet on the sensor,
//    where a small upside-down image of him appears;
//  - the sensor close-up: a chip made of a grid of tiny dots that light up
//    and fill with the colours of the photo;
//  - an eye cross-section (cornea, iris, lens, retina, optic nerve) floating
//    above the camera for "Tahu tak?";
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { rng, clamp } from '../../shared/core.js';
import { add, glow } from '../../shared/props.js';
import { std, makeStage } from '../../shared/epkit.js';
import { makeAffan } from '../../shared/affan.js';
import { park, A_PK } from '../_lib/b3sets.js';
import { makeMama } from '../038-bawang-menangis/worlds.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ------------------------------------------------------------- the photo
// a painted snapshot of Affan in the park (head and shoulders, 3:4)
export const PHOTO_W = 360, PHOTO_H = 480;
function rrect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}
function paintPhoto(g, w, h) {
  const sky = g.createLinearGradient(0, 0, 0, h * 0.6);
  sky.addColorStop(0, '#6fb8ff');
  sky.addColorStop(1, '#dff3ff');
  g.fillStyle = sky;
  g.fillRect(0, 0, w, h);
  // trees and bushes far away, then the grass
  g.fillStyle = '#3e9a4a';
  for (const [x, y, r] of [[20, 270, 70], [95, 250, 60], [300, 255, 70], [360, 280, 60], [200, 300, 40]]) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = '#2f7f3c';
  for (const [x, y, r] of [[-10, 330, 70], [370, 340, 70]]) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = '#e8203a';
  for (const [x, y] of [[25, 300], [48, 345], [330, 310], [352, 350]]) { g.beginPath(); g.arc(x, y, 11, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = '#6cc04a';
  g.fillRect(0, 330, w, h);
  const cx = w / 2, cy = 215, r = 92;
  // jacket, shirt and white edging
  g.fillStyle = '#1c2752';
  rrect(g, cx - 140, 345, 280, 200, 60);
  g.fill();
  g.fillStyle = '#e8906a';
  g.fillRect(cx - 34, 345, 68, 140);
  g.fillStyle = '#f4f2ee';
  g.fillRect(cx - 42, 352, 9, 130);
  g.fillRect(cx + 33, 352, 9, 130);
  g.fillStyle = '#f2915f';
  g.fillRect(cx - 132, 420, 50, 10);
  g.fillRect(cx + 82, 420, 50, 10);
  // neck and ears
  g.fillStyle = '#d98f68';
  g.fillRect(cx - 24, cy + 70, 48, 50);
  g.fillStyle = '#e8a57c';
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * r * 0.98, cy + 10, 16, 22, 0, 0, Math.PI * 2); g.fill(); }
  // hair back, face, fringe
  g.fillStyle = '#22160f';
  g.beginPath();
  g.ellipse(cx, cy - 22, r * 1.06, r * 0.92, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#e8a57c';
  g.beginPath();
  g.arc(cx, cy + 8, r * 0.96, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#22160f';
  g.beginPath();
  g.ellipse(cx, cy - 52, r * 1.0, r * 0.48, 0, Math.PI, Math.PI * 2);
  g.ellipse(cx, cy - 52, r * 1.0, r * 0.3, 0, 0, Math.PI);
  g.fill();
  g.strokeStyle = '#3a2618';
  g.lineWidth = 4;
  for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(cx + i * 24, cy - 100); g.quadraticCurveTo(cx + i * 26 + 8, cy - 70, cx + i * 22 - 4, cy - 30); g.stroke(); }
  // blush
  g.fillStyle = 'rgba(243,136,126,0.45)';
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * 52, cy + 48, 16, 10, 0, 0, Math.PI * 2); g.fill(); }
  // eyes behind the glasses
  for (const s of [-1, 1]) {
    const ex = cx + s * 38, ey = cy + 10;
    g.fillStyle = '#ffffff';
    g.beginPath(); g.ellipse(ex, ey, 17, 19, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#4b2a16';
    g.beginPath(); g.arc(ex + 2, ey + 2, 12, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#0a0605';
    g.beginPath(); g.arc(ex + 2, ey + 2, 6, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffffff';
    g.beginPath(); g.arc(ex - 3, ey - 4, 4, 0, Math.PI * 2); g.fill();
  }
  g.strokeStyle = '#111114';
  g.lineWidth = 9;
  for (const s of [-1, 1]) { rrect(g, cx + s * 38 - 30, cy - 14, 60, 50, 12); g.stroke(); }
  g.beginPath(); g.moveTo(cx - 8, cy + 2); g.quadraticCurveTo(cx, cy - 4, cx + 8, cy + 2); g.stroke();
  // nose and a big open smile
  g.fillStyle = '#c98058';
  g.beginPath(); g.ellipse(cx, cy + 44, 8, 6, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#5e1f24';
  g.beginPath(); g.moveTo(cx - 30, cy + 60); g.quadraticCurveTo(cx, cy + 104, cx + 30, cy + 60); g.closePath(); g.fill();
  g.fillStyle = '#e57c7c';
  g.beginPath(); g.ellipse(cx, cy + 76, 13, 7, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#ffffff';
  g.fillRect(cx - 20, cy + 60, 40, 7);
}
const photoCanvas = document.createElement('canvas');
photoCanvas.width = PHOTO_W;
photoCanvas.height = PHOTO_H;
paintPhoto(photoCanvas.getContext('2d'), PHOTO_W, PHOTO_H);
const photoTex = new THREE.CanvasTexture(photoCanvas);
photoTex.colorSpace = THREE.SRGBColorSpace;
photoTex.anisotropy = 4;

// ------------------------------------------------------------- a little camera
// lens faces +z, back screen faces -z; set({ flash, timer, photo })
export function makeCam() {
  const root = new THREE.Group();
  const body = std(0x2b3240, 0.45);
  const dark = std(0x161a22, 0.7);
  const silver = std(0xd0d6de, 0.3, { metalness: 0.35 });
  const red = std(0xff4d5e, 0.45);
  add(root, new RoundedBoxGeometry(0.36, 0.22, 0.13, 3, 0.025), body, [0, 0, 0]);
  add(root, new RoundedBoxGeometry(0.34, 0.035, 0.12, 2, 0.012), silver, [0, 0.118, 0]);
  add(root, new RoundedBoxGeometry(0.07, 0.2, 0.05, 2, 0.02), dark, [-0.135, -0.005, 0.062]);
  add(root, new THREE.CylinderGeometry(0.078, 0.084, 0.12, 32), dark, [0.03, -0.005, 0.12], [Math.PI / 2, 0, 0]);
  add(root, new THREE.TorusGeometry(0.079, 0.009, 8, 32), red, [0.03, -0.005, 0.175]);
  add(root, new THREE.CircleGeometry(0.066, 32), new THREE.MeshStandardMaterial({ color: 0x1b3a6b, roughness: 0.08, metalness: 0.2, emissive: 0x10264a, emissiveIntensity: 0.6 }), [0.03, -0.005, 0.181]);
  add(root, new THREE.CircleGeometry(0.018, 16), new THREE.MeshBasicMaterial({ color: 0xd8ecff }), [0.005, 0.02, 0.183], [0, 0, 0], [1, 0.7, 1], false);
  // flash on top, shutter button, timer light
  add(root, new RoundedBoxGeometry(0.09, 0.05, 0.06, 2, 0.012), dark, [-0.09, 0.155, 0.01]);
  const flashMat = new THREE.MeshBasicMaterial({ color: 0xcfd6e0 });
  add(root, new THREE.PlaneGeometry(0.072, 0.032), flashMat, [-0.09, 0.156, 0.041], [0, 0, 0], [1, 1, 1], false);
  const flashGlow = glow(0xfff6d8, 1.4, 0);
  flashGlow.position.set(-0.09, 0.156, 0.08);
  root.add(flashGlow);
  add(root, new THREE.CylinderGeometry(0.022, 0.022, 0.025, 16), red, [0.12, 0.145, 0.0]);
  const timerMat = new THREE.MeshBasicMaterial({ color: 0x5a1a1a });
  add(root, new THREE.SphereGeometry(0.012, 12, 8), timerMat, [0.14, 0.065, 0.066], [0, 0, 0], [1, 1, 1], false);
  const timerGlow = glow(0xff3030, 0.12, 0);
  timerGlow.position.set(0.14, 0.065, 0.08);
  root.add(timerGlow);
  // back screen: dark glass with the photo popping in on top of it
  add(root, new THREE.PlaneGeometry(0.29, 0.18), dark, [0.0, -0.005, -0.066], [0, Math.PI, 0], [1, 1, 1], false);
  add(root, new THREE.PlaneGeometry(0.27, 0.165), new THREE.MeshBasicMaterial({ color: 0x0c1420 }), [0.0, -0.005, -0.067], [0, Math.PI, 0], [1, 1, 1], false);
  // the photo is portrait 3:4; it shows centred on the landscape screen
  const ph = add(root, new THREE.PlaneGeometry(0.12, 0.16), new THREE.MeshBasicMaterial({ map: photoTex, toneMapped: false }), [0.0, -0.005, -0.068], [0, Math.PI, 0], [1, 1, 1], false);
  const phBg = add(root, new THREE.PlaneGeometry(0.27, 0.165), new THREE.MeshBasicMaterial({ color: 0x05080c }), [0.0, -0.005, -0.0675], [0, Math.PI, 0], [1, 1, 1], false);
  const set = ({ flash = 0, timer = 0, photo = 0 } = {}) => {
    flashMat.color.setHex(flash > 0.05 ? 0xffffff : 0xcfd6e0);
    flashGlow.material.opacity = flash;
    flashGlow.scale.setScalar(0.4 + 1.6 * flash);
    timerMat.color.setHex(timer > 0.5 ? 0xff2a2a : 0x5a1a1a);
    timerGlow.material.opacity = timer > 0.5 ? 0.9 : 0;
    ph.visible = phBg.visible = photo > 0.01;
    const s = Math.max(0.01, photo);
    ph.scale.set(s, s, 1);
    phBg.scale.set(1, Math.min(1, photo * 2), 1);
  };
  set();
  return { root, set, screen: () => root.localToWorld(V(0, -0.005, -0.07)) };
}

function makeTripod(h) {
  const g = new THREE.Group();
  const m = std(0x3a3f4a, 0.5, { metalness: 0.3 });
  const top = V(0, h, 0);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.5;
    const foot = V(Math.cos(a) * 0.32, 0, Math.sin(a) * 0.32);
    const leg = add(g, new THREE.CylinderGeometry(0.014, 0.018, 1, 8), m, [0, 0, 0]);
    leg.position.copy(top).add(foot).multiplyScalar(0.5);
    leg.scale.y = top.distanceTo(foot);
    leg.quaternion.setFromUnitVectors(V(0, 1, 0), top.clone().sub(foot).normalize());
    add(g, new THREE.SphereGeometry(0.025, 8, 6), std(0x22262e, 0.8), [foot.x, 0.02, foot.z]);
  }
  add(g, new THREE.CylinderGeometry(0.03, 0.03, 0.12, 10), m, [0, h + 0.02, 0]);
  add(g, new THREE.CylinderGeometry(0.06, 0.05, 0.03, 16), m, [0, h + 0.09, 0]);
  return g;
}

// ------------------------------------------------------------- park
export const TRI = V(A_PK.x + 0.9, 0, A_PK.z + 1.6);
export const CAM_H = 1.32;
export const MAMA_P = V(A_PK.x + 1.35, 0, A_PK.z - 0.15);
export function buildPark135() {
  const w = park();
  const s = w.scene;
  const tri = makeTripod(CAM_H - 0.22);
  tri.position.copy(TRI);
  s.add(tri);
  const cam = makeCam();
  cam.root.position.set(TRI.x, CAM_H, TRI.z);
  cam.root.lookAt(A_PK.x, 1.2, A_PK.z);
  s.add(cam.root);
  const hcam = makeCam();
  hcam.root.scale.setScalar(0.8);
  hcam.root.visible = false;
  s.add(hcam.root);
  const mama = makeMama();
  mama.root.scale.setScalar(0.68);
  mama.root.position.copy(MAMA_P);
  mama.root.visible = false;
  s.add(mama.root);
  return { ...w, tri, cam, hcam, mama };
}

// ------------------------------------------------------------- rays
// a ray of light along a polyline: set(k) grows it (k = segments shown),
// with bright dots travelling along it
function makeRay(parent, pts, color, r = 0.022, nDots = 3) {
  const g = new THREE.Group();
  parent.add(g);
  const mat = new THREE.MeshBasicMaterial({ color, toneMapped: false });
  const geo = new THREE.CylinderGeometry(r, r, 1, 8, 1);
  geo.translate(0, 0.5, 0);
  const segs = [];
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i], b = pts[i + 1];
    const m = add(g, geo, mat, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.position.copy(a);
    m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
    segs.push({ m, a, b, len: a.distanceTo(b) });
  }
  const total = segs.reduce((s, q) => s + q.len, 0);
  const dots = Array.from({ length: nDots }, () => {
    const d = glow(color, r * 14, 0);
    g.add(d);
    return d;
  });
  const at = (u) => {
    let d = u * total;
    for (const s of segs) {
      if (d <= s.len) return s.a.clone().lerp(s.b, d / s.len);
      d -= s.len;
    }
    return segs[segs.length - 1].b.clone();
  };
  const set = (t, k = 0, rate = 0.5) => {
    g.visible = k > 0.001;
    if (!g.visible) return;
    let shown = 0;
    segs.forEach((s, i) => {
      const f = clamp(k - i);
      s.m.visible = f > 0.001;
      s.m.scale.y = Math.max(0.001, s.len * f);
      shown += s.len * f;
    });
    dots.forEach((d, i) => {
      const u = (t * rate + i / nDots) % 1;
      const along = u * total;
      d.visible = along < shown;
      d.material.opacity = 0.9 * Math.sin(u * Math.PI) ** 0.5;
      d.position.copy(at(u));
    });
  };
  return { g, set, at };
}

// ------------------------------------------------------------- the eye
// a cross-section in the xy plane, looking towards -x (cornea on the left)
function makeEye(parent, E, R = 0.76) {
  const g = new THREE.Group();
  g.position.copy(E);
  parent.add(g);
  const flat = (geo, color, z, extra = {}) => add(g, geo, new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, ...extra }), [0, 0, z], [0, 0, 0], [1, 1, 1], false);
  const gap = 0.55;
  flat(new THREE.CircleGeometry(R - 0.03, 64), 0xf2fbff, 0);
  flat(new THREE.RingGeometry(R - 0.05, R + 0.05, 64, 1, -Math.PI + gap, Math.PI * 2 - gap * 2), 0xffffff, 0.002);
  flat(new THREE.RingGeometry(R + 0.05, R + 0.08, 64, 1, -Math.PI + gap, Math.PI * 2 - gap * 2), 0x8a9ab8, 0.003);
  // retina along the back wall
  flat(new THREE.RingGeometry(R - 0.12, R - 0.04, 48, 1, -1.05, 2.1), 0xff4f6a, 0.004);
  // optic nerve
  const nerve = flat(new THREE.PlaneGeometry(0.5, 0.17), 0xf3b75a, -0.001);
  nerve.position.set(R + 0.18, -0.08, -0.001);
  // cornea: a clear bulge across the front gap
  const ex = -R * Math.cos(gap) * 1.0, ey = R * Math.sin(gap);
  const bulge = -R - 0.16;
  const cr = ((ex - bulge) ** 2 + ey ** 2) / (2 * (ex - bulge));
  const cc = bulge + cr;
  const a0 = Math.atan2(ey, ex - cc);
  const cornea = flat(new THREE.RingGeometry(cr - 0.025, cr + 0.025, 40, 1, a0, Math.PI * 2 - a0 * 2), 0x8fd3ff, 0.004);
  cornea.position.x = cc;
  // the clear fluid behind the cornea
  const aq = flat(new THREE.CircleGeometry(cr - 0.03, 40, a0, Math.PI * 2 - a0 * 2), 0xe2f5ff, 0.0015);
  aq.position.x = cc;
  // iris (brown) above and below the pupil
  for (const s of [-1, 1]) {
    const ir = flat(new THREE.PlaneGeometry(0.06, 0.22), 0x7a4a2a, 0.005);
    ir.position.set(-R * 0.68, s * 0.27, 0.005);
  }
  // the lens: a clear oval
  const lensPos = V(-R * 0.55, 0, 0);
  const lens = flat(new THREE.CircleGeometry(0.27, 40), 0xbfe8ff, 0.006);
  lens.position.set(lensPos.x, 0, 0.006);
  lens.scale.set(0.42, 1, 1);
  const rim = flat(new THREE.RingGeometry(0.255, 0.285, 40), 0x4aa8e8, 0.007);
  rim.position.set(lensPos.x, 0, 0.007);
  rim.scale.set(0.42, 1, 1);
  return {
    g,
    lens: () => g.localToWorld(lensPos.clone()),
    retina: () => g.localToWorld(V(R - 0.08, 0, 0)),
    front: () => g.localToWorld(V(-R - 0.16, 0, 0)),
  };
}

// ------------------------------------------------------------- the light lab
export const AXY = 0.85, LX = 0, SX = 1.0, OBJX = -2.85;
const FOC = 1 / (1 / (SX - LX) + 1 / (LX - OBJX));
export const imageOf = (p) => {
  const u = LX - p.x;
  const v = 1 / (1 / FOC - 1 / u);
  return V(LX + v, AXY - ((p.y - AXY) * v) / u, 0);
};
export const HEAD = V(OBJX, 1.5, 0), FEET = V(OBJX, 0.1, 0);
export const EYE = V(0.45, 2.75, 0);
export const PIX = V(40, 3, 0);
export const PIX_COLS = 30, PIX_ROWS = 40, PIX_CELL = 0.1;

export function buildLab135() {
  const st = makeStage({ top: 0x5fb4ff, bot: 0xe2f4ff, floor: 0xa9d6ff, radius: 9, shadow: 8 });
  const s = st.scene;
  // Affan, the object
  const aff = makeAffan();
  aff.root.scale.setScalar(0.62);
  aff.root.position.set(OBJX - 0.15, 0, 0);
  s.add(aff.root);
  // his small upside-down image on the sensor (rotated half a turn about the lens axis)
  const imgG = new THREE.Group();
  const foot = imageOf(V(OBJX, 0, 0));
  imgG.position.set(SX - 0.035, foot.y, 0);
  imgG.rotation.x = Math.PI;
  imgG.scale.set(0.1, 1, 1);
  s.add(imgG);
  const mini = makeAffan();
  mini.root.scale.setScalar(0.62 * (SX - LX) / (LX - OBJX));
  imgG.add(mini.root);
  const imgGlow = glow(0xfff2b0, 0.9, 0);
  imgGlow.position.set(SX - 0.05, AXY, 0.05);
  s.add(imgGlow);

  // ---- the big cut-away camera (front side open towards the viewer)
  const cam = new THREE.Group();
  s.add(cam);
  const outer = std(0x34404f, 0.5);
  const inner = std(0x9fb0c8, 0.8, { side: THREE.DoubleSide });
  const edge = std(0xffb347, 0.5, { emissive: 0x6a3a00, emissiveIntensity: 0.3 });
  const X0 = 0.25, X1 = 1.3, Y0 = AXY - 0.62, Y1 = AXY + 0.62, Z = 0.48, TH = 0.06;
  add(cam, new THREE.BoxGeometry(X1 - X0, Y1 - Y0, TH), inner, [(X0 + X1) / 2, AXY, -Z]);
  add(cam, new THREE.BoxGeometry(X1 - X0 + TH, TH, Z * 2), outer, [(X0 + X1) / 2, Y1, 0]);
  add(cam, new THREE.BoxGeometry(X1 - X0 + TH, TH, Z * 2), outer, [(X0 + X1) / 2, Y0, 0]);
  add(cam, new THREE.BoxGeometry(TH, Y1 - Y0 + TH, Z * 2), outer, [X1, AXY, 0]);
  const wallShape = new THREE.Shape();
  wallShape.moveTo(-Z, -(Y1 - Y0) / 2);
  wallShape.lineTo(Z, -(Y1 - Y0) / 2);
  wallShape.lineTo(Z, (Y1 - Y0) / 2);
  wallShape.lineTo(-Z, (Y1 - Y0) / 2);
  wallShape.closePath();
  const hole = new THREE.Path();
  hole.absarc(0, 0, 0.4, 0, Math.PI * 2, true);
  wallShape.holes.push(hole);
  const wall = add(cam, new THREE.ExtrudeGeometry(wallShape, { depth: TH, bevelEnabled: false, curveSegments: 40 }), outer, [X0 - TH / 2, AXY, 0], [0, Math.PI / 2, 0]);
  wall.position.x = X0 - TH / 2;
  // orange cut edges along the open side
  add(cam, new THREE.BoxGeometry(X1 - X0 + TH, 0.03, 0.03), edge, [(X0 + X1) / 2, Y1, Z]);
  add(cam, new THREE.BoxGeometry(X1 - X0 + TH, 0.03, 0.03), edge, [(X0 + X1) / 2, Y0, Z]);
  add(cam, new THREE.BoxGeometry(0.03, Y1 - Y0, 0.03), edge, [X1, AXY, Z]);
  add(cam, new THREE.BoxGeometry(0.03, Y1 - Y0, 0.03), edge, [X0, AXY, Z]);
  // top: flash hump and shutter button; bottom: a stand
  add(cam, new RoundedBoxGeometry(0.34, 0.16, 0.5, 2, 0.04), outer, [0.62, Y1 + 0.1, 0]);
  add(cam, new THREE.PlaneGeometry(0.22, 0.08), new THREE.MeshBasicMaterial({ color: 0xe8eef6 }), [0.62, Y1 + 0.11, 0.252], [0, 0, 0], [1, 1, 1], false);
  add(cam, new THREE.CylinderGeometry(0.07, 0.07, 0.06, 20), std(0xff4d5e, 0.45), [1.08, Y1 + 0.05, 0.1]);
  add(cam, new THREE.CylinderGeometry(0.1, 0.22, Y0, 24), std(0x3a3f4a, 0.5), [0.78, Y0 / 2, 0]);
  // lens barrel: the far half of a tube, with red rings
  const barrel = new THREE.CylinderGeometry(0.42, 0.42, X0 + 0.48, 40, 1, true, Math.PI / 2, Math.PI);
  barrel.rotateZ(-Math.PI / 2);
  add(cam, barrel, std(0x23272f, 0.55, { side: THREE.DoubleSide }), [(X0 - 0.48) / 2, AXY, 0]);
  const halfRing = (x, col) => {
    const m = add(cam, new THREE.TorusGeometry(0.43, 0.035, 10, 32, Math.PI), std(col, 0.45), [x, AXY, 0]);
    m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0, -1, 0), V(0, 0, -1), V(1, 0, 0)));
    return m;
  };
  halfRing(-0.48, 0xff4d5e);
  halfRing(-0.1, 0xff4d5e);
  // the glass lens
  const lensMat = new THREE.MeshStandardMaterial({ color: 0xbfe8ff, roughness: 0.08, transparent: true, opacity: 0.5, emissive: 0x4aa8e8, emissiveIntensity: 0.35, depthWrite: false });
  const lens = add(cam, new THREE.SphereGeometry(0.38, 40, 24), lensMat, [LX, AXY, 0], [0, 0, 0], [0.26, 1, 1], false);
  lens.renderOrder = 4;
  add(cam, new THREE.TorusGeometry(0.38, 0.018, 8, 48), std(0x8ccff5, 0.3), [LX, AXY, 0], [0, Math.PI / 2, 0], [1, 1, 1], false);
  // the sensor: a dark violet chip on a gold board
  add(cam, new THREE.BoxGeometry(0.05, 0.92, 0.74), std(0xd4a73a, 0.35, { metalness: 0.5 }), [SX + 0.09, AXY, 0]);
  const sensorMat = std(0x3b2f7a, 0.25, { emissive: 0x2a1f66, emissiveIntensity: 0.6, metalness: 0.2 });
  add(cam, new THREE.BoxGeometry(0.03, 0.8, 0.64), sensorMat, [SX + 0.05, AXY, 0]);
  // a fine grid on the sensor face
  const gridTex = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#3b2f7a';
    g.fillRect(0, 0, 256, 256);
    g.strokeStyle = 'rgba(170,160,255,0.55)';
    g.lineWidth = 2;
    for (let i = 0; i <= 256; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  add(cam, new THREE.PlaneGeometry(0.64, 0.8), new THREE.MeshStandardMaterial({ map: gridTex, roughness: 0.3, emissive: 0x2a1f66, emissiveIntensity: 0.5 }), [SX + 0.034, AXY, 0], [0, -Math.PI / 2, 0], [1, 1, 1], false);

  // ---- rays of light from Affan's head (yellow) and feet (pink)
  const LR = 0.29;
  const lensPts = [V(LX, AXY + LR, 0), V(LX, AXY, 0), V(LX, AXY - LR, 0)];
  const rays = [];
  for (const [P, col] of [[HEAD, 0xffd23a], [FEET, 0xff6fb0]]) {
    const I = imageOf(P);
    for (const L of lensPts) rays.push(makeRay(s, [P.clone().add(V(0.12, 0, 0)), L, I], col, 0.02));
  }
  // ---- "Tahu tak?": the eye above the camera, parallel rays into both
  const eye = makeEye(s, EYE);
  const tahuRays = [];
  for (const dy of [-0.16, 0, 0.16]) {
    tahuRays.push(makeRay(s, [V(EYE.x - 2.4, EYE.y + dy, 0.02), V(eye.lens().x, EYE.y + dy, 0.02), eye.retina().setZ(0.02)], 0xffd23a, 0.02));
    tahuRays.push(makeRay(s, [V(-2.4, AXY + dy * 1.4, 0), V(LX, AXY + dy * 1.4, 0), V(SX, AXY, 0)], 0xffd23a, 0.02));
  }

  // ---- the sensor close-up: a chip made of tiny dots
  const pix = new THREE.Group();
  pix.position.copy(PIX);
  s.add(pix);
  add(pix, new THREE.PlaneGeometry(40, 40), new THREE.MeshBasicMaterial({ color: 0x8fd0ff }), [0, 0, -1.5], [0, 0, 0], [1, 1, 1], false);
  const BW = PIX_COLS * PIX_CELL, BH = PIX_ROWS * PIX_CELL;
  add(pix, new RoundedBoxGeometry(BW + 0.7, BH + 0.7, 0.12, 3, 0.08), std(0xd4a73a, 0.35, { metalness: 0.5 }), [0, 0, -0.12]);
  add(pix, new THREE.BoxGeometry(BW + 0.16, BH + 0.16, 0.06), std(0x1d1840, 0.4, { emissive: 0x120d30, emissiveIntensity: 0.5 }), [0, 0, -0.04]);
  const R = rng(135);
  const im = photoCanvas.getContext('2d').getImageData(0, 0, PHOTO_W, PHOTO_H).data;
  const N = PIX_COLS * PIX_ROWS;
  const cells = new THREE.InstancedMesh(new THREE.BoxGeometry(PIX_CELL * 0.84, PIX_CELL * 0.84, 0.03), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), N);
  pix.add(cells);
  const info = [];
  for (let r = 0; r < PIX_ROWS; r++) {
    for (let c = 0; c < PIX_COLS; c++) {
      // the image on the sensor is upside down: sample the photo rotated half a turn
      const sx = Math.floor(((PIX_COLS - 1 - c + 0.5) / PIX_COLS) * PHOTO_W);
      const sy = Math.floor(((PIX_ROWS - 1 - r + 0.5) / PIX_ROWS) * PHOTO_H);
      const o = (sy * PHOTO_W + sx) * 4;
      const col = new THREE.Color().setRGB(im[o] / 255, im[o + 1] / 255, im[o + 2] / 255, THREE.SRGBColorSpace);
      const lum = 0.3 * col.r + 0.59 * col.g + 0.11 * col.b;
      info.push({ x: (c - (PIX_COLS - 1) / 2) * PIX_CELL, y: ((PIX_ROWS - 1) / 2 - r) * PIX_CELL, r, c, col, lum, on: R(), fill: R() });
    }
  }
  const m4 = new THREE.Matrix4(), tmpC = new THREE.Color(), base = new THREE.Color(0x2c2a5a), dotC = new THREE.Color(0xdfe6ff), q0 = new THREE.Quaternion(), sv = V(1, 1, 1), pv = V(0, 0, 0);
  const pixSet = (t, { on = [0, 0], fill = [0, 0], light = [0, 0] } = {}) => {
    info.forEach((p, i) => {
      const kOn = clamp((t - (on[0] + p.on * (on[1] - on[0] - 0.25))) / 0.25);
      const kL = clamp((t - (light[0] + (p.r / PIX_ROWS) * (light[1] - light[0] - 0.3) + p.fill * 0.15)) / 0.3);
      const kF = clamp((t - (fill[0] + (p.r / PIX_ROWS) * (fill[1] - fill[0] - 0.3) + p.fill * 0.15)) / 0.3);
      tmpC.copy(base).lerp(dotC, kOn * (0.75 + 0.25 * Math.sin(t * 9 + p.on * 30)));
      if (kL > 0) tmpC.lerp(new THREE.Color(p.lum, p.lum, p.lum), kL);
      if (kF > 0) tmpC.lerp(p.col, kF);
      cells.setColorAt(i, tmpC);
      const sc = 0.55 + 0.25 * kOn + 0.2 * Math.max(kL, kF);
      sv.set(sc, sc, 1);
      pv.set(p.x, p.y, 0.01);
      m4.compose(pv, q0, sv);
      cells.setMatrixAt(i, m4);
    });
    cells.instanceMatrix.needsUpdate = true;
    cells.instanceColor.needsUpdate = true;
  };
  pixSet(0);
  const cellAt = (r, c) => pix.localToWorld(V((c - (PIX_COLS - 1) / 2) * PIX_CELL, ((PIX_ROWS - 1) / 2 - r) * PIX_CELL, 0.03));

  const set = (t, { mode = 'optics', ray1 = 0, ray2 = 0, img = 0, tahu = 0, pose = {} } = {}) => {
    const optics = mode === 'optics';
    aff.root.visible = optics;
    const p = { yaw: 1.05, smile: 1, brow: 0.3, ...pose };
    aff.pose(p);
    mini.pose({ ...p, yaw: -2.21 });
    imgG.visible = optics && img > 0.01;
    imgGlow.material.opacity = optics ? 0.55 * img : 0;
    rays.forEach((r) => r.set(t, optics ? Math.min(1, ray1) + (ray1 >= 1 ? ray2 : 0) : 0));
    eye.g.visible = mode === 'tahu';
    tahuRays.forEach((r) => r.set(t, mode === 'tahu' ? tahu * 2 : 0));
  };
  set(0);
  return { scene: s, sky: st.sky, aff, mini, set, pixSet, cellAt, eye, cam };
}
