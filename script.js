/**
 * PetJo - Professional Pet Adoption Platform
 * Enhanced JavaScript with modern ES6+ features, performance optimizations,
 * and comprehensive error handling
 */

class PetJoApp {
    constructor() {
        this.currentImageIndex = 0;
        this.imageSources = [];
        this.isLightboxOpen = false;
        
        this.init();
    }

    /**
     * Initialize the application
     */
    init() {
        this.setCurrentYear();
        this.setupMobileNavigation();
        this.setupGalleryLightbox();
        this.setupScrollAnimations();
        this.setupBackToTop();
        this.setupSmoothScrolling();
        this.setupPerformanceOptimizations();
        
        console.log('PetJo platform initialized successfully');
    }

    /**
     * Set current year in footer
     */
    setCurrentYear() {
        const yearElement = document.getElementById('currentYear');
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    }

    /**
     * Setup mobile navigation with accessibility
     */
    setupMobileNavigation() {
        const menuBtn = document.getElementById('menuBtn');
        const mainNav = document.getElementById('mainNav');
        
        if (!menuBtn || !mainNav) return;

        const toggleMenu = () => {
            const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
            menuBtn.setAttribute('aria-expanded', !isExpanded);
            mainNav.classList.toggle('active', !isExpanded);
            
            // Update button label
            const label = !isExpanded ? 'Close navigation menu' : 'Open navigation menu';
            menuBtn.setAttribute('aria-label', label);
        };

        menuBtn.addEventListener('click', toggleMenu);

        // Close menu when clicking on nav links (mobile)
        mainNav.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth < 768) {
                    menuBtn.setAttribute('aria-expanded', 'false');
                    mainNav.classList.remove('active');
                    menuBtn.setAttribute('aria-label', 'Open navigation menu');
                }
            });
        });

        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mainNav.classList.contains('active')) {
                menuBtn.setAttribute('aria-expanded', 'false');
                mainNav.classList.remove('active');
                menuBtn.setAttribute('aria-label', 'Open navigation menu');
            }
        });
    }

    /**
     * Setup gallery lightbox with keyboard navigation
     */
    setupGalleryLightbox() {
        const gallery = document.getElementById('galleryGrid');
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightboxImg');
        const lightboxClose = document.getElementById('lightboxClose');
        const lightboxPrev = document.getElementById('lightboxPrev');
        const lightboxNext = document.getElementById('lightboxNext');
        const loadingIndicator = document.querySelector('.loading-indicator');

        if (!gallery || !lightbox || !lightboxImg) return;

        // Cache gallery items and sources
        this.galleryItems = Array.from(gallery.querySelectorAll('.gallery-trigger'));
        this.imageSources = this.galleryItems.map(item => item.getAttribute('data-src'));

        // Open lightbox
        gallery.addEventListener('click', (e) => {
            const trigger = e.target.closest('.gallery-trigger');
            if (!trigger) return;

            this.currentImageIndex = this.galleryItems.indexOf(trigger);
            this.openLightbox(trigger.getAttribute('data-src'));
        });

        // Lightbox controls
        lightboxClose?.addEventListener('click', () => this.closeLightbox());
        lightboxPrev?.addEventListener('click', () => this.navigateLightbox(-1));
        lightboxNext?.addEventListener('click', () => this.navigateLightbox(1));

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!this.isLightboxOpen) return;

            switch(e.key) {
                case 'Escape':
                    this.closeLightbox();
                    break;
                case 'ArrowLeft':
                    this.navigateLightbox(-1);
                    break;
                case 'ArrowRight':
                    this.navigateLightbox(1);
                    break;
            }
        });

        // Close on background click
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                this.closeLightbox();
            }
        });
    }

    /**
     * Open lightbox with specified image
     */
    openLightbox(src) {
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightboxImg');
        const loadingIndicator = document.querySelector('.loading-indicator');

        if (!lightbox || !lightboxImg) return;

        this.isLightboxOpen = true;
        lightbox.style.display = 'flex';
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        // Show loading state
        loadingIndicator.style.display = 'block';
        lightboxImg.style.display = 'none';

        // Preload image
        this.preloadImage(src)
            .then(() => {
                lightboxImg.src = src;
                lightboxImg.alt = this.getImageAlt(this.currentImageIndex);
                lightboxImg.style.display = 'block';
                loadingIndicator.style.display = 'none';
                
                // Set focus for accessibility
                document.getElementById('lightboxClose')?.focus();
            })
            .catch(error => {
                console.error('Failed to load lightbox image:', error);
                loadingIndicator.style.display = 'none';
                this.closeLightbox();
            });
    }

    /**
     * Close lightbox
     */
    closeLightbox() {
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightboxImg');

        if (!lightbox || !lightboxImg) return;

        this.isLightboxOpen = false;
        lightbox.style.display = 'none';
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        lightboxImg.src = '';
    }

    /**
     * Navigate through lightbox images
     */
    navigateLightbox(direction) {
        this.currentImageIndex = (this.currentImageIndex + direction + this.imageSources.length) % this.imageSources.length;
        const newSrc = this.imageSources[this.currentImageIndex];
        
        this.openLightbox(newSrc);
    }

    /**
     * Preload image with promise
     */
    preloadImage(src) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = reject;
            img.src = src;
        });
    }

    /**
     * Get alt text for image by index
     */
    getImageAlt(index) {
        const item = this.galleryItems[index];
        const img = item?.querySelector('img');
        return img?.alt || 'Application screenshot';
    }

    /**
     * Setup scroll animations with Intersection Observer
     */
    setupScrollAnimations() {
        const fadeElements = document.querySelectorAll('.fade-in');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        fadeElements.forEach(el => observer.observe(el));
    }

    /**
     * Setup back to top button
     */
    setupBackToTop() {
        const backToTopBtn = document.querySelector('.back-to-top');
        
        if (!backToTopBtn) return;

        const toggleVisibility = () => {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /**
     * Setup smooth scrolling for anchor links
     */
    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                
                if (href === '#') return;
                
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const headerHeight = document.querySelector('.site-header')?.offsetHeight || 0;
                    const targetPosition = target.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    /**
     * Setup performance optimizations
     */
    setupPerformanceOptimizations() {
        // Lazy load images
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

        // Preload critical images
        this.preloadCriticalImages();
    }

    /**
     * Preload critical above-the-fold images
     */
    preloadCriticalImages() {
        const criticalImages = [
            'assets/img/home.png',
            'assets/img/logo.png'
        ];

        criticalImages.forEach(src => {
            const img = new Image();
            img.src = src;
        });
    }
}

// Error boundary for initialization
function initializeApp() {
    try {
        // Check for required elements
        if (!document.getElementById('main-content')) {
            throw new Error('Required DOM elements not found');
        }

        new PetJoApp();
    } catch (error) {
        console.error('Failed to initialize PetJo application:', error);
        
        // Fallback: Ensure basic functionality
        const yearElement = document.getElementById('currentYear');
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    }
}

// Initialize when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PetJoApp };
}

// Add this to your existing script.js file
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const menuBtn = document.getElementById('menuBtn');
    const mainNav = document.getElementById('mainNav');
    
    if (menuBtn && mainNav) {
        menuBtn.addEventListener('click', function() {
            const expanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !expanded);
            mainNav.classList.toggle('active');
        });
    }
    
    // Scroll animations
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    fadeElements.forEach(el => observer.observe(el));
    
    // Back to top button
    const backToTop = document.querySelector('.back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});