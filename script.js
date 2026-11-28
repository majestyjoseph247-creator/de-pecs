
document.addEventListener("DOMContentLoaded", () => {
    // Mobile navigation
    const menuToggle = document.querySelector(
        ".menu-toggle, .hamburger, #menu-toggle"
    );

    const navigation = document.querySelector(
        "nav, .nav-links, .navbar-menu"
    );

    if (menuToggle && navigation) {
        menuToggle.addEventListener("click", () => {
            navigation.classList.toggle("active");

            const isOpen = navigation.classList.contains("active");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });
    }

    // Close mobile menu after clicking a navigation link
    if (navigation) {
        navigation.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navigation.classList.remove("active");

                if (menuToggle) {
                    menuToggle.setAttribute("aria-expanded", "false");
                }
            });
        });
    }

    // Smooth scrolling for internal links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // Back to top button
    const backToTop = document.querySelector(
        "#backToTop, .back-to-top"
    );

    if (backToTop) {
        window.addEventListener("scroll", () => {
            backToTop.classList.toggle(
                "show",
                window.scrollY > 400
            );
        });

        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // Current year in footer
    const yearElements = document.querySelectorAll(
        "#year, .current-year"
    );

    yearElements.forEach(element => {
        element.textContent = new Date().getFullYear();
    });

    // Newsletter form feedback
    const newsletterForm = document.querySelector(
        "#newsletterForm, .newsletter-form"
    );

    if (newsletterForm) {
        newsletterForm.addEventListener("submit", event => {
            event.preventDefault();

            alert(
                "Thank you for your interest in DE-PECS!"
            );

            newsletterForm.reset();
        });
    }

    console.log("DE-PECS website JavaScript loaded successfully.");
});
