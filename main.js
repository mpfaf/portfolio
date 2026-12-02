// Projektkarten aus projects.js rendern, Filter und Packliste befüllen.
(function () {
  const projects = window.PROJECTS || [];
  const TYPES = window.PROJECT_TYPES || {};

  const grid = document.getElementById("grid");
  const filters = document.getElementById("filters");

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Karten
  grid.innerHTML = projects
    .map(
      (p) => `
    <li class="card" data-type="${esc(p.type)}">
      ${
        p.img
          ? `<a class="card__shot" href="${esc(p.url || p.img)}" target="_blank" rel="noopener" aria-label="${esc(p.shop)} ansehen (öffnet neues Fenster)"><img src="${esc(p.img)}" alt="Screenshot: ${esc(p.shop)}" loading="lazy" width="1200" height="750"></a>`
          : ""
      }
      <div class="card__label">
        <span class="card__shop">${esc(p.shop)}</span>
        <span>${esc(TYPES[p.type]?.label || p.type)}</span>
      </div>
      <div class="card__body">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.text)}</p>
        <ul class="tags" aria-label="Technik">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      </div>
    </li>`
    )
    .join("");

  // Filter mit Anzahl
  const counts = projects.reduce((acc, p) => ((acc[p.type] = (acc[p.type] || 0) + 1), acc), {});
  const buttons = [["all", "Alle", projects.length]].concat(
    Object.keys(TYPES)
      .filter((k) => counts[k])
      .map((k) => [k, TYPES[k].plural, counts[k]])
  );
  filters.innerHTML = buttons
    .map(
      ([key, label, n], i) =>
        `<button type="button" data-filter="${key}" aria-pressed="${i === 0}">${esc(label)}<span class="count">${n}</span></button>`
    )
    .join("");

  filters.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const f = btn.dataset.filter;
    filters.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    grid.querySelectorAll(".card").forEach((card) => {
      card.hidden = f !== "all" && card.dataset.type !== f;
    });
  });

  // Packliste: Gesamtzahl pro Art (total), sonst die Anzahl der Karten
  const rows = document.getElementById("slip-rows");
  if (rows) {
    const qty = (k) => TYPES[k].total ?? counts[k] ?? 0;
    rows.innerHTML = Object.keys(TYPES)
      .filter((k) => qty(k))
      .map(
        (k, i) =>
          `<li data-print style="--i:${i}"><span class="slip__qty">${qty(k)}×</span><span>${esc(
            TYPES[k].plural
          )}</span><span class="slip__check" aria-hidden="true">✓</span></li>`
      )
      .join("");
    const sum = document.getElementById("slip-sum");
    if (sum) {
      sum.style.setProperty("--i", Object.keys(TYPES).length);
      const total = sum.querySelector("[data-total]");
      if (!total.textContent.trim()) total.textContent = projects.length;
    }
  }

  // Barcode aus einem Text erzeugen (rein dekorativ)
  const bc = document.getElementById("barcode");
  if (bc) {
    const text = bc.dataset.text || "";
    let html = "";
    for (const ch of text) {
      const code = ch.charCodeAt(0);
      for (let b = 0; b < 4; b++) {
        const w = ((code >> (b * 2)) & 3) + 1;
        html += `<span style="width:${w}px;margin-right:${(((code >> b) & 1) + 1) * 2}px"></span>`;
      }
    }
    bc.innerHTML = html;
  }

  // Foto ausblenden, falls es (noch) fehlt
  document.querySelectorAll("img[data-optional]").forEach((img) => {
    const hide = () => img.closest("[data-photo]")?.setAttribute("data-missing", "");
    if (img.complete && img.naturalWidth === 0) hide();
    img.addEventListener("error", hide);
  });
})();
