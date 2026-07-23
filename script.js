// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        return;
    }

    if (currentScroll > lastScroll) {
        // Scrolling down
        navbar.style.transform = 'translateY(-100%)';
    } else {
        // Scrolling up
        navbar.style.transform = 'translateY(0)';
        navbar.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
    }

    lastScroll = currentScroll;
});

// Active nav link on scroll
const sections = document.querySelectorAll('.section, .hero');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all content cards
document.querySelectorAll('.content-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px)';
    card.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(card);
});

// Add parallax effect to ocean background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const waves = document.querySelectorAll('.wave');

    waves.forEach((wave, index) => {
        const speed = (index + 1) * 0.05;
        wave.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Create additional floating bubbles
function createBubble() {
    const hero = document.querySelector('.hero-content');
    const bubble = document.createElement('div');
    bubble.className = 'bubble';

    const size = Math.random() * 60 + 30;
    const left = Math.random() * 100;
    const duration = Math.random() * 5 + 10;
    const delay = Math.random() * 5;

    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${left}%`;
    bubble.style.animationDuration = `${duration}s`;
    bubble.style.animationDelay = `${delay}s`;

    hero.appendChild(bubble);

    // Remove bubble after animation
    setTimeout(() => {
        bubble.remove();
    }, (duration + delay) * 1000);
}

// Generate bubbles periodically
setInterval(createBubble, 3000);

// Add ripple effect on card click
document.querySelectorAll('.content-card').forEach(card => {
    card.addEventListener('click', function(e) {
        const ripple = document.createElement('div');
        ripple.className = 'ripple';

        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        ripple.style.position = 'absolute';
        ripple.style.width = '0';
        ripple.style.height = '0';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(78, 205, 196, 0.3)';
        ripple.style.transform = 'translate(-50%, -50%)';
        ripple.style.animation = 'ripple 0.6s ease-out';

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            width: 500px;
            height: 500px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add tilt effect to info items
document.querySelectorAll('.info-item').forEach(item => {
    item.addEventListener('mousemove', (e) => {
        const rect = item.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        item.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });

    item.addEventListener('mouseleave', () => {
        item.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});

// Create floating particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const delay = Math.random() * 3;
        const duration = 2 + Math.random() * 2;

        particle.style.left = `${x}%`;
        particle.style.top = `${y}%`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;

        particlesContainer.appendChild(particle);
    }
}

createParticles();

// Cursor glow effect
let cursorGlow = document.createElement('div');
cursorGlow.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(20, 184, 166, 0.15) 0%, transparent 70%);
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%, -50%);
    transition: opacity 0.3s ease;
    opacity: 0;
`;
document.body.appendChild(cursorGlow);

document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
    cursorGlow.style.opacity = '1';
});

document.addEventListener('mouseleave', () => {
    cursorGlow.style.opacity = '0';
});

// Gallery item click animation
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
});

// Animate elements on scroll with stagger
const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('animate-in');
            }, index * 100);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.info-item, .gallery-item').forEach(item => {
    animateOnScroll.observe(item);
});

// Add CSS for animate-in class
const animateStyle = document.createElement('style');
animateStyle.textContent = `
    .info-item, .gallery-item {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }

    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }

    .section-title {
        animation: slideInFromTop 0.8s ease-out;
    }

    @keyframes slideInFromTop {
        from {
            opacity: 0;
            transform: translateY(-30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(animateStyle);

// Enhanced bubble generation
function createAdvancedBubble() {
    const sections = document.querySelectorAll('.section');
    const randomSection = sections[Math.floor(Math.random() * sections.length)];

    if (randomSection) {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';

        const size = Math.random() * 80 + 40;
        const left = Math.random() * 100;
        const duration = Math.random() * 8 + 8;
        const delay = Math.random() * 2;

        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${left}%`;
        bubble.style.animationDuration = `${duration}s`;
        bubble.style.animationDelay = `${delay}s`;
        bubble.style.position = 'absolute';

        randomSection.appendChild(bubble);

        setTimeout(() => {
            bubble.remove();
        }, (duration + delay) * 1000);
    }
}

setInterval(createAdvancedBubble, 4000);

// Smooth section reveal
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.05 });

document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(40px)';
    section.style.transition = 'opacity 1s ease, transform 1s ease';
    sectionObserver.observe(section);
});

// Create flying butterflies
function createFish() {
    const oceanElements = document.getElementById('ocean-elements');
    if (!oceanElements) return;

    const butterflyEmojis = ['🦋', '🦋', '🦋'];
    const butterflyCount = 6;

    for (let i = 0; i < butterflyCount; i++) {
        const butterfly = document.createElement('div');
        butterfly.className = 'fish';
        butterfly.textContent = butterflyEmojis[Math.floor(Math.random() * butterflyEmojis.length)];

        const topPosition = Math.random() * 80 + 10;
        const duration = Math.random() * 15 + 25;
        const delay = Math.random() * 10;

        butterfly.style.top = `${topPosition}%`;
        butterfly.style.animationDuration = `${duration}s`;
        butterfly.style.animationDelay = `${delay}s`;

        oceanElements.appendChild(butterfly);
    }
}

