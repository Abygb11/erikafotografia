/* =====================================================
   CONTENIDO EDITABLE
   Para cambiar textos, precios o fotos edita este bloque.
   - Las fotos de cada categoría están en public/fotos.
   - "packages" vacío = la colección muestra una invitación a consultar.
   ===================================================== */
const SITE = {
  name: "Erika Bonilla",
  about1: "Soy Erika Bonilla, fotógrafa apasionada por capturar momentos auténticos y transformarlos en recuerdos que puedan conservarse para siempre. Me encanta contar historias a través de mi cámara y encontrar la belleza en cada instante.",
  about2: "Desde los primeros días de un bebé hasta una celebración familiar, cada sesión busca retratar a las personas y los momentos tal como son.",
  about3: "Me gusta que cada sesión se sienta tranquila y cercana, para que cada persona pueda ser ella misma frente a la cámara. Para mí, conservar un recuerdo es poder volver a un instante, a una emoción y a quienes amas.",
  contact: {
    whatsapp: "50683530342",
    instagram: "erikabonilla_fotografia",
    instagramUrl: "https://www.instagram.com/erikabonilla_fotografia?evlk=c3B0c2UzcjVmeHh2&utm_source=qr",
    facebook: "Erika Bonilla Fotografía",
    facebookUrl: "https://www.facebook.com/share/1DE6TpcBuk/?mibextid=wwXIfr",
    phone: "+506 8353 0342",
    email: "",
    location: ""    // ej. "San José, Costa Rica"
  },
  heroPhoto: { src: "fotos/unicas.jpeg", label: "Familia", tones: ["#D9CABB", "#8B7665"] },
  // Sin src = se muestra un espacio reservado. Reemplazar por una foto de Erika trabajando.
  aboutPhoto: { src: "fotos/erika.jpeg", label: "Erika trabajando", tones: ["#F1EBE2", "#8B7665"] },
  categories: [
    { id: "embarazo", name: "Maternidad", form: "Maternidad", collection: "Memorias antes de conocerte", ratio: "4/5", tones: ["#F1EBE2", "#D9CABB"],
      desc: "Cada espera tiene una historia única. Conservá para siempre la belleza de uno de los momentos más especiales de tu vida.",
      packageCover: { src: "fotos/embarazo2.jpeg", label: "Sesión de maternidad en blanco y negro" },
      photos: [{ label: "Sesión de maternidad en blanco y negro", ratio: "3/4", src: "fotos/embarazo2.jpeg" }],
      extras: ["Fondo digital: ₡5.000 adicionales.", "Vestuario extra de stock o telas: ₡5.000.", "Cada persona extra: ₡2.000."],
      conditions: ["Las fotografías se entregan entre 3 y 4 días después de la sesión.", "El pago es adelantado."],
      packages: [
        { id: "m1", name: "Paquete #1", price: 20000, photosText: "10 fotografías digitales", wardrobesText: "1 vestuario (stock o personal)", peopleText: "2 personas" },
        { id: "m2", name: "Paquete #2", price: 25000, photosText: "15 fotografías digitales", wardrobesText: "2 vestuarios (stock o personal)", peopleText: "3 personas" },
        { id: "m3", name: "Paquete #3", price: 35000, photosText: "15 fotografías digitales", wardrobesText: "3 vestuarios (stock o personal)", peopleText: "4 personas o 1 mascota" }
      ] },
    { id: "bebes", name: "Infantil", form: "Infantil", msg: "niños y bebés", collection: "Pequeños momentos, recuerdos eternos", ratio: "4/5", tones: ["#F1EBE2", "#D9CABB"],
      desc: "Recién nacidos, bebés y niños: los primeros años, tan pequeños y tan para siempre.",
      photos: [{ label: "Hermanos para siempre", ratio: "3/4", src: "fotos/bebe2.jpeg" }], packages: [] },
    { id: "parejas", name: "Parejas", form: "Parejas", collection: "Historias de dos", ratio: "1/1", tones: ["#D9CABB", "#493C34"],
      desc: "Cómplices, cercanos, naturales y sin posar.",
      photos: [{ label: "Una historia de dos", ratio: "1240/1600", src: "fotos/pareja-estudio-oscuro.jpg" }], packages: [] },
    { id: "bodas", name: "Bodas", form: "Bodas", collection: "Un día, una historia para siempre", ratio: "3/4", tones: ["#FAF8F4", "#8B7665"],
      desc: "El día en que todo se dice sin palabras.",
      photos: [{ label: "Un día para recordar", ratio: "3/4", src: "fotos/boda.jpeg" }], packages: [] },
    { id: "familias", name: "Familias", form: "Familias", collection: "Donde comienza todo", ratio: "1/1", tones: ["#FAF8F4", "#D9CABB"],
      desc: "Conexión, cariño y el ruido bonito de estar juntos.",
      photos: [{ label: "Juntos en estudio", ratio: "1186/1600", src: "fotos/familia-dueto.jpg" }], packages: [] },
    { id: "cumpleanos", name: "Cumpleaños", form: "Cumpleaños", collection: "", ratio: "3/4", tones: ["#8B7665", "#F1EBE2"],
      desc: "Velas, risas y un año más, celebrado con alegría y elegancia.",
      photos: [{ label: "Un día de celebración", ratio: "1258/1600", src: "fotos/cumple-caballito.jpg" }], packages: [] },
    { id: "retratos", name: "Retratos individuales", form: "Retratos individuales", collection: "", ratio: "4/5", tones: ["#8B7665", "#24211F"],
      desc: "Retratos personales y sesiones de estilo editorial: tu personalidad, tal como eres.",
      photos: [
        { label: "Un retrato con carácter", ratio: "1200/1600", src: "fotos/retrato-estudio-beige.jpg" },
        { label: "Una sesión para ti", ratio: "1134/1600", src: "fotos/retrato-azul-silla.jpg" }
      ], packages: [] },
    { id: "profesional", name: "Fotografía profesional", form: "Fotografía profesional", collection: "", ratio: "3/2", tones: ["#F1EBE2", "#493C34"],
      desc: "Perfiles personales, fotografía corporativa y retratos para uso profesional.",
      photos: [{ label: "Retrato profesional", ratio: "3/4", src: "fotos/profesional.jpeg" }], packages: [] },
    { id: "exteriores", name: "Sesiones al aire libre", form: "Sesiones al aire libre", collection: "", ratio: "4/5", tones: ["#D9CABB", "#8B7665"],
      desc: "Naturaleza, luz natural y espacios abiertos para moverse con libertad.",
      photos: [{ label: "Pasos entre la naturaleza", ratio: "4/5", src: "fotos/alairelibre.jpeg" }], packages: [] }
  ],
  experiences: [
    ["Los primeros días de un bebé", "Silencio, ternura y manos pequeñas."],
    ["El amor de una pareja", "Una historia que se escribe de a dos."],
    ["La emoción de una boda", "Todo late más fuerte ese día."],
    ["La alegría de una familia", "Generaciones en un mismo encuadre."],
    ["La personalidad de un retrato", "Una persona, una luz, una mirada."],
    ["La celebración de un cumpleaños", "Un año más, contado en risas."]
  ]
};

