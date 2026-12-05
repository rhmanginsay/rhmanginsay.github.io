// Use ISO dates (YYYY-MM-DD). Undated items appear after dated entries.
const media = [
  {
    date: "",
    title: "Tokai Jiu-Jitsu Academy",
    description: "Team photo",
    thumbnail: "portfolio/gallery/tokai-team.webp",
    href: "portfolio/gallery/tokai-team.webp",
    alt: "Tokai Jiu-Jitsu Academy teammates posing for a group photo",
  },
];

media.sort((first, second) => second.date.localeCompare(first.date));

for (const grid of document.querySelectorAll("[data-gallery-limit]")) {
  const limit = Number(grid.dataset.galleryLimit) || media.length;
  for (const item of media.slice(0, limit)) {
    const card = document.createElement("figure");
    card.className = "gallery-card";

    const link = document.createElement("a");
    link.href = item.href;
    link.setAttribute("aria-label", `Open ${item.title} · ${item.description}`);

    const image = document.createElement("img");
    image.src = item.thumbnail;
    image.alt = item.alt;
    image.loading = "lazy";
    image.decoding = "async";
    link.append(image);

    const caption = document.createElement("figcaption");
    const title = document.createElement("strong");
    title.textContent = item.title;
    const description = document.createElement("span");
    description.textContent = item.description;
    caption.append(title, description);
    card.append(link, caption);
    grid.append(card);
  }
}
