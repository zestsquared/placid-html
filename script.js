(() => {
  const body = document.body;
  const modeButtons = [...document.querySelectorAll("[data-mode]")];
  const langButtons = [...document.querySelectorAll("[data-lang-choice]")];
  const setMode = mode => {
    body.dataset.theme = mode === "off" ? "off" : "placid";
    modeButtons.forEach(btn => {
      const active = btn.dataset.mode === mode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    try { localStorage.setItem("placid-mode", mode); } catch (_) {}
  };
  const setLanguage = lang => {
    const language = lang === "en" ? "en" : "de";
    body.dataset.lang = language;
    document.documentElement.lang = language;
    document.querySelectorAll("[data-de][data-en]").forEach(el => {
      const value = el.dataset[language];
      if (value !== undefined) el.innerHTML = value;
    });
    langButtons.forEach(btn => {
      const active = btn.dataset.langChoice === language;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    try { localStorage.setItem("placid-language", language); } catch (_) {}
  };
  modeButtons.forEach(btn => btn.addEventListener("click", () => setMode(btn.dataset.mode)));
  langButtons.forEach(btn => btn.addEventListener("click", () => setLanguage(btn.dataset.langChoice)));
  try {
    setMode(localStorage.getItem("placid-mode") || "on");
    setLanguage(localStorage.getItem("placid-language") || "de");
  } catch (_) {
    setMode("on"); setLanguage("de");
  }
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const menu = document.querySelector(".mobile-menu");
  if (menu) menu.addEventListener("click", () => {
    const nav = document.querySelector(".desktop-nav");
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    if (open) {
      nav.style.display = "flex";
      Object.assign(nav.style, {position:"absolute",top:"72px",left:"0",right:"0",padding:"22px",background:"var(--paper)",flexDirection:"column",borderBottom:"1px solid var(--line)"});
    } else {
      nav.removeAttribute("style");
    }
  });
})();