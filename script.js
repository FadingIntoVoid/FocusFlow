const navLinks = document.querySelectorAll('nav a');

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});


const ctaButton = document.getElementById('cta-button');

ctaButton.forEach(btn => {
    btn.addEventListener('click', function() {
        alert("Mensagem simulada: botão clicado!")
    });
});

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, { threshold: 0.1 });

reveals.forEach(el => observer.observe(el));

const menuHamburguer = document.querySelector('.menu-hamburguer');
const navUl = document.querySelector('nav ul');

menuHamburguer.addEventListener('click', () => {
    navUl.classList.toggle('active');
});