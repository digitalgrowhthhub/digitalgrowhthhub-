document.addEventListener("DOMContentLoaded", () => {
  const menu = document.querySelector(".menu");
  const links = document.querySelector(".navlinks");
  if (menu && links) {
    menu.addEventListener("click", () => {
      const isOpen = links.classList.toggle("show");
      menu.setAttribute("aria-expanded", String(isOpen));
    });
    links.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        links.classList.remove("show");
        menu.setAttribute("aria-expanded", "false");
      });
    });
  }

  const loginModal = document.getElementById("dghLoginModal");
  const openLogin = () => {
    if (!loginModal) return;
    loginModal.classList.add("is-open");
    loginModal.setAttribute("aria-hidden", "false");
  };
  const closeLogin = () => {
    if (!loginModal) return;
    loginModal.classList.remove("is-open");
    loginModal.setAttribute("aria-hidden", "true");
  };
  document.querySelectorAll("[data-dgh-login-open]").forEach((button) => button.addEventListener("click", openLogin));
  document.querySelectorAll("[data-dgh-login-close]").forEach((button) => button.addEventListener("click", closeLogin));
  if (window.location.hash === "#student-login") openLogin();

  const languageButtons = document.querySelectorAll("[data-language]");
  if (languageButtons.length) {
    const setLanguage = (language) => {
      document.querySelectorAll(".lang-hi").forEach((node) => { node.hidden = language !== "hi"; });
      document.querySelectorAll(".lang-en").forEach((node) => { node.hidden = language !== "en"; });
      languageButtons.forEach((button) => {
        const active = button.dataset.language === language;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      document.documentElement.lang = language;
    };
    languageButtons.forEach((button) => button.addEventListener("click", () => setLanguage(button.dataset.language)));
    setLanguage("hi");
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
