/* Portafolio por categorías + guía de la cámara. Depende de script.js */
(() => {
  const cards = $("#catCards"), gView = $("#gView"), head = $("#gHead");
  function renderCards() {
    cards.innerHTML = "";
    gCatList().forEach(c => {
      const list = G_PHOTOS.filter(p => p.c === c.id), ph = list[0];
      const b = document.createElement("button");
      b.type = "button"; b.className = "cat-card";
      b.innerHTML = `<img src="${ph.src}" alt="" loading="lazy" decoding="async"><span>${c.name}</span>`;
      b.addEventListener("click", () => { gSet({ cat: c.id, sub: "todos" }, true); showGrid(); scrollTo(0, 0); });
      cards.appendChild(b);
    });
  }
  function showGrid() {
    const c = G_CATS.find(x => x.id === gSt.cat);
    $("#gViewTitle").textContent = c ? c.name : "Portafolio";
    cards.hidden = true; head.hidden = true; gView.hidden = false;
  }
  function showCards() {
    gSet({ cat: "todos", sub: "todos" }, true);
    gView.hidden = true; cards.hidden = false; head.hidden = false;
  }
  $("#gBack").addEventListener("click", () => { showCards(); scrollTo(0, 0); });
  document.querySelectorAll('a[data-route="galeria"]').forEach(a => a.addEventListener("click", showCards));
  const goto0 = window.gGoto;
  window.gGoto = id => { goto0(id); showGrid(); };
  renderCards(); showCards();

  /* Guía de la cámara: se muestra al entrar y se va al primer toque */
  const hint = $("#camHint"), stage = document.querySelector("#camara .cam-stage");
  const hide = () => hint.classList.add("gone");
  stage.addEventListener("pointerdown", hide);
  stage.addEventListener("touchstart", hide, { passive: true });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      document.body.classList.toggle("camera-visible", entry.isIntersecting);
    }).observe(stage);
  }
  document.addEventListener("route", e => { if (e.detail === "personal" || e.detail === "camara") hint.classList.remove("gone"); });

  /* Menú: cerrar al tocar fuera o con Escape */
  document.addEventListener("click", e => { if (document.body.classList.contains("menu-open") && !e.target.closest("#menu,#burger")) toggleMenu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") toggleMenu(false); });
})();
