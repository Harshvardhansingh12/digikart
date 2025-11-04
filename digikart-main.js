// DigiKart Main JavaScript - Enhanced Frontend Functionality

class DigiKart {
    constructor() {
        this.apiUrl = '/api';
        this.currentUser = null;
        this.socket = null;
        this.init();
    }

    init() {
        this.checkAuth();
        this.setupEventListeners();
        this.initializeParticles();
        this.setupSocketConnection();
    }

    // Authentication
    checkAuth() {
        const token = localStorage.getItem('digikart_token');
        if (token) {
            this.verifyToken(token);
        }
    }

    async verifyToken(token) {
        try {
            const response = await fetch(`${this.apiUrl}/auth/me`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (response.ok) {
                const data = await response.json();
                this.currentUser = data.user;
                this.updateAuthUI();
            } else {
                localStorage.removeItem('digikart_token');
            }
        } catch (error) {
            console.error('Token verification failed:', error);
            localStorage.removeItem('digikart_token');
        }
    }

    updateAuthUI() {
        if (this.currentUser) {
            // Update auth buttons to show user info
            const authButtons = document.querySelector('.auth-buttons');
            if (authButtons) {
                authButtons.innerHTML = `
                    <div class="user-menu">
                        <img src="${this.currentUser.profile?.avatar || 
                            `https://ui-avatars.com/api/?name=${this.currentUser.username}&background=6e44ff&color=fff`}" 
                            alt="Avatar" class="user-avatar">
                        <span>${this.currentUser.username}</span>
                        <div class="dropdown-menu">
                            <a href="seller.html"><i class="fas fa-user"></i> Dashboard</a>
                            <a href="#" onclick="digikart.logout()"><i class="fas fa-sign-out-alt"></i> Logout</a>
                        </div>
                    </div>
                `;
            }
        }
    }

    logout() {
        localStorage.removeItem('digikart_token');
        this.currentUser = null;
        window.location.reload();
    }

    // Event Listeners
    setupEventListeners() {
        // Role card animations and navigation
        this.setupRoleCards();
        
        // Category card interactions
        this.setupCategoryCards();
        
        // Smooth scrolling for navigation
        this.setupSmoothScrolling();
        
        // Form enhancements
        this.setupForms();
    }

    setupRoleCards() {
        const roleCards = document.querySelectorAll('.role-card');
        roleCards.forEach(card => {
            // Enhanced hover effects
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-15px) scale(1.03)';
                card.style.boxShadow = '0 20px 40px rgba(110, 68, 255, 0.3)';
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
                card.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.05)';
            });

            // Click handling with loading state
            card.addEventListener('click', (e) => {
                if (e.target.tagName === 'BUTTON') return; // Don't interfere with button clicks
                
                const href = card.getAttribute('onclick')?.match(/'([^']+)'/)?.[1];
                if (href) {
                    this.showLoadingState(card);
                    setTimeout(() => {
                        window.location.href = href;
                    }, 300);
                }
            });
        });
    }

    setupCategoryCards() {
        const categoryCards = document.querySelectorAll('.category-card');
        categoryCards.forEach(card => {
            card.addEventListener('click', () => {
                const categoryName = card.querySelector('h3')?.textContent;
                if (categoryName) {
                    this.navigateToCategory(categoryName);
                }
            });

            // 3D tilt effect
            this.addTiltEffect(card);
        });
    }

    addTiltEffect(element) {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const deltaX = (e.clientX - centerX) / (rect.width / 2);
            const deltaY = (e.clientY - centerY) / (rect.height / 2);
            
            const rotateX = deltaY * -10;
            const rotateY = deltaX * 10;
            
            element.style.transform = `
                perspective(1000px) 
                rotateX(${rotateX}deg) 
                rotateY(${rotateY}deg) 
                translateZ(20px)
            `;
        });

        element.addEventListener('mouseleave', () => {
            element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    }

    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }

    setupForms() {
        // Add floating label effects
        const inputs = document.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('focused');
            });

            input.addEventListener('blur', () => {
                if (!input.value) {
                    input.parentElement.classList.remove('focused');
                }
            });
        });
    }

    // Navigation and UI
    navigateToCategory(categoryName) {
        const categoryMap = {
            'Gaming Assets': 'OnlyGamers.html',
            'Digital Art': 'BuyersListing.html?category=digital-art',
            'Tech Services': 'BuyersListing.html?category=tech-services',
            'Home Services': 'BuyersListing.html?category=home-services',
            'Tutoring': 'BuyersListing.html?category=tutoring',
            'Professional Services': 'BuyersListing.html?category=professional-services'
        };

        const url = categoryMap[categoryName] || 'BuyersListing.html';
        window.location.href = url;
    }

    showLoadingState(element) {
        const originalContent = element.innerHTML;
        element.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: center; min-height: 100px;">
                <div class="loading-spinner"></div>
            </div>
        `;
        element.style.pointerEvents = 'none';
    }

    // Socket Connection for real-time features
    setupSocketConnection() {
        if (typeof io !== 'undefined') {
            this.socket = io();
            
            this.socket.on('connect', () => {
                console.log('Connected to DigiKart server');
                if (this.currentUser) {
                    this.socket.emit('join', this.currentUser.id);
                }
            });

            this.socket.on('receive_notification', (data) => {
                this.showNotification(data.message, 'info');
            });
        }
    }

    // Particles initialization
    initializeParticles() {
        if (typeof particlesJS !== 'undefined' && document.getElementById('particles-js')) {
            particlesJS('particles-js', {
                "particles": {
                    "number": {
                        "value": 80,
                        "density": {
                            "enable": true,
                            "value_area": 800
                        }
                    },
                    "color": {
                        "value": ["#6e44ff", "#00c9ff", "#ff8906"]
                    },
                    "shape": {
                        "type": ["circle", "triangle"],
                        "stroke": {
                            "width": 0,
                            "color": "#000000"
                        }
                    },
                    "opacity": {
                        "value": 0.6,
                        "random": true,
                        "anim": {
                            "enable": true,
                            "speed": 1,
                            "opacity_min": 0.3,
                            "sync": false
                        }
                    },
                    "size": {
                        "value": 4,
                        "random": true,
                        "anim": {
                            "enable": true,
                            "speed": 3,
                            "size_min": 2,
                            "sync": false
                        }
                    },
                    "line_linked": {
                        "enable": true,
                        "distance": 120,
                        "color": "#6e44ff",
                        "opacity": 0.3,
                        "width": 1
                    },
                    "move": {
                        "enable": true,
                        "speed": 2,
                        "direction": "none",
                        "random": true,
                        "straight": false,
                        "out_mode": "out",
                        "bounce": false
                    }
                },
                "interactivity": {
                    "detect_on": "canvas",
                    "events": {
                        "onhover": {
                            "enable": true,
                            "mode": "grab"
                        },
                        "onclick": {
                            "enable": true,
                            "mode": "push"
                        }
                    },
                    "modes": {
                        "grab": {
                            "distance": 140,
                            "line_linked": {
                                "opacity": 0.6
                            }
                        },
                        "push": {
                            "particles_nb": 4
                        }
                    }
                },
                "retina_detect": true
            });
        }
    }

    // Utility Methods
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

        document.body.appendChild(notification);

        // Show animation
        setTimeout(() => notification.classList.add('show'), 100);

        // Auto remove
        const autoRemove = setTimeout(() => {
            this.removeNotification(notification);
        }, 5000);

        // Manual close
        notification.querySelector('.notification-close').addEventListener('click', () => {
            clearTimeout(autoRemove);
            this.removeNotification(notification);
        });
    }

    removeNotification(notification) {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }

    getNotificationIcon(type) {
        const icons = {
            success: 'check',
            error: 'times',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    // Animation utilities
    animateCountUp(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            start += increment;
            element.textContent = Math.floor(start);
            
            if (start >= target) {
                element.textContent = target;
                clearInterval(timer);
            }
        }, 16);
    }

    // Lazy loading for images
    setupLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    // Performance optimization
    debounce(func, wait) {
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

    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
}

// Initialize DigiKart when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.digikart = new DigiKart();
});

// Additional CSS for enhancements
const enhancedCSS = `
/* Loading Spinner */
.loading-spinner {
    border: 3px solid rgba(110, 68, 255, 0.3);
    border-radius: 50%;
    border-top: 3px solid var(--primary);
    width: 30px;
    height: 30px;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

/* Enhanced Notifications */
.notification {
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 9999;
    min-width: 300px;
    padding: 16px 20px;
    border-radius: 12px;
    color: white;
    font-weight: 500;
    transform: translateX(400px);
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
    backdrop-filter: blur(10px);
}

.notification.show {
    transform: translateX(0);
}

.notification-content {
    display: flex;
    align-items: center;
    gap: 12px;
}

.notification-close {
    background: none;
    border: none;
    color: white;
    font-size: 18px;
    cursor: pointer;
    margin-left: auto;
    opacity: 0.8;
    transition: opacity 0.3s;
}

.notification-close:hover {
    opacity: 1;
}

.notification-success {
    background: linear-gradient(135deg, #4CAF50, #45a049);
    border-left: 4px solid #2E7D2E;
}

.notification-error {
    background: linear-gradient(135deg, #f44336, #da190b);
    border-left: 4px solid #B71C1C;
}

.notification-warning {
    background: linear-gradient(135deg, #ff9800, #f57c00);
    border-left: 4px solid #E65100;
}

.notification-info {
    background: linear-gradient(135deg, #6e44ff, #5a38d3);
    border-left: 4px solid #4527A0;
}

/* Enhanced User Menu */
.user-menu {
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    cursor: pointer;
    padding: 8px 16px;
    border-radius: 25px;
    background: rgba(110, 68, 255, 0.1);
    transition: all 0.3s;
}

.user-menu:hover {
    background: rgba(110, 68, 255, 0.2);
}

.user-avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid rgba(110, 68, 255, 0.5);
}

.dropdown-menu {
    position: absolute;
    top: 100%;
    right: 0;
    background: var(--darker);
    border-radius: 10px;
    padding: 10px 0;
    min-width: 180px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    border: 1px solid rgba(110, 68, 255, 0.2);
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
    transition: all 0.3s;
    z-index: 1000;
}

.user-menu:hover .dropdown-menu {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
}

.dropdown-menu a {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 16px;
    color: rgba(255, 255, 255, 0.8);
    text-decoration: none;
    transition: all 0.3s;
}

.dropdown-menu a:hover {
    background: rgba(110, 68, 255, 0.1);
    color: var(--secondary);
}

/* Enhanced Form Styles */
.form-group.focused label {
    color: var(--primary);
    transform: translateY(-20px) scale(0.9);
}

.form-group label {
    transition: all 0.3s;
    transform-origin: left top;
}

/* Lazy Loading */
img.lazy {
    opacity: 0;
    transition: opacity 0.3s;
}

img.lazy.loaded {
    opacity: 1;
}

/* Enhanced Card Hover Effects */
.category-card,
.role-card {
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

/* Mobile Optimizations */
@media (max-width: 768px) {
    .notification {
        right: 10px;
        left: 10px;
        transform: translateY(-100px);
        min-width: auto;
    }
    
    .notification.show {
        transform: translateY(0);
    }
    
    .user-menu {
        padding: 6px 12px;
    }
    
    .user-avatar {
        width: 28px;
        height: 28px;
    }
}
`;

// Add enhanced styles
const style = document.createElement('style');
style.textContent = enhancedCSS;
document.head.appendChild(style);