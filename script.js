
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. HOME PAGE LOADER ONLY
    // =====================================

    const introLoader = document.getElementById("introLoader");
    const website = document.getElementById("website");

    if (introLoader && website) {

        const percent = document.getElementById("loaderPercent");
        const progress = document.getElementById("loaderProgress");
        const flash = document.getElementById("cameraFlash");

        document.body.classList.add("loading");

        const duration = 10000;
        const start = Date.now();

        const interval = setInterval(() => {

            const value = Math.min(
                Math.floor(((Date.now() - start) / duration) * 100),
                100
            );

            if (percent) {
                percent.textContent =
                    String(value).padStart(2, "0") + "%";
            }

            if (progress) {
                progress.style.width = value + "%";
            }

            if (value >= 100) {
                clearInterval(interval);
            }

        }, 30);

        setTimeout(() => {
            if (flash) flash.classList.add("flash");
        }, 9650);

        setTimeout(() => {

            introLoader.classList.add("hide");
            website.classList.add("visible");

            document.body.classList.remove("loading");

            setTimeout(() => {
                introLoader.style.display = "none";
            }, 850);

        }, duration);

    }


    // =====================================
    // 2. PAGE ENTRY ANIMATION
    // Other pages have their own entrance.
    // =====================================

    if (!introLoader) {

        document.body.classList.add("page-enter");

        requestAnimationFrame(() => {
            document.body.classList.add("page-ready");
        });

    }


    // =====================================
    // 3. MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const menuClose = document.getElementById("menuClose");
    const navigation = document.getElementById("navigation");

    function closeMenu() {

        if (!navigation || !menuToggle) return;

        navigation.classList.remove("open");
        menuToggle.classList.remove("active");

        document.body.classList.remove("menu-open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        navigation.setAttribute("aria-hidden", "true");

    }

    function openMenu() {

        if (!navigation || !menuToggle) return;

        navigation.classList.add("open");
        menuToggle.classList.add("active");

        document.body.classList.add("menu-open");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");

        navigation.setAttribute("aria-hidden", "false");

    }

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", () => {

            navigation.classList.contains("open")
                ? closeMenu()
                : openMenu();

        });

    }

    if (menuClose) {
        menuClose.addEventListener("click", closeMenu);
    }

    if (navigation) {

        navigation.addEventListener("click", event => {

            if (event.target === navigation) {
                closeMenu();
            }

        });

    }

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });


    // =====================================
    // 4. HEADER SCROLL EFFECT
    // =====================================

    const header = document.getElementById("header");

    function updateHeader() {

        if (!header) return;

        header.classList.toggle("scrolled", window.scrollY > 50);

    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();


    // =====================================
    // 5. SCROLL REVEAL
    // =====================================

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries, obs) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");
                    obs.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => observer.observe(element));

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    // =====================================
    // 6. SOCIAL ICON ANIMATION
    // =====================================

    const socialSection = document.querySelector(".footer-social");
    const socialIcons = document.querySelectorAll(".social-icons a");

    if (socialSection && "IntersectionObserver" in window) {

        const socialObserver = new IntersectionObserver((entries, obs) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    socialIcons.forEach((icon, index) => {

                        icon.animate([
                            {
                                opacity: 0,
                                transform: "translateY(22px) scale(.8)"
                            },
                            {
                                opacity: 1,
                                transform: "translateY(0) scale(1)"
                            }
                        ], {
                            duration: 500,
                            delay: index * 160,
                            fill: "both",
                            easing: "ease-out"
                        });

                    });

                    obs.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.3
        });

        socialObserver.observe(socialSection);

    }


    // =====================================
    // 7. HOME SECTION LINKS
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const id = link.getAttribute("href");

            if (!id || id === "#") return;

            const target = document.querySelector(id);

            if (target) {

                event.preventDefault();

                closeMenu();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // =====================================
    // 8. IMAGE FALLBACK
    // =====================================

    document.querySelectorAll("img").forEach(img => {

        img.addEventListener("error", () => {

            img.style.opacity = "0";

            if (img.parentElement) {
                img.parentElement.classList.add("image-missing");
            }

        });

    });


    // =====================================
    // 9. FINISH
    // =====================================

    console.log("Karnas Imagine page ready.");

});






