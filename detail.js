(() => {
  const id = document.body.dataset.detail;
  const pillar = (window.PLACID_SERVICES || []).find((item) => item.id === id);
  const comparison = document.getElementById("detail-comparison");
  if (!pillar || !comparison) return;

  const state = {
    lang: document.body.dataset.lang === "en" ? "en" : "de",
    perspective: document.body.dataset.perspective === "systems" ? "systems" : "human"
  };

  function column(offering) {
    const isDe = state.lang === "de";
    const who = (window.PLACID_WHO || {})[offering.id];
    return `
      <article class="detail-column">
        <h3>${offering.name[state.lang]}</h3>
        <p class="detail-price">${offering.price} <span>${offering.billing[state.lang]}</span></p>
        <p class="detail-who">${who ? who[state.lang] : ""}</p>
        <p class="detail-summary">${offering.copy[state.lang][state.perspective]}</p>
        <h4>${isDe ? "Was Sie bekommen" : "What you get"}</h4>
        <ul>${offering.includes[state.lang].map((item) => `<li>${item}</li>`).join("")}</ul>
        <h4>${isDe ? "Enthaltene Grenzen" : "Included limits"}</h4>
        <ul>${offering.limits[state.lang].map((item) => `<li>${item}</li>`).join("")}</ul>
        <h4>${state.perspective === "systems"
          ? (isDe ? "Außerhalb des Umfangs" : "Outside the scope")
          : (isDe ? "Was nicht im Paket liegt" : "What's not in the package")}</h4>
        <ul>${offering.excludes[state.lang].map((item) => `<li>${item}</li>`).join("")}</ul>
        <p class="detail-costs">${offering.conditions[state.lang]}</p>
        <a class="detail-cta" href="../index.html#contact">${isDe ? "Angebot anfragen" : "Request an offer"}</a>
      </article>`;
  }

  function render() {
    const isDe = state.lang === "de";
    document.getElementById("detail-kicker").textContent = `${pillar.index} / ${pillar.category[state.lang]}`;
    document.getElementById("detail-title").textContent = pillar.name[state.lang];
    document.getElementById("detail-lead").textContent = pillar.card[state.lang][state.perspective];

    const columns = pillar.offerings.map(column).join("");
    comparison.innerHTML = pillar.offerings.length > 1
      ? `<div class="detail-grid">${columns}</div>`
      : `<div class="detail-grid detail-grid--single">${columns}</div>`;
  }

  document.addEventListener("placid:language", (event) => {
    state.lang = event.detail.language === "en" ? "en" : "de";
    render();
  });

  document.addEventListener("placid:perspective", () => {
    state.perspective = document.body.dataset.perspective === "systems" ? "systems" : "human";
    render();
  });

  render();
})();