/* ============ Utilidades ============ */
const $ = (s, r = document) => r.querySelector(s);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
function splitLetters(element, className, delayStep = 35) {
  const text = element.textContent;
  const letters = document.createDocumentFragment();
  element.setAttribute("aria-label", text);
  Array.from(text).forEach((character, index) => {
    if (/\s/.test(character)) {
      letters.appendChild(document.createTextNode(character));
      return;
    }
    const letter = document.createElement("span");
    letter.className = className;
    letter.setAttribute("aria-hidden", "true");
    letter.style.setProperty("--letter-delay", `${index * delayStep}ms`);
    letter.textContent = character;
    letters.appendChild(letter);
  });
  element.replaceChildren(letters);
}
const heroTitle = $(".hero h1");
if (heroTitle) splitLetters(heroTitle, "hero-letter");

// Imagen de muestra (SVG). Reemplazar con fotos reales usando "src".
function sample(label, ratio, tones, seed = 1) {
  const [a, b] = ratio.split("/").map(Number);
  const w = 800, h = Math.round(800 * b / a);
  const r = n => ((Math.sin(seed * 9301 + n * 49297) + 1) / 2);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${tones[0]}"/><stop offset="1" stop-color="${tones[1]}"/></linearGradient>
<filter id="f"><feGaussianBlur stdDeviation="${w / 14}"/></filter></defs>
<rect width="${w}" height="${h}" fill="url(#g)"/>
<g filter="url(#f)" opacity=".55"><circle cx="${w * (.2 + r(1) * .6)}" cy="${h * (.2 + r(2) * .3)}" r="${w * .22}" fill="#FAF8F4"/><circle cx="${w * (.3 + r(3) * .5)}" cy="${h * (.6 + r(4) * .3)}" r="${w * .26}" fill="#493C34"/></g>
<text x="50%" y="${h - 36}" fill="#FFFFFF" fill-opacity=".92" font-family="Georgia,serif" font-size="${Math.round(w / 30)}" text-anchor="middle">Foto de muestra · ${label}</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}
const photoSrc = (p, ratio, tones, seed) => p.src || sample(p.label, ratio, tones, seed);