/* =========================================
   GALLERY PAGE INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const galleryGrid = document.getElementById("galleryGrid");

    // Run only on gallery page
    if (!galleryGrid) return;


    // =====================================
    // 1. CATEGORY FILTERING
    // =====================================

    const filterButtons = document.querySelectorAll(".filter-btn");

    const galleryItems = Array.from(
        galleryGrid.querySelectorAll(".gallery-item")
    );

    const portfolioTotal = document.getElementById("portfolioTotal");

    const galleryEmpty = document.getElementById("galleryEmpty");

    function filterGallery(category) {

        let visibleCount = 0;

        filterButtons.forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.filter === category
            );

        });

        galleryItems.forEach((item, index) => {

            const matches =
                category === "all" ||
                item.dataset.category === category;

            if (matches) {

                item.classList.remove("hidden");

                item.style.animation = "none";

                // Restart entrance animation
                void item.offsetWidth;

                item.style.animation =
                    `galleryItemEnter .55s ${visibleCount * 0.045}s both`;

                visibleCount++;

            } else {

                item.classList.add("hidden");

            }

        });

        if (portfolioTotal) {

            portfolioTotal.textContent =
                `${String(visibleCount).padStart(2, "0")} SELECTED FRAMES`;

        }

        if (galleryEmpty) {

            galleryEmpty.style.display =
                visibleCount === 0 ? "block" : "none";

        }

    }

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterGallery(button.dataset.filter);

        });

    });


    // =====================================
    // 2. LIGHTBOX ELEMENTS
    // =====================================

    const lightbox = document.getElementById("galleryLightbox");

    const lightboxImage = document.getElementById("lightboxImage");

    const lightboxVideo = document.getElementById("lightboxVideo");

    const lightboxClose = document.getElementById("lightboxClose");

    const lightboxPrev = document.getElementById("lightboxPrev");

    const lightboxNext = document.getElementById("lightboxNext");

    const lightboxTitle = document.getElementById("lightboxTitle");

    const lightboxCategory = document.getElementById("lightboxCategory");

    const lightboxCounter = document.getElementById("lightboxCounter");

    let currentIndex = 0;

    let visibleItems = [];

    let lastFocusedElement = null;


    // =====================================
    // 3. GET CURRENT VISIBLE IMAGES
    // =====================================

    function updateVisibleItems() {

        visibleItems = galleryItems.filter(item => {

            return !item.classList.contains("hidden");

        });

    }


    // =====================================
    // 4. OPEN IMAGE OR VIDEO
    // =====================================

    function openLightbox(item) {

        updateVisibleItems();

        currentIndex = visibleItems.indexOf(item);

        if (currentIndex < 0) return;

        lastFocusedElement = document.activeElement;

        showLightboxItem();

        lightbox.classList.add("open");

        lightbox.setAttribute("aria-hidden", "false");

        document.body.classList.add("lightbox-open");

        lightboxClose.focus();

    }


    // =====================================
    // 5. DISPLAY SELECTED ITEM
    // =====================================

    function showLightboxItem() {

        const item = visibleItems[currentIndex];

        if (!item) return;

        const type = item.dataset.type;

        const src = item.dataset.src;

        const title = item.dataset.title;

        const category = item.dataset.category;

        lightboxImage.classList.remove("show");

        lightboxVideo.classList.remove("show");

        lightboxVideo.pause();

        lightboxVideo.removeAttribute("src");

        lightboxVideo.load();

        if (type === "video") {

            lightboxVideo.src = src;

            lightboxVideo.poster = item.dataset.poster || "";

            lightboxVideo.classList.add("show");

        } else {

            lightboxImage.src = src;

            lightboxImage.alt = title;

            lightboxImage.classList.add("show");

        }

        lightboxTitle.textContent = title;

        lightboxCategory.textContent =
            category.replace("-", " ").toUpperCase();

        lightboxCounter.textContent =
            `${String(currentIndex + 1).padStart(2, "0")} / ${String(visibleItems.length).padStart(2, "0")}`;

        lightboxPrev.style.display =
            visibleItems.length > 1 ? "block" : "none";

        lightboxNext.style.display =
            visibleItems.length > 1 ? "block" : "none";

    }


    // =====================================
    // 6. OPEN ON IMAGE CLICK
    // =====================================

    galleryItems.forEach(item => {

        const button = item.querySelector(".gallery-item-button");

        if (button) {

            button.addEventListener("click", () => {

                openLightbox(item);

            });

        }

    });


    // =====================================
    // 7. NEXT IMAGE
    // =====================================

    function nextImage() {

        if (!visibleItems.length) return;

        currentIndex =
            (currentIndex + 1) % visibleItems.length;

        showLightboxItem();

    }


    // =====================================
    // 8. PREVIOUS IMAGE
    // =====================================

    function previousImage() {

        if (!visibleItems.length) return;

        currentIndex =
            (currentIndex - 1 + visibleItems.length) %
            visibleItems.length;

        showLightboxItem();

    }

    lightboxNext.addEventListener("click", nextImage);

    lightboxPrev.addEventListener("click", previousImage);


    // =====================================
    // 9. CLOSE LIGHTBOX
    // =====================================

    function closeLightbox() {

        lightbox.classList.remove("open");

        lightbox.setAttribute("aria-hidden", "true");

        document.body.classList.remove("lightbox-open");

        lightboxVideo.pause();

        lightboxVideo.removeAttribute("src");

        lightboxVideo.load();

        if (lastFocusedElement) {
            lastFocusedElement.focus();
        }

    }

    lightboxClose.addEventListener("click", closeLightbox);


    // Click outside the image to close

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });


    // =====================================
    // 10. KEYBOARD CONTROLS
    // =====================================

    document.addEventListener("keydown", event => {

        if (!lightbox.classList.contains("open")) return;

        if (event.key === "Escape") {

            closeLightbox();

        } else if (event.key === "ArrowRight") {

            nextImage();

        } else if (event.key === "ArrowLeft") {

            previousImage();

        }

    });


    // =====================================
    // 11. MOBILE SWIPE SUPPORT
    // =====================================

    let touchStartX = 0;

    let touchEndX = 0;

    lightbox.addEventListener("touchstart", event => {

        touchStartX = event.changedTouches[0].screenX;

    }, { passive: true });


    lightbox.addEventListener("touchend", event => {

        touchEndX = event.changedTouches[0].screenX;

        const difference = touchEndX - touchStartX;

        if (Math.abs(difference) < 65) return;

        if (difference < 0) {

            nextImage();

        } else {

            previousImage();

        }

    }, { passive: true });


    // =====================================
    // 12. INITIALIZE
    // =====================================

    updateVisibleItems();

    filterGallery("all");

    console.log("Gallery initialized successfully.");

});







/* =========================================
   OUR STORY PAGE INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // Run only on OUR STORY page

    const storyPage = document.querySelector(".story-page");

    if (!storyPage) return;


    // =====================================
    // 1. ANIMATED STATISTICS
    // =====================================

    const counters = document.querySelectorAll(".stat-number");

    function animateCounter(element) {

        const target = Number(element.dataset.count);

        const suffix = element.dataset.suffix || "";

        if (!Number.isFinite(target)) return;

        const duration = 1800;

        const startTime = performance.now();

        function updateCounter(currentTime) {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            // Smooth ease-out effect

            const eased = 1 - Math.pow(1 - progress, 4);

            const current = Math.floor(target * eased);

            element.textContent = current + suffix;

            if (progress < 1) {

                requestAnimationFrame(updateCounter);

            } else {

                element.textContent = target + suffix;

            }

        }

        requestAnimationFrame(updateCounter);

    }


    if ("IntersectionObserver" in window) {

        const counterObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        animateCounter(entry.target);

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.5
            }
        );

        counters.forEach(counter => {

            if (counter.dataset.count !== "∞") {
                counterObserver.observe(counter);
            }

        });

    }


    // =====================================
    // 2. TIMELINE REVEAL
    // =====================================

    const journeyItems = document.querySelectorAll(".journey-item");

    if ("IntersectionObserver" in window) {

        const timelineObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("timeline-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.2
            }
        );

        journeyItems.forEach(item => {

            timelineObserver.observe(item);

        });

    } else {

        journeyItems.forEach(item => {
            item.classList.add("timeline-visible");
        });

    }


    // =====================================
    // 3. IMAGE PARALLAX
    // =====================================

    const parallaxImages = document.querySelectorAll(
        ".story-hero-image, .statement-image, .story-cta-bg"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (window.innerWidth >= 700 && !reducedMotion) {

        let ticking = false;

        function updateParallax() {

            const scrollPosition = window.scrollY;

            parallaxImages.forEach(image => {

                const section = image.parentElement;

                const rect = section.getBoundingClientRect();

                if (rect.bottom > 0 && rect.top < window.innerHeight) {

                    const offset = rect.top * -0.06;

                    image.style.backgroundPositionY =
                        `center calc(50% + ${offset}px)`;

                }

            });

            ticking = false;

        }

        window.addEventListener("scroll", () => {

            if (!ticking) {

                requestAnimationFrame(updateParallax);

                ticking = true;

            }

        }, {
            passive: true
        });

    }


    // =====================================
    // 4. VALUE CARD INTERACTIONS
    // =====================================

    const valueCards = document.querySelectorAll(".value-card");

    valueCards.forEach((card, index) => {

        card.style.transitionDelay = `${index * 70}ms`;

    });


    // =====================================
    // 5. PAGE INITIALIZATION
    // =====================================

    console.log("Our Story page initialized.");

});








/* =========================================
   ATELIER PAGE INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const atelierPage = document.querySelector(".atelier-page");

    // Only run on Atelier page
    if (!atelierPage) return;


    // =====================================
    // 1. SCROLL REVEAL ANIMATION
    // =====================================

    const revealElements = atelierPage.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(element => {

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("active");
        });

    }


    // =====================================
    // 2. SERVICE CARD STAGGER ANIMATION
    // =====================================

    const serviceCards = atelierPage.querySelectorAll(
        ".atelier-service-card"
    );

    serviceCards.forEach((card, index) => {

        card.style.transitionDelay = `${(index % 3) * 90}ms`;

    });


    // =====================================
    // 3. PROCESS CARD ANIMATION
    // =====================================

    const processCards = atelierPage.querySelectorAll(
        ".atelier-process-card"
    );

    processCards.forEach((card, index) => {

        card.style.transitionDelay = `${index * 100}ms`;

    });


    // =====================================
    // 4. STUDIO IMAGE INTERACTIONS
    // =====================================

    const studioImages = atelierPage.querySelectorAll(
        ".atelier-studio-gallery img"
    );

    studioImages.forEach(image => {

        image.addEventListener("load", () => {

            image.classList.add("image-loaded");

        }, { once: true });

        if (image.complete && image.naturalWidth > 0) {
            image.classList.add("image-loaded");
        }

    });


    // =====================================
    // 5. REDUCED MOTION SUPPORT
    // =====================================

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {

        revealElements.forEach(element => {
            element.classList.add("active");
        });

    }


    // =====================================
    // 6. INITIALIZE
    // =====================================

    console.log("Atelier page initialized successfully.");

});









/* =========================================
   PRICING PAGE INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const pricingPage = document.querySelector(".pricing-page");

    if (!pricingPage) return;

    const revealElements = pricingPage.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const pricingObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        });

        revealElements.forEach((element, index) => {
            element.style.transitionDelay = `${(index % 4) * 90}ms`;
            pricingObserver.observe(element);
        });
    } else {
        revealElements.forEach((element) => {
            element.classList.add("active");
        });
    }

    // FAQ: keep only one answer open at a time
    const faqItems = pricingPage.querySelectorAll(".faq-item");

    faqItems.forEach((item) => {
        item.addEventListener("toggle", () => {
            if (!item.open) return;

            faqItems.forEach((otherItem) => {
                if (otherItem !== item) {
                    otherItem.open = false;
                }
            });
        });
    });
});









/* =========================================
   OFFERS PAGE INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const offersPage = document.querySelector(".offers-page");

    if (!offersPage) return;

    const revealElements = offersPage.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const offersObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        });

        revealElements.forEach((element, index) => {
            element.style.transitionDelay = `${(index % 4) * 90}ms`;
            offersObserver.observe(element);
        });
    } else {
        revealElements.forEach((element) => {
            element.classList.add("active");
        });
    }
});











/* =========================================
   CONTACT PAGE — INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const contactPage = document.querySelector(".contact-page");

    if (!contactPage) return;


    /* -------------------------------------
       1. SCROLL REVEAL
    ------------------------------------- */

    const revealElements = contactPage.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const contactObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        });

        revealElements.forEach((element, index) => {
            element.style.transitionDelay = `${(index % 3) * 100}ms`;
            contactObserver.observe(element);
        });

    } else {

        revealElements.forEach((element) => {
            element.classList.add("active");
        });

    }


    /* -------------------------------------
       2. READ PACKAGE / OFFER FROM URL
    ------------------------------------- */

    const params = new URLSearchParams(window.location.search);

    const packageInput = document.getElementById("package");
    const serviceSelect = document.getElementById("service");

    const packageValue = params.get("package");
    const offerValue = params.get("offer");

    const packageNames = {
        essential: "Essential Collection",
        signature: "Signature Collection",
        editorial: "Editorial Collection"
    };

    const offerNames = {
        wedding: "Wedding Stories",
        prewedding: "Pre-Wedding Moments",
        portrait: "Portrait Experiences",
        maternity: "Maternity Stories",
        film: "Cinematic Films",
        family: "Family Memories",
        custom: "Custom Creative Experience"
    };

    const serviceValues = {
        wedding: "Wedding Photography",
        prewedding: "Pre-Wedding Photography",
        portrait: "Portrait Photography",
        maternity: "Maternity Photography",
        film: "Cinematic Films",
        family: "Family Photography"
    };

    if (packageValue && packageNames[packageValue.toLowerCase()]) {

        packageInput.value = packageNames[packageValue.toLowerCase()];

    }

    if (offerValue && offerNames[offerValue.toLowerCase()]) {

        packageInput.value = offerNames[offerValue.toLowerCase()];

        const serviceName = serviceValues[offerValue.toLowerCase()];

        if (serviceName) {
            serviceSelect.value = serviceName;
        }

    }


    /* -------------------------------------
       3. MINIMUM EVENT DATE
    ------------------------------------- */

    const eventDate = document.getElementById("eventDate");

    if (eventDate) {

        const today = new Date();

        const localToday = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, "0"),
            String(today.getDate()).padStart(2, "0")
        ].join("-");

        eventDate.min = localToday;

    }


    /* -------------------------------------
       4. FORM ELEMENTS
    ------------------------------------- */

    const enquiryForm = document.getElementById("enquiryForm");

    const successPopup = document.getElementById("contactSuccess");

    const successClose = document.getElementById("successClose");

    const successDone = document.getElementById("successDone");


    /* -------------------------------------
       5. SUCCESS POPUP CONTROLS
    ------------------------------------- */

    function closeSuccessPopup() {

        successPopup.classList.remove("show");

        successPopup.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

    }


    function showSuccessPopup() {

        successPopup.classList.add("show");

        successPopup.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

    }


    successClose.addEventListener("click", closeSuccessPopup);

    successDone.addEventListener("click", closeSuccessPopup);


    successPopup.addEventListener("click", (event) => {

        if (event.target === successPopup) {
            closeSuccessPopup();
        }

    });


    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            successPopup.classList.contains("show")
        ) {
            closeSuccessPopup();
        }

    });


    /* -------------------------------------
       6. FORM SUBMISSION
    ------------------------------------- */

    enquiryForm.addEventListener("submit", (event) => {

        event.preventDefault();

        if (!enquiryForm.checkValidity()) {

            enquiryForm.reportValidity();

            return;

        }


        const fullName = document.getElementById("fullName").value.trim();

        const phone = document.getElementById("phone").value.trim();

        const email = document.getElementById("email").value.trim();

        const service = document.getElementById("service").value;

        const date = document.getElementById("eventDate").value;

        const location = document.getElementById("location").value.trim();

        const selectedPackage = packageInput.value.trim();

        const message = document.getElementById("message").value.trim();


        const formattedDate = date
            ? new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "long",
                year: "numeric"
            })
            : "Not specified";


        const whatsappMessage = `
Hello KARNAS IMAGINE!

I would like to enquire about your photography / filmmaking services.

Name: ${fullName}
Phone: ${phone}
Email: ${email || "Not provided"}

Service: ${service}
Collection / Offer: ${selectedPackage || "Not specified"}

Event Date: ${formattedDate}
Event Location: ${location || "Not specified"}

My Requirements:
${message}

Looking forward to hearing from you.

Thank you!
        `.trim();


        /*
           IMPORTANT:
           Replace this example number with the
           actual studio WhatsApp number.
           Include country code, without + or spaces.
        */

        const whatsappNumber = "919876543210";

        const whatsappURL =
            "https://wa.me/" +
            whatsappNumber +
            "?text=" +
            encodeURIComponent(whatsappMessage);


        // Open WhatsApp directly from the user's submit action.
        window.open(whatsappURL, "_blank", "noopener,noreferrer");


        // Show animated confirmation.
        showSuccessPopup();

    });


    /* -------------------------------------
       7. CONTACT CARD POINTER FEEDBACK
    ------------------------------------- */

    const contactCards = contactPage.querySelectorAll(".contact-method");

    contactCards.forEach((card) => {

        card.addEventListener("mouseenter", () => {
            card.classList.add("contact-card-hover");
        });

        card.addEventListener("mouseleave", () => {
            card.classList.remove("contact-card-hover");
        });

    });

});










