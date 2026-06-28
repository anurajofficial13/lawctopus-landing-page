/**
 * Lawctopus Premium Landing Page Interactivity Script
 * Handcrafted with Vanilla JavaScript. No external frameworks.
 */

document.addEventListener('DOMContentLoaded', () => {

    /* -----------------------------------------
       1. STICKY NAVBAR & SCROLL DETECTOR
       ----------------------------------------- */
    const header = document.getElementById('main-header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check on load


    /* -----------------------------------------
       2. MOBILE MENU DRAWER & BODY SCROLL LOCK
       ----------------------------------------- */
    const menuToggle = document.getElementById('menu-toggle');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const menuClose = document.getElementById('menu-close');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    const openMobileMenu = () => {
        mobileOverlay.classList.add('open');
        menuToggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden'; // Lock scroll
    };
    
    const closeMobileMenu = () => {
        mobileOverlay.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = ''; // Unlock scroll
    };
    
    if (menuToggle) {
        menuToggle.addEventListener('click', openMobileMenu);
    }
    if (menuClose) {
        menuClose.addEventListener('click', closeMobileMenu);
    }
    
    // Close mobile menu when clicking any nav link
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });


    /* -----------------------------------------
       3. ACTIVE SECTION HIGHLIGHTING IN NAVBAR
       ----------------------------------------- */
    const sections = document.querySelectorAll('section[id], body[id]');
    const navItems = document.querySelectorAll('.nav-links .nav-item');
    
    const highlightActiveNav = () => {
        let scrollPosition = window.scrollY + 150; // Offset for header height
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navItems.forEach(item => {
                    item.classList.remove('active');
                    const link = item.querySelector('a');
                    if (link && link.getAttribute('href') === `#${sectionId}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    };
    
    window.addEventListener('scroll', highlightActiveNav);
    highlightActiveNav(); // Initial highlight run


    /* -----------------------------------------
       4. HERO FLOATING CARDS MOUSE PARALLAX
       ----------------------------------------- */
    const parallaxContainer = document.getElementById('parallax-container');
    const floatCards = document.querySelectorAll('.float-card');
    
    if (parallaxContainer && window.innerWidth > 768) {
        parallaxContainer.addEventListener('mousemove', (e) => {
            const rect = parallaxContainer.getBoundingClientRect();
            // Mouse coordinates relative to parallax container center
            const mouseX = e.clientX - rect.left - rect.width / 2;
            const mouseY = e.clientY - rect.top - rect.height / 2;
            
            floatCards.forEach(card => {
                const depth = parseFloat(card.getAttribute('data-depth')) || 0.15;
                // Scale translational movement
                const translateX = mouseX * depth * 0.4;
                const translateY = mouseY * depth * 0.4;
                
                // Subtle 3D tilt
                const tiltX = (mouseY / rect.height) * 15 * depth;
                const tiltY = -(mouseX / rect.width) * 15 * depth;
                
                card.style.transform = `translate3d(${translateX}px, ${translateY}px, 20px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
            });
        });
        
        parallaxContainer.addEventListener('mouseleave', () => {
            // Smooth transition back to neutral CSS animation floating
            floatCards.forEach(card => {
                card.style.transform = 'translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg)';
                card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
            });
            
            // Clean inline transitions after returning
            setTimeout(() => {
                floatCards.forEach(card => {
                    card.style.transition = '';
                });
            }, 500);
        });
    }


    /* -----------------------------------------
       5. COUNTERS: COUNT-UP ANIMATION
       ----------------------------------------- */
    const counterNumbers = document.querySelectorAll('.trusted-number, .achievement-value');
    
    const formatNumber = (num, hasDecimal, isExpCounter) => {
        if (hasDecimal) {
            return num.toFixed(1) + '/5';
        }
        if (num >= 1000) {
            return (num / 1000).toFixed(0) + 'k+';
        }
        // For standard values, add '+' suffix
        return Math.round(num) + '+';
    };
    
    const animateCounters = (elements) => {
        elements.forEach(counter => {
            const targetVal = parseFloat(counter.getAttribute('data-target'));
            const isDecimal = counter.getAttribute('data-decimal') === 'true';
            const duration = 2000; // 2 seconds
            const startTime = performance.now();
            
            const step = (currentTime) => {
                const elapsedTime = currentTime - startTime;
                const progress = Math.min(elapsedTime / duration, 1);
                
                // Ease out cubic
                const easeProgress = 1 - Math.pow(1 - progress, 3);
                const currentVal = easeProgress * targetVal;
                
                counter.textContent = formatNumber(currentVal, isDecimal);
                
                if (progress < 1) {
                    requestAnimationFrame(step);
                } else {
                    counter.textContent = formatNumber(targetVal, isDecimal);
                }
            };
            
            counter.textContent = formatNumber(0, isDecimal); // reset to 0 initially
            requestAnimationFrame(step);
        });
    };
    
    // Counter Intersection Observers
    const trustedSection = document.getElementById('trusted-by');
    let trustedAnimated = false;
    if (trustedSection) {
        const trustedObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !trustedAnimated) {
                    const counters = entry.target.querySelectorAll('.trusted-number');
                    animateCounters(counters);
                    trustedAnimated = true;
                    trustedObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        trustedObserver.observe(trustedSection);
    }

    const instructorSection = document.getElementById('instructor');
    let instructorAnimated = false;
    if (instructorSection) {
        const instructorObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !instructorAnimated) {
                    const counters = entry.target.querySelectorAll('.achievement-value');
                    animateCounters(counters);
                    instructorAnimated = true;
                    instructorObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        instructorObserver.observe(instructorSection);
    }


    /* -----------------------------------------
       6. INTERACTIVE TIMELINE ANIMATION (SCROLL-PROGRESS)
       ----------------------------------------- */
    const timeline = document.querySelector('.timeline-container');
    const timelineProgress = document.querySelector('.timeline-progress');
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    if (timeline && timelineProgress) {
        const updateTimeline = () => {
            const rect = timeline.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            
            // Calculate how far down the timeline container we have scrolled (0 to 1)
            const timelineStart = rect.top + window.scrollY;
            const timelineHeight = rect.height;
            const scrollProgressVal = (window.scrollY + windowHeight / 2 - timelineStart) / timelineHeight;
            
            // Clamp value between 0 and 1
            const clampedProgress = Math.max(0, Math.min(scrollProgressVal, 0.95));
            timelineProgress.style.height = `${clampedProgress * 100}%`;
            
            // Activate markers as scroll passes them
            timelineItems.forEach((item) => {
                const itemRect = item.getBoundingClientRect();
                const itemTop = itemRect.top + window.scrollY;
                
                if (window.scrollY + windowHeight / 2 > itemTop) {
                    item.classList.add('active');
                }
            });
        };
        
        window.addEventListener('scroll', updateTimeline);
        updateTimeline(); // Run initially
    }


    /* -----------------------------------------
       7. READING PROGRESS BAR
       ----------------------------------------- */
    const readingProgressFill = document.getElementById('reading-progress');
    if (readingProgressFill) {
        window.addEventListener('scroll', () => {
            const totalScrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
            if (totalScrollableHeight > 0) {
                const scrolledPercent = (window.scrollY / totalScrollableHeight) * 100;
                readingProgressFill.style.width = scrolledPercent + '%';
            }
        });
    }


    /* -----------------------------------------
       8. BACK TO TOP BUTTON
       ----------------------------------------- */
    const backToTopButton = document.getElementById('back-to-top');
    if (backToTopButton) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        });
        
        backToTopButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }


    /* -----------------------------------------
       9. BUTTON RIPPLE EFFECT
       ----------------------------------------- */
    const rippleButtons = document.querySelectorAll('.ripple-btn, .pricing-cta, .btn-primary, .btn-secondary, .nav-cta-btn');
    rippleButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            // Clear any previous ripples before appending a new one
            const oldRipple = btn.querySelector('.ripple');
            if (oldRipple) {
                oldRipple.remove();
            }
            
            btn.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });


    /* -----------------------------------------
       10. INTERACTIVE ACCORDION: CURRICULUM & PROGRESS
       ----------------------------------------- */
    const syllabusCards = document.querySelectorAll('.syllabus-card');
    const curriculumProgressFill = document.getElementById('curriculum-progress-fill');
    const curriculumProgressText = document.getElementById('progress-status-text');
    
    const updateCurriculumProgress = (moduleIndex) => {
        const activeModuleNum = moduleIndex + 1; // 1-based index
        const completionPct = Math.round((activeModuleNum / 6) * 100);
        
        if (curriculumProgressText) {
            curriculumProgressText.textContent = `Module ${activeModuleNum} of 6 Active (${completionPct}% Completed)`;
        }
        if (curriculumProgressFill) {
            curriculumProgressFill.style.width = `${completionPct}%`;
        }
    };
    
    syllabusCards.forEach((card, index) => {
        const cardHeader = card.querySelector('.syllabus-header');
        const cardBody = card.querySelector('.syllabus-body');
        const toggleIcon = card.querySelector('.syllabus-toggle-icon');
        
        const toggleCard = () => {
            const isActive = card.classList.contains('active');
            
            // Close other cards for clean accordion style
            syllabusCards.forEach(otherCard => {
                if (otherCard !== card && otherCard.classList.contains('active')) {
                    otherCard.classList.remove('active');
                    otherCard.querySelector('.syllabus-body').style.maxHeight = null;
                    otherCard.querySelector('.syllabus-header').setAttribute('aria-expanded', 'false');
                    otherCard.querySelector('.syllabus-toggle-icon').textContent = '+';
                }
            });
            
            if (isActive) {
                card.classList.remove('active');
                cardBody.style.maxHeight = null;
                cardHeader.setAttribute('aria-expanded', 'false');
                toggleIcon.textContent = '+';
            } else {
                card.classList.add('active');
                cardBody.style.maxHeight = cardBody.scrollHeight + "px";
                cardHeader.setAttribute('aria-expanded', 'true');
                toggleIcon.textContent = '×';
                updateCurriculumProgress(index);
            }
        };
        
        cardHeader.addEventListener('click', toggleCard);
        
        // Accessibility: Keyboard support (Enter/Space)
        cardHeader.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleCard();
            }
        });
    });

    // Auto-expand Module 1 on load for immediate page engagement
    setTimeout(() => {
        const firstCard = document.getElementById('month-1-card');
        if (firstCard) {
            const firstHeader = firstCard.querySelector('.syllabus-header');
            firstHeader.click();
        }
    }, 600);


    /* -----------------------------------------
       11. INTERACTIVE ACCORDION: FAQ (HEIGHT TRANSITION)
       ----------------------------------------- */
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const btn = item.querySelector('.faq-question-btn');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-icon');
        
        const toggleFAQ = () => {
            const isActive = item.classList.contains('active');
            
            // Close other FAQs for cleaner UI focus
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                    otherItem.querySelector('.faq-question-btn').setAttribute('aria-expanded', 'false');
                    otherItem.querySelector('.faq-icon').textContent = '+';
                }
            });
            
            if (isActive) {
                item.classList.remove('active');
                answer.style.maxHeight = null;
                btn.setAttribute('aria-expanded', 'false');
                icon.textContent = '+';
            } else {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + "px";
                btn.setAttribute('aria-expanded', 'true');
                icon.textContent = '×';
            }
        };
        
        btn.addEventListener('click', toggleFAQ);
    });


    /* -----------------------------------------
       12. TESTIMONIALS CAROUSEL SLIDER
       ----------------------------------------- */
    const testimonialCarousel = document.getElementById('testimonial-carousel');
    if (testimonialCarousel) {
        const track = testimonialCarousel.querySelector('.testimonial-carousel-track');
        const slides = Array.from(testimonialCarousel.querySelectorAll('.testimonial-slide'));
        const dots = Array.from(testimonialCarousel.querySelectorAll('.dot'));
        const nextButton = testimonialCarousel.querySelector('.carousel-control.next');
        const prevButton = testimonialCarousel.querySelector('.carousel-control.prev');
        
        let slideIndex = 0;
        let slideTimer = null;
        
        const updateCarousel = (index) => {
            if (index < 0) {
                index = slides.length - 1;
            } else if (index >= slides.length) {
                index = 0;
            }
            
            slideIndex = index;
            track.style.transform = `translateX(-${slideIndex * 100}%)`;
            
            dots.forEach((dot, idx) => {
                if (idx === slideIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        };
        
        const moveToNextSlide = () => {
            updateCarousel(slideIndex + 1);
        };
        
        const moveToPrevSlide = () => {
            updateCarousel(slideIndex - 1);
        };
        
        const startCarouselAutoPlay = () => {
            stopCarouselAutoPlay();
            slideTimer = setInterval(moveToNextSlide, 5000); // 5 seconds
        };
        
        const stopCarouselAutoPlay = () => {
            if (slideTimer) {
                clearInterval(slideTimer);
                slideTimer = null;
            }
        };
        
        if (nextButton) {
            nextButton.addEventListener('click', () => {
                moveToNextSlide();
                startCarouselAutoPlay();
            });
        }
        
        if (prevButton) {
            prevButton.addEventListener('click', () => {
                moveToPrevSlide();
                startCarouselAutoPlay();
            });
        }
        
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const targetIdx = parseInt(dot.getAttribute('data-slide'));
                updateCarousel(targetIdx);
                startCarouselAutoPlay();
            });
        });
        
        // Pause on Hover
        testimonialCarousel.addEventListener('mouseenter', stopCarouselAutoPlay);
        testimonialCarousel.addEventListener('mouseleave', startCarouselAutoPlay);
        
        // Swiping support for touch screens
        let touchStartX = 0;
        let touchSwiping = false;
        
        testimonialCarousel.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
            touchSwiping = true;
            stopCarouselAutoPlay();
        });
        
        testimonialCarousel.addEventListener('touchmove', (e) => {
            if (!touchSwiping) return;
            const currentX = e.touches[0].clientX;
            const diffX = touchStartX - currentX;
            
            if (Math.abs(diffX) > 50) { // threshold of 50px
                if (diffX > 0) {
                    moveToNextSlide();
                } else {
                    moveToPrevSlide();
                }
                touchSwiping = false; // Trigger only once per swipe action
            }
        });
        
        testimonialCarousel.addEventListener('touchend', () => {
            touchSwiping = false;
            startCarouselAutoPlay();
        });
        
        // Initialize carousel autoplay
        updateCarousel(0);
        startCarouselAutoPlay();
    }


    /* -----------------------------------------
       13. MOBILE STICKY CTA BAR OBSERVER
       ----------------------------------------- */
    const mobileStickyCta = document.getElementById('mobile-sticky-cta');
    const pricingSection = document.getElementById('pricing');
    const heroSection = document.querySelector('.hero-section');
    
    const handleMobileStickyCtaVisibility = () => {
        // Only run on mobile/tablet viewports (< 768px)
        if (window.innerWidth > 768 || !mobileStickyCta || !pricingSection || !heroSection) {
            if (mobileStickyCta) {
                mobileStickyCta.classList.remove('show');
                mobileStickyCta.setAttribute('aria-hidden', 'true');
            }
            return;
        }
        
        const scrollYPosition = window.scrollY;
        const heroSectionHeight = heroSection.offsetHeight;
        const pricingSectionRect = pricingSection.getBoundingClientRect();
        
        // Passed hero CTAs, and pricing section card is NOT currently visible in viewport
        const hasPassedHero = scrollYPosition > (heroSectionHeight - 100);
        const isPricingInView = pricingSectionRect.top < window.innerHeight && pricingSectionRect.bottom > 0;
        
        if (hasPassedHero && !isPricingInView) {
            mobileStickyCta.classList.add('show');
            mobileStickyCta.setAttribute('aria-hidden', 'false');
        } else {
            mobileStickyCta.classList.remove('show');
            mobileStickyCta.setAttribute('aria-hidden', 'true');
        }
    };
    
    window.addEventListener('scroll', handleMobileStickyCtaVisibility);
    window.addEventListener('resize', handleMobileStickyCtaVisibility);
    handleMobileStickyCtaVisibility(); // Run checks on load


    /* -----------------------------------------
       14. SCROLL REVEAL / SCROLL ANIMATION
       ----------------------------------------- */
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); // Trigger once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before element fully enters
    });
    
    revealElements.forEach(elem => {
        revealObserver.observe(elem);
    });

});
