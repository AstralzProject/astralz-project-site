/* ============================================================================
   ASTRALZ'PROJECT - SCRIPT JAVASCRIPT OPTIMISÉ
   Gestion des interactions, animations et fonctionnalités interactives (v2)
   ============================================================================ */

// ============================================================================
// 1. MENU MOBILE - Toggle du menu hamburger
// ============================================================================

document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    // Gestion du menu burger sur mobile
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });

        // Fermer le menu quand on clique sur un lien
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
            });
        });
    }
});

// ============================================================================
// 2. SMOOTH SCROLL - Défilement fluide vers les sections
// ============================================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const navHeight = document.querySelector('.navbar')?.offsetHeight || 60;
                const targetPosition = target.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ============================================================================
// 3. INTERSECTION OBSERVER - Animations au scroll
// ============================================================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observer tous les éléments avec animations
document.querySelectorAll('.project-card, .tech-card, .vision-card, .about-card, .contact-item').forEach(element => {
    observer.observe(element);
});

// ============================================================================
// 4. NAVBAR DYNAMIQUE - Changer l'apparence de la navbar au scroll
// ============================================================================

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
    const scrollY = window.scrollY;
    
    if (navbar) {
        if (scrollY > 50) {
            navbar.style.backdropFilter = 'blur(15px)';
            navbar.style.backgroundColor = 'rgba(10, 14, 39, 0.98)';
            navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.backdropFilter = 'blur(10px)';
            navbar.style.backgroundColor = 'rgba(10, 14, 39, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    }
});

// ============================================================================
// 5. ACTIVE LINK - Mettre en évidence le lien actif de la navigation
// ============================================================================

window.addEventListener('scroll', updateActiveLink);
window.addEventListener('load', updateActiveLink);

function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');
    const navHeight = document.querySelector('.navbar')?.offsetHeight || 60;
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - navHeight - 100;
        const sectionHeight = section.offsetHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    // Retirer certaines classes de tous les liens
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // Ajouter la classe active au lien correspondant
    if (currentSection) {
        const activeLink = document.querySelector(`.nav-menu a[href="#${currentSection}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }
}

// ============================================================================
// 6. HERO LOGO - Interaction souris avec le logo
// ============================================================================

const heroLogo = document.querySelector('.hero-logo');
const heroVisual = document.querySelector('.hero-visual');

if (heroLogo && heroVisual) {
    heroVisual.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        
        const rotateX = (y - 0.5) * 10;
        const rotateY = (x - 0.5) * 10;
        
        heroLogo.style.animation = 'none';
        heroLogo.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    heroVisual.addEventListener('mouseleave', function() {
        heroLogo.style.animation = 'float 4s ease-in-out infinite';
        heroLogo.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });
}

// ============================================================================
// 7. BOUTONS - Ripple effect au clic
// ============================================================================

document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = size + 'px';
        ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.6)';
        ripple.style.pointerEvents = 'none';
        ripple.style.animation = 'rippleAnimation 0.6s ease-out';
        
        if (getComputedStyle(this).position === 'static') {
            this.style.position = 'relative';
        }
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Ajouter l'animation du ripple
if (!document.querySelector('style[data-ripple]')) {
    const style = document.createElement('style');
    style.setAttribute('data-ripple', 'true');
    style.textContent = `
        @keyframes rippleAnimation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ============================================================================
// 8. LAZY LOADING - Images paresseuses
// ============================================================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================================================
// 9. UTILITAIRES - Fonctions globales
// ============================================================================

// Validation d'email
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Copier au presse-papiers
function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
        console.log('Copié:', text);
    }
}

// ============================================================================
// 10. CONSOLE MESSAGE - Message amical
// ============================================================================

console.log(
    "%c🚀 Astralz'Project",
    "font-size: 18px; font-weight: bold; color: #6366f1;"
);
console.log(
    "%cInnovation Technologique • Électronique • Programmation • IA",
    "font-size: 12px; color: #a78bfa; font-style: italic;"
);
console.log(
    "%cFondé en 2026 par Antonio Cimmino",
    "font-size: 11px; color: #818cf8;"
);

// ============================================================================
// 11. SCROLL REVEAL - Animations au défilement
// ============================================================================

window.addEventListener('load', function() {
    document.querySelectorAll('[style*="animation"]').forEach(element => {
        if (!element.classList.contains('no-animation')) {
            element.style.opacity = '1';
        }
    });
});

// ============================================================================
// FIN DU SCRIPT
// ============================================================================
