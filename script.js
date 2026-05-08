// Restaurant Salma - Sefrou - Interactive features
function reserver() {
    const msg = document.getElementById("msg");
    msg.innerHTML = "✔️ <strong>Merci pour votre réservation!</strong><br>Votre table est confirmée.<br><a href='tel:+212600000000' style='color: #28a745;'>Appeler 06 00 00 00 00</a>";
    msg.style.color = '#28a745';
    msg.style.fontSize = '1.2rem';
    msg.style.background = '#d4edda';
    msg.style.padding = '1rem';
    msg.style.borderRadius = '10px';
    msg.style.marginTop = '1rem';
    msg.style.display = 'inline-block';
}

// Image Slider for Galerie
let images = [
    "https://source.unsplash.com/900x500/?moroccan-food,tajine",
    "https://source.unsplash.com/900x500/?couscous,morocco",
    "https://source.unsplash.com/900x500/?restaurant-morocco,interior",
    "https://source.unsplash.com/900x500/?moroccan-pastilla,dessert",
    "https://source.unsplash.com/900x500/?grillade,morocco",
    "https://source.unsplash.com/900x500/?restaurant-sefrou,morocco"
];

let currentIndex = 0;
const slideImg = document.getElementById("slide");

function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    slideImg.src = images[currentIndex];
    slideImg.style.opacity = '0.5';
    slideImg.style.transition = 'opacity 0.5s';
    setTimeout(() => {
        slideImg.style.opacity = '1';
    }, 250);
}

// Auto slider
setInterval(nextImage, 5000);

// Smooth scrolling for nav links
document.querySelectorAll('nav a[href^=\"#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.style.background = 'rgba(62,77,34,0.98)';
        nav.style.backdropFilter = 'blur(20px)';
        nav.style.boxShadow = '0 5px 20px rgba(0,0,0,0.2)';
    } else {
        nav.style.background = 'rgba(62,77,34,0.95)';
        nav.style.backdropFilter = 'blur(15px)';
    }
});

// Menu cards hover animation
document.querySelectorAll('.card').forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'scale(1.05)';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1)';
    });
});

// Intersection Observer for scroll animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
});

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'all 0.8s ease';
    observer.observe(section);
});

// PWA Ready - Add to home screen
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
    deferredPrompt = e;
});

// Contact form simulation (enhanced)
function showContactForm() {
    const contactSection = document.getElementById('contact');
    contactSection.innerHTML += `
        <div style="max-width: 500px; margin: 2rem auto; background: white; padding: 2rem; border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
            <h3>Réservation Express</h3>
            <input placeholder="Votre nom" style="width:100%; padding:1rem; margin:0.5rem 0; border-radius:10px; border:1px solid #ddd;">
            <input type="date" style="width:100%; padding:1rem; margin:0.5rem 0; border-radius:10px; border:1px solid #ddd;">
            <input type="time" style="width:100%; padding:1rem; margin:0.5rem 0; border-radius:10px; border:1px solid #ddd;">
            <button onclick="confirmReservation()" style="width:100%; padding:1rem; background:#6b8e23; color:white; border:none; border-radius:10px; font-size:1.1rem; cursor:pointer;">Confirmer</button>
        </div>
    `;
}

function confirmReservation() {
    alert('✅ Réservation confirmée! Nous vous contactons sous 24h au 06 00 00 00 00');
}

// Mobile menu toggle
function toggleMobileMenu() {
    const nav = document.querySelector('nav');
    nav.classList.toggle('mobile-open');
}

