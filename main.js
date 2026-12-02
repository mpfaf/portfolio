// Projektkarten aus projects.js rendern und filtern.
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
          : `<div class="card__shot card__shot--empty"><span class="card__plate">${esc(p.shop)}</span>${
              p.status ? `<span class="card__status">${esc(p.status)}</span>` : ""
            }</div>`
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

  // Foto ausblenden, falls es (noch) fehlt
  document.querySelectorAll("img[data-optional]").forEach((img) => {
    const hide = () => img.closest("[data-photo]")?.setAttribute("data-missing", "");
    if (img.complete && img.naturalWidth === 0) hide();
    img.addEventListener("error", hide);
  });
})();