// Create decorative vines
function createSeaweed() {
    const oceanElements = document.getElementById('ocean-elements');
    if (!oceanElements) return;

    const vineCount = 10;

    for (let i = 0; i < vineCount; i++) {
        const vine = document.createElement('div');
        vine.className = 'seaweed';

        const leftPosition = (i * 10) + Math.random() * 5;
        const height = Math.random() * 120 + 80;
        const duration = Math.random() * 3 + 4;
        const delay = Math.random() * 3;

        vine.style.left = `${leftPosition}%`;
        vine.style.height = `${height}px`;
        vine.style.animationDuration = `${duration}s`;
        vine.style.animationDelay = `${delay}s`;

        oceanElements.appendChild(vine);
    }
}

// Create floating flowers
function createJellyfish() {
    const container = document.getElementById('jellyfish-container');
    if (!container) return;

    const flowerEmojis = ['🌸', '🌺', '🌼', '🌻', '🌹', '💐', '🏵️'];
    const flowerCount = 7;

    for (let i = 0; i < flowerCount; i++) {
        const flower = document.createElement('div');
        flower.className = 'jellyfish';
        flower.textContent = flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];

        const duration = Math.random() * 12 + 18;
        const delay = Math.random() * 10;
        const startLeft = Math.random() * 80 + 10;

        flower.style.animationDuration = `${duration}s`;
        flower.style.animationDelay = `${delay}s`;
        flower.style.left = `${startLeft}%`;

        container.appendChild(flower);
    }
}

// Create soft glowing lights
function createGlowOrbs() {
    const oceanElements = document.getElementById('ocean-elements');
    if (!oceanElements) return;

    const orbCount = 8;
    const colors = ['var(--soft-pink)', 'var(--lavender)', 'var(--sage)'];

    for (let i = 0; i < orbCount; i++) {
        const orb = document.createElement('div');
        orb.className = 'glow-orb';

        const topPosition = Math.random() * 100;
        const leftPosition = Math.random() * 100;
        const duration = Math.random() * 8 + 10;
        const delay = Math.random() * 5;
        const size = Math.random() * 80 + 100;
        const color = colors[Math.floor(Math.random() * colors.length)];

        orb.style.top = `${topPosition}%`;
        orb.style.left = `${leftPosition}%`;
        orb.style.width = `${size}px`;
        orb.style.height = `${size}px`;
        orb.style.animationDuration = `${duration}s`;
        orb.style.animationDelay = `${delay}s`;
        orb.style.background = `radial-gradient(circle, ${color}, transparent)`;

        oceanElements.appendChild(orb);
    }
}

// Create flower stems
function createCoral() {
    const oceanElements = document.getElementById('ocean-elements');
    if (!oceanElements) return;

    const flowerCount = 6;

    for (let i = 0; i < flowerCount; i++) {
        const flowerGroup = document.createElement('div');
        flowerGroup.className = 'coral';

        const stems = Math.floor(Math.random() * 2) + 2;
        for (let j = 0; j < stems; j++) {
            const stem = document.createElement('div');
            stem.className = 'coral-branch';

            const height = Math.random() * 100 + 60;
            const left = j * 25 + Math.random() * 10;
            const duration = Math.random() * 4 + 5;
            const delay = Math.random() * 3;

            stem.style.height = `${height}px`;
            stem.style.left = `${left}px`;
            stem.style.animationDuration = `${duration}s`;
            stem.style.animationDelay = `${delay}s`;

            flowerGroup.appendChild(stem);
        }

        const leftPosition = Math.random() * 85 + 5;
        flowerGroup.style.left = `${leftPosition}%`;

        oceanElements.appendChild(flowerGroup);
    }
}

// Create decorative leaves
function createStarfish() {
    const oceanElements = document.getElementById('ocean-elements');
    if (!oceanElements) return;

    const leafEmojis = ['🍃', '🌿', '🍂'];
    const leafCount = 5;

    for (let i = 0; i < leafCount; i++) {
        const leaf = document.createElement('div');
        leaf.className = 'starfish';
        leaf.textContent = leafEmojis[Math.floor(Math.random() * leafEmojis.length)];

        const bottomPosition = Math.random() * 25 + 5;
        const leftPosition = Math.random() * 90 + 5;
        const duration = Math.random() * 15 + 20;
        const delay = Math.random() * 6;

        leaf.style.bottom = `${bottomPosition}%`;
        leaf.style.left = `${leftPosition}%`;
        leaf.style.animationDuration = `${duration}s`;
        leaf.style.animationDelay = `${delay}s`;

        oceanElements.appendChild(leaf);
    }
}

// Initialize all ocean elements
createFish();
createSeaweed();
createJellyfish();
createGlowOrbs();
createCoral();
createStarfish();

// Log welcome message
console.log('%c🌸 Welcome to Maya\'s Vintage Floral Portfolio 🌸', 'color: #d4a5a5; font-size: 24px; font-weight: bold;');
console.log('%c✿ Step into the garden ✿', 'color: #c9b8d4; font-size: 16px;');