/* ============ Contenido en la página ============ */
function renderAbout() {
  document.querySelectorAll('[data-site]').forEach(el => { el.textContent = SITE[el.dataset.site] || ""; });
  const ph = $("#philPhoto");
  const image = ph.querySelector(".phil-image");
  ph.classList.toggle("ph-empty", !SITE.aboutPhoto.src);
  image.src = SITE.aboutPhoto.src;
  image.alt = SITE.aboutPhoto.label;
}
renderAbout();
$("#year").textContent = new Date().getFullYear();

// Galería editorial: Sesiones y Eventos. Para agregar fotos nuevas añade una línea a G_PHOTOS
// (g = grupo, c = categoría, s = subcategoría de Infantil). Las categorías sin fotos no se muestran.
const G_CATS = [
  { id: "retratos", name: "Retratos", groups: ["sesiones"] },
  { id: "parejas", name: "Parejas", groups: ["sesiones"] },
  { id: "familias", name: "Familias", groups: ["sesiones"] },
  { id: "infantil", name: "Infantil", groups: ["sesiones"], subs: [["recien", "Recién nacidos"], ["bebes", "Bebés"], ["ninos", "Niños"]] },
  { id: "maternidad", name: "Maternidad", groups: ["sesiones"] },
  { id: "bodas", name: "Bodas", groups: ["eventos"] },
  { id: "cumpleanos", name: "Cumpleaños", groups: ["sesiones", "eventos"] },
  { id: "eventos", name: "Eventos", groups: ["eventos"] }
];
const G_MIN = 1; // mínimo de fotos para mostrar una categoría
const G_PHOTOS = [
  { src: "fotos/boda.jpeg", w: 773, h: 768, g: "eventos", c: "bodas", alt: "Novios abrazados entre vegetación" },
  { src: "fotos/embarazo.jpeg", w: 790, h: 768, g: "sesiones", c: "maternidad", alt: "Mujer embarazada con vestido azul claro y tela al viento" },
  { src: "fotos/recien-nacido-canasto.jpg", w: 720, h: 960, g: "sesiones", c: "infantil", s: "recien", alt: "Recién nacido envuelto en un canasto" },
  { src: "fotos/familia-estudio.jpg", w: 1284, h: 1600, g: "sesiones", c: "familias", alt: "Familia con una bebé en estudio" },
  { src: "fotos/retrato-azul-saco.jpg", w: 1244, h: 1600, g: "sesiones", c: "retratos", alt: "Retrato de mujer joven con saco al hombro" },
  { src: "fotos/pareja.jpeg", w: 768, h: 973, g: "sesiones", c: "parejas", alt: "Pareja abrazada entre decoración natural" },
  { src: "fotos/infantil-bebe-mono.jpg", w: 725, h: 960, g: "sesiones", c: "infantil", s: "bebes", alt: "Bebé con moño rosado" },
  { src: "fotos/cumpleanos.jpeg", w: 768, h: 1018, g: "sesiones", c: "cumpleanos", alt: "Joven con corona en sesión de cumpleaños" },
  { src: "fotos/familia-caballos.jpg", w: 1600, h: 1060, g: "sesiones", c: "familias", alt: "Familia al aire libre con caballos" },
  { src: "fotos/retrato.jpeg", w: 768, h: 948, g: "sesiones", c: "retratos", alt: "Retrato de mujer sonriendo" },
  { src: "fotos/recien-nacido-verde.jpg", w: 1226, h: 1600, g: "sesiones", c: "infantil", s: "recien", alt: "Recién nacido dormido en un moisés blanco" },
  { src: "fotos/maternidad-pareja-ecografia.jpg", w: 1294, h: 1600, g: "sesiones", c: "maternidad", alt: "Pareja con ecografías y zapatitos de bebé" },
  { src: "fotos/pareja-estudio-oscuro.jpg", w: 1240, h: 1600, g: "sesiones", c: "parejas", alt: "Pareja bailando sobre fondo oscuro" },
  { src: "fotos/infantil-bombero.jpg", w: 1204, h: 1600, g: "sesiones", c: "infantil", s: "ninos", alt: "Niño disfrazado de bombero" },
  { src: "fotos/cumple-quince-rosa.jpg", w: 1190, h: 1600, g: "sesiones", c: "cumpleanos", alt: "Joven con corona y globos rosados" },
  { src: "fotos/unicas.jpeg", w: 1115, h: 768, g: "sesiones", c: "familias", alt: "Perfiles de tres generaciones en blanco y negro" },
  { src: "fotos/retrato-camisa-blanca.jpg", w: 1200, h: 1600, g: "sesiones", c: "retratos", alt: "Retrato de mujer con camisa blanca" },
  { src: "fotos/infantil-bebe-flores.jpg", w: 1200, h: 1600, g: "sesiones", c: "infantil", s: "bebes", alt: "Bebé sentada junto a un canasto de flores" },
  { src: "fotos/maternidad-detalle.jpg", w: 736, h: 960, g: "sesiones", c: "maternidad", alt: "Detalle de maternidad con tul blanco" },
  { src: "fotos/evento-graduacion.jpg", w: 1210, h: 1600, g: "eventos", c: "eventos", alt: "Retrato de graduación con toga y birrete" },
  { src: "fotos/familiar.jpeg", w: 768, h: 1024, g: "sesiones", c: "familias", alt: "Familia reunida en estudio" },
  { src: "fotos/infantil-nino-globos.jpg", w: 1226, h: 1600, g: "sesiones", c: "infantil", s: "ninos", alt: "Niño sonriendo entre globos" },
  { src: "fotos/retrato-hombre-traje.jpg", w: 1186, h: 1600, g: "sesiones", c: "retratos", alt: "Retrato de hombre con traje oscuro" },
  { src: "fotos/bebe.jpeg", w: 768, h: 914, g: "sesiones", c: "infantil", s: "recien", alt: "Recién nacida sobre fondo rosado" },
  { src: "fotos/individuales.jpeg", w: 768, h: 948, g: "sesiones", c: "retratos", alt: "Retrato de joven con camisa verde" }
];
const G_NAME = { recien: "Recién nacidos", bebes: "Bebés", ninos: "Niños" };
G_CATS.forEach(c => { G_NAME[c.id] = c.name; });
const gFil = $("#gFilters"), gGrid = $("#gGrid"), gSubEl = $("#gSub");
const gSt = { cat: "todos", sub: "todos" };
let gCur = [], gTimer = 0, gColsN = 0;
const gCatList = () => G_CATS.filter(c => G_PHOTOS.filter(p => p.c === c.id).length >= G_MIN);
const gSubList = c => (c.subs || []).filter(([id]) => G_PHOTOS.some(p => p.c === c.id && p.s === id));
function gMk(label, pressed, fn) {
  const b = document.createElement("button");
  b.type = "button"; b.textContent = label; b.setAttribute("aria-pressed", pressed);
  b.addEventListener("click", fn); return b;
}
function gChips() {
  gFil.innerHTML = ""; gSubEl.innerHTML = "";
  gCatList().forEach(c => gFil.appendChild(gMk(c.name, gSt.cat === c.id, () => gSet({ cat: c.id, sub: "todos" }))));
  const cur = G_CATS.find(c => c.id === gSt.cat), subs = cur ? gSubList(cur) : [];
  gSubEl.classList.toggle("on", subs.length > 1);
  if (subs.length > 1) {
    subs.forEach(([id, n]) => gSubEl.appendChild(gMk(n, gSt.sub === id, () => gSet({ sub: id }))));
  }
}
const gCols = () => innerWidth < 1100 ? 2 : 3;
function gLayout() {
  const n = gColsN = gCols(), cols = Array.from({ length: n }, () => { const d = document.createElement("div"); d.className = "g-col"; return d; });
  const h = Array(n).fill(0);
  gGrid.innerHTML = "";
  gCur.forEach((p, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "g-item"; b.style.setProperty("--d", Math.min(i, 9) * 70 + "ms");
    b.setAttribute("aria-label", `Ampliar: ${p.alt}`);
    b.innerHTML = `<img loading="${i < 4 ? "eager" : "lazy"}" decoding="async" src="${p.src}" width="${p.w}" height="${p.h}" alt="${p.alt}"><span class="g-tag">${G_NAME[p.s] || G_NAME[p.c]}</span>`;
    b.addEventListener("click", () => { items = gCur.map(q => ({ src: q.src, alt: q.alt, label: G_NAME[q.s] || G_NAME[q.c] })); openLb(i); });
    const k = h.indexOf(Math.min(...h)); cols[k].appendChild(b); h[k] += p.h / p.w;
  });
  cols.forEach(c => gGrid.appendChild(c));
}
function gSet(patch, instant) {
  Object.assign(gSt, patch);
  if (!gCatList().some(c => c.id === gSt.cat)) { gSt.cat = "todos"; gSt.sub = "todos"; }
  gChips();
  gGrid.classList.add("swap");
  clearTimeout(gTimer);
  gTimer = setTimeout(() => {
    gCur = G_PHOTOS.filter(p => (gSt.cat === "todos" || p.c === gSt.cat) && (gSt.sub === "todos" || p.s === gSt.sub));
    gLayout();
    requestAnimationFrame(() => requestAnimationFrame(() => gGrid.classList.remove("swap")));
  }, reduce || instant ? 0 : 280);
}
addEventListener("resize", () => { if (gCols() !== gColsN) { clearTimeout(gTimer); gTimer = setTimeout(gLayout, 150); } });
// Ir a la galería con un filtro (lo usa "Ver galería" en Paquetes)
const G_FROM_PK = { embarazo: "maternidad", bebes: "infantil", parejas: "parejas", bodas: "bodas", familias: "familias", cumpleanos: "cumpleanos", retratos: "retratos", profesional: "retratos" };
window.gGoto = id => {
  gSet({ cat: G_FROM_PK[id] || "todos", sub: "todos" }, true);
  window.navigateToRoute("galeria");
};


