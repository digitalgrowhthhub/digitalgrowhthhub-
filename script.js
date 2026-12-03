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
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
