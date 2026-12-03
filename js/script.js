
// =====================================
// 1. MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navbar.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

        menuToggle.classList.toggle("active", isOpen);

    });

    // Close menu after clicking a link

    navbar.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navbar.classList.remove("show");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");

        });

    });

    // Close menu if screen is resized to desktop

    window.addEventListener("resize", () => {

        if (window.innerWidth > 900) {

            navbar.classList.remove("show");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


// =====================================
// 2. AUTOMATIC COPYRIGHT YEAR
// =====================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// =====================================
// 3. GALLERY FILTERS AND LIGHTBOX
// =====================================

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryGridItems = document.querySelectorAll(".gallery-item[data-category]");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(filterButton => {
            filterButton.classList.remove("active");
        });

        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        galleryGridItems.forEach(item => {
            const matchesCategory = selectedCategory === "all"
                || item.dataset.category === selectedCategory;

            item.style.display = matchesCategory ? "block" : "none";
        });
    });
});

const galleryItems = document.querySelectorAll("[data-gallery], .gallery-image");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image")
    || document.getElementById("lightbox-img");
const lightboxClose = document.getElementById("lightbox-close");


function openLightbox(imageUrl, imageAlt) {

    if (!lightbox || !lightboxImage) return;

    lightboxImage.src = imageUrl;
    lightboxImage.alt = imageAlt;

    lightbox.classList.add("show");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    if (lightboxClose) {
        lightboxClose.focus();
    }

}


function closeLightbox() {

    if (!lightbox) return;

    lightbox.classList.remove("show");
    lightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


galleryItems.forEach(item => {

    item.addEventListener("click", event => {

        event.preventDefault();

        const image = item.matches("img")
            ? item
            : item.querySelector("img");

        if (image) {
            const imageUrl = item.matches("img")
                ? image.currentSrc || image.src
                : item.href;

            openLightbox(imageUrl, image.alt);
        }

    });

});


// Close button

if (lightboxClose) {

    lightboxClose.addEventListener("click", closeLightbox);

}


// Close by clicking outside the image

if (lightbox) {

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });

}


// Close with Escape key

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeLightbox();
    }

});


// =====================================
// 4. IMAGE LOADING FALLBACK
// =====================================

document.querySelectorAll("img").forEach(image => {

    image.addEventListener("error", () => {

        image.classList.add("image-error");

        console.warn("Image could not be loaded:", image.src);

    });

});
