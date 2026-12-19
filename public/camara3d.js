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
  add(cylY(.3, .16), ribbed, -.85, .97, 0);                        // dial de modos
  add(cylY(.22, .06), metal, -.85, 1.06, 0);
  add(cylY(.12, .1), red, .98, .98, -.05);                         // botón disparo
  add(cylY(.2, .06), metal, .98, .93, -.05);

  /* Pantalla trasera */
  const SW = 1.2, SH = .8, SX = -.4, SY = -.02, SZ = .563;
  add(rbox(SW + .14, SH + .14, .05, .03), plastic, SX, SY, .545);
  const canvas = document.createElement("canvas"); canvas.width = 960; canvas.height = 640;
  const g = canvas.getContext("2d");
  const screenTex = new THREE.CanvasTexture(canvas); screenTex.colorSpace = THREE.SRGBColorSpace; screenTex.anisotropy = 8;
  const screen = add(new THREE.PlaneGeometry(SW, SH), new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false }), SX, SY, SZ);
  const glare = add(new THREE.PlaneGeometry(SW, SH), new THREE.MeshPhysicalMaterial({ transparent: true, opacity: .08, roughness: 0, clearcoat: 1, color: 0xffffff, depthWrite: false }), SX, SY, SZ + .004);

  /* Controles traseros */
  add(cyl(.3, .3, .1), ribbed, 1.0, .5, .58);                      // dial trasero
  add(cyl(.17, .17, .12), metal, 1.0, .5, .59);
  for (let i = 0; i < 4; i++) add(cyl(.065, .065, .04, 24), plastic, 1.0 - .26 + (i % 2) * .52, -.2 - Math.floor(i / 2) * .3, .56);
  for (let i = 0; i < 4; i++) add(cyl(.05, .05, .04, 24), plastic, -1.15, .5 - i * .32, .56);
  add(cyl(.2, .2, .04, 40), metal, 1.0, -.55, .56);

  /* Montura y lente (apunta a -Z) */
  add(cyl(.7, .7, .1), metal, 0, -.02, -.58);
  add(cyl(.62, .62, .55), plastic, 0, -.02, -.9);
  add(cyl(.66, .66, .5), ribbed, 0, -.02, -1.38);
  add(cyl(.6, .6, .4), plastic, 0, -.02, -1.8);
  add(new THREE.TorusGeometry(.62, .028, 16, 80), red, 0, -.02, -2.0);
  add(cyl(.56, .56, .12), plastic, 0, -.02, -2.04);
  const lensGlass = add(new THREE.CircleGeometry(.5, 64), glassMat, 0, -.02, -2.115); lensGlass.rotation.y = Math.PI;
  [[.38, 0x2a1a55, -2.1], [.22, 0x0b3a3a, -2.08], [.09, 0x050505, -2.06]].forEach(([r, c, z]) => { const m = add(new THREE.CircleGeometry(r, 48), coat(c), 0, -.02, z - .01); m.rotation.y = Math.PI; });
  rig.rotation.order = "YXZ";

  /* ---------- Fotos en la pantalla (sin recortes) ---------- */
  const order = ["boda", "pareja", "familiar", "bebe", "retrato"];
  const pick = SITE.categories.flatMap(c => c.photos.map(p => p.src)).filter(Boolean);
  const srcs = order.map(n => pick.find(s => s.includes(n))).filter(Boolean);
  (srcs.length ? srcs : pick.slice(0, 5)).forEach((s, i, a) => { if (i === 0) a.length = Math.min(a.length, 5); });
  const imgs = (srcs.length ? srcs : pick.slice(0, 5)).map(s => { const im = new Image(); im.src = s; im.onload = () => { dirty = true; }; return im; });
  const ok = im => im && im.complete && im.naturalWidth;
  const cover = (im, a, b, c, d, fy = .5) => { const s = Math.max(c / im.naturalWidth, d / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s; g.drawImage(im, a + (c - w) / 2, b + (d - h) * fy, w, h); };
  const fit = (im, a, b, c, d) => { const s = Math.min(c / im.naturalWidth, d / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s; g.drawImage(im, a + (c - w) / 2, b + (d - h) / 2, w, h); };
  function slide(im, alpha) {
    if (!ok(im) || alpha <= 0) return;
    g.save(); g.globalAlpha = alpha;
    g.filter = "blur(22px) brightness(.55)"; cover(im, -40, -40, 1040, 720, .3); g.filter = "none";
    fit(im, 0, 0, 960, 640);
    g.restore();
  }
  let lastKey = "";
  function paintScreen(f) {
    const i = Math.min(imgs.length - 1, Math.floor(f)), j = Math.min(imgs.length - 1, i + 1), m = ease(cl((f - i) * 1.6 - .3));
    const key = i + "|" + m.toFixed(2) + "|" + imgs.map(ok).join();
    if (key === lastKey) return; lastKey = key;
    g.fillStyle = "#050506"; g.fillRect(0, 0, 960, 640);
    slide(imgs[i], 1); if (j !== i) slide(imgs[j], m);
    g.fillStyle = "rgba(0,0,0,.45)"; g.fillRect(0, 590, 960, 50);
    g.fillStyle = "#fff"; g.font = "500 22px DM Sans, sans-serif"; g.textBaseline = "middle";
    g.fillText("1/250   f/2.8   ISO 100", 28, 615); g.textAlign = "right"; g.fillText(`${(m > .5 ? j : i) + 1} / ${imgs.length}`, 932, 615); g.textAlign = "left";
    screenTex.needsUpdate = true;
  }

  /* ---------- Foto a pantalla completa que se encoge ---------- */
  const shot = document.createElement("div"); shot.className = "cam3d-shot";
  shot.style.backgroundImage = `url("${SITE.heroPhoto.src}")`; stage.appendChild(shot);
  cam.classList.add("is3d");

  /* ---------- Tamaño / encuadre ---------- */
  let W = 1, H = 1;
  function resize() {
    W = stage.clientWidth; H = stage.clientHeight; renderer.setSize(W, H, false);
    camera.aspect = W / H; const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    camera.position.set(0, 0, Math.max(3.5 / (2 * t * camera.aspect), 3 / (2 * t))); camera.updateProjectionMatrix(); dirty = true;
  }
  addEventListener("resize", resize);

  /* ---------- Animación según el scroll ---------- */
  let target = 0, cur = 0, dirty = true, running = false;
  const v = new THREE.Vector3();
  const proj = (x, y) => { v.set(x, y, SZ).applyMatrix4(rig.matrixWorld).project(camera); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };
  function frame() {
    const p = cur, t = ease(cl(p / .32));
    const rotA = ease(cl((p - .35) / .25)), rotB = ease(cl((p - .62) / .26)), wide = W / H > 1;
    rig.rotation.set(lerp(0, .1, rotA) - rotB * .1, lerp(0, -.5, rotA) + rotB * -2.1, 0);
    rig.position.set(rotB * (wide ? .55 : 0), rotB * (wide ? 0 : .45), 0);
    rig.scale.setScalar(lerp(1, 1.08, rotA) + rotB * .06);
    rig.updateMatrixWorld(true);
    paintScreen(cl((p - .3) / .3) * (imgs.length - 1));
    renderer.domElement.style.opacity = cl((p - .04) / .2);
    // foto → pantalla de la cámara
    const [x0, y0] = proj(SX - SW / 2, SY + SH / 2), [x1, y1] = proj(SX + SW / 2, SY - SH / 2);
    const ts = t < 1 ? 1 : 0;
    shot.style.cssText += `;display:${ts ? "block" : "none"};left:${lerp(0, x0, t)}px;top:${lerp(0, y0, t)}px;width:${lerp(W, x1 - x0, t)}px;height:${lerp(H, y1 - y0, t)}px;border-radius:${lerp(0, 4, t)}px`;
    const o = reducedMotion ? 1 : ease(cl((p - .84) / .14));
    txt.style.opacity = o; txt.style.transform = `translateY(${(1 - o) * 24}px)`;
    renderer.render(scene, camera);
  }
  function loop() {
    cur += (target - cur) * .14;
    if (Math.abs(target - cur) < .0004) cur = target;
    frame(); dirty = false;
    if (cur !== target) requestAnimationFrame(loop); else running = false;
  }
  function kick() { if (!running) { running = true; requestAnimationFrame(loop); } }
  function read() {
    const total = cam.offsetHeight - innerHeight;
    target = reducedMotion ? .7 : cl(-cam.getBoundingClientRect().top / total); kick();
  }
  addEventListener("scroll", read, { passive: true }); addEventListener("resize", read);
  resize(); cur = target = reducedMotion ? .7 : cl(-cam.getBoundingClientRect().top / (cam.offsetHeight - innerHeight)); frame();
  setInterval(() => { if (dirty) { lastKey = ""; frame(); dirty = false; } }, 400);   // repinta al cargar las fotos
}