/* =========================================
   HOME HERO MOUSE INTERACTION
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const hero = document.querySelector(".hero");
    const studioElements = document.querySelector(".hero-studio-elements");

    if (!hero || !studioElements) return;

    // Subtle movement following mouse
    hero.addEventListener("mousemove", function (event) {

        if (window.matchMedia("(max-width: 768px)").matches) return;

        const rect = hero.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        const aperture = studioElements.querySelector(".studio-aperture");
        const film = studioElements.querySelectorAll(".floating-film");

        if (aperture) {
            aperture.style.marginLeft = `${x * 15}px`;
            aperture.style.marginTop = `${y * 15}px`;
        }

        film.forEach((item, index) => {
            const direction = index === 0 ? 1 : -1;

            item.style.translate =
                `${x * 15 * direction}px ${y * 15 * direction}px`;
        });

    });

    // Reset when mouse leaves hero
    hero.addEventListener("mouseleave", function () {

        const aperture = studioElements.querySelector(".studio-aperture");
        const film = studioElements.querySelectorAll(".floating-film");

        if (aperture) {
            aperture.style.marginLeft = "0";
            aperture.style.marginTop = "0";
        }

        film.forEach(item => {
            item.style.translate = "0 0";
        });

    });

});


















/* =========================================
   FILM VIDEO POPUP
========================================= */

