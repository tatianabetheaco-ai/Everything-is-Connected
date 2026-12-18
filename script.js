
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

/* ==========================================
   ECOSYSTEM EXPLORER PAGE
========================================== */

/* ECOSYSTEM HERO */

.ecosystem-hero {
    min-height: 65vh;
    padding: 120px 10%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    background:
        linear-gradient(rgba(12,29,24,0.65), rgba(12,29,24,0.95)),
        url('https://images.unsplash.com/photo-1448375240586-882707db888b')
        center/cover no-repeat;
}

.ecosystem-hero h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(3.5rem, 8vw, 6.5rem);
    font-weight: 500;
    line-height: 1.1;
    margin-bottom: 25px;
}

.ecosystem-hero h1 span {
    color: var(--sage);
    font-style: italic;
}

.ecosystem-hero > p:last-child {
    max-width: 580px;
    color: #d0d6ce;
    font-size: 1.05rem;
}

/* ECOSYSTEM SELECTION */

.ecosystem-selection {
    padding: 110px 8%;
    background: var(--deep);
}

.ecosystem-selection h2 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2.3rem, 5vw, 4rem);
    font-weight: 500;
    margin-bottom: 15px;
}

.section-description {
    color: var(--muted);
    max-width: 600px;
    margin-bottom: 45px;
}

/* ECOSYSTEM CARDS */

.ecosystem-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 22px;
}

.ecosystem-card {
    min-height: 360px;
    padding: 35px;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-end;
    text-align: left;
    color: var(--cream);
    border: 1px solid rgba(255,255,255,0.15);
    cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    background-size: cover;
    background-position: center;
    transition: transform 0.4s ease, border-color 0.4s ease;
}

.ecosystem-card::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
        to top,
        rgba(5,18,13,0.95),
        rgba(5,18,13,0.15)
    );
    transition: background 0.4s ease;
}

.ecosystem-card:hover {
    transform: translateY(-7px);
    border-color: var(--sage);
}

.ecosystem-card:hover::before {
    background: linear-gradient(
        to top,
        rgba(5,18,13,0.85),
        rgba(5,18,13,0.05)
    );
}

.ecosystem-card > * {
    position: relative;
    z-index: 1;
}

.ecosystem-card:focus-visible {
    outline: 3px solid var(--gold);
    outline-offset: 4px;
}

.ecosystem-number {
    color: var(--gold);
    font-size: 0.8rem;
    letter-spacing: 2px;
    margin-bottom: 12px;
}

.ecosystem-card h3 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(1.8rem, 3vw, 2.5rem);
    font-weight: 500;
    margin-bottom: 12px;
}

.ecosystem-card p {
    max-width: 380px;
    color: #e0e5dd;
    font-size: 0.9rem;
    margin-bottom: 20px;
}

.explore-label {
    color: var(--sage);
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 2px;
}

/* INDIVIDUAL ECOSYSTEM BACKGROUNDS */

.ecosystem-card[data-ecosystem="rainforest"] {
    background-image:
        url('https://images.unsplash.com/photo-1516026672322-bc52d61a55d5');
}

.ecosystem-card[data-ecosystem="ocean"] {
    background-image:
        url('https://images.unsplash.com/photo-1518837695005-2083093ee35b');
}

.ecosystem-card[data-ecosystem="grassland"] {
    background-image:
        url('https://images.unsplash.com/photo-1509316785289-025f5b846b35');
}

.ecosystem-card[data-ecosystem="forest"] {
    background-image:
        url('https://images.unsplash.com/photo-1448375240586-882707db888b');
}

/* ECOSYSTEM INFORMATION */

.ecosystem-information {
    padding: 110px 10%;
    background: var(--cream);
    color: var(--forest);
}

.ecosystem-information .eyebrow {
    color: #71886b;
}

.ecosystem-information h2 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2.5rem, 5vw, 4rem);
    font-weight: 500;
    margin-bottom: 25px;
}

.ecosystem-information > p:not(.eyebrow) {
    max-width: 700px;
    color: #526157;
}

.connection-facts {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
    margin-top: 55px;
}

.connection-facts div {
    padding: 30px;
    border-top: 2px solid #71886b;
    background: rgba(20,44,36,0.05);
}

.connection-facts h3 {
    color: #71886b;
    font-size: 0.85rem;
    margin-bottom: 15px;
}

.connection-facts p {
    font-family: 'Playfair Display', serif;
    font-size: 1.3rem;
}

/* FOOTER LINK */

footer a {
    display: inline-block;
    margin-top: 15px;
    color: var(--sage);
    text-decoration: none;
}

footer a:hover {
    color: var(--gold);
}

/* MOBILE LAYOUT */

@media (max-width: 768px) {

    .ecosystem-hero {
        min-height: 60vh;
        padding: 85px 7%;
    }

    .ecosystem-selection,
    .ecosystem-information {
        padding: 80px 7%;
    }

    .ecosystem-grid {
        grid-template-columns: 1fr;
    }

    .ecosystem-card {
        min-height: 300px;
    }

    .connection-facts {
        grid-template-columns: 1fr;
    }

}
