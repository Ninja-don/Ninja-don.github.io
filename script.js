async function dataFromJson() {
  const response = await fetch("./questionPapers.json");

  if (!response.ok) {
    throw new Error(`Could not load questionPapers.json: ${response.status}`);
  }

  const questionPapers = await response.json();

  let activeSemester = "All";
  let searchQuery = "";

  const filterButtonsContainer = document.getElementById("filterButtons");
  const galleryContainer = document.getElementById("galleryContainer");
  const searchInput = document.getElementById("searchInput");

  if (!filterButtonsContainer || !galleryContainer || !searchInput) {
    throw new Error("Could not find #filterButtons, #galleryContainer, or #searchInput in the HTML.");
  }

  function renderFilters() {
    const semesters = ["All", ...Object.keys(questionPapers)];
    filterButtonsContainer.replaceChildren();

    semesters.forEach(sem => {
      const btn = document.createElement("button");
      btn.className = `filter-btn ${sem === activeSemester ? "active" : ""}`;
      btn.textContent = sem;

      btn.addEventListener("click", () => {
        activeSemester = sem;
        renderFilters();
        renderGallery();
      });

      filterButtonsContainer.appendChild(btn);
    });
  }

  function renderGallery() {
    galleryContainer.replaceChildren();
    let totalShown = 0;

    Object.entries(questionPapers).forEach(([semester, files]) => {
      if (activeSemester !== "All" && activeSemester !== semester) return;

      const filteredFiles = files.filter(file =>
        file.toLowerCase().includes(searchQuery.toLowerCase())
      );

      if (filteredFiles.length === 0) return;
      totalShown += filteredFiles.length;

      const section = document.createElement("section");
      section.className = "semester-section";

      const title = document.createElement("h2");
      title.className = "semester-title";

      const semesterName = document.createElement("span");
      semesterName.textContent = semester;

      const count = document.createElement("span");
      count.className = "paper-count";
      count.textContent =
        `${filteredFiles.length} ${filteredFiles.length === 1 ? "Paper" : "Papers"}`;

      title.append(semesterName, count);
      section.appendChild(title);

      const grid = document.createElement("div");
      grid.className = "paper-grid";

      filteredFiles.forEach(filename => {
        const filePath =
          `${encodeURIComponent(semester)}/${encodeURIComponent(filename)}`;

        const card = document.createElement("article");
        card.className = "paper-card";

        const header = document.createElement("div");
        header.className = "card-header";

        const badge = document.createElement("span");
        badge.className = "pdf-badge";
        badge.textContent = "PDF";

        const name = document.createElement("h3");
        name.className = "card-title";
        name.textContent = filename.replace(/\.pdf$/i, "");

        header.append(badge, name);

        const actions = document.createElement("div");
        actions.className = "card-actions";

        const view = document.createElement("a");
        view.href = filePath;
        view.target = "_blank";
        view.rel = "noopener";
        view.className = "btn btn-view";
        view.textContent = "View";

        const download = document.createElement("a");
        download.href = filePath;
        download.download = filename;
        download.className = "btn btn-download";
        download.textContent = "Download";

        actions.append(view, download);
        card.append(header, actions);
        grid.appendChild(card);
      });

      section.appendChild(grid);
      galleryContainer.appendChild(section);
    });

    if (totalShown === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = `No question papers found matching "${searchQuery}".`;
      galleryContainer.appendChild(empty);
    }
  }

  searchInput.addEventListener("input", event => {
    searchQuery = event.target.value.trim();
    renderGallery();
  });

  renderFilters();
  renderGallery();
}

dataFromJson().catch(error => {
  console.error(error);
});
