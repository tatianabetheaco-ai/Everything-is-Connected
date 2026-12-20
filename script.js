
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
    image: "mandy-choi-_qZ0us4az20-unsplash.jpg",

    description: "Beneath layers of towering trees and thick green canopies lies one of Earth's most diverse ecosystems. Tropical rainforests stay warm and humid throughout the year, supporting an incredible variety of life.",

    importance: "Rainforests absorb and store enormous amounts of carbon, influence global rainfall patterns, produce oxygen through photosynthesis, and provide habitats for an extraordinary range of species. Their plants are also important sources of food and medicines.",

    threats: "Deforestation for cattle ranching, agriculture, logging, mining, and infrastructure destroys rainforest habitats. Climate change also increases drought and wildfire risks, threatening species that cannot easily adapt.",

    action: "Support products that are responsibly sourced, reduce unnecessary paper and wood waste, support rainforest conservation, and spread awareness about the importance of protecting tropical habitats.",

    species: [
        "Jaguar",
        "Baird's Tapir",
        "Poison Dart Frog",
        "Harpy Eagle",
        "Three-toed Sloth",
        "Kapok Tree"
    ]
},


       
ocean: {
    title: "Oceans",
    subtitle: "LIFE BENEATH THE SURFACE",
    theme: "ocean",
    image: "https://images.unsplash.com/photo-1779328921661-594caf7e45e3?auto=format&fit=crop&w=1600&q=85",

    description: "Covering more than 70% of Earth's surface, oceans are vast interconnected ecosystems that support life on an extraordinary scale. From microscopic plankton drifting through the water to massive marine predators, every organism plays a part in maintaining the balance of ocean life.",

    importance: "Oceans help regulate Earth's climate by absorbing heat and carbon dioxide. They produce a significant portion of the oxygen in our atmosphere through marine photosynthesis, support complex food webs, and provide food and livelihoods for millions of people. Healthy oceans are essential to the health of the entire planet.",

    threats: "Plastic pollution, overfishing, destructive fishing practices, rising ocean temperatures, and ocean acidification threaten marine biodiversity. Coral bleaching and habitat destruction can disrupt entire food webs, affecting species far beyond the original damaged habitat.",

    action: "Reduce single-use plastics, choose sustainably sourced seafood, support marine protected areas, participate in beach and waterway cleanups, and help spread awareness about ocean conservation.",

      species: [
        "Jellyfish",
        "Hammerhead Shark",
        "Manta Ray",
        "Leafy Seadragon",
        "Green Sea Turtle",
        "Giant Pacific Octopus"
    ]
},

       
grassland: {
    title: "Grasslands",
    subtitle: "WHERE WILDLIFE ROAMS",
    theme: "grassland",
    image: "https://images.unsplash.com/photo-1760715752598-eac7633b472d?auto=format&fit=crop&w=1600&q=85",

    description: "Stretching across vast landscapes, grasslands are ecosystems dominated by grasses and other low-growing vegetation. From the African savanna to North American prairies, these open habitats support an incredible range of wildlife. Grazers, predators, insects, and plants all depend on one another to keep the ecosystem functioning.",

    importance: "Grasslands store significant amounts of carbon underground, protect soil from erosion, support pollinators, and provide food and shelter for wildlife. Their vegetation also helps regulate water movement through the soil. Healthy grasslands are essential to biodiversity and climate stability.",

    threats: "Agricultural expansion, urban development, overgrazing, invasive species, and climate change are destroying and fragmenting grassland habitats. When native vegetation disappears, animals lose food and shelter, soil becomes more vulnerable to erosion, and entire food webs can be disrupted.",

    action: "Protect native grasslands, support sustainable agriculture, plant native grasses and wildflowers, prevent habitat destruction, and support conservation projects that protect grassland species and restore damaged habitats.",

    species: [
        "American Bison",
        "Prairie Dog",
        "Cheetah",
        "Monarch Butterfly",
        "African Elephant",
        "Black-backed Jackal"
    ]
},


forest: {
    title: "Temperate Forests",
    subtitle: "A WORLD OF INTERCONNECTION",
    theme: "forest",
    image: "https://images.unsplash.com/photo-1792517438102-4d281d6c7ae0?auto=format&fit=crop&w=1600&q=85",

    description: "Temperate forests are dynamic ecosystems shaped by four distinct seasons. Their landscapes contain towering trees, flowering plants, fungi, and diverse wildlife. As temperatures change throughout the year, organisms adapt their behaviors, migration patterns, and life cycles to survive.",

    importance: "Temperate forests absorb and store carbon, produce oxygen through photosynthesis, filter water, and protect soil from erosion. Fallen leaves and decaying wood return nutrients to the ground, supporting fungi, microorganisms, and new plant growth. Every layer of the forest contributes to maintaining a healthy ecosystem.",

    threats: "Deforestation, urban expansion, habitat fragmentation, invasive species, pollution, and climate change threaten temperate forests. These pressures can separate wildlife populations, disrupt food webs, and prevent forests from naturally regenerating.",

    action: "Protect existing forests, plant native trees, avoid introducing invasive species, reduce paper waste, support sustainable forestry, and participate in local habitat restoration projects.",

   
    species: [
        "White-tailed Deer",
        "Red Fox",
        "Black Bear",
        "Great Horned Owl",
        "Eastern Gray Squirrel", 
        "Honey Mushroom"
    ]
}

};
// SPECIES PROFILES

