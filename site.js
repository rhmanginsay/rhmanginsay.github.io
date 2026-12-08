const printButton = document.querySelector("[data-print]");
printButton.hidden = false;
printButton.addEventListener("click", () => window.print());

let previouslyClosed = [];
window.addEventListener("beforeprint", () => {
  previouslyClosed = Array.from(document.querySelectorAll("details:not([open])"));
  previouslyClosed.forEach((item) => { item.open = true; });
});
window.addEventListener("afterprint", () => {
  previouslyClosed.forEach((item) => { item.open = false; });
  previouslyClosed = [];
});

if ("IntersectionObserver" in window) {
  const links = Array.from(document.querySelectorAll(".sidebar nav a"));
  const observer = new IntersectionObserver((entries) => {
    const current = entries.find((entry) => entry.isIntersecting);
    if (!current) return;
    for (const link of links) {
      if (link.hash === `#${current.target.id}`) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }, { rootMargin: "-17% 0px -63% 0px" });
  for (const link of links) observer.observe(document.querySelector(link.hash));
}

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
menuToggle.hidden = false;

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
});

mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a") && menuToggle.getAttribute("aria-expanded") === "true") {
    menuToggle.setAttribute("aria-expanded", "false");
    if (getComputedStyle(menuToggle).display !== "none") menuToggle.focus({ preventScroll: true });
  }
});
