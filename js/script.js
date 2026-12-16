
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
// REFRESH: SCROLL TO HOME
// ==============================

const navigation = performance.getEntriesByType("navigation")[0];

const isReload = navigation && navigation.type === "reload";

if (isReload) {

    // Disable browser scroll restoration
    history.scrollRestoration = "manual";

    // Remove previous section hash on reload
    if (window.location.hash) {
        history.replaceState(
            null,
            "",
            window.location.pathname + window.location.search
        );
    }

    // Set initial scroll position to top
    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}


// ==============================
// LOAD WEBSITE SECTIONS
// ==============================

Promise.all(
    sections.map(section => {
        return fetch(`sections/${section}.html?v=20261212-hazards`, {
            cache: "no-store"
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Could not load ${section}.html`);
                }

                return response.text();
            })
            .then(data => {
                const sectionContainer = document.getElementById(section);

                if (!sectionContainer) {
                    console.error(`Container not found: ${section}`);
                    return;
                }

                sectionContainer.innerHTML = data;
            })
            .catch(error => {
                console.error(`Error loading ${section}:`, error);
            });
    })
).then(() => {

    // ==============================
    // HANDLE SECTION HASH
    // ==============================

    if (!isReload && window.location.hash) {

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

    const navbar = document.querySelector("#navbar .navbar-header");


    // ==============================
    // CONTENT SECTIONS
    // ==============================

    const contentSections = Array.from(navLinks)
        .map(link => {

            const sectionId = link.getAttribute("href").substring(1);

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


    // ==============================
    // SET ACTIVE LINK
    // ==============================

    function setActiveLink(activeLink) {

        navLinks.forEach(link => {
            link.classList.remove("active");
        });

        if (activeLink) {
            activeLink.classList.add("active");
        }

    }


    // ==============================
    // NAVBAR CLICK FUNCTIONALITY
    // ==============================

    navLinks.forEach(link => {

        link.addEventListener("click", function () {

            setActiveLink(this);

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

    function updateActiveLink() {

        const navbarHeight = navbar ? navbar.offsetHeight : 0;

        const scrollPosition = window.scrollY + navbarHeight + 30;

        let currentSection = contentSections[0];

        contentSections.forEach(item => {

            const sectionTop =
                item.section.getBoundingClientRect().top + window.scrollY;

            if (scrollPosition >= sectionTop) {
                currentSection = item;
            }

        });

        if (currentSection) {
            setActiveLink(currentSection.link);
        }

    }


    // ==============================
    // SCROLL EVENT
    // ==============================

    window.addEventListener("scroll", updateActiveLink, {
        passive: true
    });


    // ==============================
    // RESIZE EVENT
    // ==============================

    window.addEventListener("resize", updateActiveLink);


    // ==============================
    // INITIAL ACTIVE LINK
    // ==============================

    updateActiveLink();


    // ==============================
    // REFRESH POSITION FIX
    // ==============================

    if (isReload) {

        // Smoothly return to homepage
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        // Set Home as active navigation link
        const homeLink = document.querySelector(
            '#navbar .navbar-nav .nav-link[href="#home"]'
        );

        setActiveLink(homeLink);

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



/* ==============================
   STORIES MODAL
================================ */

const storyData = {

    patience: {
        category: "HIMALAYAS / EXPEDITION",
        title: "The patience of the high mountains",
        image: "assets/images/story-night-mountains.jpg",

        paragraphs: [
            "The mountains teach us a lesson that cannot be learned in a classroom: patience. Every expedition begins with preparation, determination and respect for nature.",

            "As climbers move higher, the environment becomes more demanding. The air gets thinner, temperatures drop and every step requires careful attention.",

            "Acclimatization is an important part of the journey. Taking time to adjust, listening to experienced guides and understanding the weather can make a major difference.",

            "Sometimes the strongest decision is not to continue. Knowing when to wait or turn back is also a sign of a true mountaineer.",

            "The summit is not always the greatest achievement. Returning safely, learning from the journey and respecting the mountain are what make an expedition meaningful."
        ]
    },

    team: {
        category: "ALPS / TEAMWORK",
        title: "One rope, one team",
        image: "assets/images/story-mountain-team.jpg",

        paragraphs: [
            "In the mountains, no climber succeeds alone. Every member of an expedition plays an important role in keeping the team safe and moving forward.",

            "A rope is more than a piece of climbing equipment. It represents trust, responsibility and the connection between people who depend on each other.",

            "Communication is essential. Climbers must share information, understand instructions and pay attention to the conditions around them.",

            "Experienced guides help teams make informed decisions. Their knowledge and leadership can help climbers face difficult situations with confidence.",

            "At the end of the journey, the greatest achievement is not reaching the summit alone. It is reaching it together and bringing everyone home safely."
        ]
    }

};


/* OPEN STORY */

document.addEventListener("click", function (event) {

    const storyButton = event.target.closest(".story-open-btn");

    if (storyButton) {

        const story = storyData[storyButton.dataset.story];

        if (!story) return;

        const modal = document.getElementById("storyModal");

        if (!modal) return;

        document.getElementById("modalCategory").textContent =
            story.category;

        document.getElementById("modalTitle").textContent =
            story.title;

        document.getElementById("modalImage").innerHTML =
            `<img class="modal-story-image"
            src="${story.image}" alt="${story.title}">`;

        document.getElementById("modalText").innerHTML =
            story.paragraphs.map(paragraph =>
                `<p>${paragraph}</p>`
            ).join("");

        modal.hidden = false;

        document.body.style.overflow = "hidden";
    }

});


/* CLOSE STORY */

document.addEventListener("click", function (event) {

    const modal = document.getElementById("storyModal");

    if (!modal) return;

    if (
        event.target.id === "storyClose" ||
        event.target.id === "storyModal"
    ) {

        modal.hidden = true;

        document.body.style.overflow = "";

    }

});


/* CLOSE WITH ESCAPE KEY */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        const modal = document.getElementById("storyModal");

        if (modal && !modal.hidden) {

            modal.hidden = true;

            document.body.style.overflow = "";

        }

    }

});



// ==============================
// GALLERY SECTION FUNCTIONALITY
// ==============================


// Store the previous scroll position
let galleryScrollPosition = 0;

// Store the currently opened lightbox
let activeGalleryLightbox = null;


// OPEN GALLERY IMAGE
function openGalleryLightbox(lightbox) {

    // Save current page position
    galleryScrollPosition = window.scrollY;

    // Save the opened lightbox
    activeGalleryLightbox = lightbox;

    // Stop background page scrolling
    document.body.style.position = "fixed";
    document.body.style.top = `-${galleryScrollPosition}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";

    // Show the selected image
    lightbox.style.display = "flex";
}


// CLOSE GALLERY IMAGE
function closeGalleryLightbox() {

    // Check if a lightbox is open
    if (!activeGalleryLightbox) {
        return;
    }

    // Hide the image
    activeGalleryLightbox.style.display = "none";

    // Clear the active lightbox
    activeGalleryLightbox = null;

    // Unlock background scrolling
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.left = "";
    document.body.style.right = "";
    document.body.style.width = "";

    // Return to the previous scroll position
    window.scrollTo({
        top: galleryScrollPosition,
        behavior: "instant"
    });

}


// HANDLE GALLERY CLICKS
document.addEventListener("click", function(event) {

    // Check if a gallery image was clicked
    const galleryLink = event.target.closest(".gallery-item");

    if (galleryLink) {

        // Get the image lightbox ID
        const imageID = galleryLink.getAttribute("href");

        // Find the matching lightbox
        const lightbox = document.getElementById(imageID.substring(1));

        // Check if the lightbox exists
        if (lightbox && lightbox.classList.contains("gallery-lightbox")) {

            // Stop the browser from changing the URL hash
            event.preventDefault();

            // Open the image
            openGalleryLightbox(lightbox);
        }

        return;
    }


    // Check if a lightbox is currently open
    if (activeGalleryLightbox) {

        // Close button clicked
        if (event.target.closest(".lightbox-close")) {

            event.preventDefault();
            closeGalleryLightbox();

        }

        // Dark background clicked
        else if (event.target === activeGalleryLightbox) {

            event.preventDefault();
            closeGalleryLightbox();

        }

    }

});


// CLOSE LIGHTBOX WITH ESCAPE KEY
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeGalleryLightbox();

    }

});


// ==============================
// LATEST DEVELOPMENTS FUNCTIONALITY
// ==============================


// ==============================
// GUIDELINES SECTION FUNCTIONALITY
// ==============================


// ==============================
// FOOTER FUNCTIONALITY
// ==============================
