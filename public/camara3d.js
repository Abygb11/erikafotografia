/* =====================================================================
   Cámara 3D · Erika Bonilla Fotografía
   Cámara mirrorless de aspecto profesional, modelada con geometría real
   (anillos moleteados, casquete de cristal, placa superior, visor, empuñadura)
   y materiales físicos sobre una luz de estudio cálida y suave.
   La pantalla trasera muestra las fotografías del portafolio.
   ===================================================================== */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const cam = document.getElementById("camara");
const stage = cam && cam.querySelector(".cam-stage");
let canvasEl = null;
try {
  if (!stage) throw new Error("sin escenario");
  const probe = document.createElement("canvas");
  if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) throw new Error("sin WebGL");
  init();
} catch (e) {
  /* si algo falla, queda la cámara ilustrada (SVG) de respaldo */
  if (canvasEl) canvasEl.remove();
  if (cam) cam.classList.remove("is3d");
  console.warn("Cámara 3D no disponible; se usa la versión ilustrada.", e);
}

function init() {
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => t * t * (3 - 2 * t);
  const mod = (a, n) => ((a % n) + n) % n;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = matchMedia("(pointer: coarse)").matches;
  const TAU = Math.PI * 2;

  /* ---------- Renderer ---------- */
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const el = renderer.domElement;
  el.className = "cam3d-canvas";
  el.tabIndex = 0;
  el.setAttribute("role", "img");
  el.setAttribute("aria-label", "Cámara fotográfica en 3D con las fotografías del portafolio. Usa las flechas del teclado para cambiar de foto.");
  el.style.opacity = "0";
  stage.prepend(el);
  canvasEl = el;
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 1);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);

  /* ---------- Luz de estudio: entorno con cajas de luz suaves ---------- */
  function studioEnv() {
    const env = new THREE.Scene();
    env.add(new THREE.Mesh(new THREE.BoxGeometry(24, 14, 24), new THREE.MeshBasicMaterial({ color: 0x4d443a, side: THREE.BackSide })));
    const panel = (w, h, x, y, z, power, tint = 0xfff3e4) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(tint).multiplyScalar(power), side: THREE.DoubleSide }));
      m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m);
    };
    panel(8, 6, -7, 5, 7, 9);                 // caja de luz principal (arriba-izquierda-frente)
    panel(5, 9, 9, 1.5, 4, 3, 0xf1e5d3);      // relleno lateral cálido
    panel(14, 2.4, 0, 9, -1, 5);              // tira superior
    panel(12, 3, 0, 2, -10, 2.2, 0xffe9d0);   // contraluz trasero
    panel(20, 20, 0, -6.4, 0, 0.9, 0xd8c9b4); // suelo claro: rebote cálido
    return env;
  }
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(studioEnv(), 0.03).texture;

  scene.add(new THREE.HemisphereLight(0xfff6ea, 0xcdbda8, 0.22));
  const key = new THREE.DirectionalLight(0xfff1de, 2.0);
  key.position.set(-3.5, 5.5, 4.5);
  key.castShadow = true;
  key.shadow.mapSize.set(coarse ? 1024 : 2048, coarse ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -3.8, right: 3.8, top: 3.8, bottom: -3.8, near: 0.5, far: 18 });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.02;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xe9e0d2, 0.45); fill.position.set(4.5, 1.5, 3.5); scene.add(fill);
  const rimL = new THREE.DirectionalLight(0xffe6c8, 1.1); rimL.position.set(2.5, 3, -5); scene.add(rimL);

  /* ---------- Texturas procedurales ---------- */
  const canvasTex = (w, h, draw, { repeat = [1, 1], srgb = false, repeating = true } = {}) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c);
    if (repeating) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
    t.anisotropy = maxAniso;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };

  // piel sintética (grano fino)
  const grain = canvasTex(512, 512, (x, w, h) => {
    x.fillStyle = "#808080"; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 24000; i++) {
      const v = (70 + Math.random() * 120) | 0;
      x.fillStyle = `rgb(${v},${v},${v})`;
      x.beginPath(); x.arc(Math.random() * w, Math.random() * h, 0.8 + Math.random() * 1.6, 0, TAU); x.fill();
    }
  }, { repeat: [4, 4] });

  // metal cepillado (para el mapa de rugosidad)
  const brushed = canvasTex(512, 512, (x, w, h) => {
    x.fillStyle = "#8c8c8c"; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 1100; i++) {
      const v = (100 + Math.random() * 110) | 0;
      x.strokeStyle = `rgba(${v},${v},${v},.35)`; x.lineWidth = 0.5 + Math.random();
      const y = Math.random() * h; x.beginPath(); x.moveTo(0, y); x.lineTo(w, y + (Math.random() - 0.5) * 2); x.stroke();
    }
  }, { repeat: [2, 2] });

  /* ---------- Materiales ---------- */
  const CHAMPAGNE = 0xd3cabc;
  const M = {
    body: new THREE.MeshStandardMaterial({ color: 0x161514, roughness: 0.8, metalness: 0, bumpMap: grain, bumpScale: 1.4 }),
    plate: new THREE.MeshStandardMaterial({ color: 0x20201e, roughness: 0.55, metalness: 0.75, roughnessMap: brushed }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x0e0e0d, roughness: 0.93, metalness: 0, bumpMap: grain, bumpScale: 2.2 }),
    gloss: new THREE.MeshPhysicalMaterial({ color: 0x0a0a0b, roughness: 0.3, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.1 }),
    metal: new THREE.MeshStandardMaterial({ color: CHAMPAGNE, roughness: 0.26, metalness: 1, roughnessMap: brushed }),
    satin: new THREE.MeshStandardMaterial({ color: 0xa9a195, roughness: 0.42, metalness: 1, roughnessMap: brushed }),
    knurl: new THREE.MeshStandardMaterial({ color: 0x171716, roughness: 0.46, metalness: 0.8 }),
    lens: new THREE.MeshStandardMaterial({ color: 0x131312, roughness: 0.5, metalness: 0.65, roughnessMap: brushed }),
    inner: new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.9, metalness: 0, side: THREE.BackSide })
  };

  /* ---------- Utilidades de modelado ---------- */
  const rig = new THREE.Group(); scene.add(rig);
  const model = new THREE.Group(); model.position.set(0, -0.23, 0.75); rig.add(model);   // el pivote queda en el centro de masa
  const add = (geo, mat, x = 0, y = 0, z = 0, parent = model, shadow = true) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z);
    if (shadow) { m.castShadow = true; m.receiveShadow = true; }
    parent.add(m); return m;
  };
  const rbox = (w, h, d, r = 0.08) => new RoundedBoxGeometry(w, h, d, 5, Math.min(r, Math.min(w, h, d) / 2 - 0.001));
  const cylZ = (rRear, rFront, len, seg = 64, open = false) => { const g = new THREE.CylinderGeometry(rRear, rFront, len, seg, 1, open); g.rotateX(Math.PI / 2); return g; };   // eje en Z, "arriba" = atrás
  const cylY = (r, h, seg = 48) => new THREE.CylinderGeometry(r, r, h, seg);

  // anillo moleteado (dientes reales). Eje Z; con axisY=true queda vertical
  function knurl(r, len, teeth = 80, depth = 0.018, axisY = false) {
    const s = new THREE.Shape(), pts = [];
    for (let i = 0; i < teeth; i++) {
      [[0, 0], [0.15, 1], [0.5, 1], [0.65, 0]].forEach(([t, hgt]) => {
        const a = (i + t) / teeth * TAU, rr = r - depth * (1 - hgt);
        pts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
      });
    }
    s.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1]); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: len, bevelEnabled: false, curveSegments: 1 });
    g.translate(0, 0, -len / 2);
    if (axisY) g.rotateX(-Math.PI / 2);
    return g;
  }

  /* ---------- Etiquetas de interacción ---------- */
  const tag = (o, a) => { o.traverse(m => { m.userData.act = a; }); return o; };
  const hitMat = new THREE.MeshBasicMaterial({ visible: false });
  const hit = (x, y, z, r, a) => tag(add(new THREE.CircleGeometry(r, 16), hitMat, x, y, z, model, false), a);

  /* =====================  CUERPO  ===================== */
  const BY = -0.08;                                  // centro vertical del cuerpo
  add(rbox(3.0, 1.56, 1.0, 0.12), M.body, 0, BY, 0);                 // cuerpo
  add(rbox(3.02, 0.2, 1.02, 0.07), M.plate, 0, 0.78, 0);             // placa superior anodizada
  add(rbox(1.2, 0.5, 0.9, 0.16), M.plate, 0, 1.07, 0);               // joroba del visor
  add(rbox(0.74, 0.4, 0.16, 0.07), M.rubber, 0, 1.07, 0.5);          // ocular de goma
  add(rbox(0.5, 0.25, 0.02, 0.01), M.gloss, 0, 1.07, 0.592);         // cristal del visor
  add(rbox(0.42, 0.03, 0.34, 0.012), M.metal, 0, 1.325, 0);          // zapata de flash
  add(rbox(0.46, 0.012, 0.05, 0.005), M.satin, 0, 1.335, -0.14);

  // empuñadura
  add(rbox(0.7, 1.46, 0.46, 0.17), M.body, 1.15, -0.1, -0.67);
  add(rbox(0.5, 1.2, 0.03, 0.02), M.rubber, 1.15, -0.1, -0.912);
  add(cylZ(0.04, 0.04, 0.02, 24), M.gloss, 1.02, 0.45, -0.93);       // lámpara AF

  // ojales para la correa
  [-1, 1].forEach(sx => {
    add(rbox(0.1, 0.2, 0.18, 0.03), M.satin, sx * 1.52, 0.42, 0.0);
    const t = add(new THREE.TorusGeometry(0.075, 0.02, 12, 32), M.metal, sx * 1.57, 0.42, 0.0); t.rotation.y = Math.PI / 2;
  });

  // placa con el nombre en la joroba (grabado discreto)
  const plateTxt = canvasTex(1024, 128, (x, w, h) => {
    x.clearRect(0, 0, w, h); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle";
    x.font = "500 44px 'Cormorant Garamond', Georgia, serif";
    x.fillText("E R I K A   B O N I L L A", w / 2, h / 2 - 8);
    x.font = "400 22px 'DM Sans', sans-serif"; x.fillText("F  O  T  O  G  R  A  F  Í  A", w / 2, h / 2 + 34);
  }, { srgb: true, repeating: false });
  const plateMesh = add(new THREE.PlaneGeometry(0.86, 0.108), new THREE.MeshStandardMaterial({ map: plateTxt, transparent: true, color: CHAMPAGNE, metalness: 0.9, roughness: 0.4 }), 0, 0.99, -0.4525, model, false);
  plateMesh.rotation.y = Math.PI;

  /* ---------- Mandos de la placa superior ---------- */
  const dialFace = (labels, bg = "#cfc7ba") => canvasTex(512, 512, (x, w, h) => {
    const c = w / 2;
    x.fillStyle = bg; x.fillRect(0, 0, w, h);
    for (let r = 6; r < c; r += 2) { x.strokeStyle = `rgba(${(r % 4) ? "255,255,255" : "120,110,100"},.07)`; x.lineWidth = 1; x.beginPath(); x.arc(c, c, r, 0, TAU); x.stroke(); }
    x.fillStyle = "#1c1a18"; x.strokeStyle = "#1c1a18"; x.textAlign = "center"; x.textBaseline = "middle";
    x.font = "500 42px 'DM Sans', sans-serif";
    const n = labels.length;
    labels.forEach((lb, i) => {
      const a = i / n * TAU;
      x.save(); x.translate(c, c); x.rotate(a);
      if (lb) x.fillText(lb, 0, -c * 0.66);
      x.lineWidth = 4; x.beginPath(); x.moveTo(0, -c * 0.9); x.lineTo(0, -c * 0.82); x.stroke();
      x.lineWidth = 2; x.rotate(TAU / n / 2); x.beginPath(); x.moveTo(0, -c * 0.9); x.lineTo(0, -c * 0.85); x.stroke();
      x.restore();
    });
    x.fillStyle = "#1c1a18"; x.beginPath(); x.arc(c, c, 14, 0, TAU); x.fill();
  }, { srgb: true, repeating: false });

  function topDial(px, pz, r, h, teeth, faceR, labels, act) {
    const grp = new THREE.Group(); grp.position.set(px, 0.88, pz); model.add(grp);
    add(knurl(r, h, teeth, 0.02, true), M.knurl, 0, h / 2 - 0.01, 0, grp);
    add(cylY(faceR + 0.025, 0.05), M.metal, 0, h + 0.012, 0, grp);
    const face = new THREE.CircleGeometry(faceR, 64); face.rotateX(-Math.PI / 2);
    add(face, new THREE.MeshStandardMaterial({ map: dialFace(labels), roughness: 0.4, metalness: 0.7 }), 0, h + 0.039, 0, grp, false);
    tag(grp, act);
    return grp;
  }
  const dialM = topDial(-1.0, 0.0, 0.3, 0.22, 84, 0.215, ["A", "1000", "500", "250", "125", "60", "30", "15", "8", "4", "2", "1"], "dial");
  topDial(0.86, -0.08, 0.2, 0.14, 60, 0.14, ["0", "+1", "+2", "+3", "", "−3", "−2", "−1"], "dial");
  add(rbox(0.014, 0.004, 0.11, 0.002), M.metal, -1.0, 0.882, -0.37, model, false);   // índice del dial

  // botón de disparo con anillo moleteado
  const shutG = new THREE.Group(); shutG.position.set(1.26, 0.88, -0.15); model.add(shutG);
  add(knurl(0.15, 0.08, 44, 0.012, true), M.knurl, 0, 0.03, 0, shutG);
  const shutBtn = add(cylY(0.088, 0.07, 40), M.metal, 0, 0.1, 0, shutG);
  const shutRim = add(new THREE.TorusGeometry(0.088, 0.012, 12, 40), M.satin, 0, 0.135, 0, shutG); shutRim.rotation.x = Math.PI / 2;
  tag(shutG, "shutter");

  /* ---------- Iconos de los botones traseros ---------- */
  const iconMat = fn => {
    const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d");
    x.fillStyle = x.strokeStyle = "#d9d0c2"; x.lineWidth = 11; x.lineCap = "round"; x.lineJoin = "round"; fn(x);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso;
    return new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false });
  };
  const icons = {
    play: x => { x.beginPath(); x.moveTo(44, 26); x.lineTo(100, 64); x.lineTo(44, 102); x.closePath(); x.fill(); },
    zoom: x => { x.beginPath(); x.arc(56, 56, 28, 0, TAU); x.stroke(); x.beginPath(); x.moveTo(78, 78); x.lineTo(104, 104); x.stroke(); },
    heart: x => { x.fillStyle = "#e2bfb2"; x.beginPath(); x.moveTo(64, 104); x.bezierCurveTo(6, 62, 26, 16, 64, 44); x.bezierCurveTo(102, 16, 122, 62, 64, 104); x.fill(); },
    info: x => { x.font = "600 92px 'DM Sans', sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("i", 64, 70); }
  };

  /* =====================  PARTE TRASERA  ===================== */
  const RZ = 0.545;                                   // superficie trasera de los mandos
  add(rbox(0.84, 1.38, 0.05, 0.1), M.rubber, 1.03, BY, 0.52);                // reposapulgar
  // pantalla
  const SW = 1.74, SH = 1.16, SX = -0.4, SY = -0.05;
  add(rbox(SW + 0.18, SH + 0.16, 0.05, 0.05), M.gloss, SX, SY, 0.515);       // marco
  const SCW = (coarse || innerWidth < 700) ? 1440 : 1920, SCH = SCW * 2 / 3, K = SCW / 960;
  const canvas = document.createElement("canvas"); canvas.width = SCW; canvas.height = SCH;
  const g = canvas.getContext("2d");
  const screenTex = new THREE.CanvasTexture(canvas); screenTex.colorSpace = THREE.SRGBColorSpace; screenTex.anisotropy = maxAniso;
  const screen = add(new THREE.PlaneGeometry(SW, SH), new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false }), SX, SY, 0.544, model, false);
  tag(screen, "screen");
  // reflejo muy suave sobre el cristal
  const glareTex = canvasTex(256, 256, (x, w, h) => {
    const gr = x.createLinearGradient(0, 0, w, h);
    gr.addColorStop(0, "rgba(255,255,255,.13)"); gr.addColorStop(0.38, "rgba(255,255,255,.02)"); gr.addColorStop(0.5, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(255,255,255,.04)");
    x.fillStyle = gr; x.fillRect(0, 0, w, h);
  }, { repeating: false, srgb: true });
  const glare = add(new THREE.PlaneGeometry(SW, SH), new THREE.MeshBasicMaterial({ map: glareTex, transparent: true, depthWrite: false, toneMapped: false }), SX, SY, 0.546, model, false);
  glare.raycast = () => {};

  // dial trasero (zoom)
  const rearDial = add(knurl(0.21, 0.09, 56, 0.014), M.knurl, 1.03, 0.44, RZ + 0.03);
  add(cylZ(0.13, 0.13, 0.1, 40), M.metal, 1.03, 0.44, RZ + 0.045);
  tag(rearDial, "zoom"); hit(1.03, 0.44, RZ + 0.12, 0.22, "zoom");

  // cuatro botones
  ["play", "zoom", "heart", "info"].forEach((a, j) => {
    const x = 0.73 + j * 0.2, y = 0.12;
    add(cylZ(0.064, 0.064, 0.03, 28), M.lens, x, y, RZ + 0.014);
    add(new THREE.CircleGeometry(0.04, 28), iconMat(icons[a]), x, y, RZ + 0.0305, model, false);
    hit(x, y, RZ + 0.1, 0.1, a === "zoom" ? "zoomBtn" : a);
  });

  // cruceta de navegación
  const PX = 1.03, PY = -0.46;
  add(knurl(0.28, 0.07, 72, 0.013), M.knurl, PX, PY, RZ + 0.035);
  add(cylZ(0.125, 0.125, 0.09, 40), M.metal, PX, PY, RZ + 0.05);
  [["prev", -0.2, 0, Math.PI], ["next", 0.2, 0, 0], ["catUp", 0, 0.2, Math.PI / 2], ["catDown", 0, -0.2, -Math.PI / 2]].forEach(([a, dx, dy, rot]) => {
    const t = add(new THREE.CircleGeometry(0.036, 3), new THREE.MeshBasicMaterial({ color: 0xcfc6b8, toneMapped: false }), PX + dx, PY + dy, RZ + 0.073, model, false); t.rotation.z = rot;
    hit(PX + dx, PY + dy, RZ + 0.13, 0.11, a);
  });
  hit(PX, PY, RZ + 0.14, 0.09, "zoom");

  /* =====================  LENTE (apunta a -Z)  ===================== */
  const LY = BY;
  const L = (geo, mat, x, y, z, parent) => tag(add(geo, mat, x, y, z, parent), "lens");   // piezas del lente: tocarlas extiende o recoge el lente
  L(cylZ(0.66, 0.66, 0.08, 72), M.metal, 0, LY, -0.54);                     // montura
  L(cylZ(0.6, 0.6, 0.12, 64), M.lens, 0, LY, -0.62);                        // collar trasero
  L(cylZ(0.6, 0.6, 1.02, 64), M.lens, 0, LY, -1.09);                        // núcleo del cañón

  // anillo de diafragma con escala grabada
  const apTex = canvasTex(2048, 160, (x, w, h) => {
    x.fillStyle = "#151514"; x.fillRect(0, 0, w, h);
    const fs = ["1.4", "2", "2.8", "4", "5.6", "8", "11", "16", "A"];
    x.fillStyle = x.strokeStyle = "#d8d0c2"; x.textAlign = "center"; x.font = "500 36px 'DM Sans', sans-serif"; x.lineWidth = 3;
    fs.forEach((t, i) => {
      const cx = (i + 0.5) / fs.length * w;
      x.lineWidth = 3; x.beginPath(); x.moveTo(cx, 34); x.lineTo(cx, 70); x.stroke(); x.fillText(t, cx, 118);
      x.lineWidth = 1.5; x.beginPath(); x.moveTo(cx + w / fs.length / 2, 44); x.lineTo(cx + w / fs.length / 2, 66); x.stroke();
    });
  }, { srgb: true });
  L(cylZ(0.63, 0.63, 0.3, 96, true), new THREE.MeshStandardMaterial({ map: apTex, roughness: 0.55, metalness: 0.45 }), 0, LY, -0.83);
  L(cylZ(0.64, 0.64, 0.028, 72), M.metal, 0, LY, -1.0);
  const focusRing = L(knurl(0.675, 0.5, 120, 0.022), M.knurl, 0, LY, -1.29);   // anillo de enfoque
  L(cylZ(0.68, 0.68, 0.026, 72), M.metal, 0, LY, -1.565);
  add(new THREE.SphereGeometry(0.02, 16, 12), M.metal, 0, LY + 0.633, -0.72, model, false);   // punto de alineación

  // cañón delantero (se desplaza al extender el lente)
  const lensG = new THREE.Group(); model.add(lensG);
  add(cylZ(0.62, 0.59, 0.5, 72), M.lens, 0, LY, -1.83, lensG);
  add(cylZ(0.6, 0.6, 0.03, 72), M.metal, 0, LY, -2.095, lensG);
  const frontTex = canvasTex(1024, 1024, (x, w, h) => {
    x.fillStyle = "#0d0d0c"; x.fillRect(0, 0, w, h);
    x.fillStyle = "#d6cdbf"; x.font = "500 31px 'DM Sans', sans-serif"; x.textAlign = "center"; x.textBaseline = "middle";
    const s = "ERIKA BONILLA FOTOGRAFÍA  ·  50 mm  1:1.4  ·  ", t = s + s, n = t.length;
    for (let i = 0; i < n; i++) {
      const a = i / n * TAU - Math.PI / 2;
      x.save(); x.translate(512 + Math.cos(a) * 476, 512 + Math.sin(a) * 476); x.rotate(a + Math.PI / 2); x.fillText(t[i], 0, 0); x.restore();
    }
  }, { srgb: true, repeating: false });
  const frontRing = add(new THREE.RingGeometry(0.5, 0.585, 96), new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.5, metalness: 0.5 }), 0, LY, -2.112, lensG, false);
  frontRing.rotation.y = Math.PI;
  add(cylZ(0.5, 0.5, 0.14, 48, true), M.inner, 0, LY, -2.04, lensG, false);   // pared interior

  // elemento frontal de cristal (casquete esférico con recubrimientos pintados)
  const glassTex = canvasTex(512, 512, (x, w, h) => {
    const c = w / 2;
    const gr = x.createRadialGradient(c, c, 0, c, c, c);
    gr.addColorStop(0, "#040507"); gr.addColorStop(0.55, "#07090c"); gr.addColorStop(0.9, "#0d0f12"); gr.addColorStop(1, "#17191c");
    x.fillStyle = gr; x.fillRect(0, 0, w, h);
    const ring = (r, col, lw) => { x.strokeStyle = col; x.lineWidth = lw; x.beginPath(); x.arc(c, c, r * c, 0, TAU); x.stroke(); };
    ring(0.93, "rgba(150,150,150,.25)", 3); ring(0.8, "rgba(150,108,60,.28)", 10); ring(0.66, "rgba(108,74,122,.26)", 8);
    ring(0.52, "rgba(50,102,108,.24)", 7); ring(0.38, "rgba(120,115,95,.16)", 4);
    x.strokeStyle = "rgba(140,140,140,.2)"; x.lineWidth = 2;
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; x.beginPath(); x.moveTo(c + Math.cos(a) * 0.22 * c, c + Math.sin(a) * 0.22 * c); x.lineTo(c + Math.cos(a + 0.9) * 0.6 * c, c + Math.sin(a + 0.9) * 0.6 * c); x.stroke(); }
    x.fillStyle = "#020203"; x.beginPath();
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + 0.2; x.lineTo(c + Math.cos(a) * 0.2 * c, c + Math.sin(a) * 0.2 * c); }
    x.closePath(); x.fill();
    x.fillStyle = "rgba(255,240,220,.55)";
    [[0.3, -0.42, 5], [-0.46, 0.22, 3], [0.52, 0.3, 2.5]].forEach(([dx, dy, r]) => { x.beginPath(); x.arc(c + dx * c, c + dy * c, r, 0, TAU); x.fill(); });
  }, { srgb: true, repeating: false });
  const R = 1.2, capTheta = Math.asin(0.5 / R);
  const capGeo = new THREE.SphereGeometry(R, 64, 16, 0, TAU, 0, capTheta);
  capGeo.rotateX(-Math.PI / 2); capGeo.translate(0, 0, R);
  { const p = capGeo.attributes.position, uv = capGeo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) + 0.5, p.getY(i) + 0.5); uv.needsUpdate = true; }
  const glassMat = new THREE.MeshPhysicalMaterial({ map: glassTex, color: 0xffffff, roughness: 0.04, metalness: 0.25, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.6 });
  add(capGeo, glassMat, 0, LY, -2.088, lensG, false);
  const retain = add(new THREE.TorusGeometry(0.505, 0.014, 12, 72), M.satin, 0, LY, -1.985, lensG, false);
  retain.castShadow = false;

  tag(lensG, "lens");
  rig.rotation.order = "YXZ";

  /* ---------- Suelo: sombra suave de contacto ---------- */
  const FLOOR_Y = -1.42;
  const blobTex = canvasTex(256, 256, (x, w, h) => {
    const gr = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    gr.addColorStop(0, "rgba(70,52,38,.55)"); gr.addColorStop(0.45, "rgba(70,52,38,.22)"); gr.addColorStop(1, "rgba(70,52,38,0)");
    x.fillStyle = gr; x.fillRect(0, 0, w, h);
  }, { repeating: false, srgb: true });
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, toneMapped: false }));
  blob.rotation.x = -Math.PI / 2; blob.position.y = FLOOR_Y; blob.renderOrder = -1; scene.add(blob);

  /* =====================  FOTOS Y PANTALLA  ===================== */
  const list = SITE.categories.flatMap(c => c.photos.filter(p => p.src).map(p => ({ src: p.src, cat: c.form, label: p.label })));
  if (!list.length) throw new Error("sin fotos");
  const cats = [...new Set(list.map(p => p.cat))];
  const bgCache = [];
  let sDirty = true;
  const imgs = list.map(p => { const im = new Image(); im.decoding = "async"; im.src = p.src; im.onload = () => { sDirty = true; }; return im; });
  const ok = im => im && im.complete && im.naturalWidth;
  const cover = (im, a, b, c, d, fy = 0.5) => { const s = Math.max(c / im.naturalWidth, d / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s; g.drawImage(im, a + (c - w) / 2, b + (d - h) * fy, w, h); };
  // fondo desenfocado sin usar ctx.filter (compatible con Safari): se reduce y se amplía
  const bgOf = i => {
    if (bgCache[i]) return bgCache[i];
    const im = imgs[i]; if (!ok(im)) return null;
    const c = document.createElement("canvas"); c.width = 40; c.height = 27; const x = c.getContext("2d");
    const s = Math.max(40 / im.naturalWidth, 27 / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s;
    x.drawImage(im, (40 - w) / 2, (27 - h) * 0.35, w, h);
    return (bgCache[i] = c);
  };
  let tgt = 0, pos = 0, zoomed = false, showInfo = true, playing = null, flashT = 0, blackT = 0;
  const favs = new Set();
  const FONT_SERIF = "italic 500 40px 'Cormorant Garamond', Georgia, serif", FONT_SANS = "500 20px 'DM Sans', system-ui, sans-serif";
  if (document.fonts && document.fonts.load) {
    Promise.all([document.fonts.load(FONT_SERIF), document.fonts.load(FONT_SANS), document.fonts.load("500 30px 'Cormorant Garamond'")]).then(() => { sDirty = true; }).catch(() => {});
  }
  const track = (txt, x, y, sp, align = "left") => {
    let w = 0; for (const ch of txt) w += g.measureText(ch).width + sp; w -= sp;
    let cx = align === "right" ? x - w : align === "center" ? x - w / 2 : x;
    g.textAlign = "left"; for (const ch of txt) { g.fillText(ch, cx, y); cx += g.measureText(ch).width + sp; }
  };
  function slide(k, ox) {
    const i = mod(k, imgs.length), im = imgs[i]; if (!ok(im)) return;
    g.save(); g.translate(ox, 0); g.beginPath(); g.rect(0, 0, 960, 640); g.clip();
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high";
    const bg = bgOf(i);
    if (bg) { g.drawImage(bg, -20, -14, 1000, 668); g.fillStyle = "rgba(12,10,9,.5)"; g.fillRect(0, 0, 960, 640); }
    if (zoomed) cover(im, 0, 0, 960, 640, 0.3);
    else {
      const s = Math.min(960 / im.naturalWidth, 640 / im.naturalHeight) * 0.965, w = im.naturalWidth * s, h = im.naturalHeight * s;
      g.shadowColor = "rgba(0,0,0,.5)"; g.shadowBlur = 36; g.shadowOffsetY = 8;
      g.drawImage(im, (960 - w) / 2, (640 - h) / 2, w, h);
      g.shadowColor = "transparent"; g.shadowBlur = 0; g.shadowOffsetY = 0;
    }
    g.restore();
  }
  function paintScreen() {
    g.setTransform(K, 0, 0, K, 0, 0);
    g.fillStyle = "#0c0b0a"; g.fillRect(0, 0, 960, 640);
    const n = Math.floor(pos); slide(n, (n - pos) * 960); if (pos !== n) slide(n + 1, (n + 1 - pos) * 960);
    const i = mod(Math.round(pos), list.length), p = list[i];
    if (showInfo) {
      let t = g.createLinearGradient(0, 0, 0, 96); t.addColorStop(0, "rgba(10,8,7,.62)"); t.addColorStop(1, "rgba(10,8,7,0)"); g.fillStyle = t; g.fillRect(0, 0, 960, 96);
      t = g.createLinearGradient(0, 500, 0, 640); t.addColorStop(0, "rgba(10,8,7,0)"); t.addColorStop(1, "rgba(10,8,7,.72)"); g.fillStyle = t; g.fillRect(0, 500, 960, 140);
      g.textBaseline = "alphabetic"; g.fillStyle = "rgba(246,240,231,.92)";
      g.font = "500 19px 'DM Sans', system-ui, sans-serif"; track(p.cat.toUpperCase(), 34, 46, 3.2);
      g.fillStyle = "rgba(246,240,231,.7)"; track(`${String(i + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}`, 926, 46, 2.2, "right");
      g.fillStyle = "#f6f0e7"; g.font = FONT_SERIF; g.textAlign = "left"; g.fillText(p.label, 34, 596);
      g.fillStyle = "rgba(246,240,231,.6)"; g.font = "400 16px 'DM Sans', system-ui, sans-serif"; track("1/250  ·  f/2.8  ·  ISO 100", 926, 596, 1.6, "right");
      if (playing) { g.fillStyle = "rgba(246,240,231,.8)"; g.fillRect(900, 66, 6, 20); g.fillRect(914, 66, 6, 20); }
    }
    if (favs.has(i)) {
      g.save(); g.translate(884, 92); g.scale(0.3, 0.3); g.fillStyle = "#e6c6ba"; g.beginPath(); g.moveTo(64, 104); g.bezierCurveTo(6, 62, 26, 16, 64, 44); g.bezierCurveTo(102, 16, 122, 62, 64, 104); g.fill(); g.restore();
    }
    if (blackT > 0) { g.fillStyle = `rgba(8,7,6,${blackT})`; g.fillRect(0, 0, 960, 640); }
    if (flashT > 0) { g.fillStyle = `rgba(250,246,238,${flashT * 0.7})`; g.fillRect(0, 0, 960, 640); }
    screenTex.needsUpdate = true;
  }

  /* ---------- Acciones ---------- */
  const toastEl = document.getElementById("camToast"); let toastT;
  const toast = m => { if (!toastEl) return; toastEl.textContent = m; toastEl.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("on"), 1600); };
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
      [0, 0.09].forEach(d => {
        const b = ac.createBuffer(1, ac.sampleRate * 0.045, ac.sampleRate), a = b.getChannelData(0);
        for (let k = 0; k < a.length; k++) a[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / a.length, 3);
        const s = ac.createBufferSource(), f = ac.createBiquadFilter(), v = ac.createGain();
        f.type = "bandpass"; f.frequency.value = 1500; v.gain.value = 0.32; s.buffer = b; s.connect(f); f.connect(v); v.connect(ac.destination); s.start(t + d);
      });
    } catch (e) {}
  }
  let press = -1, lensOut = false, lensT = 1, lensFrom = 0;
  const flashEl = document.getElementById("camFlash");
  function shutter() {
    clickSound(); press = 0; flashT = 1; blackT = 0.85; sDirty = true; toast("Clic");
    if (flashEl) { flashEl.classList.remove("go"); void flashEl.offsetWidth; flashEl.classList.add("go"); }
    if (navigator.vibrate) navigator.vibrate(20);
  }
  function act(a) {
    switch (a) {
      case "prev": go(-1); break;
      case "next": go(1); break;
      case "catUp": catMove(-1); break;
      case "catDown": catMove(1); break;
      case "dial": catMove(1); bump(dialM, "y"); break;
      case "zoom": zoomed = !zoomed; bump(rearDial, "z"); sDirty = true; toast(zoomed ? "Foto ampliada" : "Foto completa"); break;
      case "zoomBtn": zoomed = !zoomed; sDirty = true; toast(zoomed ? "Foto ampliada" : "Foto completa"); break;
      case "heart": { const i = mod(tgt, list.length); if (favs.has(i)) favs.delete(i); else { favs.add(i); toast("Añadida a favoritas"); } sDirty = true; break; }
      case "info": showInfo = !showInfo; sDirty = true; break;
      case "play": if (playing) { clearInterval(playing); playing = null; toast("Pausa"); } else { playing = setInterval(() => go(1), 2800); toast("Pase automático"); } sDirty = true; break;
      case "shutter": shutter(); break;
      case "lens": lensFrom = lensG.position.z / -0.2; lensOut = !lensOut; lensT = 0; toast(lensOut ? "Lente extendido" : "Lente recogido"); break;
    }
  }

  /* ---------- Interacción ---------- */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  el.style.touchAction = "pan-y";
  const pick = e => {
    const r = el.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera); const h = ray.intersectObject(rig, true)[0]; return h ? h.object.userData.act : undefined;
  };
  let down = null, rotYt = -0.3, rotXt = 0.3, hx = 0, hy = 0, vel = 0, lastMoveT = 0, hoverE = null, idleAmt = 1;
  const VIEW = { screen: { y: -0.3, x: 0.3, d: 0.95 }, lens: { y: Math.PI - 0.5, x: 0.14, d: 1.08 } };
  let distMul = 1, distMulT = 1;
  const snapTo = v => { rotYt = v.y + Math.round((rotYt - v.y) / TAU) * TAU; rotXt = v.x; distMulT = v.d; vel = 0; };
  el.addEventListener("pointerdown", e => {
    down = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, a: pick(e), moved: false }; vel = 0; lastMoveT = performance.now();
    try { el.setPointerCapture(e.pointerId); } catch (_) {}
  });
  el.addEventListener("pointermove", e => {
    hx = e.clientX / innerWidth - 0.5; hy = e.clientY / innerHeight - 0.5;
    if (!down) { hoverE = e; return; }
    if (Math.abs(e.clientX - down.x) + Math.abs(e.clientY - down.y) > 8) down.moved = true;
    if (down.a !== "screen" && down.moved) {
      const dx = e.clientX - down.lx, now = performance.now(), dtm = Math.max(8, now - lastMoveT) / 1000;
      rotYt += dx * 0.0065; rotXt = clamp(rotXt + (e.clientY - down.ly) * 0.0035, -0.3, 0.75);
      vel = lerp(vel, clamp(dx * 0.0065 / dtm, -3, 3), 0.5); lastMoveT = now; distMulT = 1;
    }
    down.lx = e.clientX; down.ly = e.clientY;
  });
  el.addEventListener("pointerup", e => {
    if (!down) return; const d = down; down = null; const dx = e.clientX - d.x;
    if (d.a === "screen") { if (Math.abs(dx) > 30) go(dx < 0 ? 1 : -1); else if (!d.moved) go(1); }
    else if (d.a && !d.moved) act(d.a);
    if (performance.now() - lastMoveT > 90) vel = 0;
  });
  el.addEventListener("pointercancel", () => { down = null; });
  el.addEventListener("pointerleave", () => { hoverE = null; if (!down) el.style.cursor = "grab"; });
  el.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") { go(1); e.preventDefault(); }
    else if (e.key === "ArrowLeft") { go(-1); e.preventDefault(); }
    else if (e.key === "ArrowUp") { catMove(-1); e.preventDefault(); }
    else if (e.key === "ArrowDown") { catMove(1); e.preventDefault(); }
    else if (e.key === "Enter") { shutter(); e.preventDefault(); }
  });
  const bind = (id, fn) => { const b = document.getElementById(id); if (b) b.addEventListener("click", fn); };
  bind("camBtnScreen", () => snapTo(VIEW.screen)); bind("camBtnLens", () => snapTo(VIEW.lens)); bind("camBtnShot", () => { snapTo(VIEW.screen); shutter(); });

  /* ---------- Tira de miniaturas ---------- */
  const strip = document.getElementById("camStrip"); let lastI = -1;
  if (strip) list.forEach((p, k) => {
    const b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", p.label); b.innerHTML = `<img alt="" loading="lazy" src="${p.src}">`;
    b.addEventListener("click", () => { const n = list.length; let d = mod(k - mod(tgt, n), n); if (d > n / 2) d -= n; tgt += d; snapTo(VIEW.screen); sDirty = true; });
    strip.appendChild(b);
  });
  setTimeout(() => toast("Desliza la pantalla para ver más"), 1800);

  /* ---------- Encuadre: la cámara se centra en el espacio libre entre textos y controles ---------- */
  const textEl = document.getElementById("camText"), uiEl = cam.querySelector(".cam-ui");
  const CONTENT_W = 3.6, CONTENT_H = 2.4;
  let W = 1, H = 1, baseDist = 14;
  function resize() {
    const r = stage.getBoundingClientRect();
    W = Math.max(1, stage.clientWidth); H = Math.max(1, stage.clientHeight); renderer.setSize(W, H, false);
    camera.aspect = W / H;
    const tTop = textEl ? textEl.getBoundingClientRect().bottom - r.top + 6 : 0;
    const bTop = Math.min(strip ? strip.getBoundingClientRect().top : r.bottom, uiEl ? uiEl.getBoundingClientRect().top : r.bottom) - r.top - 6;
    const top = clamp(tTop, 0, H * 0.45), bottom = clamp(bTop, H * 0.55, H), hr = Math.max(140, bottom - top), cy = (top + bottom) / 2;
    const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    baseDist = Math.max(CONTENT_H * H / (hr * 2 * t), CONTENT_W / (2 * t * camera.aspect * 0.95));
    camera.setViewOffset(W, H, 0, H / 2 - cy, W, H);
    sDirty = true;
  }
  addEventListener("resize", resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);
  resize();

  /* ---------- Bucle ---------- */
  let vis = true; new IntersectionObserver(es => { vis = es[0].isIntersecting; }, { threshold: 0 }).observe(stage);
  let ry = reducedMotion ? rotYt : rotYt - 0.9, rx = rotXt, last = performance.now(), shown = false;
  function loop(now) {
    requestAnimationFrame(loop);
    if (!vis || document.hidden) { last = now; return; }
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const sm = 1 - Math.exp(-dt * 7);

    // inercia suave tras arrastrar
    if (!down && Math.abs(vel) > 0.01) { rotYt += vel * dt; vel *= Math.exp(-dt * 3.4); } else if (!down) vel = 0;
    ry += (rotYt - ry) * sm; rx += (rotXt - rx) * sm; distMul += (distMulT - distMul) * (1 - Math.exp(-dt * 4));
    idleAmt += ((down || Math.abs(vel) > 0.05 ? 0 : 1) - idleAmt) * (1 - Math.exp(-dt * 1.5));

    const t = now / 1000, calm = reducedMotion ? 0 : 1;
    rig.rotation.y = ry + hx * 0.07 * calm + Math.sin(t * 0.55) * 0.028 * idleAmt * calm;
    rig.rotation.x = rx - hy * 0.04 * calm + Math.sin(t * 0.42) * 0.008 * idleAmt * calm;
    const bob = Math.sin(t * 0.9) * 0.022 * calm;
    rig.position.y = bob;
    camera.position.set(0, baseDist * distMul * 0.07, baseDist * distMul); camera.lookAt(0, -0.02, 0);

    // sombra del suelo, siguiendo la orientación de la cámara
    blob.rotation.z = ry; blob.scale.set(3.8 - bob * 2, 2.6 - bob * 2, 1); blob.material.opacity = 0.92 - bob * 1.4;

    if (Math.abs(tgt - pos) > 0.002) { pos += (tgt - pos) * (1 - Math.exp(-dt * 9)); sDirty = true; } else if (pos !== tgt) { pos = tgt; sDirty = true; }
    if (flashT > 0) { flashT = Math.max(0, flashT - dt * 2.6); sDirty = true; }
    if (blackT > 0) { blackT = Math.max(0, blackT - dt * 3.2); sDirty = true; }
    for (let k = spins.length - 1; k >= 0; k--) { const s = spins[k]; s.t = Math.min(1, s.t + dt * 3.2); s.m.rotation[s.axis] = lerp(s.from, s.to, ease(s.t)); if (s.t >= 1) spins.splice(k, 1); }
    if (press >= 0) { press += dt * 5; shutBtn.position.y = 0.1 - Math.sin(Math.min(1, press) * Math.PI) * 0.035; if (press >= 1) { press = -1; shutBtn.position.y = 0.1; } }
    if (lensT < 1) {
      lensT = Math.min(1, lensT + dt * 1.6); const e = ease(lensT), a = lensOut ? lerp(lensFrom, 1, e) : lerp(lensFrom, 0, e);
      lensG.position.z = -0.2 * a; focusRing.rotation.z = a * 1.1;
    }
    if (sDirty) { paintScreen(); sDirty = false; }
    if (hoverE && !down && !coarse) { el.style.cursor = pick(hoverE) ? "pointer" : "grab"; hoverE = null; }
    const ci = mod(Math.round(pos), list.length);
    if (ci !== lastI) { lastI = ci; if (strip) [...strip.children].forEach((b, k) => b.classList.toggle("on", k === ci)); }
    renderer.render(scene, camera);
    if (!shown) { shown = true; el.style.opacity = "1"; }
  }
  rig.rotation.y = ry; paintScreen();
  cam.classList.add("is3d");
  requestAnimationFrame(loop);
}
