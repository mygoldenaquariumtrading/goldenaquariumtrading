/* =================================
   MOBILE NAVIGATION
================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute("aria-expanded", String(isOpen));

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

    document.addEventListener("click", event => {

        if (
            !menuToggle.contains(event.target) &&
            !navLinks.contains(event.target)
        ) {

            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");

        }

    });

}


/* =================================
   THREE LUXURY AQUARIUM FISH
================================= */

const fishLayer = document.getElementById("fishLayer");

if (fishLayer) {

    fishLayer.innerHTML = "";


    /* =================================
       FISH ANIMATION STYLES
    ================================= */

    const fishStyle = document.createElement("style");

    fishStyle.textContent = `

        @keyframes fishFloat {

            0%, 100% {
                translate: 0 0;
            }

            50% {
                translate: 0 -12px;
            }

        }

        @keyframes fishTail {

            0%, 100% {
                transform: rotate(0deg);
            }

            50% {
                transform: rotate(9deg);
            }

        }

        @keyframes fishFin {

            0%, 100% {
                transform: rotate(0deg);
            }

            50% {
                transform: rotate(-5deg);
            }

        }

        .fish {
            animation: fishFloat 5s ease-in-out infinite;
            will-change: transform;
        }

        .fish-two {
            animation-delay: -1.5s;
        }

        .fish-three {
            animation-delay: -3s;
        }

        .fish .fish-tail {
            transform-box: fill-box;
            transform-origin: right center;
            animation: fishTail 1.2s ease-in-out infinite;
        }

        .fish .fish-fin {
            transform-box: fill-box;
            transform-origin: center;
            animation: fishFin 2s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {

            .fish,
            .fish .fish-tail,
            .fish .fish-fin {
                animation: none !important;
            }

        }

    `;

    document.head.appendChild(fishStyle);


    /* =================================
       FISH COLOURS
    ================================= */

    const fishShapes = [

        {
            body: ["#f4f5f2", "#b8c9d8", "#718da6"],
            tail: ["#dce9f0", "#91abc0"],
            fin: ["#e8f4fa", "#8caec5"],
            highlight: "#ffffff",
            gill: "#718da6"
        },

        {
            body: ["#f4d3c0", "#d69b82", "#986b61"],
            tail: ["#edb9a0", "#ae796b"],
            fin: ["#f5d4c2", "#bd8978"],
            highlight: "#fff0e8",
            gill: "#986b61"
        },

        {
            body: ["#c6e2ee", "#72a6c0", "#416b88"],
            tail: ["#b5d7e8", "#668da8"],
            fin: ["#d4edf5", "#729db7"],
            highlight: "#eafaff",
            gill: "#416b88"
        }

    ];


    /* =================================
       CREATE FISH
    ================================= */

    function createFish(type, index) {

        const fish = document.createElement("div");

        fish.className =
            `fish fish-${["one", "two", "three"][index]}`;

        const id = `fishGradient${index}`;


        fish.innerHTML = `

            <svg
                viewBox="0 0 220 130"
                width="100%"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
            >

                <defs>

                    <linearGradient
                        id="${id}Body"
                        x1="0"
                        y1="0"
                        x2="0.8"
                        y2="1"
                    >

                        <stop offset="0%" stop-color="${type.body[0]}"/>
                        <stop offset="45%" stop-color="${type.body[1]}"/>
                        <stop offset="100%" stop-color="${type.body[2]}"/>

                    </linearGradient>


                    <linearGradient
                        id="${id}Tail"
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="1"
                    >

                        <stop offset="0%" stop-color="${type.tail[0]}"/>
                        <stop offset="100%" stop-color="${type.tail[1]}"/>

                    </linearGradient>


                    <linearGradient
                        id="${id}Fin"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                    >

                        <stop offset="0%" stop-color="${type.fin[0]}" stop-opacity=".9"/>
                        <stop offset="100%" stop-color="${type.fin[1]}" stop-opacity=".5"/>

                    </linearGradient>


                    <radialGradient id="${id}Glow">

                        <stop offset="0%" stop-color="${type.body[0]}" stop-opacity=".4"/>
                        <stop offset="100%" stop-color="${type.body[0]}" stop-opacity="0"/>

                    </radialGradient>

                </defs>


                <!-- Soft glow -->

                <ellipse
                    cx="115"
                    cy="65"
                    rx="75"
                    ry="43"
                    fill="url(#${id}Glow)"
                />


                <!-- Flowing tail -->

                <g class="fish-tail">

                    <path
                        d="M57 65
                           C35 45 17 27 5 19
                           C12 43 14 54 14 65
                           C14 77 12 88 5 111
                           C26 99 42 83 57 65Z"
                        fill="url(#${id}Tail)"
                        opacity=".95"
                    />

                    <path
                        d="M48 65 Q24 43 10 25"
                        fill="none"
                        stroke="${type.highlight}"
                        stroke-width="1.5"
                        opacity=".6"
                    />

                    <path
                        d="M48 65 Q24 88 10 105"
                        fill="none"
                        stroke="${type.highlight}"
                        stroke-width="1.5"
                        opacity=".5"
                    />

                </g>


                <!-- Upper fin -->

                <path
                    class="fish-fin"
                    d="M66 42
                       Q82 12 111 17
                       Q130 20 145 42
                       Q112 32 85 45Z"
                    fill="url(#${id}Fin)"
                    stroke="${type.body[0]}"
                    stroke-width="1"
                    opacity=".9"
                />


                <!-- Main body -->

                <path
                    d="M48 65
                       C62 29 112 25 151 43
                       C168 50 179 58 188 65
                       C179 73 168 81 151 87
                       C112 105 62 101 48 65Z"
                    fill="url(#${id}Body)"
                    stroke="${type.body[0]}"
                    stroke-width="1.2"
                />


                <!-- Lower fin -->

                <path
                    class="fish-fin"
                    d="M82 91
                       Q104 116 135 102
                       Q146 97 153 85
                       Q119 98 94 87Z"
                    fill="url(#${id}Fin)"
                    stroke="${type.fin[1]}"
                    stroke-width="1"
                />


                <!-- Scale details -->

                <g
                    fill="none"
                    stroke="${type.highlight}"
                    stroke-width="1"
                    opacity=".45"
                >

                    <path d="M84 51 Q94 62 84 73"/>
                    <path d="M101 43 Q112 62 101 82"/>
                    <path d="M119 42 Q130 62 119 85"/>
                    <path d="M137 47 Q146 63 137 80"/>

                </g>


                <!-- Gill -->

                <path
                    d="M153 48 Q165 65 153 82"
                    fill="none"
                    stroke="${type.gill}"
                    stroke-width="1.5"
                    opacity=".6"
                />


                <!-- Eye -->

                <circle
                    cx="174"
                    cy="59"
                    r="5"
                    fill="#17202a"
                />

                <circle
                    cx="175.5"
                    cy="57.5"
                    r="1.8"
                    fill="#ffffff"
                />


                <!-- Body highlight -->

                <path
                    d="M75 47 Q110 29 143 46"
                    fill="none"
                    stroke="${type.highlight}"
                    stroke-width="3"
                    stroke-linecap="round"
                    opacity=".55"
                />


                <!-- Mouth -->

                <path
                    d="M185 69 Q191 71 195 68"
                    fill="none"
                    stroke="${type.gill}"
                    stroke-width="1.3"
                    stroke-linecap="round"
                />

            </svg>

        `;

        fishLayer.appendChild(fish);

        return fish;

    }


    const fishes = fishShapes.map(createFish);


    /* =================================
       ORIGINAL SCROLL MOVEMENT
    ================================= */

    let previousScroll = window.scrollY;

    let scrollDistance = 0;

    let animationFrame = null;


    // Increased movement sensitivity.

    const directions = [1, -1, 1];

    const speeds = [0.9, 0.85, 0.8];

    const fishPositions = [0, 0, 0];


    // Small vertical differences to avoid overlapping.

    const verticalOffsets = [0, 16, -14];


    function updateFish() {

        fishes.forEach((fish, index) => {

            const sway = Math.sin(
                scrollDistance * 0.008 + index
            ) * 9;

            // Rose-copper fish faces left.

            const facingDirection = index === 1 ? -1 : 1;

            fish.style.transform =
                `translate3d(
                    ${fishPositions[index]}px,
                    ${sway + verticalOffsets[index]}px,
                    0
                ) scaleX(${facingDirection})`;

        });

        animationFrame = null;

    }


    window.addEventListener("scroll", () => {

        const currentScroll = window.scrollY;

        const difference = currentScroll - previousScroll;

        previousScroll = currentScroll;

        scrollDistance += difference;


        fishes.forEach((fish, index) => {

            fishPositions[index] +=
                difference * speeds[index] * directions[index];


            if (fishPositions[index] > 700) {
                fishPositions[index] = -700;
            }

            if (fishPositions[index] < -700) {
                fishPositions[index] = 700;
            }

        });


        if (!animationFrame) {

            animationFrame = requestAnimationFrame(updateFish);

        }

    }, { passive: true });

}
