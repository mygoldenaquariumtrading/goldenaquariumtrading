/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
    });
});


/* THREE AQUARIUM FISH */

const fishLayer = document.getElementById("fishLayer");

const fishShapes = [
    { color: "#d9b45f", tail: "#b88d42", y: 0 },
    { color: "#b6c8d8", tail: "#7f9eb8", y: 1 },
    { color: "#d8a878", tail: "#a87952", y: 2 }
];

function createFish(fish, index) {
    const wrapper = document.createElement("div");
    wrapper.className = `fish fish-${["one", "two", "three"][index]}`;

    const direction = index === 1 ? -1 : 1;

    const svg = `
<svg viewBox="0 0 180 100" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
        <linearGradient id="body${index}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${fish.color}" stop-opacity=".95"/>
            <stop offset="100%" stop-color="${fish.tail}" stop-opacity=".65"/>
        </linearGradient>
    </defs>
    <g transform="${direction === -1 ? "translate(180 0) scale(-1 1)" : ""}">
        <path d="M42 50 L9 25 Q18 50 9 75 L42 50" fill="${fish.tail}" opacity=".85"/>
        <path d="M35 50 C54 16 112 16 145 50 C112 84 54 84 35 50Z" fill="url(#body${index})"/>
        <path d="M65 27 Q88 3 116 25" fill="none" stroke="${fish.color}" stroke-width="4" opacity=".55"/>
        <path d="M65 73 Q88 97 116 75" fill="none" stroke="${fish.tail}" stroke-width="4" opacity=".65"/>
        <path d="M87 31 Q108 50 87 69" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2"/>
        <circle cx="127" cy="43" r="3.2" fill="#07111c"/>
        <circle cx="128" cy="42" r="1" fill="#fff"/>
    </g>
</svg>`;

    wrapper.innerHTML = svg;
    fishLayer.appendChild(wrapper);

    return wrapper;
}

const fishes = fishShapes.map((fish, index) => createFish(fish, index));


/* SCROLL-CONTROLLED MOVEMENT */

let previousScroll = window.scrollY;
let scrollDistance = 0;

const directions = [1, -1, 1];
const speeds = [0.9, 0.9, 0.9];
const fishPositions = [0, 0, 0];

window.addEventListener("scroll", () => {
    const currentScroll = window.scrollY;
    const difference = currentScroll - previousScroll;

    scrollDistance += difference;

    fishes.forEach((fish, index) => {
        fishPositions[index] += difference * speeds[index] * directions[index];

        const sway = Math.sin(scrollDistance * 0.008 + index) * 9;

        const x = fishPositions[index];
        const y = sway;

        fish.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });

    previousScroll = currentScroll;
}, { passive: true });
