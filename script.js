// ===== AOS Init =====
AOS.init({
    duration: 1000,
    once: true,
    offset: 80
});

const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

if (document.getElementById('typed-text')) {
    new Typed('#typed-text', {
        strings: [
            'Mechatronics Engineer',
            'Robotics Enthusiast',
            'Automation Engineer',
            'Embedded Systems Developer'
        ],
        typeSpeed: 60,
        backSpeed: 35,
        backDelay: 1500,
        loop: true
    });
}

const contactForm = document.getElementById('contactForm');
const successMsg = document.getElementById('successMsg');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        successMsg.textContent = "✅ Message sent successfully! I'll get back to you soon.";
        contactForm.reset();

        setTimeout(() => {
            successMsg.textContent = "";
        }, 4000);
    });
}

const footerYear = document.getElementById('footerYear');
if (footerYear) {
    footerYear.textContent = `© ${new Date().getFullYear()} Raj Dubal. All Rights Reserved.`;
}

window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.4)';
    } else {
        header.style.boxShadow = 'none';
    }
});