
// MOBILE NAVIGATION

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuIcon = menuBtn.querySelector("i");

function closeMenu() {
    navLinks.classList.remove("active");

    menuIcon.classList.remove("fa-xmark");
    menuIcon.classList.add("fa-bars");

    menuBtn.setAttribute("aria-expanded", "false");
}

menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuIcon.classList.toggle("fa-bars", !isOpen);
    menuIcon.classList.toggle("fa-xmark", isOpen);

    menuBtn.setAttribute("aria-expanded", String(isOpen));
});

// Close menu when a navigation link is clicked

document.querySelectorAll(".nav__links a").forEach((link) => {
    link.addEventListener("click", closeMenu);
});

// Reset menu when returning to desktop

window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        closeMenu();
    }
});


// QUOTE MODAL

const modal = document.getElementById("quote-modal");
const quoteButtons = document.querySelectorAll(".quote-btn");
const closeModalBtn = document.getElementById("close-modal");
const serviceSelect = document.getElementById("service");
const formMessage = document.getElementById("form-message");

// Open quote modal

quoteButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedService = button.dataset.service;

        // Automatically select the service
        serviceSelect.value = selectedService || "";

        formMessage.textContent = "";

        closeMenu();

        modal.showModal();

        document.body.classList.add("modal-open");
    });
});

// Close quote modal

closeModalBtn.addEventListener("click", () => {
    modal.close();
});

// Close modal when clicking outside

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        const rect = modal.getBoundingClientRect();

        const clickedOutside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;

        if (clickedOutside) {
            modal.close();
        }
    }
});

// Restore scrolling when modal closes

modal.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
});


// QUOTE FORM

const quoteForm = document.getElementById("quote-form");

quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(quoteForm);

    const quoteRequest = {
        name: formData.get("name"),
        phone: formData.get("phone"),
        service: formData.get("service"),
        location: formData.get("location"),
        message: formData.get("message")
    };

    // Demo only.
    // Connect an email service or backend before accepting requests.

    formMessage.textContent =
        `Thank you, ${quoteRequest.name}! This is a demo form. ` +
        "Your request has not been sent.";
});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();
