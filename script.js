document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menu-toggle");

    const navLinks = document.querySelectorAll(
        '.nav-links a, .logo, .hero-button, .about-button, .explore-next-link, .join-button'
    );

    const sections = document.querySelectorAll("main > section");

    function showSection(sectionId, updateHistory = true) {

        const selectedSection = document.getElementById(sectionId);

        if (!selectedSection || !selectedSection.matches("main > section")) {
            return;
        }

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

    navLinks.forEach(link => {
        link.addEventListener("click", function (event) {

            const href = this.getAttribute("href");

            if (!href || !href.startsWith("#")) return;

            const sectionId = href.substring(1);

            if (document.getElementById(sectionId)?.matches("main > section")) {
                event.preventDefault();
                showSection(sectionId);
            }

        });
    });

    window.addEventListener("popstate", function () {
        const sectionId = window.location.hash.substring(1) || "home";
        showSection(sectionId, false);
    });

    const initialSection = window.location.hash.substring(1) || "home";
    showSection(initialSection, false);

});