const filmCards = document.querySelectorAll(".film-card-image[data-video]");

const filmLightbox = document.getElementById("filmLightbox");
const filmPopupVideo = document.getElementById("filmPopupVideo");
const filmLightboxClose = document.getElementById("filmLightboxClose");

if (filmLightbox && filmPopupVideo && filmLightboxClose) {

    filmCards.forEach(card => {

        card.addEventListener("click", () => {

            const videoPath = card.dataset.video;

            filmPopupVideo.src = videoPath;

            filmLightbox.classList.add("open");
            filmLightbox.setAttribute("aria-hidden", "false");

            document.body.classList.add("film-video-open");

            filmPopupVideo.play().catch(error => {
                console.log("Video playback requires user interaction:", error);
            });

        });

    });

    function closeFilmPopup() {

        filmPopupVideo.pause();
        filmPopupVideo.removeAttribute("src");
        filmPopupVideo.load();

        filmLightbox.classList.remove("open");
        filmLightbox.setAttribute("aria-hidden", "true");

        document.body.classList.remove("film-video-open");

    }

    filmLightboxClose.addEventListener("click", closeFilmPopup);

    filmLightbox.addEventListener("click", event => {

        if (event.target === filmLightbox) {
            closeFilmPopup();
        }

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape" && filmLightbox.classList.contains("open")) {
            closeFilmPopup();
        }

    });

}
















