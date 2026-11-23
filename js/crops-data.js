const HYDROGROW_CROPS = [
    // LEAFY VEGETABLES (1–4)
    {
        id: "lettuce",
        imgSrc: "assets/images/explore/lettuce.png",
        number: "01",
        name: "Lettuce",
        category: "Leafy Vegetables",
        difficulty: "Easy",
        description: "Crisp, fast-growing leafy green ideal for beginners and compact indoor or backyard hydroponic setups.",
        suitableSystems: "Kratky, Deep Water Culture (DWC), Nutrient Film Technique (NFT)",
        growingPeriod: "30–45 days (estimated)",
        lightRequirements: "12–16 hours/day of bright light or grow lights; prefers cool to mild temperatures",
        waterAndNutrients: "pH 5.5–6.0 | EC 0.8–1.2 mS/cm | Consistent cool water with balanced leafy-green nutrients",
        harvestingInfo: "Harvest outer leaves gradually (cut-and-come-again) or cut the whole head at the base once firm and full.",
    },
    {
        id: "pechay",
        imgSrc: "assets/images/explore/pechay.png",
        number: "02",
        name: "Pechay",
        category: "Leafy Vegetables",
        difficulty: "Easy",
        description: "Popular Asian leafy vegetable with tender white stems and dark green leaves that thrives in nutrient solutions.",
        suitableSystems: "Kratky, Deep Water Culture (DWC), Nutrient Film Technique (NFT)",
        growingPeriod: "25–35 days (estimated)",
        lightRequirements: "12–14 hours/day of moderate to bright sunlight or LED grow lights",
        waterAndNutrients: "pH 6.0–6.5 | EC 1.2–1.6 mS/cm | Steady nitrogen-rich nutrient solution and clean water",
        harvestingInfo: "Cut the whole plant near the crown when leaves reach 15–20 cm tall, before flowering stalks appear.",
    },
    {
        id: "spinach",
        imgSrc: "assets/images/explore/spinach.jfif",
        number: "03",
        name: "Spinach",
        category: "Leafy Vegetables",
        difficulty: "Easy",
        description: "Nutrient-dense leafy green well suited for cool-water hydroponic channels and compact containers.",
        suitableSystems: "Nutrient Film Technique (NFT), Deep Water Culture (DWC), Kratky",
        growingPeriod: "35–45 days (estimated)",
        lightRequirements: "10–14 hours/day of moderate light; avoid excessive heat to prevent early bolting",
        waterAndNutrients: "pH 6.0–6.5 | EC 1.4–1.8 mS/cm | Well-oxygenated, cool water (16–20°C preferred)",
        harvestingInfo: "Pick outer leaves once they reach 8–10 cm long so inner leaves continue growing.",
    },
    {
        id: "kale",
        imgSrc: "assets/images/explore/kale.png",
        number: "04",
        name: "Kale",
        category: "Leafy Vegetables",
        difficulty: "Easy",
        description: "Hardy, curly or flat-leaf superfood green that produces continuous harvests over several weeks.",
        suitableSystems: "Deep Water Culture (DWC), Dutch Bucket, Nutrient Film Technique (NFT)",
        growingPeriod: "45–60 days (estimated)",
        lightRequirements: "12–16 hours/day of bright light or full sun",
        waterAndNutrients: "pH 5.5–6.5 | EC 1.4–1.8 mS/cm | Balanced nitrogen and calcium-magnesium support",
        harvestingInfo: "Snip lower mature leaves first while leaving the top center bud intact for continuous growth.",
    },

    // HERBS (5–8)
    {
        id: "basil",
        imgSrc: "assets/images/explore/basil.png",
        number: "05",
        name: "Basil",
        category: "Herbs",
        difficulty: "Easy",
        description: "Aromatic culinary herb that grows rapidly in warm hydroponic environments with regular pruning.",
        suitableSystems: "Deep Water Culture (DWC), Nutrient Film Technique (NFT), Kratky, Drip System",
        growingPeriod: "30–50 days (estimated)",
        lightRequirements: "14–16 hours/day of bright light and warm ambient temperatures",
        waterAndNutrients: "pH 5.5–6.5 | EC 1.0–1.6 mS/cm | Moderate nutrient strength with good root oxygenation",
        harvestingInfo: "Pinch or snip stems just above a pair of leaf nodes to encourage bushier branching and prevent flowering.",
    },
    {
        id: "chives",
        imgSrc: "assets/images/explore/chives.png",
        number: "06",
        name: "Chives",
        category: "Herbs",
        difficulty: "Easy",
        description: "Compact, mild onion-flavored herb with slender hollow shoots ideal for small hydroponic spaces.",
        suitableSystems: "Nutrient Film Technique (NFT), Kratky, Ebb and Flow",
        growingPeriod: "45–60 days (estimated)",
        lightRequirements: "12–14 hours/day of moderate to bright light",
        waterAndNutrients: "pH 6.0–6.5 | EC 1.0–1.4 mS/cm | Light-to-moderate nutrient solution and clean reservoir",
        harvestingInfo: "Snip blades about 3–5 cm above the base once shoots reach 15 cm tall; regrows multiple times.",
    },
    {
        id: "parsley",
        imgSrc: "assets/images/explore/parsley.png",
        number: "07",
        name: "Parsley",
        category: "Herbs",
        difficulty: "Moderate",
        description: "Versatile flat-leaf or curly kitchen herb that rewards patient germination with steady harvests.",
        suitableSystems: "Nutrient Film Technique (NFT), Deep Water Culture (DWC), Ebb and Flow",
        growingPeriod: "55–70 days (estimated)",
        lightRequirements: "12–14 hours/day of bright indirect or LED grow light",
        waterAndNutrients: "pH 5.5–6.0 | EC 1.0–1.6 mS/cm | Consistent moisture during slow germination; balanced nutrients afterward",
        harvestingInfo: "Cut outer stems near the base once plants have at least 3–4 full leaf clusters.",
    },
    {
        id: "coriander",
        imgSrc: "assets/images/explore/coriander.png",
        number: "08",
        name: "Coriander",
        category: "Herbs",
        difficulty: "Moderate",
        description: "Fragrant leafy herb (cilantro) prized for fresh leaves and stems in home kitchens.",
        suitableSystems: "Nutrient Film Technique (NFT), Kratky, Deep Water Culture (DWC)",
        growingPeriod: "40–55 days (estimated)",
        lightRequirements: "12–14 hours/day of moderate light; cooler conditions help delay bolting",
        waterAndNutrients: "pH 6.0–6.5 | EC 1.2–1.6 mS/cm | Well-aerated solution; avoid sudden temperature spikes",
        harvestingInfo: "Trim upper stems and outer leaves regularly once plants reach 15 cm before flower stalks form.",
    },

    // FRUITING VEGETABLES (9–11)
    {
        id: "tomatoes",
        imgSrc: "assets/images/explore/tomatoes.png",
        number: "09",
        name: "Tomatoes",
        category: "Fruiting Vegetables",
        difficulty: "Moderate",
        description: "High-yielding fruiting crop (especially cherry or determinate varieties) suited for supported hydroponic setups.",
        suitableSystems: "Dutch Bucket (Bato Bucket), Drip System, Deep Water Culture (DWC)",
        growingPeriod: "65–85 days (estimated)",
        lightRequirements: "14–16 hours/day of high-intensity light or full sun, plus trellising support",
        waterAndNutrients: "pH 5.5–6.5 | EC 2.0–3.5 mS/cm | Higher potassium, calcium, and magnesium during flowering and fruiting",
        harvestingInfo: "Pick fruits when fully colored and slightly firm to the touch by gently twisting or clipping the stem.",
    },
    {
        id: "cucumbers",
        imgSrc: "assets/images/explore/cucumbers.png",
        number: "10",
        name: "Cucumbers",
        category: "Fruiting Vegetables",
        difficulty: "Moderate",
        description: "Fast-growing vining crop that produces crisp fruits when given vertical trellis support and steady water.",
        suitableSystems: "Dutch Bucket, Drip System, Deep Water Culture (DWC)",
        growingPeriod: "50–65 days (estimated)",
        lightRequirements: "14–16 hours/day of bright light or full sun with vertical climbing support",
        waterAndNutrients: "pH 5.5–6.0 | EC 1.7–2.2 mS/cm | High water uptake; replenish reservoir frequently and maintain potassium levels",
        harvestingInfo: "Cut cucumbers from the vine while bright green, firm, and mid-sized before seeds harden.",
    },
    {
        id: "peppers",
        imgSrc: "assets/images/explore/peppers.png",
        number: "11",
        name: "Peppers",
        category: "Fruiting Vegetables",
        difficulty: "Moderate",
        description: "Compact sweet bell or chili peppers that thrive in warm, well-lit hydroponic containers.",
        suitableSystems: "Dutch Bucket, Drip System, Ebb and Flow, Deep Water Culture (DWC)",
        growingPeriod: "65–90 days (estimated)",
        lightRequirements: "14–16 hours/day of strong light and warm temperatures",
        waterAndNutrients: "pH 5.8–6.3 | EC 1.8–2.4 mS/cm | Balanced vegetative formula shifting to bloom/fruiting nutrients",
        harvestingInfo: "Snip peppers with clean shears once they reach full size and desired green, red, or yellow color.",
    },

    // OTHER CROPS (12)
    {
        id: "strawberries",
        imgSrc: "assets/images/explore/strawberries.png",
        number: "12",
        name: "Strawberries",
        category: "Other Crops",
        difficulty: "Moderate",
        description: "Sweet, compact fruiting perennial well suited for vertical towers, NFT channels, and ebb-and-flow beds.",
        suitableSystems: "Nutrient Film Technique (NFT), Ebb and Flow, Vertical Drip Tower",
        growingPeriod: "60–90 days from runners/transplants (estimated)",
        lightRequirements: "12–16 hours/day of bright light; avoid burying the plant crown in water",
        waterAndNutrients: "pH 5.5–6.2 | EC 1.2–1.6 mS/cm | Clean, well-oxygenated water with potassium-rich fruiting nutrients",
        harvestingInfo: "Harvest berries when 90–100% bright red by pinching the stem just above the green cap.",
    }
];