// Experiencias
const expEl = $("#exp");
SITE.experiences.forEach(([t, d]) => {
  const x = document.createElement("div");
  x.className = "exp-item rise";
  x.innerHTML = `<h3>${t}</h3><p>${d}</p>`;
  expEl.appendChild(x);
});

// Formulario: tipos de sesión
const fType = $("#fType");
function renderFormTypes() {
  const v = fType.value; fType.innerHTML = "";
  [...SITE.categories.map(c => c.form || c.name), "Personalizado"].forEach(t => fType.add(new Option(t, t)));
  if (v) fType.value = v;
}
renderFormTypes();

// Datos de contacto (si están vacíos se muestra un marcador)
const C = SITE.contact;
function setLink(id, value, href, text) {
  const el = $(id);
  if (!el) return;
  if (value) { el.href = href; el.textContent = text; el.classList.remove("placeholder"); }
  else { el.removeAttribute("href"); el.textContent = "[Pendiente de completar]"; el.classList.add("placeholder"); }
}
function renderContact() {
setLink("#igLink", C.instagram, C.instagramUrl, "@" + C.instagram);
setLink("#fbLink", C.facebook, C.facebookUrl, C.facebook);
setLink("#phoneLink", C.phone, `tel:${C.phone.replace(/[^\d+]/g, "")}`, C.phone);
setLink("#mailLink", C.email, `mailto:${C.email}`, C.email);
const loc = $("#locText");
if (loc) {
  loc.textContent = C.location || "[Pendiente de completar]";
  loc.classList.toggle("placeholder", !C.location);
}
}
renderContact();