/* =========================================
   STUDIO STORY IMAGE LIGHTBOX
========================================= */

const storyLightbox = document.getElementById("storyLightbox");
const storyLightboxImage = document.getElementById("storyLightboxImage");
const storyLightboxClose = document.getElementById("storyLightboxClose");

const storyPhotos = document.querySelectorAll(
    ".story-collage .story-photo img"
);

if (storyLightbox && storyLightboxImage && storyLightboxClose) {

    // Open the exact image that was clicked

    storyPhotos.forEach((photo) => {

        photo.addEventListener("click", function (event) {

            event.stopPropagation();

            storyLightboxImage.src = this.currentSrc || this.src;
            storyLightboxImage.alt = this.alt;

            storyLightbox.classList.add("active");
            storyLightbox.setAttribute("aria-hidden", "false");

            document.body.classList.add("story-popup-open");

        });

    });

    // Close popup

    function closeStoryLightbox() {

        storyLightbox.classList.remove("active");
        storyLightbox.setAttribute("aria-hidden", "true");

        document.body.classList.remove("story-popup-open");

        storyLightboxImage.removeAttribute("src");

    }

    // Close button

    storyLightboxClose.addEventListener("click", closeStoryLightbox);

    // Click outside image

    storyLightbox.addEventListener("click", function (event) {

        if (event.target === storyLightbox) {
            closeStoryLightbox();
        }

    });

    // Escape key

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            storyLightbox.classList.contains("active")
        ) {
            closeStoryLightbox();
        }

    });

}





