// Create the compact crop cards shown in the Explore section.
function renderCropCards(cropsList) {
    const cropsGrid = document.getElementById("crops-grid");
    if (!cropsGrid) return;

    if (cropsList.length === 0) {
        cropsGrid.innerHTML = `
            <p class="no-crops-message">
                No matching crops found. Try another keyword or category.
            </p>
        `;
        return;
    }

    cropsGrid.innerHTML = cropsList.map(crop => {
        const difficultyClass = crop.difficulty === "Easy"
            ? "diff-easy"
            : "diff-moderate";

        return `

            <article class="crop-card">
                 <div class="crop-card-image">
                    <img
                        src="${crop.imgSrc}"
                        alt="${crop.name}"
                        loading="lazy"
                    >
                </div>

                <div class="crop-card-details">
                    <span class="crop-category-badge">${crop.category}</span>
                    <h3>${crop.name}</h3>
                    <span class="crop-difficulty ${difficultyClass}">
                        ${crop.difficulty} to grow
                    </span>
                    <button type="button" class="crop-card-btn"
                            data-crop-id="${crop.id}">
                        View Crop Profile
                    </button>
                </div>
            </article>
        `;
    }).join("");
}

// Show the complete information for the selected crop in the existing modal.
function openCropModal(cropId) {
    const crop = HYDROGROW_CROPS.find(item => item.id === cropId);
    const modal = document.getElementById("crop-modal");
    const modalBody = document.getElementById("crop-modal-body");

    if (!crop || !modal || !modalBody) return;

    modalBody.innerHTML = `
        <span class="section-tag">${crop.category} · Crop ${crop.number}</span>
        <h2 id="modal-crop-title">${crop.name}</h2>
        <p class="crop-modal-description">${crop.description}</p>

        <div class="crop-specs">
            <div class="spec-row">
                <span class="spec-label">Growing Difficulty</span>
                <span class="spec-value">${crop.difficulty}</span>
            </div>
            <div class="spec-row">
                <span class="spec-label">Suitable Hydroponic Systems</span>
                <span class="spec-value">${crop.suitableSystems}</span>
            </div>
            <div class="spec-row">
                <span class="spec-label">Estimated Growing Period</span>
                <span class="spec-value">${crop.growingPeriod}</span>
            </div>
            <div class="spec-row">
                <span class="spec-label">Light Requirements</span>
                <span class="spec-value">${crop.lightRequirements}</span>
            </div>
            <div class="spec-row">
                <span class="spec-label">Water and Nutrient Requirements</span>
                <span class="spec-value">${crop.waterAndNutrients}</span>
            </div>
            <div class="spec-row">
                <span class="spec-label">Harvesting Information</span>
                <span class="spec-value">${crop.harvestingInfo}</span>
            </div>
        </div>

        <p class="estimate-disclaimer">
            Growing periods and requirements are estimates. Actual results vary
            with temperature, lighting, water quality, nutrients, and other
            growing conditions.
        </p>
    `;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    const closeButton = document.getElementById("crop-modal-close");
    if (closeButton) closeButton.focus();
}

