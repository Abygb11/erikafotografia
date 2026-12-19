import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const cam = document.getElementById("camara");
const stage = cam && cam.querySelector(".cam-stage");
const txt = document.getElementById("camText");
try {
  if (!stage) throw 0;
  const gl = document.createElement("canvas");
  if (!(gl.getContext("webgl2") || gl.getContext("webgl"))) throw 0;
  init();
} catch (e) { /* queda la cámara SVG de respaldo */ }

function init() {
  const cl = v => Math.min(1, Math.max(0, v)), lerp = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Renderer / escena ---------- */
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.domElement.className = "cam3d-canvas";
  stage.prepend(renderer.domElement);
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  const key = new THREE.DirectionalLight(0xfff1de, 2.2); key.position.set(3, 4, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0xc9a27e, 2.4); rim.position.set(-4, 1.5, -3); scene.add(rim);

  /* ---------- Texturas procedurales ---------- */
  const mk = (w, h, fn, rx = 1, ry = 1) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; fn(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t;
  };
  const leather = mk(256, 256, (g, w, h) => {
    g.fillStyle = "#808080"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) { const v = 90 + Math.random() * 90 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, 1 + Math.random() * 1.6, 0, 7); g.fill(); }
  }, 3, 3);
  const ribs = mk(256, 8, (g, w, h) => { g.fillStyle = "#222"; g.fillRect(0, 0, w, h); g.fillStyle = "#ddd"; for (let x = 0; x < w; x += 8) g.fillRect(x, 0, 4, h); }, 4, 1);

  /* ---------- Materiales ---------- */
  const body = new THREE.MeshStandardMaterial({ color: 0x17171a, roughness: .62, metalness: .15, bumpMap: leather, bumpScale: 1.6 });
  const plastic = new THREE.MeshStandardMaterial({ color: 0x0f0f11, roughness: .38, metalness: .2 });
  const metal = new THREE.MeshStandardMaterial({ color: 0xb9bcc2, roughness: .28, metalness: 1 });
  const ribbed = new THREE.MeshStandardMaterial({ color: 0x101012, roughness: .5, metalness: .3, bumpMap: ribs, bumpScale: 2.5 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x0a1018, roughness: 0, metalness: .1, clearcoat: 1, clearcoatRoughness: 0, envMapIntensity: 2.6 });
  const coat = c => new THREE.MeshPhysicalMaterial({ color: c, roughness: .05, metalness: .6, clearcoat: 1, envMapIntensity: 2 });
  const red = new THREE.MeshStandardMaterial({ color: 0xb3262a, roughness: .35, metalness: .4 });

  const rig = new THREE.Group(); scene.add(rig);
  const add = (geo, mat, x = 0, y = 0, z = 0, parent = rig) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); parent.add(m); return m; };
  const rbox = (w, h, d, r = .08) => new RoundedBoxGeometry(w, h, d, 6, r);
  const cyl = (r1, r2, h, seg = 64) => { const g = new THREE.CylinderGeometry(r1, r2, h, seg); g.rotateX(Math.PI / 2); return g; };   // eje en Z
  const cylY = (r, h, seg = 48) => new THREE.CylinderGeometry(r, r, h, seg);

  /* Cuerpo */
  add(rbox(2.6, 1.7, 1.1, .14), body);
  add(rbox(1.0, .5, .85, .12), body, 0, 1.06, .02);                // prisma
  add(rbox(.5, .26, .16, .06), plastic, 0, 1.05, .5);              // visor
  add(rbox(.42, .05, .32, .02), metal, 0, 1.33, 0);                // zapata de flash
  add(rbox(.62, 1.62, .55, .2), body, 1.3, -.02, -.28);            // empuñadura
  add(rbox(.34, .5, .04, .04), plastic, 1.35, .1, -.58);           // lámpara AF
  const dialM = add(cylY(.3, .16), ribbed, -.85, .97, 0);                        // dial de modos
  const dialTop = add(cylY(.22, .06), metal, -.85, 1.06, 0);
  const shutM = add(cylY(.12, .1), red, .98, .98, -.05);                         // botón disparo
  const shutRing = add(cylY(.2, .06), metal, .98, .93, -.05);

  const gold = new THREE.MeshStandardMaterial({ color: 0xd9a93a, roughness: .3, metalness: .9 });
  cam.classList.add("is3d");

  /* ---------- Detalles tipo réflex Nikon (sin marca) ---------- */
  add(rbox(.07, 1.1, .03, .012), red, 1.12, -.05, -.575);          // franja roja del agarre
  add(rbox(.1, .22, .14, .04), metal, -1.33, .62, -.05);           // argolla de correa
  add(rbox(.5, .03, .3, .02), plastic, .48, .86, .08);             // panel superior
  add(rbox(.62, .1, .5, .05), plastic, 0, .84, .0);                // base del prisma

  /* ---------- Etiquetas y ayudas ---------- */
  const tag = (o, a) => { o.traverse(m => { m.userData.act = a; }); return o; };
  const hitMat = new THREE.MeshBasicMaterial({ visible: false });
  const hit = (x, y, z, r, a) => tag(add(new THREE.CircleGeometry(r, 16), hitMat, x, y, z), a);
  const iconMat = fn => { const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"); x.fillStyle = x.strokeStyle = "#fff"; x.lineWidth = 11; x.lineCap = "round"; fn(x); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false }); };
  const icons = {
    play: x => { x.beginPath(); x.moveTo(40, 26); x.lineTo(102, 64); x.lineTo(40, 102); x.fill(); },
    zoom: x => { x.beginPath(); x.arc(56, 56, 28, 0, 7); x.stroke(); x.beginPath(); x.moveTo(78, 78); x.lineTo(104, 104); x.stroke(); },
    heart: x => { x.fillStyle = "#ff6f91"; x.beginPath(); x.moveTo(64, 104); x.bezierCurveTo(6, 62, 26, 16, 64, 44); x.bezierCurveTo(102, 16, 122, 62, 64, 104); x.fill(); },
    info: x => { x.font = "bold 92px sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("i", 64, 70); }
  };

  /* ---------- Pantalla trasera ---------- */
  const SW = 1.2, SH = .8, SX = -.4, SY = -.02, SZ = .58;
  add(rbox(SW + .14, SH + .14, .05, .03), plastic, SX, SY, .545);
  const canvas = document.createElement("canvas"); canvas.width = 960; canvas.height = 640;
  const g = canvas.getContext("2d");
  const screenTex = new THREE.CanvasTexture(canvas); screenTex.colorSpace = THREE.SRGBColorSpace; screenTex.anisotropy = 8;
  const screen = add(new THREE.PlaneGeometry(SW, SH), new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false }), SX, SY, SZ);
  tag(screen, "screen");
  const glare = add(new THREE.PlaneGeometry(SW, SH), new THREE.MeshPhysicalMaterial({ transparent: true, opacity: .08, roughness: 0, clearcoat: 1, color: 0xffffff, depthWrite: false }), SX, SY, SZ + .002);
  glare.raycast = () => {};

  /* ---------- Controles traseros (se tocan) ---------- */
  const rearDial = add(cyl(.3, .3, .1), ribbed, .95, .5, .58); add(cyl(.17, .17, .12), metal, .95, .5, .59); tag(rearDial, "zoom"); hit(.95, .5, .66, .3, "zoom");
  const sides = ["play", "zoom", "heart", "info"];
  sides.forEach((a, j) => {
    const y = .5 - j * .32;
    add(cyl(.07, .07, .04, 24), plastic, -1.15, y, .56);
    add(new THREE.CircleGeometry(.05, 24), iconMat(icons[a]), -1.15, y, .583);
    hit(-1.15, y, .6, .16, a === "zoom" ? "zoomBtn" : a);
  });
  add(cyl(.33, .33, .06), ribbed, .92, -.3, .56);
  add(cyl(.14, .14, .08, 32), metal, .92, -.3, .58);
  [["prev", -.23, 0, Math.PI], ["next", .23, 0, 0], ["catUp", 0, .23, Math.PI / 2], ["catDown", 0, -.23, -Math.PI / 2]].forEach(([a, dx, dy, rot]) => {
    const t = add(new THREE.CircleGeometry(.05, 3), new THREE.MeshBasicMaterial({ color: 0xffffff }), .92 + dx, -.3 + dy, .592); t.rotation.z = rot;
    hit(.92 + dx, -.3 + dy, .62, .12, a);
  });
  hit(.92, -.3, .64, .08, "zoom");

  /* ---------- Montura y lente (apunta a -Z) ---------- */
  const lensG = new THREE.Group(); rig.add(lensG);
  add(cyl(.7, .7, .1), metal, 0, -.02, -.58);
  const lensBase = add(cyl(.62, .62, .55), plastic, 0, -.02, -.9);
  const zoomRing = add(cyl(.66, .66, .5), ribbed, 0, -.02, -1.38);
  add(new THREE.TorusGeometry(.665, .014, 12, 80), gold, 0, -.02, -1.13);
  add(cyl(.6, .6, .4), plastic, 0, -.02, -1.8, lensG);
  add(new THREE.TorusGeometry(.62, .028, 16, 80), red, 0, -.02, -2.0, lensG);
  add(cyl(.56, .56, .12), plastic, 0, -.02, -2.04, lensG);
  const lensGlass = add(new THREE.CircleGeometry(.5, 64), glassMat, 0, -.02, -2.115, lensG); lensGlass.rotation.y = Math.PI;
  [[.38, 0x2a1a55, -2.1], [.22, 0x0b3a3a, -2.08], [.09, 0x050505, -2.06]].forEach(([r, c, z]) => { const m = add(new THREE.CircleGeometry(r, 48), coat(c), 0, -.02, z - .01, lensG); m.rotation.y = Math.PI; });
  [lensG, lensBase, zoomRing].forEach(o => tag(o, "lens"));
  tag(dialM, "dial"); tag(dialTop, "dial"); tag(shutM, "shutter"); tag(shutRing, "shutter");
  rig.rotation.order = "YXZ";

  /* ---------- Fotos ---------- */
  const list = SITE.categories.flatMap(c => c.photos.filter(p => p.src).map(p => ({ src: p.src, cat: c.form, label: p.label })));
  const cats = [...new Set(list.map(p => p.cat))];
  const imgs = list.map(p => { const im = new Image(); im.src = p.src; im.onload = () => { sDirty = true; }; return im; });
  const ok = im => im && im.complete && im.naturalWidth;
  const mod = (a, n) => ((a % n) + n) % n;
  const cover = (im, a, b, c, d, fy = .5) => { const s = Math.max(c / im.naturalWidth, d / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s; g.drawImage(im, a + (c - w) / 2, b + (d - h) * fy, w, h); };
  const fit = (im, a, b, c, d) => { const s = Math.min(c / im.naturalWidth, d / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s; g.drawImage(im, a + (c - w) / 2, b + (d - h) / 2, w, h); };
  let tgt = 0, pos = 0, zoomed = false, showInfo = true, playing = null, sDirty = true, flashT = 0, blackT = 0;
  const favs = new Set();
  function slide(k, ox) {
    const im = imgs[mod(k, imgs.length)]; if (!ok(im)) return;
    g.save(); g.translate(ox, 0); g.beginPath(); g.rect(0, 0, 960, 640); g.clip();
    g.filter = "blur(22px) brightness(.55)"; cover(im, -40, -40, 1040, 720, .3); g.filter = "none";
    zoomed ? cover(im, 0, 0, 960, 640, .3) : fit(im, 0, 0, 960, 640);
    g.restore();
  }
  function paintScreen() {
    g.fillStyle = "#050506"; g.fillRect(0, 0, 960, 640);
    const n = Math.floor(pos); slide(n, (n - pos) * 960); if (pos !== n) slide(n + 1, (n + 1 - pos) * 960);
    const i = mod(Math.round(pos), list.length), p = list[i];
    if (showInfo) {
      const t = g.createLinearGradient(0, 0, 0, 70); t.addColorStop(0, "rgba(0,0,0,.65)"); t.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = t; g.fillRect(0, 0, 960, 70);
      g.fillStyle = "rgba(0,0,0,.5)"; g.fillRect(0, 580, 960, 60);
      g.fillStyle = "#fff"; g.textBaseline = "middle";
      g.font = "600 30px DM Sans, sans-serif"; g.fillText(p.cat, 28, 34);
      g.font = "500 24px DM Sans, sans-serif"; g.fillText(p.label, 28, 596); g.fillText("1/250  f/2.8  ISO 100", 28, 624);
      g.textAlign = "right"; g.fillText(`${i + 1} / ${list.length}`, 932, 34); if (playing) g.fillText("▶ pase automático", 932, 610); g.textAlign = "left";
    }
    if (favs.has(i)) { g.font = "64px sans-serif"; g.textAlign = "right"; g.fillStyle = "#ff6f91"; g.fillText("♥", 930, 130); g.textAlign = "left"; }
    if (flashT > 0) { g.fillStyle = `rgba(255,255,255,${flashT})`; g.fillRect(0, 0, 960, 640); }
    if (blackT > 0) { g.fillStyle = `rgba(0,0,0,${blackT})`; g.fillRect(0, 0, 960, 640); }
    screenTex.needsUpdate = true;
  }

  /* ---------- Acciones ---------- */
  const toastEl = document.getElementById("camToast"); let toastT;
  const toast = m => { if (!toastEl) return; toastEl.textContent = m; toastEl.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("on"), 1500); };
  const spins = [], bump = (m, axis, a = Math.PI / 3) => spins.push({ m, axis, from: m.rotation[axis], to: m.rotation[axis] + a, t: 0 });
  const go = d => { tgt += d; sDirty = true; };
  function catMove(d) {
    const n = list.length, cur = mod(tgt, n), k = mod(cats.indexOf(list[cur].cat) + d, cats.length), dest = list.findIndex(p => p.cat === cats[k]);
    tgt += d > 0 ? mod(dest - cur, n) : -mod(cur - dest, n); toast(cats[k]); sDirty = true;
  }
  let ac;
  function clickSound() {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const t = ac.currentTime;
      [0, .1].forEach(d => { const b = ac.createBuffer(1, ac.sampleRate * .05, ac.sampleRate), a = b.getChannelData(0); for (let k = 0; k < a.length; k++) a[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / a.length, 3);
        const s = ac.createBufferSource(), f = ac.createBiquadFilter(), v = ac.createGain(); f.type = "bandpass"; f.frequency.value = 1800; v.gain.value = .7; s.buffer = b; s.connect(f); f.connect(v); v.connect(ac.destination); s.start(t + d); });
    } catch (e) {}
  }
  let press = -1, lensOut = false, lensT = 0;
  const flashEl = document.getElementById("camFlash");
  function shutter() {
    clickSound(); press = 0; flashT = 1; blackT = .9; sDirty = true; toast("¡Clic! 📸");
    if (flashEl) { flashEl.classList.remove("go"); void flashEl.offsetWidth; flashEl.classList.add("go"); }
    if (navigator.vibrate) navigator.vibrate(30);
  }
  function act(a) {
    switch (a) {
      case "prev": go(-1); break; case "next": go(1); break;
      case "catUp": catMove(-1); break; case "catDown": catMove(1); break;
      case "dial": catMove(1); bump(dialM, "y"); break;
      case "zoom": zoomed = !zoomed; bump(rearDial, "z"); sDirty = true; toast(zoomed ? "Foto grande 🔍" : "Foto completa"); break;
      case "zoomBtn": zoomed = !zoomed; sDirty = true; toast(zoomed ? "Foto grande 🔍" : "Foto completa"); break;
      case "heart": { const i = mod(tgt, list.length); favs.has(i) ? favs.delete(i) : (favs.add(i), toast("¡Te gustó! ❤️")); sDirty = true; break; }
      case "info": showInfo = !showInfo; sDirty = true; break;
      case "play": if (playing) { clearInterval(playing); playing = null; toast("Pausa"); } else { playing = setInterval(() => go(1), 2300); toast("Pase de fotos ▶"); } sDirty = true; break;
      case "shutter": shutter(); break;
      case "lens": lensOut = !lensOut; lensT = 0; toast(lensOut ? "¡Lente afuera! 🔭" : "Lente adentro"); break;
    }
  }

  /* ---------- Interacción ---------- */
  const el = renderer.domElement, ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  el.style.touchAction = "pan-y";
  const pick = e => { const r = el.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera); const h = ray.intersectObject(rig, true)[0]; return h ? h.object.userData.act : undefined; };
  let down = null, rotYt = -.3, rotXt = .32, hx = 0, hy = 0;
  const VIEW = { screen: -.3, lens: Math.PI - .5 };
  const snapTo = b => { rotYt = b + Math.round((rotYt - b) / (Math.PI * 2)) * Math.PI * 2; rotXt = b === VIEW.screen ? .32 : .12; };
  el.addEventListener("pointerdown", e => { down = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, a: pick(e), moved: false }; try { el.setPointerCapture(e.pointerId); } catch (_) {} });
  el.addEventListener("pointermove", e => {
    hx = e.clientX / innerWidth - .5; hy = e.clientY / innerHeight - .5; cam.style.setProperty("--px", hx * 2);
    if (!down) { el.style.cursor = pick(e) ? "pointer" : "grab"; return; }
    if (Math.abs(e.clientX - down.x) + Math.abs(e.clientY - down.y) > 8) down.moved = true;
    if (down.a !== "screen" && down.moved) { rotYt += (e.clientX - down.lx) * .009; rotXt = Math.max(-.3, Math.min(.8, rotXt + (e.clientY - down.ly) * .004)); }
    down.lx = e.clientX; down.ly = e.clientY;
  });
  el.addEventListener("pointerup", e => {
    if (!down) return; const d = down; down = null; const dx = e.clientX - d.x;
    if (d.a === "screen") { if (Math.abs(dx) > 30) go(dx < 0 ? 1 : -1); else if (!d.moved) go(1); }
    else if (d.a && !d.moved) act(d.a);
  });
  el.addEventListener("pointercancel", () => { down = null; });
  const bind = (id, fn) => { const b = document.getElementById(id); if (b) b.addEventListener("click", fn); };
  bind("camBtnScreen", () => snapTo(VIEW.screen)); bind("camBtnLens", () => snapTo(VIEW.lens)); bind("camBtnShot", () => { snapTo(VIEW.screen); shutter(); });

  /* ---------- Cuadritos de fotos (tira) ---------- */
  const strip = document.getElementById("camStrip"); let lastI = -1;
  if (strip) list.forEach((p, k) => {
    const b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", p.label); b.innerHTML = `<img alt="" src="${p.src}">`;
    b.addEventListener("click", () => { const n = list.length; let d = mod(k - mod(tgt, n), n); if (d > n / 2) d -= n; tgt += d; snapTo(VIEW.screen); sDirty = true; });
    strip.appendChild(b);
  });
  setTimeout(() => toast("¡Toca la pantalla! 👆"), 1500);

  /* ---------- Tamaño / encuadre ---------- */
  let W = 1, H = 1;
  function resize() {
    W = stage.clientWidth; H = stage.clientHeight; renderer.setSize(W, H, false);
    camera.aspect = W / H; const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    camera.position.set(0, 0, Math.max(3.55 / (2 * t * camera.aspect), 3.7 / (2 * t))); camera.updateProjectionMatrix();
  }
  addEventListener("resize", resize); resize();

  /* ---------- Bucle ---------- */
  let vis = true; new IntersectionObserver(es => { vis = es[0].isIntersecting; }, { threshold: 0 }).observe(stage);
  let ry = reducedMotion ? rotYt : -1.5, rx = rotXt, last = performance.now();
  function loop(now) {
    requestAnimationFrame(loop); if (!vis) return;
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    ry += (rotYt - ry) * .1; rx += (rotXt - rx) * .1;
    rig.rotation.y = ry + hx * .14; rig.rotation.x = rx - hy * .08;
    if (!reducedMotion) { rig.position.y = -.16 + Math.sin(now / 1100) * .03; rig.rotation.z = Math.sin(now / 1700) * .012; } else rig.position.y = -.16;
    if (Math.abs(tgt - pos) > .002) { pos += (tgt - pos) * .18; sDirty = true; } else if (pos !== tgt) { pos = tgt; sDirty = true; }
    if (flashT > 0) { flashT = Math.max(0, flashT - dt * 3); sDirty = true; }
    if (blackT > 0) { blackT = Math.max(0, blackT - dt * 4); sDirty = true; }
    for (let k = spins.length - 1; k >= 0; k--) { const s = spins[k]; s.t = Math.min(1, s.t + dt * 4); s.m.rotation[s.axis] = lerp(s.from, s.to, ease(s.t)); if (s.t >= 1) spins.splice(k, 1); }
    if (press >= 0) { press += dt * 5; shutM.position.y = .98 - Math.sin(Math.min(1, press) * Math.PI) * .04; if (press >= 1) press = -1; }
    if (lensT < 1) { lensT = Math.min(1, lensT + dt * 2.5); const e = ease(lensT), a = lensOut ? e : 1 - e; lensG.position.z = -.3 * a; zoomRing.rotation.z = a * 1.2; }
    if (sDirty) { paintScreen(); sDirty = false; }
    const ci = mod(Math.round(pos), list.length); if (ci !== lastI) { lastI = ci; if (strip) [...strip.children].forEach((b, k) => b.classList.toggle("on", k === ci)); }
    renderer.render(scene, camera);
  }
  rig.position.y = -.16; paintScreen(); requestAnimationFrame(loop);
}