/* =========================================
   BEHIND THE SCENES VIDEO POPUP
========================================= */

const behindCards = document.querySelectorAll(
    ".behind-image[data-behind-video]"
);

const behindPopup = document.getElementById("behindVideoPopup");
const behindVideo = document.getElementById("behindPopupVideo");
const behindClose = document.getElementById("behindPopupClose");

if (behindPopup && behindVideo && behindClose) {

    // Open popup

    behindCards.forEach(card => {

        card.addEventListener("click", () => {

            const videoPath = card.dataset.behindVideo;

            behindVideo.src = videoPath;

            behindPopup.classList.add("active");
            behindPopup.setAttribute("aria-hidden", "false");

            document.body.classList.add("behind-video-open");

            behindVideo.play().catch(error => {
                console.log("Video playback could not start:", error);
            });

        });

    });

    // Close popup

    function closeBehindPopup() {

        behindVideo.pause();
        behindVideo.removeAttribute("src");
        behindVideo.load();

        behindPopup.classList.remove("active");
        behindPopup.setAttribute("aria-hidden", "true");

        document.body.classList.remove("behind-video-open");

    }

    behindClose.addEventListener("click", closeBehindPopup);

    // Close with Escape

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            behindPopup.classList.contains("active")
        ) {
            closeBehindPopup();
        }

    });

}
















/* =========================================
   ATELIER SERVICE IMAGE POPUP
========================================= */

const atelierServiceImages = document.querySelectorAll(
    ".atelier-service-card .atelier-service-image"
);

const atelierImagePopup = document.getElementById("atelierImagePopup");
const atelierPopupImage = document.getElementById("atelierPopupImage");
const atelierPopupTitle = document.getElementById("atelierPopupTitle");
const atelierPopupDescription = document.getElementById("atelierPopupDescription");
const atelierPopupClose = document.getElementById("atelierPopupClose");

if (
    atelierImagePopup &&
    atelierPopupImage &&
    atelierPopupTitle &&
    atelierPopupDescription &&
    atelierPopupClose
) {

    // OPEN POPUP

    atelierServiceImages.forEach(serviceImage => {

        serviceImage.addEventListener("click", () => {

            const image = serviceImage.querySelector("img");

            const card = serviceImage.closest(".atelier-service-card");

            const title = card.querySelector("h3").textContent.trim();

            const description = card.querySelector("p").textContent.trim();

            atelierPopupImage.src = image.currentSrc || image.src;

            atelierPopupImage.alt = image.alt;

            atelierPopupTitle.textContent = title;

            atelierPopupDescription.textContent = description;

            atelierImagePopup.classList.add("active");

            atelierImagePopup.setAttribute("aria-hidden", "false");

            document.body.classList.add("atelier-popup-open");

        });

    });


    // CLOSE POPUP

    function closeAtelierPopup() {

        atelierImagePopup.classList.remove("active");

        atelierImagePopup.setAttribute("aria-hidden", "true");

        document.body.classList.remove("atelier-popup-open");

    }

    atelierPopupClose.addEventListener("click", closeAtelierPopup);


    // CLICK OUTSIDE TO CLOSE

    atelierImagePopup.addEventListener("click", event => {

        if (event.target === atelierImagePopup) {
            closeAtelierPopup();
        }

    });


    // ESCAPE KEY TO CLOSE

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            atelierImagePopup.classList.contains("active")
        ) {
            closeAtelierPopup();
        }

    });

}











