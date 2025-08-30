// Global variables
let currentLanguage = 'en';
let userData = {};

// Initialize landing page
document.addEventListener('DOMContentLoaded', function() {
    initializeLanding();
});

function initializeLanding() {
    setupEventListeners();
    checkSavedSettings();
    updateLanguageContent();
}

function setupEventListeners() {
    // Language toggle with touch support
    document.querySelectorAll('.language-toggle button').forEach(button => {
        button.addEventListener('click', function() {
            const lang = this.dataset.lang;
            switchLanguage(lang);
        });
        
        // Touch feedback
        button.addEventListener('touchstart', function() {
            this.classList.add('touching');
        }, { passive: true });
        
        button.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('touching');
            }, 150);
        }, { passive: true });
    });
    
    // Theme toggle with touch support
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('touchstart', function() {
            this.classList.add('touching');
        }, { passive: true });
        
        themeToggle.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('touching');
            }, 150);
        }, { passive: true });
    }
    
    // Hero buttons with touch support
    document.querySelectorAll('.primary-btn, .secondary-btn').forEach(button => {
        button.addEventListener('touchstart', function() {
            this.classList.add('touching');
        }, { passive: true });
        
        button.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('touching');
            }, 150);
        }, { passive: true });
    });
    
    // Tense cards with touch support
    document.querySelectorAll('.tense-card').forEach(card => {
        card.addEventListener('touchstart', function() {
            this.classList.add('touching');
        }, { passive: true });
        
        card.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('touching');
            }, 150);
        }, { passive: true });
    });
    
    // Feature cards with touch support
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('touchstart', function() {
            this.classList.add('touching');
        }, { passive: true });
        
        card.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('touching');
            }, 150);
        }, { passive: true });
    });
    
    // Close modals when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal(this.id);
            }
        });
        
        // Touch support for modal overlay
        modal.addEventListener('touchstart', function(e) {
            if (e.target === this) {
                e.preventDefault();
                closeModal(this.id);
            }
        }, { passive: false });
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeAllModals();
        }
    });
    
    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
    
    // Add mobile-specific optimizations
    setupMobileOptimizations();
}

function checkSavedSettings() {
    // Check saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    const themeToggle = document.querySelector('.theme-toggle i');
    if (themeToggle) {
        themeToggle.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
    
    // Check saved language
    const savedLanguage = localStorage.getItem('language') || 'en';
    currentLanguage = savedLanguage;
    
    // Update language toggle
    document.querySelectorAll('.language-toggle button').forEach(btn => {
        btn.classList.remove('active');
    });
    const activeBtn = document.querySelector(`[data-lang="${savedLanguage}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
    
    // Check if user is already logged in
    const savedUser = localStorage.getItem('userData');
    if (savedUser) {
        userData = JSON.parse(savedUser);
        // Could redirect directly to app or show welcome message
    }
}

function switchLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    
    // Update language toggle
    document.querySelectorAll('.language-toggle button').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-lang="${lang}"]`).classList.add('active');
    
    // Update content
    updateLanguageContent();
}

function updateLanguageContent() {
    document.querySelectorAll('[data-en]').forEach(element => {
        const key = currentLanguage === 'uz' ? 'data-uz' : 'data-en';
        const text = element.getAttribute(key);
        if (text) {
            element.textContent = text;
        }
    });
    
    // Update placeholders
    const nameInput = document.getElementById('userName');
    const emailInput = document.getElementById('userEmail');
    
    if (nameInput) {
        nameInput.placeholder = currentLanguage === 'uz' ? 'Ismingizni kiriting' : 'Enter your name';
    }
    
    if (emailInput) {
        emailInput.placeholder = currentLanguage === 'uz' ? 'Emailingizni kiriting' : 'Enter your email';
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update theme toggle icon
    const themeToggle = document.querySelector('.theme-toggle i');
    if (themeToggle) {
        themeToggle.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

function showLoginModal() {
    document.getElementById('loginModal').classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Focus on name input
    setTimeout(() => {
        const nameInput = document.getElementById('userName');
        if (nameInput) {
            nameInput.focus();
        }
    }, 300);
}

function showGuestModal() {
    document.getElementById('guestModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
    document.body.style.overflow = '';
}

function handleLogin(event) {
    event.preventDefault();
    
    const form = event.target;
    const nameInput = document.getElementById('userName');
    const emailInput = document.getElementById('userEmail');
    
    // Mobile-friendly validation
    if (!validateMobileForm(form)) {
        showNotification(
            currentLanguage === 'uz' ? 'Iltimos, barcha maydonlarni to\'ldiring' : 'Please fill in all required fields',
            'error'
        );
        return;
    }
    
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    
    if (!name) {
        showNotification(
            currentLanguage === 'uz' ? 'Iltimos, ismingizni kiriting' : 'Please enter your name',
            'error'
        );
        nameInput.focus();
        return;
    }
    
    // Validate email if provided
    if (email && !isValidEmail(email)) {
        showNotification(
            currentLanguage === 'uz' ? 'Email formati noto\'g\'ri' : 'Invalid email format',
            'error'
        );
        emailInput.focus();
        return;
    }
    
    // Save user data
    userData = {
        name: name,
        email: email || '',
        loginTime: new Date().toISOString(),
        isGuest: false
    };
    
    localStorage.setItem('userData', JSON.stringify(userData));
    
    console.log('User logged in:', userData);
    
    showNotification(
        currentLanguage === 'uz' ? `Xush kelibsiz, ${name}!` : `Welcome, ${name}!`,
        'success'
    );
    
    // Close modal first
    closeModal('loginModal');
    
    // Redirect to main app after short delay
    setTimeout(() => {
        redirectToApp();
    }, 1500);
}

function enterAsGuest() {
    userData = {
        name: currentLanguage === 'uz' ? 'Mehmon' : 'Guest',
        email: '',
        loginTime: new Date().toISOString(),
        isGuest: true
    };
    
    // Don't save guest data to localStorage
    
    showNotification(
        currentLanguage === 'uz' ? 'Mehmon sifatida kirildi' : 'Entered as guest',
        'info'
    );
    
    // Redirect to main app after short delay
    setTimeout(() => {
        redirectToApp();
    }, 1500);
}

function redirectToApp() {
    // Pass user data and settings to main app
    const appUrl = 'index.html';
    const params = new URLSearchParams({
        lang: currentLanguage,
        theme: document.documentElement.getAttribute('data-theme') || 'light',
        user: userData.name || 'Guest'
    });
    
    window.location.href = `${appUrl}?${params.toString()}`;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 120px;
        right: 20px;
        background: var(--${type === 'success' ? 'success' : type === 'error' ? 'danger' : 'primary'}-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-xl);
        z-index: 2000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Add some interactive effects
function addInteractiveEffects() {
    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.hero-section');
        if (parallax) {
            const speed = scrolled * 0.5;
            parallax.style.transform = `translateY(${speed}px)`;
        }
    });
    
    // Hover effects for feature cards
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Animate tense cards
    document.querySelectorAll('.tense-card').forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
        card.classList.add('animate-slide-up');
    });
}

// Add entrance animations
function addEntranceAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe feature cards
    document.querySelectorAll('.feature-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
}

// Initialize effects when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        addInteractiveEffects();
        addEntranceAnimations();
    }, 500);
});

