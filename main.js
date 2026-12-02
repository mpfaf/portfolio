// Fallbeispiele und Projektliste aus projects.js aufbauen.
(function () {
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const host = (url) => {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return "";
    }
  };

  // Fallbeispiele
  const cases = document.getElementById("cases");
  if (cases) {
    cases.innerHTML = (window.FEATURED || [])
      .map(
        (p) => `
      <article class="card">
        <a class="card__shot" href="${esc(p.url)}" target="_blank" rel="noopener">
          <img src="${esc(p.img)}" alt="Screenshot: ${esc(p.shop)}" loading="lazy" width="1200" height="750">
          <span class="visually-hidden">${esc(p.shop)} ansehen (öffnet neues Fenster)</span>
        </a>
        <div class="card__body">
          <p class="card__meta"><span class="card__shop">${esc(p.shop)}</span> · ${esc(p.kind)}</p>
          <h3>${esc(p.title)}</h3>
          <details class="card__more">
            <summary>So lief das Projekt</summary>
            <dl class="steps">
              <div><dt>Ausgangslage</dt><dd>${esc(p.situation)}</dd></div>
              <div><dt>Umsetzung</dt><dd>${esc(p.work)}</dd></div>
              <div><dt>Ergebnis</dt><dd>${esc(p.result)}</dd></div>
            </dl>
          </details>
          ${p.url ? `<a class="more" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(host(p.url))} <span aria-hidden="true">↗</span></a>` : ""}
        </div>
      </article>`
      )
      .join("");
  }

  // Kompakte Liste
  const list = document.getElementById("list");
  if (list) {
    list.innerHTML = (window.PROJECTS || [])
      .map(
        (p) => `
      <li class="row">
        <div class="row__thumb">${
          p.img ? `<img src="${esc(p.img)}" alt="" loading="lazy" width="1200" height="750">` : `<span aria-hidden="true">${esc(p.shop.charAt(0))}</span>`
        }</div>
        <div class="row__main">
          <h3>${esc(p.shop)} <span class="row__kind">${esc(p.kind)}</span></h3>
          <p>${esc(p.text)}</p>
        </div>
        <div class="row__end">${
          p.url
            ? `<a class="more" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(host(p.url))} <span aria-hidden="true">↗</span></a>`
            : `<span class="row__status">${esc(p.status || "")}</span>`
        }</div>
      </li>`
      )
      .join("");
  }

  // Foto ausblenden, falls es fehlt
  document.querySelectorAll("img[data-optional]").forEach((img) => {
    const hide = () => img.closest("[data-photo]")?.setAttribute("data-missing", "");
    if (img.complete && img.naturalWidth === 0) hide();
    img.addEventListener("error", hide);
  });
})();
