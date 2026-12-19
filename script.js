
document.addEventListener("DOMContentLoaded", () => {

    console.log("Everything Is Connected is ready!");

    // HOMEPAGE SCROLL ANIMATIONS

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

        revealElements.forEach(element => observer.observe(element));
    } else {
        revealElements.forEach(element => element.classList.add("visible"));
    }

    // FOOTER YEAR

    const yearElement = document.querySelector(".footer-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // ECOSYSTEM INFORMATION

    const ecosystemData = {

        rainforest: {
            title: "Tropical Rainforests",
            subtitle: "THE LUNGS OF OUR PLANET",
            theme: "rainforest",
            image: "https://images.unsplash.com/photo-1448375240586-882707db888b",
            description: "Tropical rainforests are warm, humid environments filled with extraordinary biodiversity. They provide homes for millions of species and help regulate Earth's climate.",
            importance: "Rainforests absorb carbon dioxide, store carbon, regulate rainfall, and provide habitats for countless plants and animals.",
            threats: "Deforestation, agriculture, mining, and climate change are destroying rainforest habitats.",
            action: "Protect forests, support sustainable products, restore damaged habitats, and learn about the species that depend on rainforests.",
            species: ["Jaguar", "Orangutan", "Poison Dart Frog", "Harpy Eagle"]
        },

        ocean: {
            title: "Oceans",
            subtitle: "LIFE BENEATH THE SURFACE",
            theme: "ocean",
            image: "https://images.unsplash.com/photo-1779328921661-594caf7e45e3?auto=format&fit=crop&w=1600&q=85",
            description: "Oceans cover most of Earth's surface and contain an incredible variety of life, from microscopic plankton to enormous whales.",
            importance: "Oceans regulate global temperatures, support marine food webs, and provide habitats for countless species.",
            threats: "Plastic pollution, overfishing, ocean warming, and coral bleaching threaten marine ecosystems.",
            action: "Reduce plastic waste, support sustainable fishing, protect marine habitats, and help keep waterways clean.",
            species: ["Jellyfish", "Hammerhead Shark", "Manta Ray", "Leafy Seadragon"]
        },

        grassland: {
            title: "Grasslands",
            subtitle: "WHERE WILDLIFE ROAMS",
            theme: "grassland",
            image: "https://images.unsplash.com/photo-1760715752598-eac7633b472d?auto=format&fit=crop&w=1600&q=85",
            description: "Grasslands are open landscapes dominated by grasses and wildflowers. They support large grazing animals, predators, and countless smaller organisms.",
            importance: "Grasslands store carbon in their soils, support pollinators, and provide food and shelter for wildlife.",
            threats: "Agricultural expansion, habitat fragmentation, overgrazing, and invasive species threaten grasslands.",
            action: "Protect native grasslands, plant native wildflowers, prevent habitat destruction, and support conservation projects.",
            species: ["American Bison", "Prairie Dog", "Cheetah", "Monarch Butterfly"]
        },

        forest: {
            title: "Temperate Forests",
            subtitle: "A WORLD OF INTERCONNECTION",
            theme: "forest",
            image: "https://images.unsplash.com/photo-1792517438102-4d281d6c7ae0?auto=format&fit=crop&w=1600&q=85",
            description: "Temperate forests experience changing seasons and contain a rich variety of trees, plants, fungi, and animals.",
            importance: "Forests absorb carbon, protect soil, filter water, and provide essential habitats for wildlife.",
            threats: "Deforestation, urban development, wildfires, and climate change are putting forest ecosystems at risk.",
            action: "Plant native trees, protect existing forests, reduce waste, and support local habitat restoration.",
            species: ["White-tailed Deer", "Red Fox", "Black Bear", "Great Horned Owl"]
        }

    };

    // ECOSYSTEM POP-UP

    const dialog = document.getElementById("ecosystem-dialog");
    const dialogContent = document.getElementById("dialog-content");
    const closeButton = document.querySelector(".dialog-close");

    if (dialog && dialogContent) {

        const ecosystemCards = document.querySelectorAll(".ecosystem-card");

        ecosystemCards.forEach(card => {

            card.addEventListener("click", () => {

                const selectedEcosystem =
                    ecosystemData[card.dataset.ecosystem];

                if (!selectedEcosystem) {
                    console.error("Ecosystem information not found.");
                    return;
                }

                dialogContent.innerHTML = `
                <img
    class="dialog-image"
    src="${selectedEcosystem.image}"
    alt="${selectedEcosystem.title} landscape"
>
                    <p class="eyebrow">${selectedEcosystem.subtitle}</p>

                    <h2>${selectedEcosystem.title}</h2>

                    <p>${selectedEcosystem.description}</p>

                    <h3>Why it matters</h3>
                    <p>${selectedEcosystem.importance}</p>

                    <h3>Threats to this ecosystem</h3>
                    <p>${selectedEcosystem.threats}</p>

                    <h3>Meet the inhabitants</h3>
                    <ul class="dialog-species">
                        ${selectedEcosystem.species.map(
                            species => `<li>${species}</li>`
                        ).join("")}
                    </ul>

                    <h3>What can we do?</h3>
                    <p>${selectedEcosystem.action}</p>
                `;

                dialog.classList.remove(
                    "theme-rainforest",
                    "theme-ocean",
                    "theme-grassland",
                    "theme-forest"
                );

                dialog.classList.add(
                    "theme-" + selectedEcosystem.theme
                );

                dialog.showModal();

            });

        });

        if (closeButton) {
            closeButton.addEventListener("click", () => {
                dialog.close();
            });
        }

        dialog.addEventListener("click", event => {
            if (event.target === dialog) {
                dialog.close();
            }
        });

    }

});
