const CONFIG = {
  brand: "YOUR BRAND",
  email: "hello@example.com",
  linkedin: "https://www.linkedin.com/",
  defaultLanguage: "de"
};

const langSwitch = document.getElementById("langSwitch");
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".desktop-nav");
let currentLanguage = CONFIG.defaultLanguage;

document.querySelectorAll("[data-brand]").forEach(el => el.textContent = CONFIG.brand);
document.querySelectorAll("[data-email-link]").forEach(el => el.href = `mailto:${CONFIG.email}`);
document.querySelectorAll("[data-linkedin-link]").forEach(el => el.href = CONFIG.linkedin);
document.getElementById("year").textContent = new Date().getFullYear();

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-de][data-en]").forEach(el => {
    const value = el.dataset[language];
    if (value !== undefined) el.innerHTML = value;
  });
  langSwitch.textContent = language === "de" ? "EN" : "DE";
  langSwitch.setAttribute("aria-label", language === "de" ? "Switch to English" : "Zu Deutsch wechseln");
  document.title = language === "de"
    ? `${CONFIG.brand} | IT, minus the drama.`
    : `${CONFIG.brand} | Infrastructure, minus the drama.`;
}
langSwitch.addEventListener("click", () => setLanguage(currentLanguage === "de" ? "en" : "de"));
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));
setLanguage(currentLanguage);
