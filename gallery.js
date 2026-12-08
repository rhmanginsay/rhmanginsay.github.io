// Use ISO dates (YYYY-MM-DD). Undated items appear after dated entries.
const media = [
  {
    date: "",
    category: "sports",
    title: "Tokai Jiu-Jitsu Academy",
    description: "Team photo",
    thumbnail: "portfolio/gallery/tokai-team.webp",
    alt: "Tokai Jiu-Jitsu Academy teammates posing for a group photo",
  },
];

media.sort((first, second) => second.date.localeCompare(first.date));

let photoViewer;

function viewPhoto(item) {
  if (!photoViewer) {
    photoViewer = document.createElement("dialog");
    photoViewer.className = "photo-viewer";
    photoViewer.dataset.photoSurface = "";
    photoViewer.dataset.webOnly = "";
    photoViewer.setAttribute("aria-labelledby", "photo-viewer-title");
    photoViewer.innerHTML = `
      <div class="photo-viewer-header">
        <h2 id="photo-viewer-title"></h2>
        <form method="dialog"><button class="button" autofocus>Close</button></form>
      </div>
      <img class="view-only-photo" draggable="false" alt="">`;
    document.body.append(photoViewer);
  }

  photoViewer.querySelector("h2").textContent = item.title;
  const image = photoViewer.querySelector("img");
  image.alt = item.alt;
  image.src = item.thumbnail;
  photoViewer.showModal();
}

document.addEventListener("contextmenu", (event) => {
  if (event.target.closest("[data-photo-surface]")) event.preventDefault();
});

for (const grid of document.querySelectorAll("[data-gallery-limit]")) {
  const category = grid.dataset.galleryCategory;
  const items = category
    ? media.filter((item) => (item.category ?? "general") === category)
    : media;
  const section = grid.closest("[data-gallery-section]");
  if (section) section.hidden = items.length === 0;
  const limit = Number(grid.dataset.galleryLimit) || items.length;
  for (const item of items.slice(0, limit)) {
    const card = document.createElement("figure");
    card.className = "gallery-card";

    const opener = document.createElement(item.href ? "a" : "button");
    if (item.href) {
      opener.href = item.href;
    } else {
      opener.type = "button";
      opener.className = "gallery-photo-button";
      opener.dataset.photoSurface = "";
      opener.setAttribute("aria-haspopup", "dialog");
      opener.addEventListener("click", () => viewPhoto(item));
    }
    opener.setAttribute("aria-label", `Open ${item.title} · ${item.description}`);

    const image = document.createElement("img");
    image.src = item.thumbnail;
    image.alt = item.alt;
    image.loading = "lazy";
    image.decoding = "async";
    if (!item.href) {
      image.className = "view-only-photo";
      image.draggable = false;
    }
    opener.append(image);

    const caption = document.createElement("figcaption");
    const title = document.createElement("strong");
    title.textContent = item.title;
    const description = document.createElement("span");
    description.textContent = item.description;
    caption.append(title, description);
    card.append(opener, caption);
    grid.append(card);
  }
}
