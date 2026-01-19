// Initialize Vanilla Tilt on elements with the data-tilt attribute
VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
    max: 15,          // Maximum tilt rotation (degrees)
    speed: 400,       // Speed of the effect
    glare: true,      // Add a light glare effect
    "max-glare": 0.2, // Opacity of the glare
});

// Smooth Scroll for Anchor Links (Optional polish)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});