=========================================================
   IYUNGA SECONDARY SCHOOL
   JavaScript Interactions
   ========================================================= */


/* =========================================================
   1. MOBILE NAVIGATION
   ========================================================= */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        // Change menu icon
        if (navLinks.classList.contains("active")) {
            menuBtn.innerHTML = "✕";
        } else {
            menuBtn.innerHTML = "☰";
        }

    });

}


/* =========================================================
   2. CLOSE MOBILE MENU WHEN LINK IS CLICKED
   ========================================================= */

const navigationLinks =
    document.querySelectorAll(".nav-links a");

navigationLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        if (menuBtn) {
            menuBtn.innerHTML = "☰";
        }

    });

});


/* =========================================================
   3. SMOOTH SCROLLING
   ========================================================= */

navigationLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        const targetId =
            this.getAttribute("href");

        if (
            targetId &&
            targetId.startsWith("#")
        ) {

            const target =
                document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                const header =
                    document.querySelector("header");

                const headerHeight =
                    header ? header.offsetHeight : 0;

                const targetPosition =
                    target.offsetTop - headerHeight;

                window.scrollTo({

                    top: targetPosition,

                    behavior: "smooth"

                });

            }

        }

    });

});


/* =========================================================
   4. STICKY HEADER EFFECT
   ========================================================= */

const header =
    document.querySelector("header");

window.addEventListener("scroll", () => {

    if (!header) return;

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


/* =========================================================
   5. ACTIVE NAVIGATION LINK
   ========================================================= */

const sections =
    document.querySelectorAll("section[id]");

function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navigationLinks.forEach(link => {

        link.classList.remove("active");

        const href =
            link.getAttribute("href");

        if (href === "#" + currentSection) {

            link.classList.add("active");

        }

    });

}

window.addEventListener(
    "scroll",
    updateActiveNavigation
);


/* =========================================================
   6. SCROLL REVEAL ANIMATIONS
   ========================================================= */

const animatedElements =
    document.querySelectorAll(
        ".card, .class-box, .subject, .feature, .news-card, .welcome-text, .welcome-image, .contact-info, .contact-form"
    );


animatedElements.forEach(element => {

    element.classList.add("reveal");

});


const revealObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "show"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.15
        }

    );


animatedElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================================
   7. HERO TEXT ANIMATION
   ========================================================= */

const heroTitle =
    document.querySelector(".hero-content h1");

const heroParagraph =
    document.querySelector(".hero-content p");

const heroButtons =
    document.querySelectorAll(
        ".hero-content .btn"
    );


window.addEventListener("load", () => {

    if (heroTitle) {
        heroTitle.classList.add("hero-show");
    }

    if (heroParagraph) {
        setTimeout(() => {

            heroParagraph.classList.add(
                "hero-show"
            );

        }, 300);
    }

    heroButtons.forEach((button, index) => {

        setTimeout(() => {

            button.classList.add(
                "hero-show"
            );

        }, 600 + index * 200);

    });

});


/* =========================================================
   8. BUTTON CLICK EFFECT
   ========================================================= */

const buttons =
    document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("click", function(event) {

        // Ripple effect
        const ripple =
            document.createElement("span");

        ripple.classList.add("ripple");

        this.appendChild(ripple);

        const rect =
            this.getBoundingClientRect();

        const size =
            Math.max(
                rect.width,
                rect.height
            );

        ripple.style.width = size + "px";
        ripple.style.height = size + "px";

        ripple.style.left =
            event.clientX - rect.left - size / 2 + "px";

        ripple.style.top =
            event.clientY - rect.top - size / 2 + "px";

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});


/* =========================================================
   9. BACK TO TOP BUTTON
   ========================================================= */

const backToTop =
    document.createElement("button");

backToTop.innerHTML = "↑";

backToTop.className =
    "back-to-top";

backToTop.setAttribute(
    "aria-label",
    "Back to top"
);

document.body.appendChild(backToTop);


window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backToTop.classList.add("visible");

    } else {

        backToTop.classList.remove("visible");

    }

});


backToTop.addEventListener(
    "click",
    () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }
);


/* =========================================================
   10. NEWS "READ MORE" BUTTONS
   ========================================================= */

const readMoreButtons =
    document.querySelectorAll(".read-more");

