document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // ==========================================================================
    // Custom Cursor Follower
    // ==========================================================================
    const cursor = document.getElementById('custom-cursor');
    const cursorDot = document.getElementById('custom-cursor-dot');
    
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let dotX = 0;
    let dotY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Smooth cursor interpolation (lerp)
    const animateCursor = () => {
        // Lerp for outer cursor ring (slower follow)
        cursorX += (mouseX - cursorX) * 0.12;
        cursorY += (mouseY - cursorY) * 0.12;
        
        // Lerp for inner dot (near instantaneous)
        dotX += (mouseX - dotX) * 0.35;
        dotY += (mouseY - dotY) * 0.35;

        if (cursor) {
            cursor.style.left = `${cursorX}px`;
            cursor.style.top = `${cursorY}px`;
        }
        if (cursorDot) {
            cursorDot.style.left = `${dotX}px`;
            cursorDot.style.top = `${dotY}px`;
        }

        requestAnimationFrame(animateCursor);
    };
    animateCursor();

    // Add hover effect classes to custom cursor
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, .magnetic');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (cursor) cursor.classList.add('hovered');
        });
        el.addEventListener('mouseleave', () => {
            if (cursor) cursor.classList.remove('hovered');
        });
        el.addEventListener('mousedown', () => {
            if (cursor) cursor.classList.add('clicked');
        });
        el.addEventListener('mouseup', () => {
            if (cursor) cursor.classList.remove('clicked');
        });
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        if (cursor) cursor.style.display = 'none';
        if (cursorDot) cursorDot.style.display = 'none';
    });
    document.addEventListener('mouseenter', () => {
        if (cursor) cursor.style.display = 'block';
        if (cursorDot) cursorDot.style.display = 'block';
    });


    // ==========================================================================
    // Mobile Navigation Menu Toggle
    // ==========================================================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navbar) {
        mobileToggle.addEventListener('click', () => {
            navbar.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            
            if (navbar.classList.contains('active')) {
                icon.setAttribute('data-lucide', 'x');
            } else {
                icon.setAttribute('data-lucide', 'menu');
            }
            lucide.createIcons({ attrs: { class: 'lucide-icon' } });
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navbar.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                icon.setAttribute('data-lucide', 'menu');
                lucide.createIcons({ attrs: { class: 'lucide-icon' } });
            });
        });
    }


    // ==========================================================================
    // Hero Text Typewriter Effect
    // ==========================================================================
    const typedTextSpan = document.getElementById('typed-text');
    const textArray = [
        "Computer Science Engineering Student",
        "Full Stack Developer | AI Enthusiast",
        "Software Developer"
    ];
    const typingSpeed = 70;
    const erasingSpeed = 40;
    const newTextDelay = 2000; // Delay between texts
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            if (typedTextSpan) {
                typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            }
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            if (typedTextSpan) {
                typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            }
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingSpeed + 500);
        }
    }

    if (typedTextSpan) {
        setTimeout(type, newTextDelay);
    }


    // ==========================================================================
    // Canvas Particles Background
    // ==========================================================================
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particlesArray = [];
        let numberOfParticles = 75;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        });

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2.5 + 0.5;
                this.speedX = Math.random() * 0.4 - 0.2;
                this.speedY = Math.random() * 0.4 - 0.2;
                this.opacity = Math.random() * 0.5 + 0.1;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Bounce boundaries
                if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
                if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
            }

            draw() {
                ctx.fillStyle = `rgba(129, 140, 248, ${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function initParticles() {
            particlesArray = [];
            // Dynamically scale particle count with screen width
            numberOfParticles = Math.floor((canvas.width * canvas.height) / 18000);
            if (numberOfParticles > 100) numberOfParticles = 100;
            if (numberOfParticles < 30) numberOfParticles = 30;

            for (let i = 0; i < numberOfParticles; i++) {
                particlesArray.push(new Particle());
            }
        }

        function connectParticles() {
            let maxDistance = 120;
            for (let a = 0; a < particlesArray.length; a++) {
                for (let b = a; b < particlesArray.length; b++) {
                    let dx = particlesArray[a].x - particlesArray[b].x;
                    let dy = particlesArray[a].y - particlesArray[b].y;
                    let distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < maxDistance) {
                        let alpha = (1 - (distance / maxDistance)) * 0.12;
                        ctx.strokeStyle = `rgba(192, 132, 252, ${alpha})`;
                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();
            }
            connectParticles();
            requestAnimationFrame(animateParticles);
        }

        initParticles();
        animateParticles();
    }


    // ==========================================================================
    // Intersection Observer (Scroll Reveal)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Remove elements from observer once animated
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null, // Viewport
        threshold: 0.1, // Trigger when 10% is visible
        rootMargin: '0px 0px -50px 0px' // Offset trigger point slightly
    });

    revealElements.forEach((el, index) => {
        revealObserver.observe(el);
        
        // Stagger list/grid children for premium look
        const parentGrid = el.parentElement;
        if (parentGrid && (parentGrid.classList.contains('skills-grid') || parentGrid.classList.contains('certs-grid') || parentGrid.classList.contains('timeline') || parentGrid.classList.contains('skill-items-grid'))) {
            // Apply delay modifier dynamically based on index in siblings
            const siblings = Array.from(parentGrid.children);
            const siblingIndex = siblings.indexOf(el);
            if (siblingIndex > 0) {
                el.style.transitionDelay = `${siblingIndex * 0.08}s`;
            }
        }
    });


    // ==========================================================================
    // Dynamic Active Nav Links on Scroll
    // ==========================================================================
    const sections = document.querySelectorAll('section');

    const activeNavObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        root: null,
        threshold: 0.4 // Active when section takes up 40% of viewport
    });

    sections.forEach(sec => activeNavObserver.observe(sec));


    // ==========================================================================
    // Magnetic Button Physics Effect
    // ==========================================================================
    const magneticBtns = document.querySelectorAll('.magnetic');

    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            // Calculate distance relative to center of element
            const x = e.clientX - rect.left - (rect.width / 2);
            const y = e.clientY - rect.top - (rect.height / 2);
            
            // Move button 35% of offset
            btn.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            // Smoothly ease back to position
            btn.style.transform = 'translate(0px, 0px)';
        });
    });


    // ==========================================================================
    // Contact Form Submission & Toast Trigger
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const toast = document.getElementById('toast');

    if (contactForm && toast) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Perform mock validation check
            const nameVal = document.getElementById('name').value.trim();
            const emailVal = document.getElementById('email').value.trim();
            const messageVal = document.getElementById('message').value.trim();

            if (nameVal && emailVal && messageVal) {
                // Animate form button state
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<span>Sending...</span><i data-lucide="loader" class="spin"></i>';
                lucide.createIcons();

                // Mock server request delay
                setTimeout(() => {
                    // Reset Button State
                    submitBtn.innerHTML = originalText;
                    lucide.createIcons();

                    // Show success toast notification
                    toast.classList.add('show');
                    
                    // Reset fields
                    contactForm.reset();

                    // Hide toast after 4.5 seconds
                    setTimeout(() => {
                        toast.classList.remove('show');
                    }, 4500);

                }, 1200);
            }
        });
    }
});
