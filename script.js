/* ============================================
   CAFE 420 — JavaScript
   Scroll Animations | Mobile Menu | Interactions
   Particles | Cursor Glow | Preloader
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // ===== DOM Elements =====
    const navbar = document.getElementById('navbar');
    const navLinks = document.getElementById('navLinks');
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const allNavLinks = document.querySelectorAll('.nav-link');
    const menuTabs = document.querySelectorAll('.menu-tab');
    const menuCards = document.querySelectorAll('.menu-card');
    const contactForm = document.getElementById('contactForm');
    const newsletterForm = document.getElementById('newsletterForm');
    const steamContainer = document.getElementById('steamContainer');
    const preloader = document.getElementById('preloader');
    const cursorGlow = document.getElementById('cursorGlow');
    const backToTop = document.getElementById('backToTop');
    const heroCanvas = document.getElementById('heroParticles');

    // ===================================================
    // 1. PRELOADER — fade out after page load
    // ===================================================
    window.addEventListener('load', () => {
        // Short delay for the bar fill animation to finish
        setTimeout(() => {
            preloader.classList.add('hidden');
            document.body.classList.add('loaded');
            document.body.classList.remove('no-scroll');
        }, 2000);
    });

    // Ensure body is hidden during load
    document.body.classList.add('no-scroll');

    // ===================================================
    // 2. CUSTOM CURSOR GLOW (desktop only)
    // ===================================================
    if (window.matchMedia('(min-width: 769px)').matches && cursorGlow) {
        let mouseX = 0, mouseY = 0;
        let glowX = 0, glowY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorGlow.style.opacity = '1';
        });

        // Smooth follow with lerp
        const animateCursor = () => {
            glowX += (mouseX - glowX) * 0.1;
            glowY += (mouseY - glowY) * 0.1;
            cursorGlow.style.left = `${glowX}px`;
            cursorGlow.style.top = `${glowY}px`;
            requestAnimationFrame(animateCursor);
        };
        animateCursor();

        // Hide when mouse leaves window
        document.addEventListener('mouseleave', () => {
            cursorGlow.style.opacity = '0';
        });
    }

    // ===================================================
    // 3. STICKY NAVBAR — background change on scroll
    // ===================================================
    const handleNavbarScroll = () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleNavbarScroll);

    // ===================================================
    // 4. ACTIVE NAV LINK — highlight on scroll position
    // ===================================================
    const sections = document.querySelectorAll('section[id]');

    const highlightNavOnScroll = () => {
        const scrollPos = window.scrollY + 120;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                allNavLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', highlightNavOnScroll);

    // ===================================================
    // 5. MOBILE MENU TOGGLE
    // ===================================================
    const openMobileMenu = () => {
        mobileToggle.classList.add('active');
        navLinks.classList.add('active');
        mobileOverlay.classList.add('active');
        document.body.classList.add('no-scroll');
    };

    const closeMobileMenu = () => {
        mobileToggle.classList.remove('active');
        navLinks.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.classList.remove('no-scroll');
    };

    mobileToggle.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    });

    // Close mobile menu when overlay is clicked
    mobileOverlay.addEventListener('click', closeMobileMenu);

    // Close mobile menu when a nav link is clicked
    allNavLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // ===================================================
    // 6. SCROLL REVEAL ANIMATIONS (Intersection Observer)
    // ===================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger animation for siblings
                const delay = entry.target.dataset.delay || (index * 0.1);
                entry.target.style.transitionDelay = `${delay}s`;
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ===================================================
    // 7. COUNTER ANIMATION (About Section Stats)
    // ===================================================
    const statNumbers = document.querySelectorAll('.stat-number');

    const animateCounter = (el) => {
        const target = parseInt(el.dataset.target, 10);
        const duration = 2000; // 2 seconds
        const startTime = performance.now();

        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out cubic for smooth deceleration
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);

            el.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                el.textContent = target.toLocaleString();
            }
        };

        requestAnimationFrame(updateCounter);
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));

    // ===================================================
    // 8. MENU CATEGORY FILTER (with smooth transition)
    // ===================================================
    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update active tab
            menuTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const category = tab.dataset.category;

            menuCards.forEach((card, i) => {
                const cardCategory = card.dataset.category;

                if (category === 'all' || cardCategory === category) {
                    card.classList.remove('hidden');
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';

                    setTimeout(() => {
                        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, i * 80);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.classList.add('hidden');
                    }, 300);
                }
            });
        });
    });

    // ===================================================
    // 9. STEAM PARTICLES (Hero Background Effect)
    // ===================================================
    const createSteamParticles = () => {
        const particleCount = 24;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('steam-particle');

            // Randomize properties using CSS custom properties
            const xPos = Math.random() * 100;
            const duration = 3 + Math.random() * 4;
            const delay = Math.random() * 5;
            const drift = (Math.random() - 0.5) * 60;

            particle.style.setProperty('--x', `${xPos}%`);
            particle.style.setProperty('--duration', `${duration}s`);
            particle.style.setProperty('--delay', `${delay}s`);
            particle.style.setProperty('--drift', `${drift}px`);

            steamContainer.appendChild(particle);
        }
    };

    createSteamParticles();

    // ===================================================
    // 10. HERO FLOATING PARTICLES (Canvas)
    // ===================================================
    if (heroCanvas) {
        const ctx = heroCanvas.getContext('2d');
        let particles = [];
        let animFrameId;

        const resizeCanvas = () => {
            heroCanvas.width = heroCanvas.offsetWidth;
            heroCanvas.height = heroCanvas.offsetHeight;
        };

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Create floating particles
        class Particle {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * heroCanvas.width;
                this.y = Math.random() * heroCanvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.3;
                this.speedY = (Math.random() - 0.5) * 0.3;
                this.opacity = Math.random() * 0.3 + 0.05;
                this.pulse = Math.random() * Math.PI * 2;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                this.pulse += 0.01;
                this.opacity = (Math.sin(this.pulse) + 1) / 2 * 0.2 + 0.05;

                // Wrap around edges
                if (this.x < 0) this.x = heroCanvas.width;
                if (this.x > heroCanvas.width) this.x = 0;
                if (this.y < 0) this.y = heroCanvas.height;
                if (this.y > heroCanvas.height) this.y = 0;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(198, 124, 59, ${this.opacity})`;
                ctx.fill();
            }
        }

        // Initialize particles
        const particleCount = 60;
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        const animateParticles = () => {
            ctx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);

            particles.forEach(p => {
                p.update();
                p.draw();
            });

            // Draw connections between nearby particles
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(198, 124, 59, ${0.05 * (1 - dist / 120)})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            animFrameId = requestAnimationFrame(animateParticles);
        };

        animateParticles();

        // Stop animation when hero is not in view for performance
        const heroObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (!animFrameId) animateParticles();
                } else {
                    cancelAnimationFrame(animFrameId);
                    animFrameId = null;
                }
            });
        }, { threshold: 0 });

        heroObserver.observe(document.querySelector('.hero'));
    }

    // ===================================================
    // 11. PARALLAX EFFECT on Hero (subtle depth)
    // ===================================================
    const hero = document.querySelector('.hero');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        if (scrolled < window.innerHeight) {
            const speed = 0.4;
            hero.style.backgroundPositionY = `${scrolled * speed}px`;
        }
    });

    // ===================================================
    // 12. BACK TO TOP BUTTON
    // ===================================================
    window.addEventListener('scroll', () => {
        if (window.scrollY > 600) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ===================================================
    // 13. CONTACT FORM HANDLING
    // ===================================================
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = document.getElementById('formSubmit');
        const originalHTML = submitBtn.innerHTML;

        // Simulate submission
        submitBtn.innerHTML = '<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';

        setTimeout(() => {
            submitBtn.innerHTML = '<span>Sent!</span> <i class="fa-solid fa-check"></i>';
            submitBtn.style.background = '#6B8F3C';
            submitBtn.style.borderColor = '#6B8F3C';

            // Reset after 2s
            setTimeout(() => {
                submitBtn.innerHTML = originalHTML;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                submitBtn.style.background = '';
                submitBtn.style.borderColor = '';
                contactForm.reset();
            }, 2000);
        }, 1500);
    });

    // ===================================================
    // 14. NEWSLETTER FORM HANDLING
    // ===================================================
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = newsletterForm.querySelector('.newsletter-input');
        const btn = newsletterForm.querySelector('.newsletter-btn');

        btn.innerHTML = '<i class="fa-solid fa-check"></i>';
        btn.style.background = '#6B8F3C';
        input.value = '';
        input.placeholder = 'Subscribed! 🔥';

        setTimeout(() => {
            btn.innerHTML = '<i class="fa-solid fa-arrow-right"></i>';
            btn.style.background = '';
            input.placeholder = 'Your email';
        }, 2500);
    });

    // ===================================================
    // 15. SMOOTH SCROLL for all hash links
    // ===================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ===================================================
    // 16. TILT EFFECT on Menu Cards (desktop only)
    // ===================================================
    if (window.matchMedia('(min-width: 769px)').matches) {
        menuCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -4;
                const rotateY = ((x - centerX) / centerX) * 4;

                card.style.transform = `translateY(-8px) perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) perspective(600px) rotateX(0) rotateY(0)';
            });
        });
    }

    // ===================================================
    // 17. MAGNETIC BUTTON EFFECT (desktop only)
    // ===================================================
    if (window.matchMedia('(min-width: 769px)').matches) {
        const magneticButtons = document.querySelectorAll('.btn-magnetic');

        magneticButtons.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0, 0)';
                btn.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
            });

            btn.addEventListener('mouseenter', () => {
                btn.style.transition = 'transform 0.15s ease';
            });
        });
    }

    // ===================================================
    // 18. GALLERY IMAGE LIGHTBOX EFFECT
    // ===================================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            item.style.transition = 'transform 0.3s ease';
            item.style.transform = 'scale(0.95)';
            setTimeout(() => {
                item.style.transform = '';
            }, 300);
        });
    });

    // ===================================================
    // 19. TYPING EFFECT for hero tagline (subtle)
    // ===================================================
    const tagline = document.querySelector('.hero-tagline');
    if (tagline) {
        const text = tagline.textContent;
        tagline.textContent = '';
        tagline.style.borderRight = '2px solid var(--color-brown-200)';

        let i = 0;
        const typeInterval = setInterval(() => {
            if (i < text.length) {
                tagline.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(typeInterval);
                // Remove cursor after typing
                setTimeout(() => {
                    tagline.style.borderRight = 'none';
                }, 1000);
            }
        }, 100);
    }
});
