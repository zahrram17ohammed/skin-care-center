// ==============================
// Mobile navigation menu
// ==============================

// Find the navigation menu and the menu button.
const navbar = document.getElementById("navbar");
const menuBtn = document.getElementById("menuBtn");

// Run this code only on pages that contain both elements.
if (navbar && menuBtn) {
    // Toggle the mobile menu when the button is clicked.
    menuBtn.addEventListener("click", function () {
        const isOpen = navbar.classList.toggle("show");
        menuBtn.setAttribute("aria-expanded", isOpen);
    });

    // Close the menu after a navigation link is selected.
    navbar.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navbar.classList.remove("show");
            menuBtn.setAttribute("aria-expanded", "false");
        });
    });
}


// ==============================
// Home page image gallery
// ==============================

// Store the local gallery image paths in an array.
const galleryImages = [
    "images/hero.jpg",
    "images/service.jpg",
    "images/laser.jpg",
    "images/beauty.jpg",
    "images/about.jpg"
];

// Find the gallery elements.
const galleryImage = document.getElementById("galleryImage");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// Keep track of the currently displayed image.
let currentImage = 0;

// Add gallery events only if the gallery exists on this page.
if (galleryImage && prevBtn && nextBtn) {
    // Show the next image.
    nextBtn.addEventListener("click", function () {
        currentImage = (currentImage + 1) % galleryImages.length;
        galleryImage.src = galleryImages[currentImage];
    });

    // Show the previous image.
    prevBtn.addEventListener("click", function () {
        currentImage = (currentImage - 1 + galleryImages.length) % galleryImages.length;
        galleryImage.src = galleryImages[currentImage];
    });
}


// ==============================
// Before and After image switcher
// ==============================

// Find the comparison image, buttons, and label.
const comparisonImage = document.getElementById("comparisonImage");
const beforeBtn = document.getElementById("beforeBtn");
const afterBtn = document.getElementById("afterBtn");
const comparisonLabel = document.getElementById("comparisonLabel");

// Run the comparison code only on the page that contains these elements.
if (comparisonImage && beforeBtn && afterBtn && comparisonLabel) {
    // Display the illustrative Before image.
    beforeBtn.addEventListener("click", function () {
        comparisonImage.src = "images/before.jpg";
        comparisonImage.alt = "Illustrative skincare gallery image labelled Before";
        comparisonLabel.textContent = "Before";
        beforeBtn.setAttribute("aria-pressed", "true");
        afterBtn.setAttribute("aria-pressed", "false");
    });

    // Display the illustrative After image.
    afterBtn.addEventListener("click", function () {
        comparisonImage.src = "images/after.jpg";
        comparisonImage.alt = "Illustrative skincare gallery image labelled After";
        comparisonLabel.textContent = "After";
        beforeBtn.setAttribute("aria-pressed", "false");
        afterBtn.setAttribute("aria-pressed", "true");
    });
}


// ==============================
// Contact form validation
// ==============================

// Find the contact form and its feedback message.
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

// Add validation only if the contact form exists.
if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        // Stop the browser from submitting and reloading the page.
        event.preventDefault();

        // Read and trim the user's input values.
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        // Check that all four fields contain text.
        if (!name || !email || !subject || !message) {
            if (formFeedback) {
                formFeedback.textContent = "Please fill in all fields.";
                formFeedback.style.color = "#a33b32";
            } else {
                alert("Please fill in all fields.");
            }
            return;
        }

        // Check the email address format.
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            if (formFeedback) {
                formFeedback.textContent = "Please enter a valid email address.";
                formFeedback.style.color = "#a33b32";
            } else {
                alert("Please enter a valid email address.");
            }
            return;
        }

        // Explain that this demo validates locally but does not send an email.
        if (formFeedback) {
            formFeedback.textContent = "Your form is valid. This demo does not send messages to the center.";
            formFeedback.style.color = "#345744";
        } else {
            alert("Your form is valid. This demo does not send messages to the center.");
        }

        // Clear the form after successful local validation.
        contactForm.reset();
    });
}
