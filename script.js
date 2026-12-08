
document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menu-toggle");

    const navLinks = document.querySelectorAll(
        '.nav-links a, .logo, .hero-button, .about-button, .explore-next-link, .join-button'
    );

    const sections = document.querySelectorAll("main > section");

    // Detect mobile screen
    function isMobile() {
        return window.innerWidth <= 768;
    }

    function showSection(sectionId, updateHistory = true) {

        const selectedSection = document.getElementById(sectionId);

        if (!selectedSection || !selectedSection.matches("main > section")) {
            return;
        }

        // Desktop: show all sections
        if (!isMobile()) {

            sections.forEach(section => {
                section.classList.add("active-section");
                section.style.display = "";
            });

            if (updateHistory) {
                history.pushState(null, "", "#" + sectionId);
            }

            selectedSection.scrollIntoView({ behavior: "smooth" });

            return;
        }

        // Mobile: show only selected section
        sections.forEach(section => {
            section.classList.remove("active-section");
            section.style.display = "none";
        });

        selectedSection.classList.add("active-section");
        selectedSection.style.display = "block";

        if (menuToggle) {
            menuToggle.checked = false;
        }

        if (updateHistory) {
            history.pushState(null, "", "#" + sectionId);
        }

        window.scrollTo(0, 0);
    }

    // Navigation clicks
    navLinks.forEach(link => {

        link.addEventListener("click", function (event) {

            const href = this.getAttribute("href");

            if (!href || !href.startsWith("#")) return;

            const sectionId = href.substring(1);

            const targetSection = document.getElementById(sectionId);

            if (targetSection && targetSection.matches("main > section")) {
                event.preventDefault();
                showSection(sectionId);
            }

        });

    });

    // Browser back and forward
    window.addEventListener("popstate", function () {

        const sectionId = window.location.hash.substring(1) || "home";

        showSection(sectionId, false);

    });

    // Initial setup
    if (isMobile()) {

        const initialSection = window.location.hash.substring(1) || "home";
        showSection(initialSection, false);

    } else {

        sections.forEach(section => {
            section.classList.add("active-section");
            section.style.display = "";
        });

    }

    // Handle screen resizing
    window.addEventListener("resize", function () {

        if (!isMobile()) {

            sections.forEach(section => {
                section.classList.add("active-section");
                section.style.display = "";
            });

        } else {

            const sectionId = window.location.hash.substring(1) || "home";
            showSection(sectionId, false);

        }

    });

});
