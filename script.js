// Global Variables
let isMusicPlaying = false;
let currentSection = 'home';
let typedText = '';
let typeIndex = 0;
let isTyping = false;

// Typewriter Text
const tagline = "a creative soul weaving words into digital poetry";

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    initializeTypewriter();
    initializeNavigation();
    initializeCustomCursor();
    initializeScrollAnimations();
    initializePoemCards();
    initializeMusicToggle();
    initializeIntersectionObserver();
    
    // Start initial animations
    setTimeout(() => {
        startInitialAnimations();
    }, 500);
}

// Typewriter Effect
function initializeTypewriter() {
    const typewriterElement = document.getElementById('typewriter');
    
    function typeWriter() {
        if (typeIndex < tagline.length) {
            typedText += tagline.charAt(typeIndex);
            typewriterElement.textContent = typedText;
            typeIndex++;
            setTimeout(typeWriter, 50);
        }
    }
    
    // Start typewriter effect after page load
    setTimeout(typeWriter, 1000);
}

// Navigation
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = this.getAttribute('data-section');
            scrollToSection(targetSection);
        });
    });
    
    // Update active nav link on scroll
    window.addEventListener('scroll', updateActiveNavLink);
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        currentSection = sectionId;
        updateActiveNavLink();
    }
}

function updateActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === current) {
            link.classList.add('active');
        }
    });
}

// Custom Cursor
function initializeCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    document.addEventListener('mousedown', () => {
        cursor.style.transform = 'scale(0.8)';
    });
    
    document.addEventListener('mouseup', () => {
        cursor.style.transform = 'scale(1)';
    });
    
    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });
    
    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '0.7';
    });
}

// Scroll Animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Animate poem cards with staggered delays
                if (entry.target.id === 'works') {
                    const poemCards = entry.target.querySelectorAll('.poem-card');
                    poemCards.forEach((card, index) => {
                        setTimeout(() => {
                            card.style.animationDelay = `${index * 0.1}s`;
                        }, 100);
                    });
                }
                
                // Animate link cards with staggered delays
                if (entry.target.id === 'links') {
                    const linkCards = entry.target.querySelectorAll('.link-card');
                    linkCards.forEach((card, index) => {
                        setTimeout(() => {
                            card.style.animationDelay = `${index * 0.1}s`;
                        }, 100);
                    });
                }
            }
        });
    }, observerOptions);
    
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Poem Cards
function initializePoemCards() {
    const poemCards = document.querySelectorAll('.poem-card');
    
    poemCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('.poem-title').textContent;
            const content = this.querySelector('.poem-content').innerHTML;
            openPoemModal(title, content);
        });
    });
}

function openPoemModal(title, content) {
    const modal = document.getElementById('poemModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalContent = document.getElementById('modalPoemContent');
    
    modalTitle.textContent = title;
    modalContent.innerHTML = content;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Typewriter effect for modal content
    typewriterModalContent(modalContent, content);
}

function typewriterModalContent(element, content) {
    element.innerHTML = '';
    const lines = content.split('<br>');
    let currentLine = 0;
    let currentChar = 0;
    let htmlContent = '';
    
    function typeModalLine() {
        if (currentLine < lines.length) {
            const line = lines[currentLine];
            
            if (currentChar < line.length) {
                htmlContent += line.charAt(currentChar);
                element.innerHTML = htmlContent + (currentLine < lines.length - 1 ? '<br>' : '');
                currentChar++;
                setTimeout(typeModalLine, 30);
            } else {
                if (currentLine < lines.length - 1) {
                    htmlContent += '<br>';
                }
                currentLine++;
                currentChar = 0;
                setTimeout(typeModalLine, 100);
            }
        }
    }
    
    typeModalLine();
}

function closePoemModal() {
    const modal = document.getElementById('poemModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    const modal = document.getElementById('poemModal');
    if (e.target === modal) {
        closePoemModal();
    }
});

// Music Toggle
function initializeMusicToggle() {
    const musicToggle = document.getElementById('musicToggle');
    const backgroundMusic = document.getElementById('backgroundMusic');
    
    musicToggle.addEventListener('click', function() {
        if (isMusicPlaying) {
            backgroundMusic.pause();
            this.innerHTML = '<i class="fas fa-music"></i>';
            this.style.background = 'var(--light-green)';
        } else {
            backgroundMusic.play().catch(e => {
                console.log('Audio play failed:', e);
            });
            this.innerHTML = '<i class="fas fa-pause"></i>';
            this.style.background = 'var(--primary-green)';
        }
        isMusicPlaying = !isMusicPlaying;
    });
}

// Initial Animations
function startInitialAnimations() {
    const heroTitle = document.querySelector('.hero-title');
    const heroButtons = document.querySelector('.hero-buttons');
    
    if (heroTitle) {
        heroTitle.classList.add('animate-fade-in-up');
    }
    
    if (heroButtons) {
        setTimeout(() => {
            heroButtons.classList.add('animate-fade-in-up');
        }, 200);
    }
}

// Intersection Observer for animations
function initializeIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe elements that need animation
    const animatedElements = document.querySelectorAll('.section-title, .poem-card, .link-card');
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.profile-image, .hero-title, .hero-tagline');
    
    parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1);
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Add floating animation to profile on hover
const profileImage = document.querySelector('.profile-image');
if (profileImage) {
    profileImage.addEventListener('mouseenter', function() {
        this.style.animation = 'float 3s ease-in-out infinite';
    });
    
    profileImage.addEventListener('mouseleave', function() {
        this.style.animation = 'pulse 2s infinite';
    });
}

// Smooth reveal animation for cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.poem-card, .link-card');
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.8s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 + (index * 100));
    });
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closePoemModal();
    }
    
    // Arrow key navigation
    if (e.key === 'ArrowDown') {
        e.preventDefault();
        const sections = ['home', 'works', 'links'];
        const currentIndex = sections.indexOf(currentSection);
        if (currentIndex < sections.length - 1) {
            scrollToSection(sections[currentIndex + 1]);
        }
    }
    
    if (e.key === 'ArrowUp') {
        e.preventDefault();
        const sections = ['home', 'works', 'links'];
        const currentIndex = sections.indexOf(currentSection);
        if (currentIndex > 0) {
            scrollToSection(sections[currentIndex - 1]);
        }
    }
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 1s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Performance optimization - Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Debounced scroll handlers
const debouncedScrollHandler = debounce(() => {
    updateActiveNavLink();
}, 100);

window.addEventListener('scroll', debouncedScrollHandler);

// Touch support for mobile
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', function(e) {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) > swipeThreshold) {
        const sections = ['home', 'works', 'links'];
        const currentIndex = sections.indexOf(currentSection);
        
        if (diff > 0 && currentIndex < sections.length - 1) {
            // Swipe up - go to next section
            scrollToSection(sections[currentIndex + 1]);
        } else if (diff < 0 && currentIndex > 0) {
            // Swipe down - go to previous section
            scrollToSection(sections[currentIndex - 1]);
        }
    }
}

// Add hover sound effect (optional)
function playHoverSound() {
    // Create a simple hover sound using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

// Add hover sound to interactive elements
const interactiveElements = document.querySelectorAll('.btn, .poem-card, .link-card, .nav-link');
interactiveElements.forEach(element => {
    element.addEventListener('mouseenter', playHoverSound);
});

// Console welcome message
console.log('%c🌟 Welcome to my Poetic Portfolio! 🌟', 'font-size: 20px; color: #22c55e; font-weight: bold;');
console.log('%cCrafted with love, poetry, and code ✨', 'font-size: 14px; color: #86efac;');