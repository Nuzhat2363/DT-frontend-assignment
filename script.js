const sidebar = document.getElementById("sidebar");
const arrowBtn = document.getElementById("arowBtn");

arrowBtn.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");

  arrowBtn.innerText = sidebar.classList.contains("collapsed") ? "→" : "←";
});

const JSON_URL = "data.json";

fetch(JSON_URL)
  .then((response) => response.json())
  .then((data) => {
    const task = data.tasks[0];
    renderTask(task);
  })
  .catch((error) => {
    console.error("Error fetching JSON:", error);
  });

function renderTask(task) {
  // Task title
  const titleEl = document.getElementById("task-title");
  const descEl = document.getElementById("task-desc");

  if (titleEl) titleEl.innerText = task.task_title;
  if (descEl) descEl.innerText = task.task_description;

  // Assets
  const assetsContainer = document.getElementById("assets-container");
  assetsContainer.innerHTML = "";

  task.assets.forEach((asset) => {
    const assetCard = createAssetCard(asset);
    assetsContainer.appendChild(assetCard);
  });
}

function createAssetCard(asset) {
  const card = document.createElement("div");
  card.className = "asset-card";

  const header = document.createElement("div");
  header.className = "asset-header";

  const title = document.createElement("h3");
  title.innerText = asset.asset_title;

  const arrow = document.createElement("span");
  arrow.className = "asset-toggle";
  arrow.innerText = "⌄";

  header.appendChild(title);
  header.appendChild(arrow);

  const description = document.createElement("p");
  description.className = "asset-description";
  description.innerText = asset.asset_description;
  description.style.display = "none";

  card.appendChild(header);
  card.appendChild(description);

  // Video handling
  if (asset.asset_content_type === "video") {
    const iframe = document.createElement("iframe");
    iframe.src = asset.asset_content;
    iframe.width = "100%";
    iframe.height = "200";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;

    card.appendChild(iframe);
  }

  // Expand / collapse description
  header.addEventListener("click", () => {
    const isOpen = description.style.display === "block";
    description.style.display = isOpen ? "none" : "block";
    arrow.innerText = isOpen ? "⌄" : "⌃";
  });

  return card;
}
