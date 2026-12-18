const navbar = document.querySelector(".navbar");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".nav-links a");

menuToggle.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("menu-open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("menu-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
});

// ABOUT SECTION SCROLL ANIMATION

const aboutSection = document.querySelector(".about");

if (aboutSection) {
    const aboutObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                aboutSection.classList.add("is-visible");

                // Animate only once
                observer.unobserve(aboutSection);
            }
        });
    }, {
        threshold: 0.25
    });

    aboutObserver.observe(aboutSection);
}

// SERVICES SECTION SCROLL ANIMATION

const servicesSection = document.querySelector(".services");

if (servicesSection) {
    const servicesObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                servicesSection.classList.add("is-visible");

                // Animate only once
                observer.unobserve(servicesSection);
            }
        });
    }, {
        threshold: 0.2
    });

    servicesObserver.observe(servicesSection);
}

// PORTFOLIO VIDEO PLAYER
const videoModal = document.getElementById("videoModal");
const portfolioVideo = document.getElementById("portfolioVideo");
const videoClose = document.getElementById("videoClose");

const portfolioButtons = document.querySelectorAll(".portfolio-play");

portfolioButtons.forEach(button => {
    button.addEventListener("click", () => {
        const videoSource = button.dataset.video;

        portfolioVideo.src = videoSource;
        videoModal.classList.add("active");
        document.body.style.overflow = "hidden";

        portfolioVideo.play();
    });
});

function closePortfolioVideo() {
    portfolioVideo.pause();
    portfolioVideo.removeAttribute("src");
    portfolioVideo.load();

    videoModal.classList.remove("active");
    document.body.style.overflow = "";
}

videoClose.addEventListener("click", closePortfolioVideo);

videoModal.addEventListener("click", event => {
    if (event.target === videoModal) {
        closePortfolioVideo();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && videoModal.classList.contains("active")) {
        closePortfolioVideo();
    }
});


// PORTFOLIO SCROLL ANIMATION
const portfolioSection = document.querySelector(".portfolio");

if (portfolioSection) {
    const portfolioObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    portfolioSection.classList.add("is-visible");
                    observer.unobserve(portfolioSection);
                }
            });
        },
        { threshold: 0.2 }
    );

    portfolioObserver.observe(portfolioSection);
}

// PROCESS SCROLL ANIMATION

const processSection = document.querySelector(".process");

if (processSection) {
    const processObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    processSection.classList.add("is-visible");
                    observer.unobserve(processSection);
                }
            });
        },
        { threshold: 0.2 }
    );

    processObserver.observe(processSection);
}  

// FINAL CTA SCROLL ANIMATION

const finalCta = document.querySelector(".final-cta");

if (finalCta) {
    const ctaObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    finalCta.classList.add("is-visible");
                    observer.unobserve(finalCta);
                }
            });
        },
        { threshold: 0.2 }
    );

    ctaObserver.observe(finalCta);
}

// FOOTER SCROLL ANIMATION

const siteFooter = document.querySelector(".site-footer");

if (siteFooter) {
    const footerObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    siteFooter.classList.add("is-visible");
                    observer.unobserve(siteFooter);
                }
            });
        },
        { threshold: 0.1 }
    );

    footerObserver.observe(siteFooter);
}


// HERO INTRO VIDEO

const introButton = document.getElementById("introButton");
const introModal = document.getElementById("introModal");
const introVideo = document.getElementById("introVideo");
const introClose = document.getElementById("introClose");

introButton.addEventListener("click", function (event) {
    event.preventDefault();

    introModal.classList.add("active");
    document.body.style.overflow = "hidden";

    introVideo.play();
});

function closeIntroVideo() {
    introVideo.pause();
    introVideo.currentTime = 0;

    introModal.classList.remove("active");
    document.body.style.overflow = "";
}

introClose.addEventListener("click", closeIntroVideo);

introModal.addEventListener("click", function (event) {
    if (event.target === introModal) {
        closeIntroVideo();
    }
});

document.addEventListener("keydown", function (event) {
    if (
        event.key === "Escape" &&
        introModal.classList.contains("active")
    ) {
        closeIntroVideo();
    }
});


// HERO PLAY BUTTON — OPEN INTRO VIDEO

const heroPlayButton = document.getElementById("heroPlayButton");

heroPlayButton.addEventListener("click", function () {
    introButton.click();
});