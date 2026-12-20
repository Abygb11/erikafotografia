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
  heroPhoto: { src: "fotos/boda.jpeg", label: "Boda", tones: ["#D9CABB", "#8B7665"] },
  // Sin src = se muestra un espacio reservado. Reemplazar por una foto de Erika trabajando.
  aboutPhoto: { src: "fotos/erika.jpeg", label: "Erika trabajando", tones: ["#F1EBE2", "#8B7665"] },
  categories: [
    { id: "embarazo", name: "Maternidad", form: "Maternidad", collection: "Memorias antes de conocerte", ratio: "4/5", tones: ["#F1EBE2", "#D9CABB"],
      desc: "Cada espera tiene una historia única. Conservá para siempre la belleza de uno de los momentos más especiales de tu vida.",
      packageCover: { src: "fotos/embarazo2.jpeg", label: "Sesión de maternidad en blanco y negro" },
      photos: [{ label: "La espera más bonita", ratio: "4/5", src: "fotos/embarazo.jpeg" }],
      extras: ["Fondo digital: ₡5.000 adicionales.", "Vestuario extra de stock o telas: ₡5.000.", "Cada persona extra: ₡2.000."],
      conditions: ["Las fotografías se entregan entre 3 y 4 días después de la sesión.", "El pago es adelantado."],
      packages: [
        { id: "m1", name: "Paquete #1", price: 20000, photosText: "10 fotografías digitales", wardrobesText: "1 vestuario (stock o personal)", peopleText: "2 personas" },
        { id: "m2", name: "Paquete #2", price: 25000, photosText: "15 fotografías digitales", wardrobesText: "2 vestuarios (stock o personal)", peopleText: "3 personas" },
        { id: "m3", name: "Paquete #3", price: 35000, photosText: "15 fotografías digitales", wardrobesText: "3 vestuarios (stock o personal)", peopleText: "4 personas o 1 mascota" }
      ] },
    { id: "bebes", name: "Bebés y recién nacidos", form: "Bebés", collection: "Pequeños momentos, recuerdos eternos", ratio: "4/5", tones: ["#F1EBE2", "#D9CABB"],
      desc: "Los primeros días, tan pequeños y tan para siempre.",
      photos: [
        { label: "Un sueño recién llegado", ratio: "4/5", src: "fotos/bebe.jpeg" },
        { label: "Hermanos para siempre", ratio: "3/4", src: "fotos/bebe2.jpeg" }
      ], packages: [] },
    { id: "parejas", name: "Parejas", form: "Parejas", collection: "Historias de dos", ratio: "1/1", tones: ["#D9CABB", "#493C34"],
      desc: "Cómplices, cercanos, naturales y sin posar.",
      photos: [{ label: "Una historia de dos", ratio: "3/4", src: "fotos/pareja.jpeg" }], packages: [] },
    { id: "bodas", name: "Bodas", form: "Bodas", collection: "Un día, una historia para siempre", ratio: "3/4", tones: ["#FAF8F4", "#8B7665"],
      desc: "El día en que todo se dice sin palabras.",
      photos: [{ label: "Un día para recordar", ratio: "3/4", src: "fotos/boda.jpeg" }], packages: [] },
    { id: "familias", name: "Familias", form: "Familias", collection: "Donde comienza todo", ratio: "1/1", tones: ["#FAF8F4", "#D9CABB"],
      desc: "Conexión, cariño y el ruido bonito de estar juntos.",
      photos: [
        { label: "Una familia reunida", ratio: "3/4", src: "fotos/familiar.jpeg" },
        { label: "Un legado compartido", ratio: "4/3", src: "fotos/unicas.jpeg" }
      ], packages: [] },
    { id: "cumpleanos", name: "Cumpleaños", form: "Cumpleaños", collection: "", ratio: "3/4", tones: ["#8B7665", "#F1EBE2"],
      desc: "Velas, risas y un año más, celebrado con alegría y elegancia.",
      photos: [{ label: "Un día de celebración", ratio: "3/4", src: "fotos/cumpleanos.jpeg" }], packages: [] },
    { id: "retratos", name: "Retratos individuales", form: "Retratos individuales", collection: "", ratio: "4/5", tones: ["#8B7665", "#24211F"],
      desc: "Retratos personales y sesiones de estilo editorial: tu personalidad, tal como eres.",
      photos: [
        { label: "Un retrato con carácter", ratio: "4/5", src: "fotos/retrato.jpeg" },
        { label: "Una sesión para ti", ratio: "4/5", src: "fotos/individuales.jpeg" }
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
  ph.classList.toggle("ph-empty", !SITE.aboutPhoto.src);
  ph.style.backgroundImage = SITE.aboutPhoto.src ? `url("${SITE.aboutPhoto.src}")` : "none";
}
renderAbout();
$("#year").textContent = new Date().getFullYear();

// Categorías
// Galería editorial con filtros
const G_TAGS = { bebes: "Bebés", parejas: "Parejas", bodas: "Bodas", familias: "Familias", cumpleanos: "Cumpleaños", retratos: "Retratos", profesional: "Retratos" };
const G_FILTERS = ["Todos", "Familias", "Bebés", "Parejas", "Bodas", "Retratos", "Cumpleaños"];
const G_ALL = SITE.categories.flatMap(c => c.photos.filter(p => p.src).map(p => ({ src: p.src, label: p.label, ratio: p.ratio, tag: G_TAGS[c.id] || "", cat: c.name })));
const gFil = $("#gFilters"), gGrid = $("#gGrid");
let gCur = [], gActive = "Todos";
function gRender(tag) {
  gActive = tag;
  gCur = G_ALL.filter(p => tag === "Todos" || p.tag === tag);
  gGrid.innerHTML = "";
  gCur.forEach((p, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "g-item"; b.style.setProperty("--d", i * 60 + "ms");
    b.setAttribute("aria-label", `Ampliar: ${p.label}`);
    b.innerHTML = `<img loading="${i < 4 ? "eager" : "lazy"}" decoding="async" src="${p.src}" alt="${p.label} (${p.cat})" style="aspect-ratio:${p.ratio}">`;
    b.addEventListener("click", () => { items = gCur.map(q => ({ src: q.src, alt: `${q.label} (${q.cat})`, label: q.label })); openLb(i); });
    gGrid.appendChild(b);
  });
  requestAnimationFrame(() => requestAnimationFrame(() => gGrid.classList.remove("swap")));
}
G_FILTERS.forEach(t => {
  const b = document.createElement("button");
  b.type = "button"; b.textContent = t; b.setAttribute("aria-pressed", t === "Todos");
  b.addEventListener("click", () => {
    if (t === gActive) return;
    gFil.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    gGrid.classList.add("swap");
    setTimeout(() => gRender(t), reduce ? 0 : 280);
  });
  gFil.appendChild(b);
});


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
  [...SITE.categories.map(c => c.form || c.name), "Otro"].forEach(t => fType.add(new Option(t, t)));
  if (v) fType.value = v;
}
renderFormTypes();

// Datos de contacto (si están vacíos se muestra un marcador)
const C = SITE.contact;
function setLink(id, value, href, text) {
  const el = $(id);
  if (value) { el.href = href; el.textContent = text; el.classList.remove("placeholder"); }
  else { el.removeAttribute("href"); el.textContent = "[Pendiente de completar]"; el.classList.add("placeholder"); }
}
function renderContact() {
setLink("#igLink", C.instagram, C.instagramUrl, "@" + C.instagram);
setLink("#fbLink", C.facebook, C.facebookUrl, C.facebook);
setLink("#phoneLink", C.phone, `tel:${C.phone.replace(/[^\d+]/g, "")}`, C.phone);
setLink("#mailLink", C.email, `mailto:${C.email}`, C.email);
const loc = $("#locText");
loc.textContent = C.location || "[Pendiente de completar]";
loc.classList.toggle("placeholder", !C.location);
$("#igBtn").href = C.instagramUrl || "#";
}
renderContact();

function waUrl(text) {
  return `https://wa.me/${C.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}
function updateWaBtn() {
  $("#waBtn").href = waUrl(`Hola, me gustaría consultar disponibilidad para una sesión de ${fType.value.toLowerCase()}.`);
}
fType.addEventListener("change", updateWaBtn);
updateWaBtn();

$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#fName"), contact = $("#fContact"), note = $("#formNote");
  const missingName = !name.value.trim();
  name.classList.toggle("bad", missingName);
  if (missingName) { note.textContent = "Completa tu nombre para continuar."; name.focus(); return; }
  const date = $("#fDate").value.trim(), msg = $("#fMsg").value.trim(), alternateContact = contact.value.trim();
  const text = `Hola, soy ${name.value.trim()}. Me gustaría consultar disponibilidad para una sesión de ${fType.value.toLowerCase()}.` +
    (date ? ` Fecha aproximada: ${date}.` : "") + (msg ? ` ${msg}` : "") +
    (alternateContact ? ` Mi contacto alternativo: ${alternateContact}.` : "");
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
  setTimeout(() => $("#contacto").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }), 400);
});

/* ============ Visor ampliado ============ */
const lb = $("#lightbox"), lbImg = $("#lbImg");
function showLb() { const p = items[idx]; lbImg.src = p.src; lbImg.alt = p.alt; $("#lbCap").textContent = `${p.label} · ${idx + 1} de ${items.length}`; }
function openLb(i) { idx = i; showLb(); lb.hidden = false; $("#lbClose").focus(); }
function closeLb() { lb.hidden = true; }
const step = d => { idx = (idx + d + items.length) % items.length; showLb(); };
$("#lbClose").addEventListener("click", closeLb);
$("#lbPrev").addEventListener("click", () => step(-1));
$("#lbNext").addEventListener("click", () => step(1));
lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
addEventListener("keydown", e => {
  if (!lb.hidden) {
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  } else if (!view.hidden && e.key === "Escape") closeCat();
  else if (e.key === "Escape") toggleMenu(false);
});

gRender("Todos");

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

