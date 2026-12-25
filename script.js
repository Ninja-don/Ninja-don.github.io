// ==========================================
// DATA: Add new semesters or PDFs right here
// ==========================================
const questionPapers = {
    "1st Sem": [
        "Business Quantitative Analysis.pdf",
        "Corporate Law.pdf",
        "Environmental Science.pdf",
        "Financial Accounting.pdf",
        "General English-1.pdf",
        "Kannada-1.pdf",
        "Modern Marketing-2025.pdf",
        "Modern Marketing-2026.pdf"
      ],
      "2nd Sem": [
        "Advanced Financial Accounting.pdf",
        "Business Data Analysis.pdf",
        "Computer Accounting and Tally Prime.pdf",
        "English.pdf",
        "Human Resource Management.pdf",
        "Kannada.pdf",
        "Modern Banking.pdf"
      ],
      "3rd Sem": [
        "Corporate Accounting.pdf",
        "Digital Entrepreneurship.pdf",
        "English.pdf",
        "Financial Literacy for Bharath.pdf",
        "Financial Management.pdf",
        "Fundamentals of Costing.pdf",
        "Indian Constitutional Values-1.pdf",
        "Kannada Bhasha Patya.pdf"
      ],
    "4th Sem": [
        "Advanced Corporate Accounting.pdf",
        "Costing Methods.pdf",
        "Digital Marketing.pdf",
        "General English-4.pdf",
        "Indian Constitutional Values 2.pdf",
        "Kannada-4.pdf",
        "Soft Skills For Business.pdf"
    ],
    "5th Sem": [
        "Accounting for Special Eintities.pdf",
        "Business Regulations.pdf",
        "Cost Management.pdf",
        "Direct Taxation-1.pdf",
        "Goods and Service Tax.pdf",
        "Indian Accounting Standards-1.pdf",
        "TDS and ITR Filing.pdf"
    ],
    // To add 6th Sem later, uncomment below:
    /*
    "6th Sem": [
        "Subject Name.pdf"
    ]
    */
};

// State
let activeSemester = "All";
let searchQuery = "";

// DOM Elements
const filterButtonsContainer = document.getElementById("filterButtons");
const galleryContainer = document.getElementById("galleryContainer");
const searchInput = document.getElementById("searchInput");

// Initialize filter buttons
function renderFilters() {
    const semesters = ["All", ...Object.keys(questionPapers)];
    filterButtonsContainer.innerHTML = "";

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

// Render the question paper cards
function renderGallery() {
    galleryContainer.innerHTML = "";
    let totalShown = 0;

    Object.entries(questionPapers).forEach(([semester, files]) => {
        // Filter by selected semester button
        if (activeSemester !== "All" && activeSemester !== semester) return;

        // Filter by search input
        const filteredFiles = files.filter(file =>
            file.toLowerCase().includes(searchQuery.toLowerCase())
        );

        if (filteredFiles.length === 0) return;

        totalShown += filteredFiles.length;

        // Create semester section
        const section = document.createElement("section");
        section.className = "semester-section";

        const title = document.createElement("h2");
        title.className = "semester-title";
        title.innerHTML = `
            <span>${semester}</span>
            <span class="paper-count">${filteredFiles.length} ${filteredFiles.length === 1 ? "Paper" : "Papers"}</span>
        `;
        section.appendChild(title);

        // Create grid
        const grid = document.createElement("div");
        grid.className = "paper-grid";

        filteredFiles.forEach(filename => {
            // Remove .pdf extension for cleaner display
            const displayName = filename.replace(/\.pdf$/i, "");
            // Encode folder and file names for safe URLs
            const filePath = `${encodeURIComponent(semester)}/${encodeURIComponent(filename)}`;

            const card = document.createElement("article");
            card.className = "paper-card";
            card.innerHTML = `
                <div class="card-header">
                    <span class="pdf-badge">PDF</span>
                    <h3 class="card-title">${displayName}</h3>
                </div>
                <div class="card-actions">
                    <a href="${filePath}" target="_blank" rel="noopener" class="btn btn-view">View</a>
                    <a href="${filePath}" download="${filename}" class="btn btn-download">Download</a>
                </div>
            `;
            grid.appendChild(card);
        });

        section.appendChild(grid);
        galleryContainer.appendChild(section);
    });

    // Show message if nothing matches the search
    if (totalShown === 0) {
        galleryContainer.innerHTML = `<div class="empty-state">No question papers found matching "${searchQuery}".</div>`;
    }
}

// Search event listener
searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim();
    renderGallery();
});

// Initial load
renderFilters();
renderGallery();