const speciesProfiles = {

    "Jaguar": {
        scientificName: "Panthera onca",
        subtitle: "THE GUARDIAN OF THE RAINFOREST",

        description: "The jaguar is the largest wild cat in the Americas and one of the rainforest's most powerful predators.",

        habitat: "Jaguars live in a variety of habitats across Central and South America, including tropical rainforests, wetlands, and grasslands. They are especially associated with the Amazon rainforest.",

        diet: "Jaguars are carnivores. Their diet includes deer, capybaras, peccaries, fish, turtles, and other animals.",

        role: "As an apex predator, the jaguar helps regulate prey populations. This helps maintain balance throughout the rainforest food web.",

        conservation: "Near Threatened. Jaguars face habitat loss, deforestation, poaching, and conflict with humans.",

                facts: [
            "Jaguars are excellent swimmers.",
            "Their powerful jaws can crush turtle shells.",
            "Every jaguar has a unique pattern of spots called rosettes."
        ],

        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/On%C3%A7a_do_Pantanal.jpg/960px-On%C3%A7a_do_Pantanal.jpg"
    },
    
    "Baird's Tapir": {
        scientificName: "Tapirus bairdii",
        subtitle: "THE FOREST GARDENER",

        description: "Baird's tapir is the largest land mammal native to Central America. Despite its unusual appearance, it plays an important role in keeping forests healthy.",
        habitat: "Baird's tapirs live in tropical forests, wetlands, and other areas with dense vegetation. Their range stretches from southern Mexico through Central America into northwestern Colombia.",

        diet: "They are herbivores that eat leaves, fruits, twigs, and aquatic plants. Their flexible snouts help them grab food from plants.",

        role: "Tapirs help forests grow by spreading seeds through their droppings. This helps new plants and trees grow in different areas of the forest.",

        conservation: "Endangered. They face habitat loss, hunting, and roads that fragment their forest habitats.",

        facts: [
            "Baird's tapirs are excellent swimmers.",
            "Their long, flexible snouts help them reach leaves and fruit.",
            "They are sometimes called the gardeners of the forest because they spread seeds."
        ],

        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Baird%E2%80%99s_tapir.jpg?width=1200"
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

    <div class="dialog-intro">
        <p class="eyebrow">${selectedEcosystem.subtitle}</p>
        <h2>${selectedEcosystem.title}</h2>
        <p>${selectedEcosystem.description}</p>
    </div>

    <section class="dialog-section">
        <span class="section-number">01</span>
        <h3>Why it matters</h3>
        <p>${selectedEcosystem.importance}</p>
    </section>

    <section class="dialog-section">
        <span class="section-number">02</span>
        <h3>Threats to this ecosystem</h3>
        <p>${selectedEcosystem.threats}</p>
    </section>

    <section class="dialog-section">
        <span class="section-number">03</span>
        <h3>What can we do?</h3>
        <p>${selectedEcosystem.action}</p>
    </section>

    <section class="dialog-section">
        <span class="section-number">04</span>
        <h3>Meet the inhabitants</h3>
        <p>Every organism has a role to play. Explore the species that make this ecosystem possible.</p>

               <div class="dialog-species">
    ${selectedEcosystem.species.map(species => `
        <button
            class="species-card"
            type="button"
            data-species="${species}"
        >
            <strong>${species}</strong>
            <span>Explore species →</span>
        </button>
    `).join("")}
</div>
    </section>

    <section class="dialog-connection">
        <span class="section-number">05</span>
        <h3>The Bigger Connection</h3>
        <p>Every organism is part of a larger network of relationships. When one part of an ecosystem changes, the effects can spread throughout the entire environment. Protecting biodiversity means protecting these connections.</p>
    </section>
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
                const ecosystemContent = dialogContent.innerHTML;
               function attachSpeciesCardListeners() {

    const speciesCards = dialogContent.querySelectorAll(".species-card");

speciesCards.forEach(card => {
    card.addEventListener("click", () => {

        const speciesName = card.dataset.species;
        const profile = speciesProfiles[speciesName];
console.log("Clicked species:", speciesName);
console.log("Available profiles:", Object.keys(speciesProfiles));
        if (!profile) {
            console.log("Species profile coming soon:", speciesName);
            return;
        }

       dialogContent.innerHTML = `
    <button class="back-to-ecosystem" type="button">
        ← Back to Ecosystem
    </button>

      <img
        class="dialog-image"
        src="${profile.image}"
        alt="${speciesName} in its natural habitat"
    >

    <div class="dialog-intro">
        <p class="eyebrow">${profile.subtitle}</p>
        <h2>${speciesName}</h2>
        <p><em>${profile.scientificName}</em></p>
        <p>${profile.description}</p>
    </div>

    <section class="dialog-section">
        <span class="section-number">01</span>
        <h3>Habitat & Range</h3>
        <p>${profile.habitat}</p>
    </section>

    <section class="dialog-section">
        <span class="section-number">02</span>
        <h3>Diet</h3>
        <p>${profile.diet}</p>
    </section>

    <section class="dialog-section">
        <span class="section-number">03</span>
        <h3>Role in the Ecosystem</h3>
        <p>${profile.role}</p>
    </section>

    <section class="dialog-section">
        <span class="section-number">04</span>
        <h3>Conservation Status</h3>
        <p>${profile.conservation}</p>
    </section>

    <section class="dialog-section">
        <span class="section-number">05</span>
        <h3>Did You Know?</h3>
        <ul>
            ${profile.facts.map(fact => `<li>${fact}</li>`).join("")}
        </ul>
    </section>
`;
        const backButton = dialogContent.querySelector(".back-to-ecosystem");

backButton.addEventListener("click", () => {

    dialogContent.innerHTML = ecosystemContent;

    attachSpeciesCardListeners();

        });
    });
}

attachSpeciesCardListeners();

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
