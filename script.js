// ========================================
// MOBILE HAMBURGER MENU
// ========================================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close menu when a link is clicked (mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ========================================
// CONTACT FORM HANDLING
// ========================================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Gather form data (optional)
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector('textarea').value;

    // Show success message
    alert(`✨ Thank you, ${name}! Your message has been sent to Brew & Bloom. We'll get back to you within 24 hours!`);

    // Reset form
    this.reset();
});

// ========================================
// SMOOTH SCROLLING (for all anchor links)
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// NAVBAR SCROLL EFFECT (add shadow on scroll)
// ========================================
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.08)';
    } else {
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.06)';
    }
});

// ========================================
// COUNTER ANIMATION (for hero stats)
// ========================================
// This is a nice touch - animates the numbers when they come into view
const stats = document.querySelectorAll('.stat .number');

// Simple Intersection Observer for stats
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const number = entry.target;
                // Simple animation: just add a class that triggers a CSS animation
                number.style.opacity = '1';
                number.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => {
        stat.style.opacity = '0';
        stat.style.transform = 'translateY(20px)';
        stat.style.transition = 'all 0.6s ease';
        observer.observe(stat);
    });
}

console.log('🌿 Brew & Bloom website loaded successfully!');
console.log('☕ Coffee & Flowers, Perfectly Paired.');