/* =========================================
   STUDIO EXPERIENCE - IMAGE POPUP
========================================= */

const studioGalleryItems = document.querySelectorAll(".studio-gallery-item");

const studioGalleryPopup = document.getElementById("studioGalleryPopup");
const studioPopupImage = document.getElementById("studioPopupImage");
const studioPopupTitle = document.getElementById("studioPopupTitle");
const studioPopupDescription = document.getElementById("studioPopupDescription");
const studioPopupClose = document.getElementById("studioPopupClose");

if (
    studioGalleryPopup &&
    studioPopupImage &&
    studioPopupTitle &&
    studioPopupDescription &&
    studioPopupClose
) {

    // OPEN POPUP
    studioGalleryItems.forEach(item => {

        item.addEventListener("click", () => {

            const image = item.querySelector("img");

            studioPopupImage.src = image.currentSrc || image.src;
            studioPopupImage.alt = image.alt;

            studioPopupTitle.textContent = item.dataset.title;
            studioPopupDescription.textContent = item.dataset.description;

            studioGalleryPopup.classList.add("active");
            studioGalleryPopup.setAttribute("aria-hidden", "false");

            document.body.classList.add("studio-popup-open");

        });

    });

    // CLOSE POPUP
    function closeStudioPopup() {

        studioGalleryPopup.classList.remove("active");
        studioGalleryPopup.setAttribute("aria-hidden", "true");

        document.body.classList.remove("studio-popup-open");

    }

    studioPopupClose.addEventListener("click", closeStudioPopup);

    // CLICK OUTSIDE TO CLOSE
    studioGalleryPopup.addEventListener("click", event => {

        if (event.target === studioGalleryPopup) {
            closeStudioPopup();
        }

    });

    // ESCAPE KEY TO CLOSE
    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            studioGalleryPopup.classList.contains("active")
        ) {
            closeStudioPopup();
        }

    });

}



