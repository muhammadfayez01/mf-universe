import * as THREE from 'three';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = Math.min(innerWidth, innerHeight) < 700;
const $ = id => document.getElementById(id);

// name letters
const h1 = $('h1'); const nm = 'Mohamed Fayez'; h1.textContent = '';
[...nm].forEach((c, i) => { const s = document.createElement('span'); s.textContent = c === ' ' ? '\u00a0' : c; if (c === ' ') s.className = 'sp'; s.style.animationDelay = (0.25 + i * 0.07) + 's'; h1.appendChild(s); });
h1.setAttribute('aria-label', 'Mohamed Fayez');

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas: $('gl'), antialias: false, alpha: false, powerPreference: 'high-performance' });
} catch (e) { document.documentElement.classList.add('nogl'); throw e; }
let dpr = Math.min(devicePixelRatio || 1, small ? 1.75 : 2);
renderer.setPixelRatio(dpr);
renderer.setClearColor(0x05060a, 1);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x05060a, 0.012);
const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 400);

const U = { uTime: { value: 0 }, uDis: { value: 0 }, uPix: { value: 1 } };
const SILVER = new THREE.Color(0xc9d1db), BLUE = new THREE.Color(0x4da3ff);

// ---------- stars
const NS = small ? 2600 : 5200;
{
  const g = new THREE.BufferGeometry();
  const p = new Float32Array(NS * 3), r = new Float32Array(NS * 2);
  for (let i = 0; i < NS; i++) {
    p[i * 3] = (Math.random() - 0.5) * 90; p[i * 3 + 1] = (Math.random() - 0.5) * 56; p[i * 3 + 2] = 24 - Math.random() * 190;
    r[i * 2] = Math.random(); r[i * 2 + 1] = Math.random();
  }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aR', new THREE.BufferAttribute(r, 2));
  const m = new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float uTime,uPix;attribute vec2 aR;varying float vA;varying vec3 vC;
    void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;
    float tw=.6+.4*sin(uTime*(.4+aR.x*1.4)+aR.y*40.);vA=tw*(.25+.75*aR.y*aR.y);
    vC=mix(vec3(.79,.82,.86),vec3(.30,.64,1.),step(.82,aR.x));
    gl_PointSize=clamp((0.8+aR.x*1.7)*uPix*14./-mv.z,1.,5.*uPix);}`,
    fragmentShader: `varying float vA;varying vec3 vC;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,d);gl_FragColor=vec4(vC*vA*a,a*vA);}`
  });
  const s = new THREE.Points(g, m); s.frustumCulled = false; scene.add(s);
}

// ---------- portrait (hybrid: real photo in the centre, particles at the edges)
const portrait = new THREE.Group(); scene.add(portrait);
const tex = new THREE.TextureLoader().load('assets/portrait.jpg', () => { texReady = true; kick(); });
tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
let texReady = false;
const PW = 4.9, PH = PW * 767 / 616;
const maskGLSL = `float maskOf(vec2 uv){vec2 e=(uv-vec2(.5,.52))/vec2(.44,.60);return 1.-smoothstep(.35,.95,length(e));}`;
{
  const m = new THREE.ShaderMaterial({
    uniforms: { ...U, uTex: { value: tex } }, transparent: true, depthWrite: false,
    vertexShader: `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `uniform sampler2D uTex;uniform float uTime,uDis;varying vec2 vUv;${maskGLSL}
    void main(){vec3 c=texture2D(uTex,vUv).rgb;float m=maskOf(vUv);
    float band=exp(-pow((vUv.y-(1.25-fract(uTime*.05)*1.6))*7.,2.));
    c*=.94;c+=vec3(.12,.3,.55)*band*.28*m;
    float a=pow(m,1.25)*(1.-smoothstep(0.,.75,uDis));gl_FragColor=vec4(c,a);}`
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), m); mesh.renderOrder = 1; portrait.add(mesh);

  const GX = small ? 96 : 150, GY = Math.round(GX * PH / PW), N = GX * GY;
  const g = new THREE.BufferGeometry();
  const p = new Float32Array(N * 3), uv = new Float32Array(N * 2), r = new Float32Array(N * 3);
  let k = 0;
  for (let y = 0; y < GY; y++) for (let x = 0; x < GX; x++, k++) {
    const u = (x + Math.random() * .9) / GX, v = (y + Math.random() * .9) / GY;
    p[k * 3] = (u - .5) * PW; p[k * 3 + 1] = (v - .5) * PH; p[k * 3 + 2] = 0;
    uv[k * 2] = u; uv[k * 2 + 1] = v; r[k * 3] = Math.random(); r[k * 3 + 1] = Math.random(); r[k * 3 + 2] = Math.random();
  }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aUV', new THREE.BufferAttribute(uv, 2)); g.setAttribute('aR', new THREE.BufferAttribute(r, 3));
  const pm = new THREE.ShaderMaterial({
    uniforms: { ...U, uTex: { value: tex } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform sampler2D uTex;uniform float uTime,uPix,uDis;attribute vec2 aUV;attribute vec3 aR;varying vec3 vC;varying float vA;${maskGLSL}
    void main(){vec3 col=texture2D(uTex,aUV).rgb;float lum=dot(col,vec3(.3,.55,.15));float m=maskOf(aUV);float ed=1.-m;
    vec3 pos=position;vec2 dir=normalize(aUV-vec2(.5)+1e-4);
    float breathe=.5+.5*sin(uTime*.35+aR.y*6.283);
    pos.xy+=dir*ed*ed*(.7+aR.x*2.4)*(.55+.45*breathe);
    pos.z+=(lum-.5)*.55*m+(aR.z-.5)*ed*2.2;
    pos.x+=sin(uTime*.6+aR.x*20.)*.012*(1.+ed*4.);pos.y+=cos(uTime*.5+aR.z*20.)*.012*(1.+ed*4.);
    vec3 away=normalize(vec3(dir*1.,.9+aR.z));pos+=away*uDis*(2.+aR.x*9.);
    vec4 mv=modelViewMatrix*vec4(pos,1.);gl_Position=projectionMatrix*mv;
    vec3 sv=mix(vec3(.79,.82,.86),vec3(.30,.64,1.),smoothstep(.2,.8,aR.y));
    vC=mix(col*1.5,sv,smoothstep(.15,.65,ed));
    float edgeVis=smoothstep(.18,.85,ed);
    vA=(.10*m+edgeVis*(.45+.55*aR.x))*(1.-smoothstep(.55,1.,uDis));
    gl_PointSize=clamp((.9+aR.x*1.5)*uPix*9./-mv.z*(1.+ed*.8),1.,6.*uPix);}`,
    fragmentShader: `varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,d)*vA;gl_FragColor=vec4(vC*a,a);}`
  });
  const pts = new THREE.Points(g, pm); pts.frustumCulled = false; pts.renderOrder = 2; portrait.add(pts);
}

// ---------- gateways
const GATES = [
  { z: -26, x: -1.2, c: 0x4da3ff }, { z: -52, x: 1.4, c: 0xa9a3d6 },
  { z: -78, x: -1.0, c: 0xc9a96b }, { z: -104, x: 1.2, c: 0xc98b6b }
];
const gateObjs = [];
function archPoints(w, h, n) {
  const out = [], r = w / 2, jamb = h - r;
  const each = Math.floor(n * .35);
  for (let i = 0; i < each; i++) out.push([-r, -h / 2 + (jamb * i) / each, 0]);
  const ar = Math.floor(n * .3);
  for (let i = 0; i < ar; i++) { const t = Math.PI - (Math.PI * i) / ar; out.push([r * Math.cos(t), -h / 2 + jamb + r * Math.sin(t), 0]); }
  for (let i = 0; i < each; i++) out.push([r, -h / 2 + jamb - (jamb * i) / each, 0]);
  return out;
}
GATES.forEach((gt, gi) => {
  const grp = new THREE.Group(); grp.position.set(gt.x, 0, gt.z);
  const col = new THREE.Color(gt.c).lerp(SILVER, .45);
  for (let layer = 0; layer < 3; layer++) {
    const sc = 1 + layer * .13, ap = archPoints(4.2 * sc, 6.8 * sc, small ? 520 : 900);
    const g = new THREE.BufferGeometry(), p = new Float32Array(ap.length * 3), r = new Float32Array(ap.length);
    ap.forEach((a, i) => { p[i * 3] = a[0]; p[i * 3 + 1] = a[1]; p[i * 3 + 2] = -layer * 0.9; r[i] = Math.random(); });
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aR', new THREE.BufferAttribute(r, 1));
    const m = new THREE.ShaderMaterial({
      uniforms: { ...U, uCol: { value: col }, uA: { value: layer === 0 ? 2.2 : 1 / layer }, uPh: { value: gi * 1.7 + layer } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uTime,uPix,uPh;attribute float aR;varying float vA;
      void main(){vec3 p=position;p.x+=sin(uTime*.5+aR*30.+uPh)*.025;p.y+=cos(uTime*.45+aR*20.+uPh)*.025;p.z+=sin(uTime*.3+aR*9.)*.1;
      vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;vA=.55+.45*sin(uTime*1.1+aR*50.);
      gl_PointSize=clamp((1.1+aR*1.6)*uPix*12./-mv.z,1.,7.*uPix);}`,
      fragmentShader: `uniform vec3 uCol;uniform float uA;varying float vA;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,d)*vA*uA;gl_FragColor=vec4(uCol*a,a);}`
    });
    const pts = new THREE.Points(g, m); pts.frustumCulled = false; grp.add(pts);
  }
  // swirling dust inside the doorway
  const DN = small ? 260 : 520, dg = new THREE.BufferGeometry(), dp = new Float32Array(DN * 3), dr = new Float32Array(DN * 2);
  for (let i = 0; i < DN; i++) { dp[i * 3] = (Math.random() - .5) * 2.8; dp[i * 3 + 1] = (Math.random() - .5) * 4.8; dp[i * 3 + 2] = -Math.random() * 1.8; dr[i * 2] = Math.random(); dr[i * 2 + 1] = Math.random(); }
  dg.setAttribute('position', new THREE.BufferAttribute(dp, 3)); dg.setAttribute('aR', new THREE.BufferAttribute(dr, 2));
  const dm = new THREE.ShaderMaterial({
    uniforms: { ...U, uCol: { value: col } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float uTime,uPix;attribute vec2 aR;varying float vA;
    void main(){vec3 p=position;float a=uTime*(.15+aR.x*.25)+aR.y*6.283;p.x+=sin(a)*.35;p.y+=fract(aR.y+uTime*.03*(.5+aR.x))*.0+cos(a*1.3)*.3;p.z+=sin(a*.7)*.4;
    vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;vA=.2+.5*aR.x;gl_PointSize=clamp((.8+aR.x*1.4)*uPix*9./-mv.z,1.,4.*uPix);}`,
    fragmentShader: `uniform vec3 uCol;varying float vA;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,d)*vA;gl_FragColor=vec4(uCol*a,a);}`
  });
  const dust = new THREE.Points(dg, dm); dust.frustumCulled = false; grp.add(dust);
  // floor line catches the depth
  const fl = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-9, -2.6, 0), new THREE.Vector3(9, -2.6, 0)]),
    new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: .18 }));
  grp.add(fl);
  scene.add(grp); gateObjs.push({ grp, el: $('g' + gi), z: gt.z });
});

// ---------- camera path
const PATH = [[0, .2, 7.3], [0, .2, 5.2], [.3, .1, 1.0], [-.4, 0, -12], [-1.2, 0, -26], [.3, 0, -39], [1.4, 0, -52], [.2, 0, -65], [-1, 0, -78], [.1, 0, -91], [1.2, 0, -104], [.6, 0, -124]]
  .map(a => new THREE.Vector3(...a));
const curve = new THREE.CatmullRomCurve3(PATH, false, 'catmullrom', .5);
const tmp = new THREE.Vector3(), look = new THREE.Vector3(), hero = new THREE.Vector3(0, .25, 0);

let target = 0, cur = 0, px = 0, py = 0, tpx = 0, tpy = 0, running = true, last = performance.now(), needs = true;
function scrollP() { const m = document.documentElement.scrollHeight - innerHeight; return m > 0 ? Math.min(1, Math.max(0, scrollY / m)) : 0; }
let ready = false;
function kick() { needs = true; if (reduce && ready) frame(performance.now()); }
addEventListener('scroll', () => { target = scrollP(); kick(); }, { passive: true });
addEventListener('pointermove', e => { tpx = (e.clientX / innerWidth - .5); tpy = (e.clientY / innerHeight - .5); kick(); }, { passive: true });
$('enter').addEventListener('click', () => scrollTo({ top: (document.documentElement.scrollHeight - innerHeight) * .3, behavior: reduce ? 'auto' : 'smooth' }));
if (matchMedia('(pointer:coarse)').matches && window.DeviceOrientationEvent) {
  addEventListener('deviceorientation', e => { if (e.gamma == null) return; tpx = Math.max(-.5, Math.min(.5, e.gamma / 60)); tpy = Math.max(-.5, Math.min(.5, ((e.beta || 45) - 45) / 90)); }, { passive: true });
}

function resize() {
  const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h;
  camera.fov = w / h < .8 ? 58 : 46; camera.updateProjectionMatrix();
  U.uPix.value = renderer.getPixelRatio() * (h / 900);
  portrait.scale.setScalar(w / h < .8 ? .9 : 1); kick();
}
addEventListener('resize', resize); resize();

function ease(t){return t*t*(3-2*t);}
const v3 = new THREE.Vector3();
let acc = 0, nf = 0;
const hud = { cx: $('cx'), cy: $('cy'), cz: $('cz'), cd: $('cd'), rail: $('railDot'), name: $('name'), cue: $('cue'), end: $('end'), brand: $('brand') };

function frame(now) {
  const dt = Math.min(.1, (now - last) / 1000); last = now;
  if (!reduce) U.uTime.value += dt; else U.uTime.value = 6;
  cur += (target - cur) * (reduce ? 1 : 1 - Math.pow(.0015, dt));
  px += (tpx - px) * (1 - Math.pow(.02, dt)); py += (tpy - py) * (1 - Math.pow(.02, dt));
  const t = Math.min(1, Math.max(0, cur));
  curve.getPoint(t, tmp);
  camera.position.copy(tmp);
  const tt = Math.min(1, t + .035); curve.getPoint(tt, look);
  const hb = 1 - ease(Math.min(1, Math.max(0, (t - .02) / .13)));
  look.lerp(hero, hb);
  camera.position.x += px * (1.1 - .6 * (1 - hb)); camera.position.y += -py * .7;
  camera.lookAt(look);
  portrait.rotation.y = px * .18 * hb; portrait.rotation.x = py * .08 * hb;

  const dis = ease(Math.min(1, Math.max(0, (t - .035) / .075)));
  U.uDis.value = dis;
  portrait.visible = dis < 1.0;

  // name emerges, then dissolves with the portrait
  const nOp = 1 - Math.min(1, t / .028);
  hud.name.style.opacity = Math.max(0, nOp); hud.name.style.transform = `translateY(${(1 - nOp) * -30}px)`;
  hud.name.style.pointerEvents = nOp > .3 ? 'auto' : 'none';
  hud.cue.style.opacity = Math.max(0, 1 - t * 14);
  hud.end.style.opacity = Math.max(0, (t - .93) / .05);
  hud.rail.style.top = (t * 100) + '%'; hud.rail.style.transform = `translateY(${-t * 5}px)`;
  hud.cx.textContent = camera.position.x.toFixed(1); hud.cy.textContent = camera.position.y.toFixed(1);
  hud.cz.textContent = camera.position.z.toFixed(1);
  hud.cd.textContent = String(Math.max(0, Math.round(7.3 - camera.position.z))).padStart(3, '0');

  // gate labels follow their gate in screen space
  const w = innerWidth, h = innerHeight;
  gateObjs.forEach((g, i) => {
    const dz = camera.position.z - g.z; // positive when gate is ahead
    let op = 0;
    if (dz > 3 && dz < 30) op = Math.min(1, (30 - dz) / 8) * Math.min(1, (dz - 3) / 5);
    g.el.style.opacity = op.toFixed(3);
    if (op > 0) {
      v3.set(g.grp.position.x, -2.9, g.grp.position.z).project(camera);
      const sx = (v3.x * .5 + .5) * w, sy = (-v3.y * .5 + .5) * h;
      const narrow = w < 640, bw = g.el.offsetWidth;
      const x = narrow ? Math.max(14, Math.min(w - bw - 14, sx - bw / 2)) : Math.max(24, Math.min(w - bw - 24, sx - bw / 2));
      const y = Math.min(h * (narrow ? .6 : .72), sy + 14);
      g.el.style.transform = `translate(${x}px,${y}px)`;
    }
  });
  renderer.render(scene, camera);

  // performance fallback: step DPR down if frames are slow
  if (!reduce) { acc += dt; nf++; if (nf >= 90) { const avg = acc / nf * 1000; if (avg > 26 && dpr > .8) { dpr = Math.max(.75, dpr - .25); renderer.setPixelRatio(dpr); resize(); } acc = 0; nf = 0; } }
  needs = Math.abs(target - cur) > .0003 || Math.abs(tpx - px) > .001 || Math.abs(tpy - py) > .001;
}
function loop(now) { if (running) frame(now); requestAnimationFrame(loop); }
ready = true;
if (reduce) { frame(performance.now()); setTimeout(() => frame(performance.now()), 400); addEventListener('scroll', () => requestAnimationFrame(frame), { passive: true }); }
else requestAnimationFrame(loop);
document.addEventListener('visibilitychange', () => { running = !document.hidden; last = performance.now(); });
target = cur = scrollP();

// ---------- ambient sound: off by default, started only by the visitor
let ac = null, master = null, on = false;
const sbtn = $('sbtn'), vol = $('vol'), sbox = $('sound');
function startAudio() {
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
  ac = new AC(); master = ac.createGain(); master.gain.value = 0; master.connect(ac.destination);
  const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520; lp.connect(master);
  [[55, .5], [82.41, .28], [110.4, .16], [164.8, .06]].forEach(([f, g], i) => {
    const o = ac.createOscillator(); o.type = 'sine'; o.frequency.value = f; o.detune.value = (i - 1.5) * 5;
    const gn = ac.createGain(); gn.gain.value = g; o.connect(gn); gn.connect(lp); o.start();
    const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = .04 + i * .017; lg.gain.value = g * .5; l.connect(lg); lg.connect(gn.gain); l.start();
  });
  const f2 = ac.createOscillator(), fg = ac.createGain(); f2.frequency.value = .05; fg.gain.value = 160; f2.connect(fg); fg.connect(lp.frequency); f2.start();
  return true;
}
function setSound(v) {
  if (v && !ac && !startAudio()) return;
  on = v; if (ac && ac.state === 'suspended') ac.resume();
  if (ac) master.gain.setTargetAtTime(on ? (vol.value / 100) * .35 : 0, ac.currentTime, .4);
  sbtn.setAttribute('aria-pressed', on); sbtn.textContent = on ? 'Sound on' : 'Sound off';
  sbtn.setAttribute('aria-label', 'Ambient sound, currently ' + (on ? 'on' : 'off')); sbox.classList.toggle('on', on);
}
sbtn.addEventListener('click', () => setSound(!on));
vol.addEventListener('input', () => { if (ac && on) master.gain.setTargetAtTime((vol.value / 100) * .35, ac.currentTime, .1); });
document.addEventListener('visibilitychange', () => { if (ac) { if (document.hidden) ac.suspend(); else if (on) ac.resume(); } });
window.__mf = { setSound };
