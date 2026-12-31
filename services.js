(() => {
  const data = window.PLACID_SERVICES || [];
  const cardsEl = document.getElementById("ps-cards");
  const dialog = document.getElementById("ps-dialog");
  if (!data.length || !cardsEl || !dialog) return;

  const state = {
    lang: document.body.dataset.lang === "en" ? "en" : "de"
  };

  const perspective = () => document.body.dataset.perspective === "systems" ? "systems" : "human";

  let currentPillar = null;
  let currentOfferingId = null;
  let lastFocused = null;

  const cardArrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function currentOffering() {
    return currentPillar.offerings.find((offering) => offering.id === currentOfferingId) || currentPillar.offerings[0];
  }

  function updateCards() {
    document.querySelectorAll(".ps-card[data-pillar]").forEach((card) => {
      const pillar = data.find((item) => item.id === card.dataset.pillar);
      if (!pillar) return;
      const kicker = card.querySelector(".ps-card-kicker");
      const title = card.querySelector("h3");
      const sub = card.querySelector(".ps-card-sub");
      const price = card.querySelector(".ps-card-price");
      if (kicker) kicker.textContent = pillar.category[state.lang];
      if (title) title.textContent = pillar.name[state.lang];
      if (sub) sub.textContent = pillar.card[state.lang][perspective()];
      if (price) price.innerHTML = `${pillar.price} <span>${pillar.billing[state.lang]}</span>`;
      card.setAttribute("aria-label", `${pillar.category[state.lang]} — ${pillar.name[state.lang]} — Details`);
    });
  }

  function renderDialog() {
    if (!currentPillar) return;

    const pillar = currentPillar;
    const offering = currentOffering();
    const isDe = state.lang === "de";

    document.getElementById("ps-dialog-kicker").textContent = `${pillar.index} / ${pillar.name[state.lang]}`;
    document.getElementById("ps-dialog-title").textContent = offering.name[state.lang];
    document.getElementById("ps-price").innerHTML = `${offering.price} <span>${offering.billing[state.lang]}</span>`;

    const quickCopy = document.getElementById("ps-quick-copy");
    if (quickCopy) quickCopy.textContent = offering.copy[state.lang][perspective()];

    document.getElementById("ps-quick").innerHTML = `
      <div class="ps-quick-col">
        <h3>${isDe ? "Was Sie bekommen" : "What you get"}</h3>
        <ul>${offering.includes[state.lang].slice(0, 3).map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>
      <div class="ps-quick-col">
        <h3>${isDe ? "Wofür es gedacht ist" : "Who it is for"}</h3>
        <p>${window.PLACID_WHO[offering.id][state.lang]}</p>
      </div>
      <div class="ps-quick-col ps-quick-limits">
        <h3>${isDe ? "Wichtigste Grenzen" : "Main limits"}</h3>
        <ul>${offering.limits[state.lang].slice(0, 4).map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>`;

    const specs = document.getElementById("ps-specs");
    const page = pillar.id === "managed" ? "managed-it" : pillar.id;
    specs.href = `services/${page}.html`;
    specs.innerHTML = `${isDe ? "Volle Spezifikationen" : "Full specifications"} →`;

    const switchEl = document.getElementById("ps-offer-switch");
    if (pillar.offerings.length > 1) {
      switchEl.hidden = false;
      switchEl.innerHTML = pillar.offerings.map((offering) => `
        <button type="button" data-offering="${offering.id}" class="${offering.id === currentOfferingId ? "active" : ""}">
          ${offering.name[state.lang]} <span>${offering.price} ${offering.billing[state.lang]}</span>
        </button>`).join("");
    } else {
      switchEl.hidden = true;
      switchEl.innerHTML = "";
    }

    document.querySelectorAll("[data-ps-perspective]").forEach((button) => {
      const active = button.dataset.psPerspective === perspective();
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    const back = document.querySelector(".ps-back");
    if (back) back.setAttribute("aria-label", isDe ? "Zurück zu den Leistungen" : "Back to services");

    document.querySelectorAll("[data-ps-lang]").forEach((button) => {
      const active = button.dataset.psLang === state.lang;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function lowestOffering(pillar) {
    const price = (offering) => parseInt(offering.price.replace(/[^\d]/g, ""), 10) || Infinity;
    return pillar.offerings.slice().sort((a, b) => price(a) - price(b))[0];
  }

  function openPillar(id, trigger) {
    currentPillar = data.find((pillar) => pillar.id === id) || null;
    if (!currentPillar) return;
    currentOfferingId = lowestOffering(currentPillar).id;
    lastFocused = trigger || document.activeElement;
    renderDialog();
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  function closeDialog() {
    if (dialog.open) dialog.close();
  }

  cardsEl.addEventListener("click", (event) => {
    const card = event.target.closest(".ps-card");
    if (card) openPillar(card.dataset.pillar, card);
  });

  cardsEl.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const card = event.target.closest(".ps-card");
    if (!card) return;
    event.preventDefault();
    openPillar(card.dataset.pillar, card);
  });

  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const outside = event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom;
    if (outside) closeDialog();
  });

  dialog.addEventListener("close", () => {
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  });

  dialog.addEventListener("click", (event) => {
    if (event.target.closest("[data-offering]")) {
      currentOfferingId = event.target.closest("[data-offering]").dataset.offering;
      renderDialog();
    }
  });

  document.querySelectorAll("[data-ps-lang]").forEach((button) => {
    button.addEventListener("click", () => {
      const lang = button.dataset.psLang;
      document.dispatchEvent(new CustomEvent("placid:set-language", { detail: { language: lang } }));
    });
  });

  document.querySelectorAll("[data-ps-perspective]").forEach((button) => {
    button.addEventListener("click", () => {
      document.dispatchEvent(new CustomEvent("placid:set-perspective", {
        detail: { perspective: button.dataset.psPerspective }
      }));
    });
  });

  document.addEventListener("placid:perspective", () => {
    const activePerspective = perspective();
    document.querySelectorAll("[data-ps-perspective]").forEach((item) => {
      const active = item.dataset.psPerspective === activePerspective;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    updateCards();
    if (dialog.open) renderDialog();
  });

  document.querySelectorAll("[data-ps-close]").forEach((button) => {
    button.addEventListener("click", closeDialog);
  });

  document.addEventListener("placid:language", (event) => {
    state.lang = event.detail.language === "en" ? "en" : "de";
    updateCards();
    if (dialog.open) renderDialog();
  });

  updateCards();
})();