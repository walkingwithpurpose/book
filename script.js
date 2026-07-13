// ===============================
// Walking With Purpose
// Main JavaScript
// ===============================

// Get page elements
const popup = document.getElementById("popup");
const openButton = document.getElementById("openForm");
const openButton2 = document.getElementById("openForm2");
const closeButton = document.getElementById("close");

// ===============================
// Open Popup
// ===============================

function openPopup() {
    popup.style.display = "block";
    document.body.style.overflow = "hidden"; // Prevent background scrolling
}

// ===============================
// Close Popup
// ===============================

function closePopup() {
    popup.style.display = "none";
    document.body.style.overflow = "auto";
}

// ===============================
// Event Listeners
// ===============================

// Header button
if (openButton) {
    openButton.addEventListener("click", openPopup);
}

// Hero button
if (openButton2) {
    openButton2.addEventListener("click", openPopup);
}

// Close (×) button
if (closeButton) {
    closeButton.addEventListener("click", closePopup);
}

// Close when clicking outside the popup
window.addEventListener("click", function (event) {
    if (event.target === popup) {
        closePopup();
    }
});

// Close when pressing the Escape key
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && popup.style.display === "block") {
        closePopup();
    }
});

// ===============================
// Smooth Scrolling
// ===============================

document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener("click", function (e) {

        const targetId = this.getAttribute("href");

        if (targetId.startsWith("#")) {

            e.preventDefault();

            const target = document.querySelector(targetId);

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }

        }

    });

});

// ===============================
// Footer Year
// ===============================

const footer = document.querySelector("footer p");

if (footer) {
    footer.innerHTML =
        `&copy; ${new Date().getFullYear()} Walking With Purpose • Benjamin Harrison Matovu`;
}
elements.footerText.innerHTML = `&copy; ${currentYear} Walking With Purpose &bull; All Rights Reserved.`;
