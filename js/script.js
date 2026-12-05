
 // ==============================
 // WEBSITE SECTIONS
 // ==============================

const sections = [
    "navbar",
    "home",
    "history",
    "types",
    "techniques",
    "shelter",
    "hazards",
    "records",
    "clubs",
    "stories",
    "gallery",
    "latest",
    "guidelines",
    "footer"
];


// ==============================
// REFRESH: SCROLL TO TOP
// ==============================

const navigation = performance.getEntriesByType("navigation")[0];

if (navigation && navigation.type === "reload") {
    history.scrollRestoration = "manual";

    if (!window.location.hash) {
        window.scrollTo(0, 0);
    }
}


// ==============================
// LOAD WEBSITE SECTIONS
// ==============================

Promise.all(

    sections.map(section => {

        return fetch(`sections/${section}.html?v=20261205-hazards`, {
            cache: "no-store"
        })

            .then(response => {

                if (!response.ok) {
                    throw new Error(`Could not load ${section}.html`);
                }

                return response.text();

            })

            .then(data => {

                // Find section container
                const sectionContainer = document.getElementById(section);

                if (!sectionContainer) {
                    console.error(`Container not found: ${section}`);
                    return;
                }

                // Insert HTML
                sectionContainer.innerHTML = data;

            })

            .catch(error => {

                console.error(`Error loading ${section}:`, error);

            });

    })

).then(() => {

    if (window.location.hash) {
        const targetSection = document.getElementById(
            window.location.hash.slice(1)
        );

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: "instant",
                block: "start"
            });
        }
    }

    // ==============================
    // CLUBS LOCATION MAP
    // ==============================

    initClubsMap();


    // ==============================
    // NAVBAR FUNCTIONALITY
    // ==============================

    const navLinks = document.querySelectorAll(
        "#navbar .navbar-nav .nav-link"
    );

    const navbarMenu = document.getElementById("mainNavbar");


    // ==============================
    // NAVBAR CLICK FUNCTIONALITY
    // ==============================

    navLinks.forEach(link => {

        link.addEventListener("click", function () {

            navLinks.forEach(item => {
                item.classList.remove("active");
            });

            this.classList.add("active");


            // Close mobile menu
            if (window.innerWidth < 1400 && navbarMenu && window.bootstrap) {

                const bsCollapse =
                    window.bootstrap.Collapse.getOrCreateInstance(navbarMenu);

                bsCollapse.hide();

            }

        });

    });


    // ==============================
    // SCROLL SPY FUNCTIONALITY
    // ==============================

    const contentSections = Array.from(navLinks)

        .map(link => {

            const href = link.getAttribute("href");

            if (!href || !href.includes("#")) {
                return null;
            }

            const sectionId = href.split("#").pop();

            const sectionElement = document.getElementById(sectionId);

            if (!sectionElement) {
                return null;
            }

            return {
                link: link,
                section: sectionElement
            };

        })

        .filter(item => item !== null);


    // Find current section while scrolling
    function updateActiveLink() {

        const navbar = document.querySelector("#navbar .navbar");

        const navbarHeight = navbar ? navbar.offsetHeight : 0;

        const scrollPosition =
            window.scrollY + navbarHeight + 30;

        let currentSection = contentSections[0];


        contentSections.forEach(item => {

            const sectionTop =
                item.section.getBoundingClientRect().top + window.scrollY;

            if (scrollPosition >= sectionTop) {
                currentSection = item;
            }

        });


        // Remove active class from all links
        navLinks.forEach(link => {
            link.classList.remove("active");
        });


        // Add active class to current section link
        if (currentSection) {
            currentSection.link.classList.add("active");
        }

    }


    // Run when scrolling
    window.addEventListener("scroll", updateActiveLink, {
        passive: true
    });


    // Run when screen size changes
    window.addEventListener("resize", updateActiveLink);


    // Initial active link
    updateActiveLink();


    // ==============================
    // REFRESH POSITION FIX
    // ==============================

    if (navigation && navigation.type === "reload" && !window.location.hash) {

        window.scrollTo(0, 0);

        updateActiveLink();

    }

});


// ==============================
// HOME SECTION FUNCTIONALITY
// ==============================


// ==============================
// HISTORY SECTION FUNCTIONALITY
// ==============================


// ==============================
// TYPES / STYLES FUNCTIONALITY
// ==============================


// ==============================
// TECHNIQUES SECTION FUNCTIONALITY
// ==============================


// ==============================
// SHELTER SECTION FUNCTIONALITY
// ==============================


// ==============================
// HAZARDS SECTION FUNCTIONALITY
// ==============================


// ==============================
// RECORDS SECTION FUNCTIONALITY
// ==============================

// NO NEED


// ==============================
// CLUBS SECTION FUNCTIONALITY
// ==============================


// =====================================
// CLUBS LOCATION MAP
// =====================================

function initClubsMap() {

    // Find map container
    const mapElement = document.getElementById("clubs-map");


    // Check if map container exists
    if (!mapElement) {
        console.error("Clubs map container not found!");
        return;
    }


    // Check if Leaflet is loaded
    if (typeof L === "undefined") {
        console.error("Leaflet library is not loaded!");
        return;
    }


    // Create map
    const map = L.map("clubs-map").setView([30, 25], 2);


    // Load OpenStreetMap
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {

        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19

    }).addTo(map);


    // =====================================
    // USA CLUB
    // =====================================

    const usaMarker = L.marker([39.7555, -105.2211]).addTo(map);

    usaMarker.bindPopup(`
        <h3>American Alpine Club</h3>
        <p>United States</p>
        <a href="https://americanalpineclub.org/"
           target="_blank"
           rel="noopener noreferrer">
            Visit Organization
        </a>
    `);


    // =====================================
    // UK CLUB
    // =====================================

    const ukMarker = L.marker([51.5072, -0.1276]).addTo(map);

    ukMarker.bindPopup(`
        <h3>The Alpine Club</h3>
        <p>United Kingdom</p>
        <a href="https://www.alpine-club.org.uk/"
           target="_blank"
           rel="noopener noreferrer">
            Visit Organization
        </a>
    `);


    // =====================================
    // PAKISTAN CLUB
    // =====================================

    const pakistanMarker = L.marker([33.6844, 73.0479]).addTo(map);

    pakistanMarker.bindPopup(`
        <h3>Alpine Club of Pakistan</h3>
        <p>Pakistan</p>
        <a href="https://alpineclub.pk/"
           target="_blank"
           rel="noopener noreferrer">
            Visit Organization
        </a>
    `);

}


// ==============================
// SUCCESS STORIES FUNCTIONALITY
// ==============================


// ==============================
// GALLERY SECTION FUNCTIONALITY
// ==============================


// ==============================
// LATEST DEVELOPMENTS FUNCTIONALITY
// ==============================


// ==============================
// GUIDELINES SECTION FUNCTIONALITY
// ==============================


// ==============================
// FOOTER FUNCTIONALITY
// ==============================
