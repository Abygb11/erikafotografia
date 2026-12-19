/* =====================================================
   CONTENIDO EDITABLE
   Todo lo que ella necesita cambiar está en este bloque.
   - Las fotos de cada categoría están en public/fotos.
   ===================================================== */
const SITE = {
  name: "Erika Bonilla",
  about1: "Cada etapa de la vida tiene una historia que merece ser recordada. A través de la fotografía, guardo esos detalles y emociones para que puedas volver a ellos una y otra vez.",
  about2: "Desde los primeros días de un bebé hasta una celebración familiar, cada sesión busca retratar a las personas y los momentos tal como son.",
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
  aboutPhoto: { src: "fotos/retrato.jpeg", label: "Retrato fotográfico", tones: ["#F1EBE2", "#8B7665"] },
  // "ratio" controla la proporción de cada foto: ancho/alto
  categories: [
    { id: "bebes", name: "Bebés y recién nacidos", form: "Bebés", ratio: "4/5", tones: ["#F1EBE2", "#D9CABB"],
      desc: "Los primeros días, tan pequeños y tan para siempre.",
      photos: [
        { label: "Un sueño recién llegado", ratio: "4/5", src: "fotos/bebe.jpeg" },
        { label: "Hermanos para siempre", ratio: "3/4", src: "fotos/bebe2.jpeg" }
      ] },
    { id: "bodas", name: "Bodas", form: "Bodas", ratio: "3/4", tones: ["#FAF8F4", "#8B7665"],
      desc: "El día en que todo se dice sin palabras.",
      photos: [{ label: "Un día para recordar", ratio: "3/4", src: "fotos/boda.jpeg" }] },
    { id: "parejas", name: "Parejas", form: "Parejas", ratio: "1/1", tones: ["#D9CABB", "#493C34"],
      desc: "Cómplices, cercanos, sin posar.",
      photos: [{ label: "Una historia de dos", ratio: "1/1", src: "fotos/pareja.jpeg" }] },
    { id: "retratos", name: "Retratos", form: "Retratos", ratio: "4/5", tones: ["#8B7665", "#24211F"],
      desc: "Tu personalidad, tal como eres.",
      photos: [{ label: "Un retrato con carácter", ratio: "4/5", src: "fotos/retrato.jpeg" }] },
    { id: "profesional", name: "Fotografía profesional", form: "Fotografía profesional", ratio: "3/2", tones: ["#F1EBE2", "#493C34"],
      desc: "Una imagen que habla bien de ti y de tu trabajo.",
      photos: [{ label: "Retrato profesional", ratio: "3/2", src: "fotos/profesional.jpeg" }] },
    { id: "exteriores", name: "Sesiones al aire libre", form: "Sesiones al aire libre", ratio: "4/5", tones: ["#D9CABB", "#8B7665"],
      desc: "Luz natural y espacio para moverse.",
      photos: [{ label: "Pasos entre la naturaleza", ratio: "4/5", src: "fotos/alairelibre.jpeg" }] },
    { id: "familias", name: "Familias", form: "Familias", ratio: "1/1", tones: ["#FAF8F4", "#D9CABB"],
      desc: "El ruido bonito de estar juntos.",
      photos: [{ label: "Una familia reunida", ratio: "1/1", src: "fotos/familiar.jpeg" }] },
    { id: "cumpleanos", name: "Cumpleaños y celebraciones", form: "Cumpleaños", ratio: "3/4", tones: ["#8B7665", "#F1EBE2"],
      desc: "Velas, risas y un año más.",
      photos: [{ label: "Un día de celebración", ratio: "3/4", src: "fotos/cumpleanos.jpeg" }] },
    { id: "embarazo", name: "Embarazo y maternidad", form: "Embarazo", ratio: "4/5", tones: ["#F1EBE2", "#D9CABB"],
      desc: "Una etapa única antes de conocer a quien ya amas.",
      photos: [{ label: "La espera más bonita", ratio: "4/5", src: "fotos/embarazo.jpeg" }] },
    { id: "individuales", name: "Sesiones individuales", form: "Sesión individual", ratio: "4/5", tones: ["#D9CABB", "#493C34"],
      desc: "Un retrato para celebrar quién eres.",
      photos: [{ label: "Una sesión para ti", ratio: "4/5", src: "fotos/individuales.jpeg" }] },
    { id: "unicas", name: "Historias únicas", form: "Historias únicas", ratio: "4/3", tones: ["#24211F", "#8B7665"],
      desc: "Historias y generaciones que merecen permanecer.",
      photos: [{ label: "Un legado compartido", ratio: "4/3", src: "fotos/unicas.jpeg" }] }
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
$("#heroPhoto").style.backgroundImage = `url("${photoSrc(SITE.heroPhoto, "3/2", SITE.heroPhoto.tones, 7)}")`;
$("#philPhoto").style.backgroundImage = `url("${photoSrc(SITE.aboutPhoto, "4/5", SITE.aboutPhoto.tones, 3)}")`;

// Categorías
const catsEl = $("#cats");
SITE.categories.forEach((c, i) => {
  const b = document.createElement("button");
  b.className = "cat";
  b.type = "button";
  b.innerHTML = `<div class="cat-img" style="aspect-ratio:${c.ratio}"><img loading="${i < 3 ? "eager" : "lazy"}" decoding="async" alt="${c.photos[0].label}: ${c.name}" src="${photoSrc(c.photos[0], c.ratio, c.tones, i + 2)}"></div><h3>${c.name}</h3><p>${c.desc}</p>`;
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
setLink("#igLink", C.instagram, C.instagramUrl, "@" + C.instagram);
setLink("#fbLink", C.facebook, C.facebookUrl, C.facebook);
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

/* ============ Cámara con scroll ============ */
(() => {
  const cam = $("#camara"); if (!cam) return;
  const rig = $("#camRig"), shot = $("#camShot"), txt = $("#camText"), body = $("#camBody");
  const srcs = [...new Set([SITE.heroPhoto.src, ...SITE.categories.map(c => c.photos[0].src)].filter(Boolean))].slice(0, 5);
  srcs.forEach((s, i) => { const im = new Image(); im.src = s; im.alt = ""; im.decoding = "async"; shot.appendChild(im); });
  const imgs = [...shot.children];
  const L = { x: .183, y: .286, w: .433, h: .452 };            // pantalla LCD dentro del SVG
  const cl = v => Math.min(1, Math.max(0, v)), lerp = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
  let tick = false;
  function draw() {
    tick = false;
    if (cam.classList.contains("is3d")) return;
    const total = cam.offsetHeight - innerHeight;
    const p = reduce ? .6 : cl(-cam.getBoundingClientRect().top / total);
    const W = rig.offsetWidth, H = rig.offsetHeight, sw = innerWidth, sh = innerHeight;
    const t = ease(cl(p / .35));
    shot.style.left = lerp((W - sw) / 2, L.x * W, t) + "px";
    shot.style.top = lerp((H - sh) / 2, L.y * H, t) + "px";
    shot.style.width = lerp(sw, L.w * W, t) + "px";
    shot.style.height = lerp(sh, L.h * H, t) + "px";
    shot.style.borderRadius = lerp(0, 6, t) + "px";
    body.style.opacity = cl((p - .1) / .22);
    const r = ease(cl((p - .35) / .4));
    rig.style.transform = `perspective(1400px) rotateY(${lerp(0, -16, r)}deg) rotateX(${lerp(0, 5, r)}deg) scale(${lerp(1, 1.06, r)})`;
    const on = Math.round(cl((p - .3) / .5) * (imgs.length - 1));
    imgs.forEach((im, i) => im.classList.toggle("on", i === on));
    const o = reduce ? 1 : ease(cl((p - .82) / .14));
    rig.style.opacity = reduce ? 1 : 1 - o;
    rig.style.filter = o ? `blur(${o * 10}px)` : "";
    txt.style.opacity = o; txt.style.transform = `translateY(${(1 - o) * 24}px)`;
  }
  const req = () => { if (!tick) { tick = true; requestAnimationFrame(draw); } };
  addEventListener("scroll", req, { passive: true }); addEventListener("resize", req); draw();
})();
