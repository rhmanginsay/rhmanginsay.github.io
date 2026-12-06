const filterGroup = document.querySelector(".filters");
const filterButtons = Array.from(filterGroup.querySelectorAll("button"));
const projects = Array.from(document.querySelectorAll(".research-card"));
const filterStatus = document.querySelector("#filter-status");

filterGroup.hidden = false;
filterGroup.addEventListener("click", (event) => {
  const selected = event.target.closest("button[data-filter]");
  if (!selected) return;

  const topic = selected.dataset.filter;
  for (const button of filterButtons) {
    button.setAttribute("aria-pressed", String(button === selected));
  }
  let visibleCount = 0;
  for (const project of projects) {
    const matches = topic === "all" || project.dataset.topic.split(" ").includes(topic);
    project.hidden = !matches;
    visibleCount += Number(matches);
  }
  filterStatus.textContent = `${visibleCount} research ${visibleCount === 1 ? "item" : "items"} shown.`;
});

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
