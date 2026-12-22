(function () {
  const RA_INFO = {
    RA1: { titulo: "Caracteriza la programación orientada a objetos organizándolos y relacionándolos con el código para manejarlos.", unidad: "UD1 · Fundamentos de la Programación Orientada a Objetos en Python", peso: "20 %", href: "resultados-aprendizaje/ra1/" },
    RA2: { titulo: "Aplica la programación orientada a objetos para generar código eficiente y correctamente estructurado.", unidad: "UD2 · Herencia, polimorfismo, encapsulación, módulos y paquetes", peso: "20 %", href: "resultados-aprendizaje/ra2/" },
    RA3: { titulo: "Gestiona y maneja la creación de ficheros usando código Python.", unidad: "UD3 · Gestión de ficheros, objeto File, JSON y serialización de objetos", peso: "20 %", href: "resultados-aprendizaje/ra3/" },
    RA4: { titulo: "Conecta y gestiona bases de datos partiendo de entradas de datos desde aplicaciones Web.", unidad: "UD4 · Bases de datos, aplicaciones web en Python y seguridad web", peso: "20 %", href: "resultados-aprendizaje/ra4/" },
    RA5: { titulo: "Escribe programas en Python dando respuesta a problemas reales en diferentes campos de aplicación y teniendo en cuenta el contexto de uso.", unidad: "UD5 · Ingeniería de proyecto completo en Python: análisis, depuración, pruebas y documentación", peso: "20 %", href: "resultados-aprendizaje/ra5/" },
  };
  function formatPct(value) { return value.toFixed(2).replace(".", ",") + " %"; }
  function initWidget(widget) {
    if (widget.dataset.ceBound === "1") return;
    widget.dataset.ceBound = "1";
    const pills = Array.from(widget.querySelectorAll(".ce-pill"));
    const searchInput = widget.querySelector(".ce-search-input");
    const rows = Array.from(widget.querySelectorAll("tbody tr[data-ra]"));
    const emptyRow = widget.querySelector(".ce-empty-row");
    const banner = widget.querySelector(".ce-ra-banner");
    const countEl = widget.querySelector("[data-ce-count]");
    const raSumEl = widget.querySelector("[data-ce-ra-sum]");
    const globalSumEl = widget.querySelector("[data-ce-global-sum]");
    const footRaEl = widget.querySelector("[data-ce-foot-ra]");
    const footGlobalEl = widget.querySelector("[data-ce-foot-global]");
    let activeRa = "ALL";
    function applyFilter() {
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      let visible = 0, raSum = 0, globalSum = 0;
      rows.forEach((row) => {
        const matchRa = activeRa === "ALL" || row.dataset.ra === activeRa;
        const matchText = !query || row.textContent.toLowerCase().includes(query);
        const show = matchRa && matchText;
        row.hidden = !show;
        if (show) { visible += 1; raSum += parseFloat(row.dataset.pesoRa || "0"); globalSum += parseFloat(row.dataset.pesoGlobal || "0"); }
      });
      if (emptyRow) emptyRow.hidden = visible > 0;
      if (countEl) countEl.textContent = String(visible);
      const raText = activeRa !== "ALL" ? formatPct(raSum) : "—";
      const globalText = formatPct(globalSum);
      if (raSumEl) raSumEl.textContent = raText;
      if (globalSumEl) globalSumEl.textContent = globalText;
      if (footRaEl) footRaEl.textContent = raText;
      if (footGlobalEl) footGlobalEl.textContent = globalText;
      if (banner) {
        if (activeRa !== "ALL" && RA_INFO[activeRa]) {
          const info = RA_INFO[activeRa];
          banner.hidden = false;
          banner.innerHTML = `<strong>${activeRa} (${info.peso})</strong> — ${info.unidad}: ${info.titulo} <a href="${info.href}">Ver ficha y rúbrica &rarr;</a>`;
        } else { banner.hidden = true; banner.innerHTML = ""; }
      }
    }
    pills.forEach((pill) => pill.addEventListener("click", () => {
      activeRa = pill.dataset.ra || "ALL";
      pills.forEach((p) => { const active = p === pill; p.classList.toggle("is-active", active); p.setAttribute("aria-pressed", active ? "true" : "false"); });
      applyFilter();
    }));
    if (searchInput) searchInput.addEventListener("input", applyFilter);
    applyFilter();
  }
  function boot() { document.querySelectorAll("[data-ce-filter-widget]").forEach(initWidget); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
