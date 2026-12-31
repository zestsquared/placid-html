(() => {
  const body = document.body;
  const perspectiveButtons = [...document.querySelectorAll("[data-perspective-choice]")];
  const langButtons = [...document.querySelectorAll("[data-lang-choice]")];

  const renderCopy = () => {
    const language = body.dataset.lang || "de";
    const perspective = body.dataset.perspective || "human";
    const changed = [];
    document.querySelectorAll("[data-de][data-en], [data-systems-de][data-systems-en]").forEach(el => {
      const beforeText = el.textContent;
      const systemsValue = el.getAttribute(`data-systems-${language}`);
      const value = perspective === "systems" && systemsValue !== null
        ? systemsValue
        : el.getAttribute(`data-${language}`);
      if (value === null) return;

      if (/<\/?[a-z][\s\S]*>/i.test(value)) {
        el.innerHTML = value;
      } else {
        const arrow = [...el.children].find(child => child.tagName === "SPAN" && child.textContent.trim() === "↗");
        if (arrow) {
          const textNode = [...el.childNodes].find(node => node.nodeType === Node.TEXT_NODE);
          if (textNode) textNode.nodeValue = `${value} `;
          else el.insertBefore(document.createTextNode(`${value} `), arrow);
        } else {
          el.textContent = value;
        }
      }
      if (el.textContent !== beforeText) changed.push(el);
    });
    document.querySelectorAll("[data-placeholder-de],[data-placeholder-en]").forEach(el => {
      const systemsPlaceholder = el.getAttribute(`data-systems-placeholder-${language}`);
      const value = perspective === "systems" && systemsPlaceholder !== null
        ? systemsPlaceholder
        : el.getAttribute(`data-placeholder-${language}`);
      if (value !== null) el.placeholder = value;
    });
    document.querySelectorAll("[data-aria-label-de]").forEach(el => {
      const systemsLabel = el.getAttribute(`data-aria-label-systems-${language}`);
      const value = perspective === "systems" && systemsLabel !== null
        ? systemsLabel
        : el.getAttribute(`data-aria-label-${language}`);
      if (value !== null) el.setAttribute("aria-label", value);
    });
    document.querySelectorAll("[data-perspective-block]").forEach(block => {
      block.hidden = block.dataset.perspectiveBlock !== perspective;
    });
    return changed;
  };

  const aboutPhoto = document.querySelector(".about-photo");
  const aboutImages = [
    "https://images.unsplash.com/photo-1757921103458-de3a9bb5458c?auto=format&fit=crop&w=1800&q=85",
    "https://images.unsplash.com/photo-1784407089139-0ea7d4c10c0d?auto=format&fit=crop&w=2200&q=85",
    "https://images.unsplash.com/photo-1759661030081-285e363a9135?auto=format&fit=crop&w=2000&q=85"
  ];
  let aboutIndex = 0;
  let aboutTimer = null;

  const stopAboutSlideshow = () => {
    if (aboutTimer) { clearInterval(aboutTimer); aboutTimer = null; }
  };

  const startAboutSlideshow = () => {
    stopAboutSlideshow();
    if (!aboutPhoto || body.dataset.perspective !== "systems") return;
    aboutTimer = setInterval(() => {
      aboutPhoto.style.opacity = "0";
      setTimeout(() => {
        aboutIndex = (aboutIndex + 1) % aboutImages.length;
        aboutPhoto.style.backgroundImage = `url("${aboutImages[aboutIndex]}")`;
        aboutPhoto.style.opacity = "1";
      }, 350);
    }, 10000);
  };

  const setPerspective = (perspective, animate = false) => {
    const previous = body.dataset.perspective || "human";
    const next = perspective === "systems" ? "systems" : "human";
    body.dataset.perspective = next;
    stopAboutSlideshow();
    if (aboutPhoto) { aboutPhoto.style.backgroundImage = ""; aboutPhoto.style.opacity = ""; }
    perspectiveButtons.forEach(btn => {
      const active = btn.dataset.perspectiveChoice === next;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    const changed = renderCopy();
    if (animate && previous !== next) {
      changed.forEach(el => {
        el.classList.remove("is-copy-changed");
        void el.offsetWidth;
        el.classList.add("is-copy-changed");
      });
    }
    document.dispatchEvent(new CustomEvent("placid:perspective", { detail: { perspective: next } }));
    try { localStorage.setItem("placid-perspective", next); } catch (_) {}
  };

  const setLanguage = lang => {
    const language = lang === "en" ? "en" : "de";
    body.dataset.lang = language;
    document.documentElement.lang = language;
    langButtons.forEach(btn => {
      const active = btn.dataset.langChoice === language;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    renderCopy();
    document.dispatchEvent(new CustomEvent("placid:language", { detail: { language } }));
    try { localStorage.setItem("placid-language", language); } catch (_) {}
  };

  document.addEventListener("placid:set-language", (event) => setLanguage(event.detail.language));
  document.addEventListener("placid:set-perspective", (event) => setPerspective(event.detail.perspective, true));

  perspectiveButtons.forEach(btn => btn.addEventListener("click", () => setPerspective(btn.dataset.perspectiveChoice, true)));
  langButtons.forEach(btn => btn.addEventListener("click", () => setLanguage(btn.dataset.langChoice)));
  let savedPerspective = "human";
  let savedLanguage = "de";
  try {
    savedPerspective = localStorage.getItem("placid-perspective") || "human";
    if (savedPerspective === "technology") savedPerspective = "systems";
    savedLanguage = localStorage.getItem("placid-language") || "de";
  } catch (_) {}
  setLanguage(savedLanguage);
  setPerspective(savedPerspective, false);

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