const filterGroup = document.querySelector(".filters");
const filterButtons = Array.from(filterGroup.querySelectorAll("button"));
const projects = Array.from(document.querySelectorAll(".research-card"));
const filterStatus = document.querySelector("#filter-status");

filterGroup.hidden = false;
filterStatus.textContent = `Showing all ${projects.length} research items`;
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
  filterStatus.textContent = `Showing ${visibleCount} of ${projects.length} research items`;
});

if (document.querySelector(".paper-list")) {
  function openLinkedPaper() {
    const paper = document.getElementById(location.hash.slice(1));
    if (!paper?.matches(".paper-list article")) return;
    if (paper.hidden) filterGroup.querySelector('[data-filter="all"]').click();
    paper.querySelector("details").open = true;
    paper.scrollIntoView({ behavior: "instant" });
  }
  openLinkedPaper();
  window.addEventListener("hashchange", openLinkedPaper);
}
