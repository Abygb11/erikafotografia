/* =====================================================
   CONTENIDO EDITABLE
   Todo lo que ella necesita cambiar está en este bloque.
   - Para usar una foto real: agrega  src: "fotos/mi-foto.jpg"
     a cualquier foto. Sin "src" se muestra una imagen de muestra.
   - Deja vacíos los datos de contacto hasta tener los reales.
   ===================================================== */
const SITE = {
  name: "Nombre de la fotógrafa",
  about1: "[Texto editable: cuenta aquí tu pasión por capturar momentos y cómo vives cada sesión.]",
  about2: "[Texto editable: describe tu forma de trabajar y cómo acompañas a tus clientes antes y durante la sesión.]",
  contact: {
    whatsapp: "",   // solo números con código de país, ej. "50688888888"
    instagram: "",  // usuario sin @, ej. "mi_usuario"
    phone: "",      // ej. "+506 8888 8888"
    email: "",      // ej. "hola@midominio.com"
    location: ""    // ej. "San José, Costa Rica"
  },
  heroPhoto: { label: "Foto principal", tones: ["#D9CABB", "#8B7665"] },
  aboutPhoto: { label: "Retrato de la fotógrafa", tones: ["#F1EBE2", "#8B7665"] },
  // "ratio" controla la proporción de cada foto: ancho/alto
  categories: [
    { id: "bebes", name: "Bebés y recién nacidos", form: "Bebés", ratio: "4/5", tones: ["#F1EBE2", "#D9CABB"],
      desc: "Los primeros días, tan pequeños y tan para siempre.",
      photos: [["Manos diminutas", "4/5"], ["Primer sueño", "1/1"], ["Mirada nueva", "3/4"], ["Calma", "4/3"], ["Abrazo", "4/5"], ["Detalle", "1/1"]] },
    { id: "bodas", name: "Bodas", form: "Bodas", ratio: "3/4", tones: ["#FAF8F4", "#8B7665"],
      desc: "El día en que todo se dice sin palabras.",
      photos: [["Preparativos", "4/5"], ["El sí", "3/2"], ["Anillos", "1/1"], ["Baile", "4/5"], ["Familia", "3/2"], ["Atardecer", "3/4"]] },
    { id: "parejas", name: "Parejas", form: "Parejas", ratio: "1/1", tones: ["#D9CABB", "#493C34"],
      desc: "Cómplices, cercanos, sin posar.",
      photos: [["Risa compartida", "4/5"], ["Caminata", "3/2"], ["Frente a frente", "1/1"], ["Manos", "4/5"], ["Abrazo", "3/4"], ["Paseo", "3/2"]] },
    { id: "retratos", name: "Retratos", form: "Retratos", ratio: "4/5", tones: ["#8B7665", "#24211F"],
      desc: "Tu personalidad, tal como eres.",
      photos: [["Luz de ventana", "4/5"], ["Perfil", "3/4"], ["Mirada", "1/1"], ["Estudio", "4/5"], ["Detalle", "3/2"], ["Natural", "3/4"]] },
    { id: "profesional", name: "Fotografía profesional", form: "Fotografía profesional", ratio: "3/2", tones: ["#F1EBE2", "#493C34"],
      desc: "Una imagen que habla bien de ti y de tu trabajo.",
      photos: [["Perfil profesional", "4/5"], ["Equipo", "3/2"], ["En acción", "4/3"], ["Marca personal", "1/1"], ["Oficina", "3/2"], ["Retrato corporativo", "3/4"]] },
    { id: "exteriores", name: "Sesiones al aire libre", form: "Sesiones al aire libre", ratio: "4/5", tones: ["#D9CABB", "#8B7665"],
      desc: "Luz natural y espacio para moverse.",
      photos: [["Campo abierto", "3/2"], ["Luz dorada", "4/5"], ["Entre árboles", "3/4"], ["Brisa", "1/1"], ["Camino", "3/2"], ["Horizonte", "4/3"]] },
    { id: "familias", name: "Familias", form: "Familias", ratio: "1/1", tones: ["#FAF8F4", "#D9CABB"],
      desc: "El ruido bonito de estar juntos.",
      photos: [["Todos juntos", "3/2"], ["Abuelos", "4/5"], ["Juego", "1/1"], ["Complicidad", "3/4"], ["Mesa grande", "3/2"], ["Salto", "4/5"]] },
    { id: "cumpleanos", name: "Cumpleaños y celebraciones", form: "Cumpleaños", ratio: "3/4", tones: ["#8B7665", "#F1EBE2"],
      desc: "Velas, risas y un año más.",
      photos: [["Las velas", "4/5"], ["Pastel", "1/1"], ["Brindis", "3/2"], ["Sorpresa", "3/4"], ["Invitados", "3/2"], ["Detalle", "4/5"]] }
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
document.querySelectorAll('[data-site]').forEach(el => { el.textContent = SITE[el.dataset.site]; });
$("#year").textContent = new Date().getFullYear();
$("#heroPhoto").style.backgroundImage = `url("${photoSrc({ ...SITE.heroPhoto, label: "Foto principal" }, "3/2", SITE.heroPhoto.tones, 7)}")`;
$("#philPhoto").style.backgroundImage = `url("${photoSrc({ ...SITE.aboutPhoto, label: "Retrato" }, "4/5", SITE.aboutPhoto.tones, 3)}")`;

// Categorías
const catsEl = $("#cats");
SITE.categories.forEach((c, i) => {
  const b = document.createElement("button");
  b.className = "cat rise";
  b.type = "button";
  b.innerHTML = `<div class="cat-img" style="aspect-ratio:${c.ratio}"><img loading="lazy" alt="Foto representativa: ${c.name}" src="${photoSrc({ src: c.src, label: c.name }, c.ratio, c.tones, i + 2)}"></div><h3>${c.name}</h3><p>${c.desc}</p>`;
  b.addEventListener("click", e => openCat(c, e));
  catsEl.appendChild(b);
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
[...SITE.categories.map(c => c.form), "Otro"].forEach(t => fType.add(new Option(t, t)));

// Datos de contacto (si están vacíos se muestra un marcador)
const C = SITE.contact;
function setLink(id, value, href, text) {
  const el = $(id);
  if (value) { el.href = href; el.textContent = text; }
  else { el.removeAttribute("href"); el.textContent = "[Pendiente de completar]"; el.classList.add("placeholder"); }
}
setLink("#igLink", C.instagram, `https://instagram.com/${C.instagram}`, "@" + C.instagram);
setLink("#phoneLink", C.phone, `tel:${C.phone.replace(/[^\d+]/g, "")}`, C.phone);
setLink("#mailLink", C.email, `mailto:${C.email}`, C.email);
const loc = $("#locText");
loc.textContent = C.location || "[Pendiente de completar]";
if (!C.location) loc.classList.add("placeholder");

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
  let ok = true;
  [name, contact].forEach(f => { const bad = !f.value.trim(); f.classList.toggle("bad", bad); if (bad) ok = false; });
  if (!ok) { note.textContent = "Completa tu nombre y un correo o teléfono para poder responderte."; (name.value.trim() ? contact : name).focus(); return; }
  const date = $("#fDate").value.trim(), msg = $("#fMsg").value.trim();
  const text = `Hola, soy ${name.value.trim()}. Me gustaría consultar disponibilidad para una sesión de ${fType.value.toLowerCase()}.` +
    (date ? ` Fecha aproximada: ${date}.` : "") + (msg ? ` ${msg}` : "") + ` Mi contacto: ${contact.value.trim()}.`;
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
const hero = $("#heroPhoto"), phil = $("#philPhoto");
let ticking = false;
function onScroll() {
  nav.classList.toggle("solid", scrollY > 60);
  if (!reduce) {
    if (scrollY < innerHeight * 1.2) hero.style.backgroundPosition = `center calc(50% + ${scrollY * .18}px)`;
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
  $("#cvDesc").textContent = c.desc;
  masonry.innerHTML = "";
  items = c.photos.map(([label, ratio], i) => ({
    src: (c.photos[i].src) || sample(label, ratio, c.tones, i + 11 + c.id.length),
    alt: `${label} (${c.name})`, label, ratio
  }));
  items.forEach((p, i) => {
    const b = document.createElement("button");
    b.className = "m-item reveal"; b.type = "button";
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
  masonry.querySelectorAll(".m-item").forEach(watch);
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
