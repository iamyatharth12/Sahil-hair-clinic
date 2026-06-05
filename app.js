/* ==========================================================================
   Sahil Hair Clinic - Interaction & Scroll Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initStickyHeader();
    initMobileMenu();
    initScrollReveal();
    initActiveNavHighlight();
    initServicesTabs();
    initScrollEffects();
    initSmoothScroll();
    initMagneticButtons();
    initMouseReactiveImages();
});

/**
 * Handle Sticky Header shift on scroll
 */
function initStickyHeader() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
}

/**
 * Mobile navigation menu drawer toggle behavior
 */
function initMobileMenu() {
    const toggleBtn = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');

    if (!toggleBtn || !navLinks) return;

    const toggleMenu = () => {
        navLinks.classList.toggle('active');
        toggleBtn.classList.toggle('active');
        
        // Accessibility attribute state
        const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
        toggleBtn.setAttribute('aria-expanded', String(!expanded));
    };

    toggleBtn.addEventListener('click', toggleMenu);

    // Close mobile menu when a nav link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                toggleMenu();
            }
        });
    });
}

/**
 * Scroll Reveal Animations using Intersection Observer
 * Handles standard reveal fades, text line wraps, and image clip-path masks
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal, .reveal-text, .reveal-image');
    if (revealElements.length === 0) return;

    const observerOptions = {
        root: null,
        threshold: 0.08, // Trigger early for instant feel
        rootMargin: '0px 0px -40px 0px'
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Trigger animation once only
            }
        });
    }, observerOptions);

    revealElements.forEach(el => observer.observe(el));
}

/**
 * Auto-highlight active navigation link depending on scroll position
 */
function initActiveNavHighlight() {
    const sections = document.querySelectorAll('section, header.hero');
    const navLinks = document.querySelectorAll('.nav-links a');

    if (sections.length === 0 || navLinks.length === 0) return;

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop - 200) {
                currentSectionId = section.getAttribute('id') || '';
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            
            if (href === '#' && currentSectionId === '') {
                link.classList.add('active');
            } else if (href === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    }, { passive: true });
}

/**
 * Services category tab switcher logic
 */
function initServicesTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const panes = document.querySelectorAll('.services-pane');

    if (tabButtons.length === 0 || panes.length === 0) return;

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('aria-controls');
            
            // Remove active states
            tabButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-selected', 'false');
            });
            panes.forEach(pane => pane.classList.remove('active'));

            // Set active states
            button.classList.add('active');
            button.setAttribute('aria-selected', 'true');
            const targetPane = document.getElementById(targetId);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });
}

/**
 * Performance-optimized scrolling effects (subtle background zoom, parallax, and pinned scroll-driven carousels)
 * Leverages requestAnimationFrame (rAF) to prevent layout thrashing and maintain 60fps
 */
