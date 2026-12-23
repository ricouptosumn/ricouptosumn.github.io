
// Automatically update copyright year
const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

// Find the image viewer
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const closeButton = document.getElementById("closeButton");

// Find all project images
const projectImages = document.querySelectorAll(".project-image");

// Open enlarged artwork when clicked
projectImages.forEach(function(image) {

    image.style.cursor = "zoom-in";

    image.addEventListener("click", function() {

        lightboxImage.src = image.getAttribute("src");
        lightboxImage.alt = image.getAttribute("alt");

        lightboxTitle.textContent =
            image.getAttribute("data-title") || "";

        lightbox.classList.add("active");
        lightbox.setAttribute("aria-hidden", "false");

    });

});

// Close the image viewer
function closeViewer() {

    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");

    lightboxImage.src = "";
}

// Close button
closeButton.addEventListener("click", closeViewer);

// Close by clicking outside the image
lightbox.addEventListener("click", function(event) {

    if (
        event.target === lightbox ||
        event.target === lightboxTitle
    ) {
        closeViewer();
    }

});

// Close using Escape key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeViewer();
    }

});