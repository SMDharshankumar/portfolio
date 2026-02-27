/* ========================================
   Dharshan Kumar Portfolio - JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    /* ========================================
       Navbar Scroll Effect
       ======================================== */
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* ========================================
       Mobile Menu Toggle
       ======================================== */
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    /* ========================================
       Smooth Scroll for Navigation Links
       ======================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = target.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ========================================
       Fade In Animation on Scroll
       ======================================== */
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const fadeObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(element => {
        fadeObserver.observe(element);
    });

    /* ========================================
       Active Link Highlighting
       ======================================== */
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === '#' + current) {
                item.classList.add('active');
            }
        });
    });

    /* ========================================
       Form Submission Prevention (Demo Only)
       ======================================== */
    const contactForm = document.querySelector('.contact-form form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show a simple alert (can be replaced with actual form handling)
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            
            btn.textContent = 'Message Sent!';
            btn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                contactForm.reset();
            }, 2000);
        });
    }

    /* ========================================
       Skill Cards Hover Sound Effect (Optional)
       ======================================== */
    const skillCards = document.querySelectorAll('.skill-card');
    
    skillCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });

    /* ========================================
       Project Cards Animation Enhancement
       ======================================== */
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });

    /* ========================================
       Timeline Animation Enhancement
       ======================================== */
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const timelineObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.2
    });
    
    timelineItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        timelineObserver.observe(item);
    });

    /* ========================================
       Achievement Cards Animation
       ======================================== */
    const achievementCards = document.querySelectorAll('.achievement-card');
    
    achievementCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });

    /* ========================================
       Education Cards Animation
       ======================================== */
    const educationCards = document.querySelectorAll('.education-card');
    
    educationCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });

    /* ========================================
       Cursor Custom Effect (Optional)
       ======================================== */
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();

    /* ========================================
       Preloader (Optional)
       ======================================== */
    const body = document.body;
    
    window.addEventListener('load', function() {
        body.classList.add('loaded');
    });

    /* ========================================
       Resume Download Button Handler
       ======================================== */
    const resumeBtn = document.querySelector('.btn-secondary');
    
    if (resumeBtn) {
        resumeBtn.addEventListener('click', function(e) {
            // This is a placeholder - replace with actual resume file path
            console.log('Resume download initiated');
            // Example: window.open('path/to/resume.pdf', '_blank');
        });
    }

    /* ========================================
       Console Welcome Message
       ======================================== */
    console.log('%c Welcome to Dharshan Kumar Portfolio ', 'background: linear-gradient(135deg, #3b82f6, #8b5cf6); color: white; padding: 10px; border-radius: 5px; font-size: 14px;');
    console.log('%c Built with ❤️ using HTML, CSS, and JavaScript ', 'color: #b0b0b8;');

});

/* ========================================
   Additional Utility Functions
   ======================================== */

// Get current year for footer
document.querySelector('.footer p').innerHTML = `&copy; ${new Date().getFullYear()} Dharshan Kumar S M. All Rights Reserved.`;

// Smooth scroll polyfill for older browsers
if (!('scrollBehavior' in document.documentElement.style)) {
    const originalScrollTo = window.scrollTo;
    
    window.scrollTo = function(options) {
        if (typeof options === 'number') {
            options = { top: options };
        }
        
        const startY = window.pageYOffset;
        const targetY = options.top || 0;
        const duration = options.behavior === 'smooth' ? 800 : 0;
        
        if (duration === 0) {
            return originalScrollTo.call(window, options);
        }
        
        const startTime = performance.now();
        
        function step(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 3); // Ease out cubic
            
            window.scrollTo(0, startY + (targetY - startY) * easeProgress);
            
            if (progress < 1) {
                requestAnimationFrame(step);
            }
        }
        
        requestAnimationFrame(step);
    };
}
