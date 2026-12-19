document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // WEBSITE BASICS
    // =====================================

    console.log("Everything Is Connected is ready!");

    // Reveal sections as visitors scroll
    const revealElements = document.querySelectorAll(
        ".introduction, .explore-card, .threats-section, .impact-section"
    );

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        revealElements.forEach((element) => {
            observer.observe(element);
        });
    } else {
        revealElements.forEach((element) => {
            element.classList.add("visible");
        });
    }

    // Update footer year if an element uses this class
    const yearElement = document.querySelector(".footer-year");
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // =====================================
    // ECOSYSTEM INFORMATION
    // =====================================

    const ecosystemData = {
        rainforest: {
            name: "Tropical Rainforest",
            subtitle: "A world of incredible biodiversity",
            description: "Tropical rainforests are warm, humid environments that support an extraordinary variety of life. Their layered vegetation creates habitats for thousands of species.",
            species: [
                "Jaguar — apex predator",
                "Three-toed sloth — herbivore",
                "Toucan — fruit eater and seed disperser",
                "Poison dart frog — insectivore",
                "Kapok tree — primary producer"
            ],
            connection: "Trees provide shelter and food. Sloths depend on vegetation, while toucans spread seeds that help forests regenerate. Jaguars help regulate populations of other animals.",
            threat: "Deforestation for agriculture, logging, and development destroys habitats and breaks apart ecological connections.",
            action: "Support sustainable products, protect forest habitats, and learn about rainforest conservation."
        },

        ocean: {
            name: "Ocean",
            subtitle: "Life beneath the surface",
            description: "Ocean ecosystems include coral reefs, open water, deep seas, and coastal habitats. They support an enormous diversity of marine organisms.",
            species: [
                "Sea turtle — consumer",
                "Coral — reef-building animal",
                "Shark — predator",
                "Phytoplankton — primary producer",
                "Parrotfish — algae grazer"
            ],
            connection: "Phytoplankton support marine food webs. Parrotfish graze on algae, helping maintain coral reef balance. Coral reefs provide shelter for many marine species.",
            threat: "Ocean warming, pollution, overfishing, and ocean acidification threaten marine biodiversity.",
            action: "Reduce plastic waste, make sustainable seafood choices, and support marine conservation."
        },

        grassland: {
            name: "Grassland",
            subtitle: "An ecosystem built on open spaces",
            description: "Grasslands are dominated by grasses and other low-growing plants. They support large grazing animals, predators, insects, and underground organisms.",
            species: [
                "African elephant — herbivore",
                "Lion — predator",
                "Zebra — grazer",
                "Termite — decomposer",
                "Native grasses — primary producers"
            ],
            connection: "Grasses feed grazing animals. Predators help regulate herbivore populations, while decomposers return nutrients to the soil.",
            threat: "Agricultural expansion, habitat fragmentation, overgrazing, and invasive plants can disrupt grassland ecosystems.",
            action: "Protect native grasslands, plant native species, and support habitat restoration."
        },

        forest: {
            name: "Temperate Forest",
            subtitle: "A changing world through the seasons",
            description: "Temperate forests experience distinct seasons and contain trees that provide food, shelter, and habitats for a wide range of organisms.",
            species: [
                "White-tailed deer — herbivore",
                "Red fox — predator and omnivore",
                "Oak tree — primary producer",
                "Honey mushroom — decomposer",
                "Woodpecker — insectivore"
            ],
            connection: "Oak trees provide food and shelter. Deer eat vegetation, foxes prey on smaller animals, and fungi decompose dead material, returning nutrients to the soil.",
            threat: "Deforestation, urban development, invasive species, and climate change threaten forest habitats.",
            action: "Plant native trees, protect woodland habitats, and remove invasive plants responsibly."
        }
    };

    // Only create the pop-up on pages containing ecosystem cards
    const ecosystemCards = document.querySelectorAll(".ecosystem-card");

    if (ecosystemCards.length > 0) {

        // Create the pop-up window
        const dialog = document.createElement("dialog");
        dialog.className = "ecosystem-dialog";

        dialog.innerHTML = `
            <button class="dialog-close" aria-label="Close window">
                &times;
            </button>

            <div class="dialog-content">
                <p class="eyebrow">ECOSYSTEM FIELD GUIDE</p>
                <h2 class="dialog-title"></h2>
                <p class="dialog-subtitle"></p>
                <p class="dialog-description"></p>

                <h3>Meet the inhabitants</h3>
                <ul class="dialog-species"></ul>

                <h3>Everything is connected</h3>
                <p class="dialog-connection"></p>

                <h3>The biodiversity threat</h3>
                <p class="dialog-threat"></p>

                <h3>What can we do?</h3>
                <p class="dialog-action"></p>
            </div>
        `;

        document.body.appendChild(dialog);

        // Open the selected ecosystem
        ecosystemCards.forEach((card) => {
            card.addEventListener("click", () => {

                const selectedEcosystem =
                    ecosystemData[card.dataset.ecosystem];

                if (!selectedEcosystem) {
                    console.error("Ecosystem information not found.");
                    return;
                }

                dialog.querySelector(".dialog-title").textContent =
                    selectedEcosystem.name;

                dialog.querySelector(".dialog-subtitle").textContent =
                    selectedEcosystem.subtitle;

                dialog.querySelector(".dialog-description").textContent =
                    selectedEcosystem.description;

                dialog.querySelector(".dialog-connection").textContent =
                    selectedEcosystem.connection;

                dialog.querySelector(".dialog-threat").textContent =
                    selectedEcosystem.threat;

                dialog.querySelector(".dialog-action").textContent =
                    selectedEcosystem.action;

                const speciesList =
                    dialog.querySelector(".dialog-species");

                speciesList.replaceChildren();

                selectedEcosystem.species.forEach((species) => {
                    const item = document.createElement("li");
                    item.textContent = species;
                    speciesList.appendChild(item);
                });

                dialog.showModal();
            });
        });

        // Close button
        dialog.querySelector(".dialog-close").addEventListener("click", () => {
            dialog.close();
        });

        // Close when clicking outside the window
        dialog.addEventListener("click", (event) => {
            if (event.target === dialog) {
                dialog.close();
            }
        });
    }

});
