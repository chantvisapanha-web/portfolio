// Smooth Scroll for Navigation Links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

// Contact Form Submission
document.getElementById('contact-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector('textarea').value;

    // Simulate form submission (replace with backend logic)
    alert(`Thank you, ${name}! Your message has been sent.\nEmail: ${email}\nMessage: ${message}`);
    this.reset();
});

// Intersection Observer for Scroll Animations
const elements = document.querySelectorAll('.animate-slide-in-bottom, .animate-pop');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

elements.forEach(element => observer.observe(element));

// Add animation trigger class
document.head.insertAdjacentHTML('beforeend', `
    <style>
        .animate-slide-in-bottom:not(.animate) { opacity: 0; transform: translateY(50px); }
        .animate-pop:not(.animate) { opacity: 0; transform: scale(0.8); }
        .animate { opacity: 1 !important; transform: none !important; }
    </style>
`);