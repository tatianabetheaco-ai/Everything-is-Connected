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
        title: "Tropical Rainforests",
        subtitle: "THE LUNGS OF OUR PLANET",
        theme: "rainforest",
        description: "Tropical rainforests are warm, humid environments filled with extraordinary biodiversity. They provide homes for millions of species and help regulate Earth's climate.",
        importance: "Rainforests absorb carbon dioxide, store carbon, regulate rainfall, and provide habitats for countless plants and animals.",
        threats: "Deforestation, agriculture, mining, and climate change are destroying rainforest habitats.",
        species: "Jaguar • Orangutan • Poison Dart Frog • Harpy Eagle"
    },

    ocean: {
        title: "Oceans",
        subtitle: "LIFE BENEATH THE SURFACE",
        theme: "ocean",
        description: "Oceans cover most of Earth's surface and contain an incredible variety of life, from microscopic plankton to enormous whales.",
        importance: "Oceans regulate global temperatures, produce much of the oxygen we breathe, and support millions of species.",
        threats: "Plastic pollution, overfishing, ocean warming, and coral bleaching threaten marine ecosystems.",
        species: "Jellyfish • Hammerhead Shark • Manta Ray • Leafy Seadragon"
    },

    grassland: {
        title: "Grasslands",
        subtitle: "WHERE WILDLIFE ROAMS",
        theme: "grassland",
        description: "Grasslands are open landscapes dominated by grasses and wildflowers. They support large grazing animals, predators, and countless smaller organisms.",
        importance: "Grasslands store carbon in their soils, support pollinators, and provide food and shelter for wildlife.",
        threats: "Agricultural expansion, habitat fragmentation, overgrazing, and invasive species threaten grasslands.",
        species: "American Bison • Prairie Dog • Cheetah • Monarch Butterfly"
    },

    forest: {
        title: "Temperate Forests",
        subtitle: "A WORLD OF INTERCONNECTION",
        theme: "forest",
        description: "Temperate forests experience changing seasons and contain a rich variety of trees, plants, fungi, and animals.",
        importance: "Forests absorb carbon, protect soil, filter water, and provide essential habitats for wildlife.",
        threats: "Deforestation, urban development, wildfires, and climate change are putting forest ecosystems at risk.",
        species: "White-tailed Deer • Red Fox • Black Bear • Great Horned Owl"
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

                dialog.classList.remove("theme-rainforest", "theme-ocean", "theme-grassland", "theme-forest");
dialog.classList.add("theme-" + ecosystem.theme);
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
