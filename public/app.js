/* Paquetes por categoría. Depende de script.js (SITE, $, waUrl, openCat, closeCat). */
(() => {
  const tabs = $("#pkTabs"), panel = $("#pkPanel");
  let activeId = SITE.categories[0].id;

  const money = n => "₡" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const li = a => (a || []).map(t => `<li>${esc(t)}</li>`).join("");

  const nm = c => (c.msg || c.name).toLowerCase();
  const pkgMsg = (c, p) => `Hola Erika, estoy interesada en el ${p.name} de fotografía de ${nm(c)}. Me gustaría recibir más información y consultar disponibilidad.`;
  const catMsg = c => `Hola Erika, me gustaría recibir información sobre las sesiones de ${nm(c)}. ¿Podemos conversar sobre opciones y disponibilidad?`;

  function renderTabs() {
    tabs.innerHTML = "";
    SITE.categories.forEach(c => {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = c.name;
      b.setAttribute("role", "tab"); b.setAttribute("aria-selected", c.id === activeId);
      b.addEventListener("click", () => select(c.id));
      tabs.appendChild(b);
    });
  }

  function renderPanel() {
    const c = SITE.categories.find(x => x.id === activeId) || SITE.categories[0];
    if (!c) { panel.innerHTML = ""; return; }
    const pk = (c.packages || []).filter(p => p.active !== false);
    const coverPhoto = c.packageCover || c.photos[0];
    const cover = coverPhoto.src || photoSrc(coverPhoto, c.ratio, c.tones, 5);
    const wa = `<a class="btn-solid" href="${waUrl(catMsg(c))}" target="_blank" rel="noopener">Consultar por WhatsApp</a>`;
    const cards = pk.map(p => `
      <article class="pk-card">
        <h4>${esc(p.name)}</h4>
        <p class="pk-price"><small>Inversión</small>${p.price != null && p.price !== "" ? money(p.price) : ""}</p>
        <ul class="pk-list">${li([p.photosText, p.wardrobesText, p.peopleText].filter(Boolean))}${li(p.features)}</ul>
        ${(p.extras?.length || p.conditions?.length) ? `<ul class="pk-small">${li(p.extras)}${li(p.conditions)}</ul>` : ""}
        <a class="btn-solid" href="${waUrl(pkgMsg(c, p))}" target="_blank" rel="noopener">Consultar este paquete</a>
      </article>`).join("");
    const notes = (c.extras?.length || c.conditions?.length) ? `
      <div class="pk-notes">
        ${c.extras?.length ? `<div><h4>Extras</h4><ul>${li(c.extras)}</ul></div>` : ""}
        ${c.conditions?.length ? `<div><h4>Condiciones</h4><ul>${li(c.conditions)}</ul></div>` : ""}
      </div>` : "";
    panel.innerHTML = `
      <div class="pk-head">
        <div class="pk-photo"><img src="${cover}" alt="${esc(coverPhoto.label || c.photos[0].label)}: ${esc(c.name)}" loading="lazy" decoding="async"></div>
        <div class="pk-intro">
          <p class="eyebrow">${esc(c.name)}</p>
          <h3>${esc(c.collection || c.name)}</h3>
          <p>${esc(c.desc)}</p>
          <div class="pk-actions">${pk.length ? "" : wa}<button type="button" class="btn-line" data-gal>Ver galería</button></div>
        </div>
      </div>
      ${pk.length ? `<div class="pk-cards">${cards}</div>` : `
      <div class="pk-reserved">
        <h4>Una sesión pensada para ti</h4>
        <p>Cada historia es distinta. Escríbeme y te comparto las opciones, los detalles y la disponibilidad para esta sesión.</p>
      </div>`}
      ${notes}`;
    panel.querySelector("[data-gal]").addEventListener("click", () => gGoto(c.id));
    panel.classList.remove("fade"); void panel.offsetWidth; panel.classList.add("fade");
  }

  function select(id) { activeId = id; renderTabs(); renderPanel(); }
  window.showPackages = id => { select(id); $("#paquetes").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); };

  function setCtas() {
    const u = waUrl("Hola Erika, me gustaría recibir información sobre una sesión fotográfica.");
    if ($("#heroWa")) $("#heroWa").href = u;
  }

  $("#cvPk").addEventListener("click", () => { const id = current.id; closeCat(); setTimeout(() => showPackages(id), 350); });

  renderTabs(); renderPanel(); setCtas();
})();