function initScrollEffects() {
    const heroBg = document.querySelector('.hero-bg');
    const signatureSec = document.querySelector('.signature-section');
    const signatureBg = document.querySelector('.signature-bg-img');
    const showcaseSec = document.querySelector('.showcase-scroll-wrapper');
    const showcaseProgressBar = document.querySelector('.showcase-progress-bar');
    const showcaseTextCards = document.querySelectorAll('.showcase-text-card');
    const showcaseImgCards = document.querySelectorAll('.showcase-img-card');
    const reviewsSec = document.querySelector('.reviews-section');
    const reviewsParallaxImg = document.querySelector('.reviews-parallax-img');
    const floatingCta = document.querySelector('.floating-cta');
    
    if (!heroBg && (!signatureSec || !signatureBg) && !showcaseSec && !reviewsSec && !floatingCta) return;

    let ticking = false;

    const updateEffects = () => {
        const scrollY = window.scrollY;
        const viewHeight = window.innerHeight;

        // 1. Hero background slow zoom effect
        if (heroBg) {
            const scale = 1 + scrollY * 0.0001;
            if (scale < 1.15) {
                heroBg.style.transform = `scale(${scale})`;
            }
        }

        // 2. Signature section subtle vertical parallax
        if (signatureSec && signatureBg) {
            const rect = signatureSec.getBoundingClientRect();

            // Run calculations only if the section is visible in viewport
            if (rect.top < viewHeight && rect.bottom > 0) {
                // Calculate scroll progress ratio (0 when starting to enter, 1 when completely passed)
                const progress = (viewHeight - rect.top) / (viewHeight + rect.height);
                // Shift translation between -25px and +25px
                const translateY = (progress - 0.5) * 50; 
                signatureBg.style.transform = `scale(1.05) translateY(${translateY}px)`;
            }
        }

        // 3. Showcase section scroll-driven stage transition
        if (showcaseSec) {
            const rect = showcaseSec.getBoundingClientRect();
            
            if (window.innerWidth > 1024) {
                if (rect.top <= 0 && rect.bottom >= 0) {
                    const pinHeight = rect.height - viewHeight;
                    const currentScroll = -rect.top;
                    const progress = Math.max(0, Math.min(1, currentScroll / pinHeight));
                    
                    // Update progress bar
                    if (showcaseProgressBar) {
                        showcaseProgressBar.style.height = `${progress * 100}%`;
                    }

                    // Calculate active stage index (0 to 5)
                    let activeIndex = Math.floor(progress * 6);
                    if (activeIndex > 5) activeIndex = 5;

                    // Update active cards only when necessary
                    showcaseTextCards.forEach((card, idx) => {
                        if (idx === activeIndex) {
                            card.classList.add('active');
                        } else {
                            card.classList.remove('active');
                        }
                    });

                    showcaseImgCards.forEach((card, idx) => {
                        if (idx === activeIndex) {
                            card.classList.add('active');
                        } else {
                            card.classList.remove('active');
                        }
                    });
                } else if (rect.top > 0) {
                    // Before showcase section starts scrolling/pinning, reset to stage 1
                    if (showcaseProgressBar) showcaseProgressBar.style.height = '0%';
                    showcaseTextCards.forEach((card, idx) => {
                        if (idx === 0) card.classList.add('active');
                        else card.classList.remove('active');
                    });
                    showcaseImgCards.forEach((card, idx) => {
                        if (idx === 0) card.classList.add('active');
                        else card.classList.remove('active');
                    });
                } else if (rect.bottom < 0) {
                    // After showcase section is scrolled past, keep stage 6 active
                    if (showcaseProgressBar) showcaseProgressBar.style.height = '100%';
                    showcaseTextCards.forEach((card, idx) => {
                        if (idx === 5) card.classList.add('active');
                        else card.classList.remove('active');
                    });
                    showcaseImgCards.forEach((card, idx) => {
                        if (idx === 5) card.classList.add('active');
                        else card.classList.remove('active');
                    });
                }
            }
        }

        // 4. Reviews section scroll-driven background parallax
        if (reviewsSec) {
            const rect = reviewsSec.getBoundingClientRect();
            
            if (rect.top < viewHeight && rect.bottom > 0) {
                // Calculate scroll progress ratio for the entire reviews section (to drive background parallax)
                const sectionProgress = (viewHeight - rect.top) / (viewHeight + rect.height);
                
                if (reviewsParallaxImg) {
                    const translateY = (sectionProgress - 0.5) * 60; // -30px to 30px
                    const scale = 1.05 + sectionProgress * 0.05; // 1.05 to 1.10
                    reviewsParallaxImg.style.transform = `scale(${scale}) translateY(${translateY}px)`;
                }
            }
        }

        // 5. Floating CTA visibility threshold scroll toggle
        if (floatingCta) {
            if (scrollY > 400) {
                floatingCta.classList.add('visible');
            } else {
                floatingCta.classList.remove('visible');
            }
        }

        ticking = false;
    };

    const onScroll = () => {
        if (!ticking) {
            window.requestAnimationFrame(updateEffects);
            ticking = true;
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateEffects();
}

/**
 * Custom smooth scroll easing function (Cubic Ease-In-Out) for a luxurious feel
 */
function smoothScrollTo(targetPosition, duration) {
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    const easeInOutCubic = (t, b, c, d) => {
        t /= d / 2;
        if (t < 1) return (c / 2) * t * t * t + b;
        t -= 2;
        return (c / 2) * (t * t * t + 2) + b;
    };

    const animation = (currentTime) => {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const run = easeInOutCubic(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) {
            window.requestAnimationFrame(animation);
        }
    };

    window.requestAnimationFrame(animation);
}

/**
 * Smooth inertial scroll trigger linking navigation links to easing scroll behaviors
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href;
                if (targetId === '#') {
                    smoothScrollTo(0, 1000); // Scroll to top over 1.0s
                    return;
                }
                const targetEl = document.querySelector(targetId);
                if (targetEl) {
                    const offset = 80; // Sticky header height
                    const targetPos = targetEl.getBoundingClientRect().top + window.pageYOffset - offset;
                    smoothScrollTo(targetPos, 1200); // Smooth ease-out deceleration curve over 1.2s
                }
            }
        });
    });
}

/**
 * Magnetic button hover effect
 */
function initMagneticButtons() {
    // Apply magnetic pull only on desktop devices for optimal UX
    if (window.innerWidth <= 1024) return;

    const magneticElements = document.querySelectorAll('.btn, .nav-logo, .menu-toggle, .floating-cta, .tab-btn');
    
    magneticElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            // Calculate mouse position relative to element center
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            // Move element 28% of mouse distance from center
            el.style.transform = `translate(${x * 0.28}px, ${y * 0.28}px)`;
            
            // If it has subelements like icons or text, offset them slightly less for depth
            const text = el.querySelector('span, svg');
            if (text) {
                text.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px)`;
            }
        });
        
        el.addEventListener('mouseleave', () => {
            el.style.transform = '';
            const text = el.querySelector('span, svg');
            if (text) {
                text.style.transform = '';
            }
        });
    });
}

/**
 * 3D Hover tilt effect for image containers
 */
function initMouseReactiveImages() {
    if (window.innerWidth <= 1024) return;

    const cards = document.querySelectorAll('.gallery-item, .about-image, .reveal-image');
    
    cards.forEach(card => {
        const img = card.querySelector('img');
        if (!img) return;

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const xc = rect.width / 2;
            const yc = rect.height / 2;
            
            const dx = x - xc;
            const dy = y - yc;
            
            // Rotation calculations: tilt around X axis from vertical scroll delta, around Y axis from horizontal delta
            const tiltX = -(dy / yc) * 4.5; // max tilt 4.5deg
            const tiltY = (dx / xc) * 4.5;
            
            img.style.transform = `scale(1.06) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
        });
        
        card.addEventListener('mouseleave', () => {
            img.style.transform = '';
        });
    });
}
