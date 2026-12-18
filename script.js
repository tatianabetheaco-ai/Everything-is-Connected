
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&display=swap');

:root {
    --forest: #142c24;
    --deep: #0c1d18;
    --sage: #a5b99a;
    --cream: #f1eee4;
    --gold: #d6b77a;
    --muted: #a9b5a9;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    background: var(--deep);
    color: var(--cream);
    font-family: 'DM Sans', sans-serif;
    line-height: 1.7;
}

/* HEADER */

.site-header {
    width: 100%;
    padding: 25px 7%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: var(--deep);
    border-bottom: 1px solid rgba(255,255,255,0.08);
}

.logo {
    color: var(--cream);
    text-decoration: none;
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 2px;
}

.logo span {
    color: var(--sage);
}

.navigation {
    display: flex;
    gap: 35px;
}

.navigation a {
    color: var(--muted);
    text-decoration: none;
    font-size: 0.85rem;
    transition: color 0.3s ease;
}

.navigation a:hover {
    color: var(--gold);
}

/* HERO SECTION */

.hero {
    min-height: 85vh;
    padding: 100px 10%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    position: relative;
    overflow: hidden;

    background:
        linear-gradient(90deg, rgba(12,29,24,0.95), rgba(12,29,24,0.55)),
        url('https://images.unsplash.com/photo-1448375240586-882707db888b')
        center/cover no-repeat;
}

.hero-content {
    max-width: 800px;
    position: relative;
    z-index: 1;
}

.eyebrow {
    color: var(--sage);
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 3px;
    margin-bottom: 25px;
}

.hero h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(3.5rem, 9vw, 7.5rem);
    line-height: 1.05;
    font-weight: 500;
    margin-bottom: 30px;
}

.hero h1 span {
    color: var(--sage);
    font-style: italic;
}

.hero-description {
    color: #d0d6ce;
    max-width: 520px;
    font-size: 1.05rem;
    margin-bottom: 35px;
}

.hero-button {
    display: inline-block;
    background: var(--sage);
    color: var(--deep);
    padding: 15px 25px;
    text-decoration: none;
    font-weight: 700;
    font-size: 0.85rem;
    transition: all 0.3s ease;
}

.hero-button:hover {
    background: var(--gold);
    transform: translateY(-3px);
}

.hero-note {
    position: absolute;
    right: 8%;
    bottom: 35px;
    color: var(--muted);
    font-size: 0.75rem;
    max-width: 180px;
}

.hero-note span {
    color: var(--gold);
    display: block;
    margin-bottom: 8px;
}

/* INTRODUCTION */

.introduction {
    padding: 120px 12%;
    text-align: center;
    background: var(--cream);
    color: var(--forest);
}

.introduction .eyebrow {
    color: #647b62;
}

.introduction h2,
.explore-section h2,
.threats-section h2,
.impact-section h2 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2.5rem, 5vw, 4.5rem);
    font-weight: 500;
    line-height: 1.15;
    margin-bottom: 25px;
}

.introduction h2 span {
    font-style: italic;
    color: #71886b;
}

.introduction > p:last-child {
    max-width: 650px;
    margin: 0 auto;
    color: #526157;
}

/* EXPLORATION SECTION */

.explore-section {
    padding: 110px 8%;
    background: var(--forest);
}

.explore-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
    margin-top: 50px;
}

.explore-card {
    padding: 40px 30px;
    min-height: 260px;
    border: 1px solid rgba(255,255,255,0.15);
    background: rgba(255,255,255,0.03);
    transition: all 0.3s ease;
}

.explore-card:hover {
    background: rgba(165,185,154,0.12);
    transform: translateY(-6px);
    border-color: var(--sage);
}

.explore-card span {
    color: var(--gold);
    font-size: 0.8rem;
}

.explore-card h3 {
    font-family: 'Playfair Display', serif;
    font-size: 1.8rem;
    margin: 30px 0 12px;
}

.explore-card p {
    color: var(--muted);
    font-size: 0.9rem;
}

/* THREATS SECTION */

.threats-section {
    padding: 110px 10%;
    background: #e9e6da;
    color: var(--forest);
}

.threats-section .eyebrow {
    color: #71886b;
}

.threats-section > p:not(.eyebrow) {
    max-width: 600px;
    color: #526157;
}

.threat-list {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
    margin-top: 45px;
}

.threat-list p {
    padding: 25px;
    border-left: 3px solid #71886b;
    background: rgba(20,44,36,0.06);
    font-weight: 600;
}

/* IMPACT SECTION */

.impact-section {
    padding: 120px 10%;
    text-align: center;
    background: var(--deep);
}

.impact-section > p:not(.eyebrow) {
    max-width: 600px;
    margin: 0 auto 35px;
    color: var(--muted);
}

/* FOOTER */

footer {
    padding: 35px 7%;
    text-align: center;
    border-top: 1px solid rgba(255,255,255,0.1);
    color: var(--muted);
    font-size: 0.8rem;
}

footer p:first-child {
    color: var(--cream);
    font-weight: 700;
    letter-spacing: 2px;
    margin-bottom: 8px;
}

/* MOBILE RESPONSIVENESS */

@media (max-width: 768px) {

    .site-header {
        flex-direction: column;
        gap: 20px;
    }

    .navigation {
        gap: 18px;
        flex-wrap: wrap;
        justify-content: center;
    }

    .hero {
        min-height: 75vh;
        padding: 80px 7%;
    }

    .hero-note {
        display: none;
    }

    .explore-grid {
        grid-template-columns: 1fr;
    }

    .threat-list {
        grid-template-columns: 1fr;
    }

    .introduction,
    .explore-section,
    .threats-section,
    .impact-section {
        padding: 80px 7%;
    }
}

@media (prefers-reduced-motion: reduce) {
    html {
        scroll-behavior: auto;
    }

    *,
    *::before,
    *::after {
        transition-duration: 0.01ms !important;
        animation-duration: 0.01ms !important;
    }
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