function waUrl(text) {
  return `https://wa.me/${C.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}
function updateWaBtn() {
}
fType.addEventListener("change", updateWaBtn);
updateWaBtn();

$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#fName"), note = $("#formNote");
  const missingName = !name.value.trim();
  name.classList.toggle("bad", missingName);
  if (missingName) { note.textContent = "Completa tu nombre para continuar."; name.focus(); return; }
  const date = $("#fDate").value.trim(), msg = $("#fMsg").value.trim();
  const sessionType = fType.value === "Personalizado" ? "personalizada" : `de ${fType.value.toLowerCase()}`;
  const text = `Hola, soy ${name.value.trim()}. Me gustaría consultar disponibilidad para una sesión ${sessionType}.` +
    (date ? ` Fecha aproximada: ${date}.` : "") + (msg ? ` ${msg}` : "");
  note.textContent = "Abriendo WhatsApp con tu consulta. La disponibilidad se confirma contigo directamente.";
  window.open(waUrl(text), "_blank", "noopener");
});

/* ============ Menú y barra ============ */
const nav = $("#nav"), burger = $("#burger"), menu = $("#menu");
function toggleMenu(open) {
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  menu.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
}
burger.addEventListener("click", () => toggleMenu(burger.getAttribute("aria-expanded") !== "true"));
menu.addEventListener("click", e => { if (e.target.closest("a")) toggleMenu(false); });

/* ============ Rutas limpias ============ */
const ROUTES = {
  inicio: "inicio",
  galeria: "galeria",
  paquetes: "paquetes",
  personal: "filosofia",
  camara: "camara",
  contacto: "contacto"
};
const ROUTE_SECTIONS = {
  personal: ["filosofia", "camara"],
  camara: ["filosofia", "camara"]
};
function routeFromPath() {
  return location.pathname.replace(/\/+$/, "").split("/").pop();
}
function goToRoute(route, { push = true, behavior = reduce ? "auto" : "smooth" } = {}) {
  if (!ROUTES[route]) return;
  const sections = (ROUTE_SECTIONS[route] || [ROUTES[route]])
    .map(id => document.getElementById(id))
    .filter(Boolean);
  if (!sections.length) return;
  const visibleSections = new Set(sections);
  document.querySelectorAll("main > section").forEach(item => { item.hidden = !visibleSections.has(item); });
  const path = `/${route}`;
  if (push && location.pathname !== path) history.pushState({ route }, "", path);
  toggleMenu(false);
  document.body.dataset.page = route;
  scrollTo({ top: 0, behavior: "auto" });
  document.dispatchEvent(new CustomEvent("route", { detail: route }));
}
window.navigateToRoute = route => goToRoute(route);
document.addEventListener("click", e => {
  const link = e.target.closest("a[data-route]");
  if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.target) return;
  e.preventDefault();
  goToRoute(link.dataset.route);
});
addEventListener("popstate", () => {
  const route = routeFromPath();
  if (ROUTES[route]) goToRoute(route, { push: false, behavior: "auto" });
  else scrollTo({ top: 0, behavior: "auto" });
});
const initialRoute = ROUTES[routeFromPath()] ? routeFromPath() : "inicio";
if (ROUTES[initialRoute]) {
  requestAnimationFrame(() => requestAnimationFrame(() => goToRoute(initialRoute, { push: false, behavior: "auto" })));
}

/* ============ Parallax sutil + barra ============ */
const phil = $("#philPhoto");
let ticking = false;
function onScroll() {
  nav.classList.toggle("solid", scrollY > 60);
  if (!reduce) {
    const r = phil.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) phil.style.backgroundPosition = `center ${50 + (r.top - innerHeight / 2) * -.03}%`;
  }
  ticking = false;
}
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* ============ Revelado al hacer scroll ============ */
const io = "IntersectionObserver" in window && !reduce
  ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .12 })
  : null;
function watch(el) { io ? io.observe(el) : el.classList.add("in"); }
document.querySelectorAll(".rise,.reveal,.sec-head,.phil-copy,.contact-copy,.form").forEach(el => { el.classList.add(el.classList.contains("reveal") ? "reveal" : "rise"); watch(el); });
document.querySelectorAll("main > section:not(.hero) h2").forEach(el => {
  splitLetters(el, "scroll-letter", 24);
  el.classList.add("scroll-letters");
  watch(el);
});

/* ============ Vista de categoría ============ */
const view = $("#catView"), masonry = $("#masonry");
let current = null, lastFocus = null, items = [], idx = 0;

function openCat(c, e) {
  current = c; lastFocus = document.activeElement;
  $("#cvTitle").textContent = c.name;
  $("#cvColl").textContent = c.collection || "";
  $("#cvDesc").textContent = c.desc;
  masonry.innerHTML = "";
  items = c.photos.map((photo, i) => ({
    src: photo.src || sample(photo.label, photo.ratio, c.tones, i + 11 + c.id.length),
    alt: `${photo.label} (${c.name})`, label: photo.label, ratio: photo.ratio
  }));
  items.forEach((p, i) => {
    const b = document.createElement("button");
    b.className = "m-item"; b.type = "button";
    b.setAttribute("aria-label", `Ampliar: ${p.label}`);
    b.innerHTML = `<img loading="lazy" decoding="async" src="${p.src}" alt="${p.alt}" style="aspect-ratio:${p.ratio}">`;
    b.addEventListener("click", () => openLb(i));
    masonry.appendChild(b);
  });
  const x = e && e.clientX ? e.clientX : innerWidth / 2, y = e && e.clientY ? e.clientY : innerHeight / 2;
  view.style.setProperty("--cx", x + "px"); view.style.setProperty("--cy", y + "px");
  view.hidden = false; view.scrollTop = 0;
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => requestAnimationFrame(() => view.classList.add("open")));
  setTimeout(() => $("#cvClose").focus(), 300);
}
function closeCat() {
  view.classList.remove("open");
  document.body.style.overflow = "";
  setTimeout(() => { view.hidden = true; }, reduce ? 0 : 900);
  if (lastFocus) lastFocus.focus();
}
$("#cvClose").addEventListener("click", closeCat);
$("#cvBook").addEventListener("click", () => {
  fType.value = current.form; updateWaBtn(); closeCat();
  setTimeout(() => window.navigateToRoute("contacto"), 400);
});

/* ============ Visor ampliado ============ */
const lb = $("#lightbox"), lbImg = $("#lbImg");
let lbFocus = null;
function showLb() {
  const p = items[idx]; lbImg.src = p.src; lbImg.alt = p.alt;
  $("#lbCap").textContent = `${p.label} · ${idx + 1} / ${items.length}`;
  [1, -1].forEach(d => { const q = items[(idx + d + items.length) % items.length]; if (q) new Image().src = q.src; });
}
function openLb(i) { idx = i; lbFocus = document.activeElement; showLb(); lb.hidden = false; document.body.style.overflow = "hidden"; $("#lbClose").focus(); }
function closeLb() { lb.hidden = true; document.body.style.overflow = view.hidden ? "" : "hidden"; if (lbFocus) lbFocus.focus(); }
const step = d => { idx = (idx + d + items.length) % items.length; showLb(); };
$("#lbClose").addEventListener("click", closeLb);
$("#lbPrev").addEventListener("click", () => step(-1));
$("#lbNext").addEventListener("click", () => step(1));
lb.addEventListener("click", e => { if (e.target === lb || e.target.tagName === "FIGURE") closeLb(); });
let tx = 0;
lb.addEventListener("touchstart", e => { tx = e.changedTouches[0].clientX; }, { passive: true });
lb.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); }, { passive: true });
addEventListener("keydown", e => {
  if (!lb.hidden) {
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  } else if (!view.hidden && e.key === "Escape") closeCat();
  else if (e.key === "Escape") toggleMenu(false);
});

gSet({}, true);

/* ============ Respaldo de la cámara (si no hay WebGL) ============ */
(() => {
  const cam = $("#camara"); if (!cam) return;
  // Si el navegador no tiene WebGL: cámara dibujada (SVG) con fotos que cambian al tocar
  addEventListener("load", () => setTimeout(() => {
    if (cam.classList.contains("is3d")) return;
    const shot = $("#camShot"), L = { x: .183, y: .286, w: .433, h: .452 };
    $("#camBody").style.opacity = 1;
    Object.assign(shot.style, { left: L.x * 100 + "%", top: L.y * 100 + "%", width: L.w * 100 + "%", height: L.h * 100 + "%", borderRadius: "6px" });
    const srcs = [...new Set([SITE.heroPhoto.src, ...SITE.categories.map(c => c.photos[0].src)].filter(Boolean))].slice(0, 6);
    srcs.forEach(s => { const im = new Image(); im.src = s; im.alt = ""; shot.appendChild(im); });
    let n = 0; const imgs = [...shot.children]; imgs[0].classList.add("on");
    shot.addEventListener("click", () => { imgs[n].classList.remove("on"); n = (n + 1) % imgs.length; imgs[n].classList.add("on"); });
  }, 600));
})();