/* =========================================
   FEATURED PHOTOGRAPHY — INFINITE CAROUSEL
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const carousel = document.getElementById("featuredCarousel");
    const track = document.getElementById("featuredTrack");
    const dotsContainer = document.getElementById("featuredDots");
    const slideCount = document.getElementById("featuredSlideCount");

    if (!carousel || !track || !dotsContainer) return;

    const originalSlides = Array.from(
        track.querySelectorAll(".featured-slide")
    );

    if (!originalSlides.length) return;

    const totalSlides = originalSlides.length;

    // =====================================
    // 1. CREATE INFINITE LOOP
    // =====================================

    const firstClone = originalSlides[0].cloneNode(true);

    firstClone.classList.add("featured-clone");

    track.appendChild(firstClone);

    let currentIndex = 0;
    let autoplayTimer = null;
    let isTransitioning = false;
    let startX = 0;
    let endX = 0;
    let isDragging = false;
    let suppressClick = false;

    const autoplayDelay = 4500;

    // =====================================
    // 2. CREATE NAVIGATION DOTS
    // =====================================

    originalSlides.forEach((slide, index) => {

        const dot = document.createElement("button");

        dot.type = "button";
        dot.className = "featured-dot";

        dot.setAttribute(
            "aria-label",
            `Show photograph ${index + 1}`
        );

        dot.addEventListener("click", () => {

            goToSlide(index);

            restartAutoplay();

        });

        dotsContainer.appendChild(dot);

    });

    const dots = Array.from(
        dotsContainer.querySelectorAll(".featured-dot")
    );

    // =====================================
    // 3. UPDATE ACTIVE SLIDE AND DOT
    // =====================================

    function updateDisplay() {

        const displayIndex = currentIndex % totalSlides;

        dots.forEach((dot, index) => {

            dot.classList.toggle(
                "active",
                index === displayIndex
            );

            dot.setAttribute(
                "aria-current",
                index === displayIndex ? "true" : "false"
            );

        });

        if (slideCount) {

            slideCount.textContent =
                `${String(displayIndex + 1).padStart(2, "0")} / ${String(totalSlides).padStart(2, "0")}`;

        }

        const slides = track.querySelectorAll(".featured-slide");

        slides.forEach((slide, index) => {

            slide.classList.toggle(
                "active-slide",
                index === currentIndex
            );

        });

    }

    // =====================================
    // 4. MOVE CAROUSEL
    // =====================================

    function moveTrack() {

        track.style.transform =
            `translateX(-${currentIndex * 100}%)`;

        updateDisplay();

    }

    function goToSlide(index) {

        if (isTransitioning) return;

        currentIndex = index;

        isTransitioning = true;

        moveTrack();

    }

    function nextSlide() {

        if (isTransitioning) return;

        currentIndex++;

        isTransitioning = true;

        moveTrack();

    }

    function previousSlide() {

        if (isTransitioning) return;

        if (currentIndex === 0) {

            // Jump to the final slide without showing a reverse animation.

            track.style.transition = "none";

            currentIndex = totalSlides;

            moveTrack();

            track.offsetHeight;

            track.style.transition = "";

        }

        currentIndex--;

        isTransitioning = true;

        moveTrack();

    }

    // =====================================
    // 5. HANDLE INFINITE LOOP TRANSITION
    // =====================================

    track.addEventListener("transitionend", event => {

        if (event.target !== track) return;

        if (currentIndex === totalSlides) {

            track.style.transition = "none";

            currentIndex = 0;

            moveTrack();

            track.offsetHeight;

            track.style.transition = "";

        }

        isTransitioning = false;

    });

    // =====================================
    // 6. AUTOMATIC SLIDING
    // =====================================

    function startAutoplay() {

        stopAutoplay();

        autoplayTimer = setInterval(() => {

            if (
                !document.hidden &&
                !featuredLightbox?.classList.contains("active")
            ) {

                nextSlide();

            }

        }, autoplayDelay);

    }

    function stopAutoplay() {

        if (autoplayTimer) {

            clearInterval(autoplayTimer);

            autoplayTimer = null;

        }

    }

    function restartAutoplay() {

        startAutoplay();

    }

    // Pause when mouse enters carousel.

    carousel.addEventListener("mouseenter", stopAutoplay);

    carousel.addEventListener("mouseleave", startAutoplay);

    // Pause when browser tab is not visible.

    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {
            stopAutoplay();
        } else if (!featuredLightbox?.classList.contains("active")) {
            startAutoplay();
        }

    });

    // =====================================
    // 7. TOUCH SWIPE AND MOUSE DRAG
    // =====================================

    carousel.addEventListener("pointerdown", event => {

        if (event.target.closest(".featured-dot")) return;

        startX = event.clientX;
        endX = startX;

        isDragging = true;
        suppressClick = false;

    });

    carousel.addEventListener("pointermove", event => {

        if (!isDragging) return;

        endX = event.clientX;

    });

    function finishDrag() {

        if (!isDragging) return;

        isDragging = false;

        const difference = endX - startX;

        if (Math.abs(difference) > 55) {

            suppressClick = true;

            if (difference < 0) {
                nextSlide();
            } else {
                previousSlide();
            }

            restartAutoplay();

            setTimeout(() => {
                suppressClick = false;
            }, 350);

        }

    }

    carousel.addEventListener("pointerup", finishDrag);

    carousel.addEventListener("pointercancel", finishDrag);

    carousel.addEventListener("pointerleave", () => {

        if (isDragging) finishDrag();

    });

    // =====================================
    // 8. FEATURED IMAGE POPUP
    // =====================================

    const featuredLightbox =
        document.getElementById("featuredLightbox");

    const featuredLightboxImage =
        document.getElementById("featuredLightboxImage");

    const featuredLightboxCategory =
        document.getElementById("featuredLightboxCategory");

    const featuredLightboxTitle =
        document.getElementById("featuredLightboxTitle");

    const featuredLightboxClose =
        document.getElementById("featuredLightboxClose");

    if (
        featuredLightbox &&
        featuredLightboxImage &&
        featuredLightboxCategory &&
        featuredLightboxTitle &&
        featuredLightboxClose
    ) {

        // Open popup when a slide is clicked.

        track.addEventListener("click", event => {

            if (suppressClick) return;

            const card = event.target.closest(".featured-slide");

            if (!card) return;

            const image = card.querySelector("img");
            const category = card.querySelector(".photo-overlay span");
            const title = card.querySelector(".photo-overlay h3");

            if (!image || !category || !title) return;

            stopAutoplay();

            featuredLightboxImage.src =
                image.currentSrc || image.src;

            featuredLightboxImage.alt = image.alt;

            featuredLightboxCategory.textContent =
                category.textContent;

            featuredLightboxTitle.textContent =
                title.textContent;

            featuredLightbox.classList.add("active");

            featuredLightbox.setAttribute(
                "aria-hidden",
                "false"
            );

            document.body.classList.add(
                "featured-lightbox-open"
            );

        });

        // Close popup.

        function closeFeaturedLightbox() {

            featuredLightbox.classList.remove("active");

            featuredLightbox.setAttribute(
                "aria-hidden",
                "true"
            );

            document.body.classList.remove(
                "featured-lightbox-open"
            );

            featuredLightboxImage.removeAttribute("src");

            startAutoplay();

        }

        featuredLightboxClose.addEventListener(
            "click",
            closeFeaturedLightbox
        );

        // Click outside image to close.

        featuredLightbox.addEventListener("click", event => {

            if (event.target === featuredLightbox) {
                closeFeaturedLightbox();
            }

        });

        // Escape key.

        document.addEventListener("keydown", event => {

            if (
                event.key === "Escape" &&
                featuredLightbox.classList.contains("active")
            ) {

                closeFeaturedLightbox();

            }

        });

    }

    // =====================================
    // 9. INITIALIZE CAROUSEL
    // =====================================

    moveTrack();

    startAutoplay();

    console.log("Featured photography carousel initialized.");

});
