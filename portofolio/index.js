// Smooth scroll
document.querySelectorAll('.navbar-menu a').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Animasi body saat load
window.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('visible');
});

// Toggle menu hamburger
const toggle = document.querySelector(".navbar-toggle");
const menu = document.querySelector(".navbar-menu");

if (toggle) {
    toggle.addEventListener("click", () => {
        menu.classList.toggle("active");
    });
}
