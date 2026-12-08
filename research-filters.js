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