// Handle window resize for responsive behavior
window.addEventListener('resize', () => {
    // Close modals on resize to prevent layout issues
    if (window.innerWidth > 768) {
        closeAllModals();
    }
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Alt + L for login
    if (e.altKey && e.key === 'l') {
        e.preventDefault();
        showLoginModal();
    }
    
    // Alt + G for guest
    if (e.altKey && e.key === 'g') {
        e.preventDefault();
        showGuestModal();
    }
    
    // Alt + T for theme toggle
    if (e.altKey && e.key === 't') {
        e.preventDefault();
        toggleTheme();
    }
});

// Mobile optimizations
function setupMobileOptimizations() {
    console.log('Setting up mobile optimizations...');
    
    // Prevent zoom on input focus (iOS)
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            console.log('Input focused on mobile');
        });
    });
    
    // Optimize touch interactions
    if ('ontouchstart' in window) {
        console.log('Touch device detected, optimizing interactions');
        document.body.classList.add('touch-device');
        
        // Improve scroll performance
        document.addEventListener('touchstart', () => {}, { passive: true });
        document.addEventListener('touchmove', () => {}, { passive: true });
    }
    
    // Detect mobile viewport changes
    const handleViewportChange = () => {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
        console.log('Viewport height updated:', vh);
    };
    
    window.addEventListener('resize', handleViewportChange);
    window.addEventListener('orientationchange', handleViewportChange);
    handleViewportChange(); // Initial call
    
    // Prevent pull-to-refresh on iOS
    document.addEventListener('touchmove', function(e) {
        if (e.touches.length > 1) {
            e.preventDefault();
        }
    }, { passive: false });
    
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function(event) {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
}

// Enhanced form validation for mobile
function validateMobileForm(form) {
    const inputs = form.querySelectorAll('input[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            // Add mobile-friendly error styling
            input.style.borderColor = 'var(--danger-color)';
            input.addEventListener('input', function() {
                this.style.borderColor = '';
            }, { once: true });
        }
    });
    
    return isValid;
}

// Mobile-friendly notifications with better positioning
function showMobileNotification(message, type = 'info') {
    const notification = document.createElement('div');
    const isMobile = window.innerWidth <= 768;
    
    notification.style.cssText = `
        position: fixed;
        ${isMobile ? 'top: 80px' : 'top: 120px'};
        ${isMobile ? 'left: 1rem' : 'right: 20px'};
        ${isMobile ? 'right: 1rem' : 'left: auto'};
        background: var(--${type === 'success' ? 'success' : type === 'error' ? 'danger' : 'primary'}-color);
        color: white;
        padding: ${isMobile ? '0.875rem 1rem' : '1rem 1.5rem'};
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-xl);
        z-index: 2000;
        transform: translateY(-100%);
        transition: transform 0.3s ease;
        max-width: ${isMobile ? 'calc(100% - 2rem)' : '300px'};
        word-wrap: break-word;
        font-size: ${isMobile ? '0.9rem' : '1rem'};
        text-align: center;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateY(0)';
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
        notification.style.transform = 'translateY(-100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
    
    console.log('Mobile notification shown:', message, type);
}

// Override default notification for mobile
function showNotification(message, type = 'info') {
    if (window.innerWidth <= 768) {
        showMobileNotification(message, type);
    } else {
        // Original notification code for desktop
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 120px;
            right: 20px;
            background: var(--${type === 'success' ? 'success' : type === 'error' ? 'danger' : 'primary'}-color);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-xl);
            z-index: 2000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 300px;
            word-wrap: break-word;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// Export functions for external use
window.landingApp = {
    switchLanguage,
    toggleTheme,
    showLoginModal,
    showGuestModal,
    closeModal,
    handleLogin,
    enterAsGuest
};