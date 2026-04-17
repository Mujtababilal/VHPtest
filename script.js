document.addEventListener('DOMContentLoaded', () => {

    /* --- Mobile Navigation Toggle --- */
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mainNav = document.querySelector('.main-nav');
    const navCta = document.querySelector('.nav-cta');

    if (mobileToggle && mainNav && navCta) {
        mobileToggle.addEventListener('click', () => {
            const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
            mobileToggle.setAttribute('aria-expanded', !isExpanded);

            // Simple display toggle for now; CSS handles the actual presentation
            const displayStyle = isExpanded ? 'none' : 'flex';
            mainNav.style.display = displayStyle;
            navCta.style.display = displayStyle;

            // Allow flexing columns for mobile if active
            if (!isExpanded) {
                mainNav.style.flexDirection = 'column';
                mainNav.style.position = 'absolute';
                mainNav.style.top = '100%';
                mainNav.style.left = '0';
                mainNav.style.width = '100%';
                mainNav.style.backgroundColor = 'var(--color-bg-stark)';
                mainNav.style.padding = '2rem';
                mainNav.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';

                const navList = mainNav.querySelector('.nav-list');
                if (navList) {
                    navList.style.flexDirection = 'column';
                }
            } else {
                mainNav.style = ''; // reset inline styles
                const navList = mainNav.querySelector('.nav-list');
                if (navList) navList.style = '';
            }
        });
    }

    /* --- Sticky Transparent Header Logic --- */
    const header = document.getElementById('mainHeader');
    const scrollThreshold = 50;

    const handleScrollHeader = () => {
        if (window.scrollY > scrollThreshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    // Initial check
    handleScrollHeader();
    window.addEventListener('scroll', handleScrollHeader);


    /* --- Hero Video Parallax Effect --- */
    const heroVideo = document.getElementById('heroVideo');
    const heroContent = document.querySelector('.hero-content');

    const handleParallax = () => {
        const scrolled = window.scrollY;
        // Only run if near the top to save performance
        if (scrolled < window.innerHeight) {
            // Slower scroll for video (parallax)
            if (heroVideo) {
                heroVideo.style.transform = `translateY(${scrolled * 0.4}px) scale(1.05)`;
                // Fade out slightly
                heroVideo.style.opacity = 1 - (scrolled / window.innerHeight) * 0.8;
            }
            // Move content up slightly faster than video
            if (heroContent) {
                heroContent.style.transform = `translateY(${scrolled * 0.15}px)`;
            }
        }
    };

    window.addEventListener('scroll', () => {
        requestAnimationFrame(handleParallax);
    });


    /* --- Intersection Observer for Awwwards-style Reveal Animations --- */
    const revealElements = document.querySelectorAll('.reveal-up');

    const revealOptions = {
        threshold: 0.15, // Trigger when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px" // Slightly before it hits the bottom
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: Unobserve after revealing to only animate once
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });


});

// Premium Loading Screen Logic
document.addEventListener('DOMContentLoaded', () => {
    const letters = document.querySelectorAll('.vhe-letter');
    const loader = document.getElementById('vheLoader');

    // 1. Reveal the letters one by one with a slight delay
    letters.forEach((letter, index) => {
        setTimeout(() => {
            letter.classList.add('visible');
        }, 150 * (index + 1)); // Staggers the timing: V...H...E
    });

    // 2. Wait for the site to fully load, then slide the loader away
    window.addEventListener('load', () => {
        // Add a slight minimum delay so the animation always has time to finish
        // even if the page loads instantly on a fast connection.
        setTimeout(() => {
            loader.classList.add('loaded');
        }, 800);
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const backToTopBtn = document.getElementById('backToTop');

    if (backToTopBtn) {
        // 1. Listen to the scroll event to show/hide the button
        window.addEventListener('scroll', () => {
            // If the user scrolls down more than 500 pixels, show it
            if (window.scrollY > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        // 2. Smoothly scroll to the top when clicked
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});

// Smooth Page Transition (Fade Out)
document.querySelectorAll('a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Only apply to internal links that aren't opening in a new tab
        if (this.hostname === window.location.hostname && !this.hasAttribute('target') && !this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            const destination = this.href;

            // Apply a fade-out style to the body
            document.body.style.transition = 'opacity 0.4s ease';
            document.body.style.opacity = '0';

            // Wait for the fade out to finish before navigating
            setTimeout(() => {
                window.location.href = destination;
            }, 400);
        }
    });
});