readMoreButtons.forEach(button => {

    button.addEventListener("click", function(event) {

        const newsCard =
            this.closest(".news-card");

        const paragraph =
            newsCard?.querySelector("p");

        if (!paragraph) return;

        event.preventDefault();

        if (paragraph.classList.contains("expanded")) {

            paragraph.classList.remove(
                "expanded"
            );

            this.innerHTML =
                "Read More →";

        } else {

            paragraph.classList.add(
                "expanded"
            );

            this.innerHTML =
                "Read Less ↑";

        }

    });

});


/* =========================================================
   11. CONTACT FORM VALIDATION
   ========================================================= */

const contactForm =
    document.querySelector(".contact-form form");


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const name =
                this.querySelector(
                    'input[type="text"]'
                );

            const email =
                this.querySelector(
                    'input[type="email"]'
                );

            const subject =
                this.querySelectorAll(
                    'input[type="text"]'
                )[1];

            const message =
                this.querySelector("textarea");


            if (!name.value.trim()) {

                showMessage(
                    "Please enter your name.",
                    "error"
                );

                name.focus();

                return;

            }


            if (!validateEmail(email.value)) {

                showMessage(
                    "Please enter a valid email address.",
                    "error"
                );

                email.focus();

                return;

            }


            if (!subject.value.trim()) {

                showMessage(
                    "Please enter the subject.",
                    "error"
                );

                subject.focus();

                return;

            }


            if (!message.value.trim()) {

                showMessage(
                    "Please enter your message.",
                    "error"
                );

                message.focus();

                return;

            }


            showMessage(
                "Thank you! Your message has been received.",
                "success"
            );

            contactForm.reset();

        }
    );

}


/* =========================================================
   12. EMAIL VALIDATION
   ========================================================= */

function validateEmail(email) {

    const pattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);

}


/* =========================================================
   13. FORM MESSAGE
   ========================================================= */

function showMessage(message, type) {

    let messageBox =
        document.querySelector(".form-message");


    if (!messageBox) {

        messageBox =
            document.createElement("div");

        messageBox.className =
            "form-message";

        contactForm.prepend(messageBox);

    }


    messageBox.textContent =
        message;

    messageBox.className =
        "form-message " + type;


    setTimeout(() => {

        messageBox.remove();

    }, 4000);

}


/* =========================================================
   14. NUMBER COUNTERS
   ========================================================= */

const counters =
    document.querySelectorAll(".counter");


const counterObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting &&
                    !entry.target.classList.contains(
                        "counted"
                    )
                ) {

                    animateCounter(
                        entry.target
                    );

                    entry.target.classList.add(
                        "counted"
                    );

                }

            });

        },

        {
            threshold: 0.5
        }

    );


counters.forEach(counter => {

    counterObserver.observe(counter);

});


function animateCounter(element) {

    const target =
        parseInt(
            element.getAttribute("data-target")
        );

    let current = 0;

    const increment =
        Math.max(
            1,
            Math.ceil(target / 80)
        );


    const updateCounter = () => {

        current += increment;

        if (current >= target) {

            current = target;

        }

        element.textContent =
            current.toLocaleString();


        if (current < target) {

            requestAnimationFrame(
                updateCounter
            );

        }

    };


    updateCounter();

}


/* =========================================================
   15. SCROLL PROGRESS BAR
   ========================================================= */

const progressBar =
    document.createElement("div");

progressBar.className =
    "scroll-progress";

document.body.appendChild(
    progressBar
);


window.addEventListener("scroll", () => {

    const scrollTop =
        window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const percentage =
        (scrollTop / documentHeight) * 100;

    progressBar.style.width =
        percentage + "%";

});


/* =========================================================
   16. CURRENT YEAR AUTOMATICALLY
   ========================================================= */

const yearElements =
    document.querySelectorAll(".current-year");

yearElements.forEach(element => {

    element.textContent =
        new Date().getFullYear();

});


/* =========================================================
   17. PAGE LOADING ANIMATION
   ========================================================= */

window.addEventListener("load", () => {

    document.body.classList.add(
        "page-loaded"
    );

});


/* =========================================================
   18. KEYBOARD ACCESSIBILITY
   ========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {

            if (navLinks) {

                navLinks.classList.remove(
                    "active"
                );

            }

            if (menuBtn) {

                menuBtn.innerHTML = "☰";

            }

        }

    }
);

