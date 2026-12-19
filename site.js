// Keep the full navigation usable if scripts are unavailable.
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
const sectionNav = document.querySelector(".sidebar nav");
const narrow = window.matchMedia("(max-width: 850px)");

if (sectionNav) {
  const shortcuts = document.createElement("div");
  shortcuts.className = "shortcuts";
  shortcuts.append(sectionNav.querySelector("p").cloneNode(true));
  for (const link of sectionNav.querySelectorAll("a:not([hidden])")) {
    if (!["#contact", "#athletics", "#gallery"].includes(link.hash)) {
      shortcuts.append(link.cloneNode(true));
    }
  }
  mainNav.append(shortcuts);
}

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.hidden = false;
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!open));
});
mainNav.addEventListener("click", event => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuToggle.focus({ preventScroll: true });
  }
});
function dismissOutside(event) {
  if (!mainNav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
}
document.addEventListener("click", dismissOutside);
document.addEventListener("focusin", dismissOutside);
narrow.addEventListener("change", closeMenu);
window.addEventListener("pageshow", closeMenu);

// Use the last section above the reading line, including short sections at the bottom.
if (sectionNav) {
  const entries = Array.from(sectionNav.querySelectorAll("a"), link => ({
    link, section: document.getElementById(link.hash.slice(1))
  }));
  let pending = false;
  function highlight() {
    pending = false;
    const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    let current;
    for (const { link, section } of entries) {
      if (!section || section.hidden) continue;
      if (bottom || section.getBoundingClientRect().top <= Math.max(110, innerHeight * .22)) current = link;
    }
    for (const { link } of entries) {
      if (link === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
  function queueHighlight() {
    if (!pending && !narrow.matches) {
      pending = true;
      requestAnimationFrame(highlight);
    }
  }
  window.addEventListener("scroll", queueHighlight, { passive: true });
  window.addEventListener("resize", queueHighlight);
  if ("ResizeObserver" in window) new ResizeObserver(queueHighlight).observe(document.body);
  queueHighlight();
}

for (const button of document.querySelectorAll("[data-print]")) {
  button.hidden = false;
  button.addEventListener("click", () => window.print());
}

// Expand only visible items so a filtered bibliography prints the selected topic.
let previouslyClosed = [];
window.addEventListener("beforeprint", () => {
  for (const item of document.querySelectorAll("details:not([open])")) {
    if (item.closest("[hidden]")) continue;
    previouslyClosed.push(item);
    item.open = true;
  }
});
window.addEventListener("afterprint", () => {
  for (const item of previouslyClosed) item.open = false;
  previouslyClosed = [];
});
