/* ==========================================================================
   Personal Portfolio – Resume and Bio-data Website
   Shared JavaScript & jQuery Functionality
   Author: Vinutha S N
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. JAVASCRIPT FUNCTIONS
   -------------------------------------------------------------------------- */

var SUN_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
var MOON_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';

/**
 * Applies the saved theme from localStorage and updates the toggle icon.
 */
function applyTheme(theme) {
    if (theme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
    } else {
        document.documentElement.removeAttribute("data-theme");
    }

    var toggleBtn = document.getElementById("themeToggle");
    if (toggleBtn) {
        toggleBtn.innerHTML = theme === "dark" ? MOON_ICON : SUN_ICON;
        toggleBtn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
}

applyTheme(localStorage.getItem("portfolioTheme") || "light");

/**
 * Prints the current page (used on resume.html for Download / Print Resume).
 */
function printResume() {
    window.print();
}

/**
 * Validates an email address format using a standard regular expression.
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

/**
 * Sets the current year automatically in the footer across all pages.
 */
function setFooterYear() {
    var yearElement = document.getElementById("currentYear");
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

/**
 * Controls visibility and click behavior of the Back-to-Top button.
 */
function initBackToTopButton() {
    var backToTopBtn = document.getElementById("backToTop");
    if (!backToTopBtn) return;

    window.addEventListener("scroll", function () {
        if (window.scrollY > 280) {
            backToTopBtn.style.display = "flex";
        } else {
            backToTopBtn.style.display = "none";
        }
    });

    backToTopBtn.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// Initialize Vanilla JS helpers once DOM is ready
document.addEventListener("DOMContentLoaded", function () {
    setFooterYear();
    initBackToTopButton();
    applyTheme(localStorage.getItem("portfolioTheme") || "light");

    var themeToggleBtn = document.getElementById("themeToggle");
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", function () {
            var currentTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
            var nextTheme = currentTheme === "dark" ? "light" : "dark";
            localStorage.setItem("portfolioTheme", nextTheme);
            applyTheme(nextTheme);
        });
    }

    var printBtn = document.getElementById("printResumeBtn");
    if (printBtn) {
        printBtn.addEventListener("click", printResume);
    }
});

/* --------------------------------------------------------------------------
   2. JQUERY INTERACTIONS & ANIMATIONS
   -------------------------------------------------------------------------- */
$(document).ready(function () {
    // 1. Mobile Navigation Menu Open & Close
    $("#navToggle").on("click", function () {
        $("#navLinks").slideToggle(220, function () {
            $(this).toggleClass("open");
        });
    });

    // Close mobile menu when a navigation link is clicked
    $("#navLinks a").on("click", function () {
        if ($(window).width() <= 768) {
            $("#navLinks").slideUp(180).removeClass("open");
        }
    });

    // 2. Smooth Scrolling for internal anchor links
    $('a[href^="#"]').on("click", function (event) {
        var targetId = $(this).attr("href");
        if (targetId.length > 1 && $(targetId).length) {
            event.preventDefault();
            $("html, body").animate(
                {
                    scrollTop: $(targetId).offset().top - 80
                },
                500
            );
        }
    });

    // 3. Scroll Reveal Animations
    function revealOnScroll() {
        var windowBottom = $(window).scrollTop() + $(window).height();
        $(".reveal").each(function () {
            var elementTop = $(this).offset().top;
            if (elementTop < windowBottom - 40) {
                $(this).addClass("visible");
            }
        });
    }

    revealOnScroll();
    $(window).on("scroll", revealOnScroll);

    // 4. Interactive Hover Effect on Skill & Project Cards
    $(".skill-card, .project-card").hover(
        function () {
            $(this).css("border-color", "#6B422F");
        },
        function () {
            $(this).css("border-color", "rgba(107, 66, 47, 0.16)");
        }
    );

    // 5. Contact Form Validation & Friendly Success Message (Frontend Demo)
    $("#contactForm").on("submit", function (event) {
        event.preventDefault();

        var fullName = $.trim($("#fullName").val());
        var email = $.trim($("#email").val());
        var subject = $.trim($("#subject").val());
        var message = $.trim($("#message").val());
        var isValid = true;

        // Clear previous error messages
        $(".error-text").text("");
        $("#formSuccess").hide();

        if (fullName.length < 2) {
            $("#nameError").text("Please enter your full name (at least 2 characters).");
            isValid = false;
        }

        if (!isValidEmail(email)) {
            $("#emailError").text("Please enter a valid email address.");
            isValid = false;
        }

        if (subject.length < 3) {
            $("#subjectError").text("Please enter a subject (at least 3 characters).");
            isValid = false;
        }

        if (message.length < 10) {
            $("#messageError").text("Please enter a message (at least 10 characters).");
            isValid = false;
        }

        if (isValid) {
            $("#formSuccess")
                .html(
                    "Thank you, <strong>" +
                        $("<div>").text(fullName).html() +
                        "</strong>! Your message has been validated in this frontend demo."
                )
                .fadeIn(300);

            // Reset the form after successful validation
            $("#contactForm")[0].reset();
        }
    });
});
