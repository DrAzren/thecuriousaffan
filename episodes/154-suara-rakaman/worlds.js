// Episode 154 sets:
//  - the Episode 052 park, where Affan holds up a tablet playing a video of
//    himself talking and frowns at how his voice sounds;
//  - the sound studio: a big Affan side-on on a round stage; blue rings of
//    sound leave his mouth and travel through the air round his cheek into
//    his ear; a glowing X-ray skull shows inside his head and orange pulses
//    shake along the bone from his jaw to his ear; a microphone on a stand
//    with a recording light catches only the blue rings, and Mama, standing
//    across the stage, hears the same blue rings; for the fact Affan wears
//    bone-conduction headphones (a band round the back of his head, pads
//    resting on his cheekbones just in front of his ears) that buzz and send
//    orange pulses through the bone;
//  - the branded outro stage from Episode 005.
import * as THREE from 'three';
import { add, glow } from '../../shared/props.js';
import { std, makeStage } from '../../shared/epkit.js';
import { makeAffan } from '../../shared/affan.js';
import { RoundedBoxGeometry } from '../005-bulan-ikut-kereta/worlds.js';
import { makeMama } from '../038-bawang-menangis/worlds.js';
import { park, A_PK } from '../_lib/b3sets.js';

export { A_PK };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (x) => Math.max(0, Math.min(1, x));

// ------------------------------------------------------------- shared bits
// glowing rim (X-ray look): bright at the silhouette, clear in the middle
export function rimMat(color, strength = 1, depthTest = false) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest,
    uniforms: { col: { value: new THREE.Color(color) }, k: { value: strength } },
    vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform vec3 col; uniform float k; varying vec3 vN; varying vec3 vV; void main(){ float f = 1.0 - abs(dot(vN, vV)); float a = (pow(f, 3.0) * 0.9 + 0.03) * k; gl_FragColor = vec4(col, a); }',
  });
}

