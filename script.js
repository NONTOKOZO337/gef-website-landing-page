/* =========================================================
   GEF ESWATINI — INTERACTIONS
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       FIXED HEADER
    ========================== */

    const header = document.getElementById("siteHeader");

    function updateHeader() {
        if (window.scrollY > 30) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

    updateHeader();
    window.addEventListener("scroll", updateHeader);


    /* =========================
       MOBILE MENU
    ========================== */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");

            menuToggle.classList.toggle("open", isOpen);
            menuToggle.setAttribute("aria-expanded", isOpen);
        });

        document.querySelectorAll(".nav-link").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                menuToggle.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }


    /* =========================
       ACTIVE NAV LINK
    ========================== */

    const sections = document.querySelectorAll("main section[id]");
    const navItems = document.querySelectorAll(".nav-link");

    const navObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navItems.forEach(item => {
                        item.classList.toggle(
                            "active",
                            item.getAttribute("href") === `#${entry.target.id}`
                        );
                    });
                }
            });
        },
        {
            rootMargin: "-35% 0px -55% 0px"
        }
    );

    sections.forEach(section => navObserver.observe(section));


    /* =========================
       SCROLL REVEAL
    ========================== */

    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => revealObserver.observe(element));


    /* =========================
       GALLERY SLIDESHOW
    ========================== */

    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".gallery-dot");
    const previous = document.getElementById("prevSlide");
    const next = document.getElementById("nextSlide");

    let currentSlide = 0;
    let slideshowTimer;

    function showSlide(index) {
        if (!slides.length) return;

        currentSlide = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === currentSlide);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentSlide);
        });
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function previousSlide() {
        showSlide(currentSlide - 1);
    }

    function startSlideshow() {
        clearInterval(slideshowTimer);
        slideshowTimer = setInterval(nextSlide, 5000);
    }

    if (slides.length) {
        showSlide(0);
        startSlideshow();
    }

    next?.addEventListener("click", () => {
        nextSlide();
        startSlideshow();
    });

    previous?.addEventListener("click", () => {
        previousSlide();
        startSlideshow();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            showSlide(index);
            startSlideshow();
        });
    });


    /* =========================
       PROJECT ITEM INTERACTION
    ========================== */

    const projectItems = document.querySelectorAll(".project-item");

    projectItems.forEach(item => {
        item.addEventListener("click", () => {
            projectItems.forEach(project => project.classList.remove("active"));
            item.classList.add("active");
        });
    });


    /* =========================
       CONTACT FORM DEMO
    ========================== */

    const contactForm = document.getElementById("contactForm");
    const formSuccess = document.getElementById("formSuccess");

    contactForm?.addEventListener("submit", event => {
        event.preventDefault();

        formSuccess.classList.add("show");

        contactForm.reset();

        setTimeout(() => {
            formSuccess.classList.remove("show");
        }, 6000);
    });


    /* =========================
       CURRENT YEAR
    ========================== */

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});