// Close the crop profile modal.
function closeCropModal() {
    const modal = document.getElementById("crop-modal");
    if (!modal) return;

    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
}

document.addEventListener("DOMContentLoaded", () => {
    let selectedCategory = "All";
    let searchQuery = "";

    // Filter crops using the selected category and search text.
    function applyCropFilters() {
        const filteredCrops = HYDROGROW_CROPS.filter(crop => {
            const matchesCategory = selectedCategory === "All"
                || crop.category === selectedCategory;

            const searchableText = [
                crop.name,
                crop.category,
                crop.suitableSystems
            ].join(" ").toLowerCase();

            const matchesSearch = searchableText.includes(searchQuery);
            return matchesCategory && matchesSearch;
        });

        renderCropCards(filteredCrops);
    }

    // Display all approved crops when the page first loads.
    renderCropCards(HYDROGROW_CROPS);

    // Category filter buttons.
    document.querySelectorAll(".filter-btn").forEach(button => {
        button.addEventListener("click", () => {
            document.querySelectorAll(".filter-btn").forEach(filterButton => {
                filterButton.classList.remove("active");
                filterButton.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");
            selectedCategory = button.dataset.category;
            applyCropFilters();
        });
    });

    // Search by crop name, category, or suitable hydroponic system.
    const searchInput = document.getElementById("crop-search");
    if (searchInput) {
        searchInput.addEventListener("input", event => {
            searchQuery = event.target.value.trim().toLowerCase();
            applyCropFilters();
        });
    }

    // Event delegation handles buttons created inside the crop card grid.
    const cropsGrid = document.getElementById("crops-grid");
    if (cropsGrid) {
        cropsGrid.addEventListener("click", event => {
            const profileButton = event.target.closest(".crop-card-btn");
            if (profileButton) {
                openCropModal(profileButton.dataset.cropId);
            }
        });
    }

    // Switch between the five learning topics from the original project script.
    const learnTabs = document.querySelectorAll("[data-learn-tab]");
    const learnWorkspaces = document.querySelectorAll(".learn-workspace");
    learnTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            learnTabs.forEach(item => {
                const selected = item === tab;
                item.classList.toggle("active", selected);
                item.setAttribute("aria-selected", String(selected));
            });
            learnWorkspaces.forEach(panel => {
                panel.hidden = panel.id !== tab.getAttribute("aria-controls");
                panel.classList.toggle("active", !panel.hidden);
            });
            if (learnTopicSelect) learnTopicSelect.value = tab.dataset.learnTab;
        });
    });

    // Keep the compact mobile topic dropdown synchronized with the desktop tabs.
    const learnTopicSelect = document.getElementById("learn-topic-select");
    if (learnTopicSelect) {
        learnTopicSelect.addEventListener("change", () => {
            const selectedTab = document.querySelector(`[data-learn-tab="${learnTopicSelect.value}"]`);
            if (selectedTab) selectedTab.click();
        });
    }

    // Select a lesson from the left-side lesson navigator.
    document.querySelectorAll("[data-learn-lesson]").forEach(button => {
        button.addEventListener("click", () => {
            const workspace = button.closest(".learn-workspace");
            workspace.querySelectorAll("[data-learn-lesson]").forEach(item => {
                const selected = item === button;
                item.classList.toggle("active", selected);
                item.setAttribute("aria-selected", String(selected));
            });
            workspace.querySelectorAll(".learn-lesson-content").forEach(panel => {
                panel.hidden = panel.id !== button.getAttribute("aria-controls");
                panel.classList.toggle("active", !panel.hidden);
            });
        });
    });

    // Modal close button and backdrop.
    const closeButton = document.getElementById("crop-modal-close");
    const backdrop = document.getElementById("crop-modal-backdrop");

    if (closeButton) closeButton.addEventListener("click", closeCropModal);
    if (backdrop) backdrop.addEventListener("click", closeCropModal);

    // Allow keyboard users to close the modal with Escape.
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeCropModal();
        }
    });
});