// rings of sound travelling along a curve; returns set(t, on, curve, opts)
export function makeRingTrain(parent, n = 6, color = 0x3fa8ff, r = 0.16) {
  const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  const rings = Array.from({ length: n }, () => {
    const m = add(parent, new THREE.TorusGeometry(r, r * 0.16, 8, 40), mat, [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.renderOrder = 12;
    return m;
  });
  const z = V(0, 0, 1);
  return (t, on, curve, { speed = 0.6, grow = 0.8, upTo = 1 } = {}) => {
    mat.opacity = 0.9 * clamp(on);
    rings.forEach((m, i) => {
      const u = ((t * speed + i / n) % 1) * upTo;
      m.visible = on > 0.01;
      m.position.copy(curve.getPointAt(u));
      m.quaternion.setFromUnitVectors(z, curve.getTangentAt(u));
      m.scale.setScalar(0.6 + grow * Math.sin(Math.PI * Math.min(1, u * 1.3)) + 0.2 * u);
    });
  };
}

// glowing beads running along a curve (vibration through bone)
export function makePulses(parent, n = 5, color = 0xff8a2a, size = 0.22, depthTest = false) {
  const beads = Array.from({ length: n }, () => {
    const g = glow(color, size, 0);
    g.material.depthTest = depthTest;
    g.renderOrder = 14;
    parent.add(g);
    return g;
  });
  return (t, on, curve, { speed = 0.9, jit = 0.02 } = {}) => beads.forEach((g, i) => {
    const u = (t * speed + i / n) % 1;
    g.position.copy(curve.getPointAt(u)).add(V(jit * Math.sin(t * 60 + i), jit * Math.cos(t * 53 + i * 2), 0));
    g.material.opacity = on * Math.sin(Math.PI * u) * 1.2;
    g.visible = on > 0.01;
  });
}

// a glowing tube along a curve (the path)
function pathTube(parent, curve, color, r, opacity, depthTest = true) {
  const m = add(parent, new THREE.TubeGeometry(curve, 48, r, 8, false), new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, depthTest, toneMapped: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
  m.renderOrder = 11;
  return m;
}

// ------------------------------------------------------------- tablet
function screenTex() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 360;
  const g = c.getContext('2d');
  const bg = g.createLinearGradient(0, 0, 0, 360);
  bg.addColorStop(0, '#bfe6ff');
  bg.addColorStop(1, '#8fd08a');
  g.fillStyle = bg;
  g.fillRect(0, 0, 512, 360);
  // little Affan talking in the video
  const cx = 230, cy = 170;
  g.fillStyle = '#ff9470';
  g.beginPath();
  g.ellipse(cx, cy + 165, 105, 80, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#e8a57c';
  g.beginPath();
  g.arc(cx, cy, 92, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#22160f';
  g.beginPath();
  g.arc(cx, cy - 8, 96, Math.PI * 1.02, Math.PI * 1.98);
  g.fill();
  g.fillRect(cx - 96, cy - 30, 192, 16);
  g.strokeStyle = '#111114';
  g.lineWidth = 6;
  for (const s of [-1, 1]) g.strokeRect(cx + s * 34 - 26, cy + 4, 52, 34);
  g.fillStyle = '#4b2a16';
  for (const s of [-1, 1]) {
    g.beginPath();
    g.arc(cx + s * 34, cy + 21, 9, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = '#5e1f24';
  g.beginPath();
  g.ellipse(cx, cy + 60, 24, 16, 0, 0, Math.PI);
  g.fill();
  // sound waves coming out of the video
  g.strokeStyle = '#ffffff';
  g.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    g.lineWidth = 9;
    g.beginPath();
    g.arc(cx + 120, cy + 60, 26 + i * 26, -0.7, 0.7);
    g.stroke();
  }
  // play bar
  g.fillStyle = 'rgba(0,0,0,0.35)';
  g.fillRect(0, 318, 512, 42);
  g.fillStyle = '#ff4d5e';
  g.fillRect(56, 334, 260, 10);
  g.fillStyle = 'rgba(255,255,255,0.6)';
  g.fillRect(316, 334, 170, 10);
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.moveTo(16, 326);
  g.lineTo(40, 339);
  g.lineTo(16, 352);
  g.fill();
  g.beginPath();
  g.arc(316, 339, 12, 0, Math.PI * 2);
  g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
export function makeTablet(w = 1.0) {
  const g = new THREE.Group();
  const h = w * 0.72;
  add(g, new RoundedBoxGeometry(w, h, 0.05, 3, 0.05), std(0x2f9bff, 0.4), [0, 0, 0]);
  add(g, new THREE.PlaneGeometry(w * 0.9, h * 0.86), new THREE.MeshBasicMaterial({ map: screenTex(), toneMapped: false }), [0, 0, 0.027], [0, 0, 0], [1, 1, 1], false);
  return g;
}

// ------------------------------------------------------------- park
export function buildPark154() {
  const w = park();
  const tab = makeTablet(1.0);
  tab.visible = false;
  w.scene.add(tab);
  // hold the tablet in Affan's left hand, screen facing direction `face`
  const setTab = (on, face = V(0, 0, 1)) => {
    tab.visible = on;
    if (!on) return;
    const hand = w.aff.parts.arms.L.hand.getWorldPosition(V());
    tab.position.copy(hand).add(V(0.02, 0.2, 0.06));
    tab.lookAt(tab.position.clone().add(face));
    tab.scale.setScalar(0.48);
  };
  return { ...w, tab, setTab };
}

// ------------------------------------------------------------- microphone
export function makeMic() {
  const g = new THREE.Group();
  const metal = std(0x9aa0aa, 0.35, { metalness: 0.6 });
  add(g, new THREE.CylinderGeometry(0.32, 0.36, 0.06, 24), std(0x22262e, 0.5), [0, 0.03, 0]);
  add(g, new THREE.CylinderGeometry(0.03, 0.03, 2.1, 10), metal, [0, 1.08, 0]);
  const head = new THREE.Group();
  head.position.set(0, 2.2, 0);
  g.add(head);
  add(head, new THREE.CylinderGeometry(0.09, 0.07, 0.36, 16), std(0x2a2e3a, 0.4), [0, -0.12, 0]);
  add(head, new THREE.SphereGeometry(0.17, 24, 16), std(0x6a7080, 0.25, { metalness: 0.7 }), [0, 0.12, 0]);
  add(head, new THREE.TorusGeometry(0.17, 0.02, 8, 28), std(0x30343e, 0.4), [0, 0.12, 0], [Math.PI / 2, 0, 0]);
  const led = add(head, new THREE.SphereGeometry(0.035, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff2a3a }), [0, -0.05, 0.09], [0, 0, 0], [1, 1, 1], false);
  const ledGlow = glow(0xff3a4a, 0.3, 0.8);
  ledGlow.position.set(0, -0.05, 0.12);
  head.add(ledGlow);
  return { g, head, led, ledGlow, top: () => head.localToWorld(V(0, 0.12, 0)) };
}

// ------------------------------------------------------------- headphones
function makeBonePhones() {
  const g = new THREE.Group();
  const band = std(0x20b8a0, 0.35);
  // band round the back of the head (head-local), pads on the cheekbones
  const bg = new THREE.Group();
  bg.position.set(0, -0.12, 0.12);
  bg.rotation.x = -0.5;
  g.add(bg);
  add(bg, new THREE.TorusGeometry(0.86, 0.04, 10, 48, Math.PI * 1.06), band, [0, 0, 0], [-Math.PI / 2, 0, -Math.PI * 0.03], [1, 1, 1.05], false);
  const pads = [-1, 1].map((s) => {
    const p = new THREE.Group();
    p.position.set(0.86 * s, -0.12, 0.2);
    p.rotation.y = s * 1.25;
    g.add(p);
    add(p, new THREE.CylinderGeometry(0.13, 0.13, 0.08, 24), std(0x2a2e3a, 0.4), [0, 0, 0], [Math.PI / 2, 0, 0], [1, 1, 1], false);
    add(p, new THREE.CylinderGeometry(0.09, 0.09, 0.09, 24), std(0x20b8a0, 0.3, { emissive: 0x0a5a4a, emissiveIntensity: 0.5 }), [0, 0, 0.01], [Math.PI / 2, 0, 0], [1, 1, 1], false);
    return p;
  });
  return { g, pads };
}

// ------------------------------------------------------------- studio
export const AFF_S = V(-0.6, 0, 0); // Affan, facing +x
export const MAMA_S = V(2.5, 0, -0.8); // Mama, facing -x
export const MIC_S = V(0.75, 0, 0.0);
export function buildStudio() {
  const st = makeStage({ top: 0x9fd8ff, bot: 0xfff4e0, floor: 0xffe0b8, radius: 9 });
  const s = st.scene;
  // soft decor: a big speaker-wave sign on the back wall
  const aff = makeAffan();
  aff.root.position.copy(AFF_S);
  s.add(aff.root);
  const mama = makeMama();
  mama.root.scale.setScalar(1.45);
  mama.root.position.copy(MAMA_S);
  mama.root.visible = false;
  s.add(mama.root);
  const mic = makeMic();
  mic.g.position.copy(MIC_S);
  mic.g.visible = false;
  s.add(mic.g);
  const head = aff.parts.head;
  // X-ray skull inside Affan's head (head-local)
  const skull = new THREE.Group();
  head.add(skull);
  const boneRim = rimMat(0xfff0d0, 0.55);
  add(skull, new THREE.SphereGeometry(0.74, 40, 28), boneRim, [0, 0.06, -0.04], [0, 0, 0], [1, 0.96, 1], false).renderOrder = 13;
  add(skull, new THREE.SphereGeometry(0.42, 28, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), boneRim, [0, -0.32, 0.22], [0.15, 0, 0], [1.05, 0.95, 1.05], false).renderOrder = 13;
  const skullFill = add(skull, new THREE.SphereGeometry(0.72, 32, 20), new THREE.MeshBasicMaterial({ color: 0xfff2c8, transparent: true, opacity: 0.05, depthTest: false, depthWrite: false }), [0, 0.06, -0.04], [0, 0, 0], [1, 0.96, 1], false);
  skullFill.renderOrder = 12;
  skull.visible = false;
  // which side of the head faces the camera: Affan's right ear (-x, head-local)
  const EAR = V(-0.86, -0.06, 0.0);
  const INNER = V(-0.6, -0.08, -0.05);
  // air path: out of the mouth, round the cheek into the ear (head-local)
  const airC = new THREE.CatmullRomCurve3([V(-0.05, -0.4, 0.86), V(-0.35, -0.48, 1.35), V(-0.95, -0.35, 1.25), V(-1.3, -0.15, 0.6), V(-1.18, -0.06, 0.12), EAR.clone().add(V(-0.06, 0, 0))]);
  const airTube = pathTube(head, airC, 0x3fa8ff, 0.03, 0.4);
  const airRings = makeRingTrain(head, 6, 0x3fa8ff, 0.14);
  // bone path: from the voice box / jaw up through the bone to the inner ear
  const boneC = new THREE.CatmullRomCurve3([V(0, -0.95, 0.15), V(-0.2, -0.72, 0.35), V(-0.45, -0.55, 0.3), V(-0.58, -0.3, 0.12), INNER]);
  const boneTube = pathTube(head, boneC, 0xff8a2a, 0.05, 0.85, false);
  const bonePulse = makePulses(head, 5, 0xff8a2a, 0.24);
  const innerGlow = glow(0xffd23a, 0.3, 0);
  innerGlow.material.depthTest = false;
  innerGlow.renderOrder = 15;
  innerGlow.position.copy(INNER);
  head.add(innerGlow);
  // waves from the mouth to the microphone and on to Mama (world)
  const rec = new THREE.Group();
  s.add(rec);
  const micRings = makeRingTrain(rec, 5, 0x3fa8ff, 0.16);
  const mamaRings = makeRingTrain(rec, 6, 0x3fa8ff, 0.2);
  // headphones (for the fact)
  const ph = makeBonePhones();
  head.add(ph.g);
  ph.g.visible = false;
  const padC = new THREE.CatmullRomCurve3([V(-0.86, -0.12, 0.22), V(-0.78, -0.08, 0.08), INNER]);
  const padRings = Array.from({ length: 3 }, () => {
    const m = add(head, new THREE.TorusGeometry(0.16, 0.022, 8, 32), new THREE.MeshBasicMaterial({ color: 0x5fe0c8, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
    m.renderOrder = 12;
    return m;
  });
  const padPulse = makePulses(head, 3, 0xff8a2a, 0.2);
  const notes = Array.from({ length: 3 }, (_, i) => {
    const g = new THREE.Group();
    add(g, new THREE.SphereGeometry(0.07, 12, 8), new THREE.MeshBasicMaterial({ color: [0xffcf33, 0x7a5cf0, 0xff5c9a][i] }), [0, 0, 0], [0, 0, 0], [1.3, 1, 0.6], false);
    add(g, new THREE.BoxGeometry(0.02, 0.24, 0.02), new THREE.MeshBasicMaterial({ color: [0xffcf33, 0x7a5cf0, 0xff5c9a][i] }), [0.08, 0.12, 0], [0, 0, 0], [1, 1, 1], false);
    head.add(g);
    g.visible = false;
    return g;
  });

  const set = (t, { air = 0, airTubeK = 0, bone = 0, skullK = 0, buzz = 0, mic: micK = 0, toMic = 0, mama: mamaK = 0, toMama = 0, phones = 0, padK = 0, pose = {}, yaw = Math.PI / 2 } = {}) => {
    aff.root.position.copy(AFF_S);
    aff.pose({ yaw, smile: 0.8, ...pose });
    // the head buzzes a little while the bone shakes
    head.position.x = 0.012 * buzz * Math.sin(t * 70);
    head.position.y = 0.68 + 0.01 * buzz * Math.sin(t * 83);
    aff.root.updateMatrixWorld(true);
    airTube.visible = airTubeK > 0.01;
    airTube.material.opacity = 0.4 * airTubeK;
    airRings(t, air, airC, { speed: 0.55, grow: 0.9 });
    skull.visible = skullK > 0.01;
    skull.children.forEach((m) => { if (m.material.uniforms) m.material.uniforms.k.value = skullK; });
    skullFill.material.opacity = 0.05 * skullK;
    boneTube.visible = bone > 0.01;
    boneTube.material.opacity = 0.85 * bone;
    bonePulse(t, bone, boneC, { speed: 0.9, jit: 0.02 });
    innerGlow.material.opacity = Math.max(bone, padK) * (0.5 + 0.3 * Math.sin(t * 20)) + air * 0.25;
    // microphone and Mama
    mic.g.visible = micK > 0.01;
    mic.g.scale.setScalar(Math.max(0.01, micK));
    mic.ledGlow.material.opacity = micK * (0.5 + 0.5 * (Math.sin(t * 6) > 0 ? 1 : 0.2));
    mic.g.updateMatrixWorld(true);
    const mouth = head.localToWorld(V(0, -0.4, 0.9));
    const mt = mic.top().add(V(-0.12, 0, 0));
    micRings(t, toMic, new THREE.CatmullRomCurve3([mouth, mouth.clone().lerp(mt, 0.5).add(V(0, 0.03, 0)), mt]), { speed: 0.7, grow: 0.6 });
    mama.root.visible = mamaK > 0.01;
    mama.root.position.copy(MAMA_S);
    mama.pose({ yaw: -Math.PI / 2 + 0.35, smile: 0.9, blink: 0, headYaw: 0.1, brow: 0.3 });
    mama.root.updateMatrixWorld(true);
    const mEar = mama.parts.head.localToWorld(V(0.9, -0.06, 0.05));
    mamaRings(t, toMama, new THREE.CatmullRomCurve3([mouth.clone().add(V(0.1, 0.25, 0.1)), V((mouth.x + mEar.x) / 2, Math.max(mouth.y, mEar.y) + 0.5, 0.5), mEar]), { speed: 0.5, grow: 1.0 });
    // headphones
    ph.g.visible = phones > 0.01;
    ph.g.scale.setScalar(Math.max(0.01, phones));
    ph.pads.forEach((p) => (p.position.z = 0.2 + 0.006 * padK * Math.sin(t * 90)));
    const pad = ph.pads[0];
    padRings.forEach((m, i) => {
      const u = (t * 1.4 + i / 3) % 1;
      m.position.copy(pad.position).add(V(-0.06 - u * 0.25, 0, 0.05));
      m.rotation.set(0, Math.PI / 2 - 0.3, 0);
      m.scale.setScalar(0.6 + 1.4 * u);
      m.material.opacity = padK * (1 - u) * 0.9;
      m.visible = padK > 0.01;
    });
    padPulse(t, padK, padC, { speed: 1.2, jit: 0.01 });
    notes.forEach((g, i) => {
      const u = (t * 0.5 + i / 3) % 1;
      g.visible = padK > 0.01;
      g.position.set(-1.05 - 0.2 * u, 0.1 + 0.9 * u, 0.3 + 0.1 * Math.sin(t * 2 + i));
      g.scale.setScalar(padK * Math.sin(Math.PI * u) * 1.2 + 0.001);
    });
  };
  set(0);
  return {
    scene: s, sky: st.sky, aff, mama, mic, set,
    head: () => head.getWorldPosition(V()),
    ear: () => head.localToWorld(EAR.clone()),
    mouth: () => head.localToWorld(V(0, -0.4, 0.9)),
    jaw: () => head.localToWorld(V(-0.45, -0.55, 0.3)),
    pad: () => head.localToWorld(ph.pads[0].position.clone()),
    mamaHead: () => mama.parts.head.getWorldPosition(V()),
  };
}
