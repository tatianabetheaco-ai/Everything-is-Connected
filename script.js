
// ==========================================
// EVERYTHING IS CONNECTED
// Main JavaScript File
// ==========================================


// 1. WELCOME MESSAGE

document.addEventListener("DOMContentLoaded", () => {

    console.log("Welcome to Everything Is Connected!");

});


// 2. SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(
    ".introduction, .explore-card, .threats-section, .impact-section"
);

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach((element) => {

    element.classList.add("reveal");

    revealObserver.observe(element);

});


// 3. INTERACTIVE EXPLORATION CARDS

const explorationCards = document.querySelectorAll(".explore-card");

explorationCards.forEach((card) => {

    card.addEventListener("click", () => {

        const title = card.querySelector("h3").textContent;

        alert(
            "You've selected " + title +
            "! More biodiversity experiences are coming soon."
        );

    });

    card.setAttribute("tabindex", "0");

    card.setAttribute("role", "button");

    card.addEventListener("keydown", (event) => {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            card.click();

        }

    });

});


// 4. NAVIGATION LINK INTERACTIONS

const navigationLinks = document.querySelectorAll(".navigation a");

navigationLinks.forEach((link) => {

    link.addEventListener("click", () => {

        console.log("Navigating to: " + link.textContent);

    });

});


// 5. FOOTER YEAR

const footer = document.querySelector("footer");

if (footer) {

    const year = new Date().getFullYear();

    const yearText = document.createElement("p");

    yearText.textContent = "© " + year + " Everything Is Connected.";

    footer.appendChild(yearText);

}
