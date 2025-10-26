// Presentation Navigation System
let currentSlide = 1;
const totalSlides = 21;

// Initialize presentation
function init() {
    createIndicators();
    updateNavigation();
    setupEventListeners();
}

// Create slide indicators
function createIndicators() {
    const indicatorsContainer = document.getElementById('slideIndicators');
    indicatorsContainer.innerHTML = '';
    
    for (let i = 1; i <= totalSlides; i++) {
        const indicator = document.createElement('div');
        indicator.className = 'indicator';
        if (i === 1) indicator.classList.add('active');
        indicator.setAttribute('data-slide', i);
        indicator.addEventListener('click', () => goToSlide(i));
        indicatorsContainer.appendChild(indicator);
    }
}

// Navigate to specific slide
function goToSlide(slideNumber) {
    if (slideNumber < 1 || slideNumber > totalSlides) return;
    
    // Remove active class from current slide
    const currentSlideElement = document.querySelector('.slide.active');
    if (currentSlideElement) {
        currentSlideElement.classList.remove('active');
    }
    
    // Add active class to new slide
    const newSlideElement = document.querySelector(`.slide[data-slide="${slideNumber}"]`);
    if (newSlideElement) {
        newSlideElement.classList.add('active');
    }
    
    currentSlide = slideNumber;
    updateNavigation();
}

// Update navigation buttons and indicators
function updateNavigation() {
    // Update buttons
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    prevBtn.disabled = currentSlide === 1;
    nextBtn.disabled = currentSlide === totalSlides;
    
    // Update indicators
    document.querySelectorAll('.indicator').forEach((indicator, index) => {
        if (index + 1 === currentSlide) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
    
    // Update progress bar
    const progressBar = document.getElementById('progressBar');
    if (progressBar) {
        const progress = (currentSlide / totalSlides) * 100;
        progressBar.style.width = progress + '%';
    }
    
    // Update slide counter
    const currentSlideNum = document.getElementById('currentSlideNum');
    if (currentSlideNum) {
        currentSlideNum.textContent = currentSlide;
    }
}

// Navigate to previous slide
function previousSlide() {
    if (currentSlide > 1) {
        goToSlide(currentSlide - 1);
    }
}

// Navigate to next slide
function nextSlide() {
    if (currentSlide < totalSlides) {
        goToSlide(currentSlide + 1);
    }
}

// Create ripple effect
function createRipple(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: rgba(255, 215, 0, 0.5);
        left: ${x}px;
        top: ${y}px;
        transform: scale(0);
        animation: rippleEffect 0.6s ease-out;
        pointer-events: none;
    `;
    
    button.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add ripple animation styles
function addRippleStyles() {
    if (document.getElementById('ripple-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'ripple-styles';
    style.textContent = `
        @keyframes rippleEffect {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        .nav-btn, .indicator {
            position: relative;
            overflow: hidden;
        }
    `;
    document.head.appendChild(style);
}

// Setup event listeners
function setupEventListeners() {
    // Button navigation with ripple effect
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    prevBtn.addEventListener('click', (e) => {
        createRipple(e);
        previousSlide();
    });
    
    nextBtn.addEventListener('click', (e) => {
        createRipple(e);
        nextSlide();
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            previousSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
        }
    });
    
    // Add ripple effect to indicators
    document.querySelectorAll('.indicator').forEach(indicator => {
        indicator.addEventListener('click', createRipple);
    });
    
    // Prevent slide hover effect on active slide
    document.querySelectorAll('.slide').forEach(slide => {
        slide.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'scale(1.03)';
            }
        });
        
        slide.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'scale(0.95)';
            }
        });
    });
}

// Particle system for thank you page
function createParticles() {
    const container = document.getElementById('particlesContainer');
    if (!container) return;
    
    // Clear existing particles
    container.innerHTML = '';
    
    const colors = [
        'rgba(255, 215, 0, 0.6)',
        'rgba(74, 158, 255, 0.6)',
        'rgba(168, 85, 247, 0.6)',
        'rgba(236, 72, 153, 0.6)',
        'rgba(20, 184, 166, 0.6)',
        'rgba(245, 158, 11, 0.6)'
    ];
    
    // Create 50 particles
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random properties
        const size = Math.random() * 8 + 3;
        const startX = Math.random() * 100;
        const startY = Math.random() * 100;
        const duration = Math.random() * 10 + 8;
        const delay = Math.random() * 5;
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            left: ${startX}%;
            top: ${startY}%;
            animation: particleFloat ${duration}s ease-in-out ${delay}s infinite;
            box-shadow: 0 0 ${size * 2}px ${color};
            pointer-events: none;
        `;
        
        container.appendChild(particle);
    }
}

// Add particle animation styles dynamically
function addParticleStyles() {
    if (document.getElementById('particle-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'particle-styles';
    style.textContent = `
        @keyframes particleFloat {
            0%, 100% {
                transform: translate(0, 0) scale(1);
                opacity: 0.8;
            }
            25% {
                transform: translate(50px, -100px) scale(1.2);
                opacity: 1;
            }
            50% {
                transform: translate(-30px, -200px) scale(0.8);
                opacity: 0.6;
            }
            75% {
                transform: translate(-80px, -100px) scale(1.1);
                opacity: 0.9;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        init();
        addParticleStyles();
        addRippleStyles();
        
        // Create particles when reaching thank you slide
        const slides = document.querySelectorAll('.slide');
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.target.classList.contains('active') && 
                    mutation.target.getAttribute('data-slide') === '21') {
                    setTimeout(createParticles, 100);
                }
            });
        });
        
        slides.forEach(slide => {
            observer.observe(slide, { attributes: true, attributeFilter: ['class'] });
        });
    });
} else {
    init();
    addParticleStyles();
    addRippleStyles();
}