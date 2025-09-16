// Enhanced Portfolio JavaScript with Advanced Animations and Code Snippets

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initTypingAnimation();
    initCodeSnippetAnimations();
    initSmoothScrolling();
    initScrollAnimations();
    initMobileNavigation();
    initContactForm();
    initSkillBars();
    initNavbarScroll();
    initActiveNavigation();
    initProjectLinks();
    init3DBackgroundParallax();
    initStatsCounter();
    initTimelineAnimations();
    initProjectMorphing();
    initFloatingElements();
    addScrollToTop();
    addPerformanceOptimizations();
    initEnhancedFormAnimations();
});

// Enhanced Typing Animation for Hero Section
function initTypingAnimation() {
    const typingText = document.getElementById('typing-text');
    if (!typingText) return;
    
    const phrases = [
        'Software Developer',
        'Front-end Developer',
        'Java Developer',
        'Code Innovator'
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typingText.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingText.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }
        
        if (!isDeleting && charIndex === currentPhrase.length) {
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500;
        }
        
        setTimeout(type, typingSpeed);
    }
    
    setTimeout(type, 1000);
}

// Code Snippets Animation System
function initCodeSnippetAnimations() {
    const codeSnippets = document.querySelectorAll('.code-snippet');
    if (codeSnippets.length === 0) return;
    
    // Add typewriter effect to code snippets
    codeSnippets.forEach((snippet, index) => {
        const originalText = snippet.textContent;
        snippet.textContent = '';
        snippet.style.opacity = '0';
        
        // Delay each snippet's appearance
        setTimeout(() => {
            snippet.style.opacity = '1';
            typewriterEffect(snippet, originalText, 50);
        }, index * 2000);
        
        // Add syntax highlighting colors based on content
        applySyntaxHighlighting(snippet, originalText);
    });
    
    // Create mouse interaction effects
    createCodeInteractionEffects();
}

function typewriterEffect(element, text, speed) {
    let i = 0;
    element.textContent = '';
    
    function typeChar() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(typeChar, speed + Math.random() * 50);
        } else {
            // After typing, add a cursor blink effect briefly
            element.textContent += '|';
            setTimeout(() => {
                element.textContent = text;
            }, 1000);
        }
    }
    
    typeChar();
}

function applySyntaxHighlighting(element, text) {
    // Apply different colors based on code content
    if (text.includes('console.log') || text.includes('print')) {
        element.style.color = '#3B82F6'; // Blue for output functions
    } else if (text.includes('function') || text.includes('return')) {
        element.style.color = '#8B5CF6'; // Purple for keywords
    } else if (text.includes('const') || text.includes('import')) {
        element.style.color = '#F59E0B'; // Orange for declarations
    } else if (text.includes('SELECT') || text.includes('git')) {
        element.style.color = '#10B981'; // Green for commands
    } else if (text.includes('if') || text.includes('while')) {
        element.style.color = '#EF4444'; // Red for control flow
    }
}

function createCodeInteractionEffects() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    let mouseX = 0;
    let mouseY = 0;
    
    hero.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = (e.clientY / window.innerHeight) * 2 - 1;
        
        // Make code snippets react to mouse movement
        const codeSnippets = document.querySelectorAll('.code-snippet');
        codeSnippets.forEach((snippet, index) => {
            const intensity = (index % 3 + 1) * 0.1;
            const offsetX = mouseX * intensity * 10;
            const offsetY = mouseY * intensity * 10;
            
            snippet.style.transform = `translate(${offsetX}px, ${offsetY}px) rotateY(${mouseX * 5}deg)`;
        });
    });
}

// Enhanced 3D Background Parallax Effect
function init3DBackgroundParallax() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const wireframeCubes = document.querySelectorAll('.wireframe-cube');
    const geometricShapes = document.querySelectorAll('.geometric-shape');
    const particles = document.querySelectorAll('.particle');
    const gradientBlobs = document.querySelectorAll('.gradient-blob');
    const codeSnippets = document.querySelectorAll('.code-snippet');
    
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        const opacity = Math.max(0, 1 - scrolled / window.innerHeight);
        
        const background3D = hero.querySelector('.hero-3d-background');
        if (background3D) {
            background3D.style.transform = `translateY(${rate}px)`;
            background3D.style.opacity = opacity;
        }
        
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }
    
    // Enhanced mouse movement parallax
    let mouseX = 0;
    let mouseY = 0;
    
    function handleMouseMove(e) {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = (e.clientY / window.innerHeight) * 2 - 1;
        
        // Apply parallax to 3D elements with different intensities
        wireframeCubes.forEach((cube, index) => {
            const intensity = (index + 1) * 0.5;
            cube.style.transform += ` translate(${mouseX * intensity}px, ${mouseY * intensity}px)`;
        });
        
        geometricShapes.forEach((shape, index) => {
            const intensity = (index + 1) * 0.3;
            shape.style.transform += ` translate(${mouseX * intensity}px, ${mouseY * intensity}px)`;
        });
        
        particles.forEach((particle, index) => {
            const intensity = (index + 1) * 0.2;
            particle.style.transform += ` translate(${mouseX * intensity}px, ${mouseY * intensity}px)`;
        });
        
        // Make code snippets more interactive
        codeSnippets.forEach((snippet, index) => {
            const intensity = (index + 1) * 0.15;
            snippet.style.transform += ` translate(${mouseX * intensity}px, ${mouseY * intensity}px) rotateY(${mouseX * 2}deg)`;
        });
    }
    
    let mouseMoveTicking = false;
    function throttledMouseMove(e) {
        if (!mouseMoveTicking) {
            requestAnimationFrame(() => {
                handleMouseMove(e);
                mouseMoveTicking = false;
            });
            mouseMoveTicking = true;
        }
    }
    
    hero.addEventListener('mousemove', throttledMouseMove);
    window.addEventListener('scroll', requestTick);
}

// Enhanced Smooth Scrolling Navigation
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link, a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (!targetId || !targetId.startsWith('#')) {
                return;
            }
            
            e.preventDefault();
            
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Close mobile menu if open
                const navMenu = document.getElementById('nav-menu');
                const hamburger = document.getElementById('hamburger');
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    hamburger.classList.remove('active');
                    document.body.style.overflow = '';
                }
                
                const navbarHeight = 80;
                const offsetTop = targetSection.offsetTop - navbarHeight;
                
                // Smooth scroll with easing
                smoothScrollTo(offsetTop, 1000);
                updateActiveNavigation(targetId);
            }
        });
    });
}

function smoothScrollTo(target, duration) {
    const start = window.pageYOffset;
    const distance = target - start;
    let startTime = null;
    
    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const run = easeInOutQuad(timeElapsed, start, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
    }
    
    function easeInOutQuad(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }
    
    requestAnimationFrame(animation);
}

function updateActiveNavigation(targetId) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    
    const activeLink = document.querySelector(`.nav-link[href="${targetId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

// Enhanced Scroll-triggered Animations
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Trigger specific section animations
                if (entry.target.id === 'skills') {
                    setTimeout(() => animateSkillBars(), 300);
                    animateFloatingIcons();
                }
                
                if (entry.target.id === 'about') {
                    setTimeout(() => animateStatsCounter(), 500);
                    animateTimelineItems();
                }
                
                if (entry.target.classList.contains('projects')) {
                    animateProjectCards();
                }
                
                if (entry.target.id === 'contact') {
                    animateContactElements();
                }
                
                // Add staggered animations based on delay attributes
                const delayedElements = entry.target.querySelectorAll('[data-delay]');
                delayedElements.forEach(element => {
                    const delay = parseInt(element.getAttribute('data-delay')) || 0;
                    setTimeout(() => {
                        element.classList.add('visible');
                        triggerElementAnimation(element);
                    }, delay);
                });
            }
        });
    }, observerOptions);
    
    // Observe sections and elements
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });
    
    const animatedElements = document.querySelectorAll('.slide-in-left, .slide-in-right, .slide-in-up, .bounce-in, .flip-in, .fade-in-timeline');
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

function triggerElementAnimation(element) {
    if (element.classList.contains('typewriter-text')) {
        startTypewriterAnimation(element);
    }
    
    if (element.classList.contains('bounce-social')) {
        element.style.animationPlayState = 'running';
    }
    
    if (element.classList.contains('floating-contact')) {
        element.style.animationPlayState = 'running';
    }
}

function startTypewriterAnimation(element) {
    const text = element.textContent;
    element.textContent = '';
    element.style.borderRight = '2px solid #3B82F6';
    element.style.whiteSpace = 'nowrap';
    element.style.overflow = 'hidden';
    
    let i = 0;
    function typeChar() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(typeChar, 30);
        } else {
            setTimeout(() => {
                element.style.borderRight = 'none';
                element.style.whiteSpace = 'normal';
                element.style.overflow = 'visible';
            }, 1000);
        }
    }
    
    setTimeout(typeChar, 500);
}

// Stats Counter Animation
function initStatsCounter() {
    // This will be called when about section is visible
}

function animateStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            stat.textContent = Math.floor(current);
        }, 16);
    });
}

// Timeline Animations
function initTimelineAnimations() {
    // This will be called when elements are observed
}

function animateTimelineItems() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    timelineItems.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('visible');
            item.style.animation = `fadeInTimeline 0.8s ease-out forwards`;
        }, index * 200);
    });
}

// Project Card Morphing
function initProjectMorphing() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Trigger tech tag animations
            const techTags = card.querySelectorAll('.tech-tag');
            techTags.forEach((tag, index) => {
                setTimeout(() => {
                    tag.style.opacity = '1';
                    tag.style.transform = 'translateY(0) scale(1.05)';
                }, index * 100);
            });
        });
        
        card.addEventListener('mouseleave', () => {
            const techTags = card.querySelectorAll('.tech-tag');
            techTags.forEach(tag => {
                tag.style.transform = 'translateY(0) scale(1)';
            });
        });
    });
}

function animateProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('visible');
            card.style.animation = `slideInUp 0.8s ease-out forwards`;
            
            // Animate tech tags within each card
            const techTags = card.querySelectorAll('.tech-tag');
            techTags.forEach((tag, tagIndex) => {
                setTimeout(() => {
                    tag.style.opacity = '1';
                    tag.style.transform = 'translateY(0)';
                }, 300 + (tagIndex * 100));
            });
        }, index * 200);
    });
}

// Floating Elements Animation
function initFloatingElements() {
    // Start floating animations for tech icons
    setTimeout(() => {
        const techIcons = document.querySelectorAll('.tech-icon');
        techIcons.forEach(icon => {
            icon.style.animationPlayState = 'running';
        });
    }, 1000);
}

function animateFloatingIcons() {
    const techIcons = document.querySelectorAll('.tech-icon');
    
    techIcons.forEach((icon, index) => {
        setTimeout(() => {
            icon.style.opacity = '1';
            icon.style.transform = 'scale(1)';
            icon.style.animation = `floatIcon 6s ease-in-out infinite`;
            icon.style.animationDelay = `${index * -1}s`;
        }, index * 150);
    });
}

// Enhanced Contact Animations
function animateContactElements() {
    const contactItems = document.querySelectorAll('.contact-item');
    const socialLinks = document.querySelectorAll('.bounce-social');
    
    contactItems.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('visible');
            item.style.animation = `floatContact 3s ease-in-out infinite`;
            item.style.animationDelay = `${index * 0.2}s`;
        }, index * 100);
    });
    
    socialLinks.forEach((link, index) => {
        setTimeout(() => {
            link.style.animation = `bounceSocial 2s ease-in-out infinite`;
            link.style.animationDelay = `${index * 0.3}s`;
        }, 500 + (index * 100));
    });
}

// Enhanced Form Animations
function initEnhancedFormAnimations() {
    const formGroups = document.querySelectorAll('.floating-label');
    
    formGroups.forEach((group, index) => {
        const input = group.querySelector('input, textarea');
        const label = group.querySelector('label');
        const highlight = group.querySelector('.form-highlight');
        
        if (input && label && highlight) {
            // Add focus effects
            input.addEventListener('focus', () => {
                group.style.transform = 'scale(1.02)';
                highlight.style.width = '100%';
            });
            
            input.addEventListener('blur', () => {
                group.style.transform = 'scale(1)';
                if (!input.value) {
                    highlight.style.width = '0';
                }
            });
            
            // Add typing effects
            input.addEventListener('input', () => {
                if (input.value.length > 0) {
                    label.style.color = 'var(--color-primary)';
                } else {
                    label.style.color = 'var(--color-text-secondary)';
                }
            });
        }
    });
}

// Enhanced Mobile Navigation
function initMobileNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const isActive = hamburger.classList.contains('active');
            
            if (isActive) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            } else {
                hamburger.classList.add('active');
                navMenu.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
        
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                if (hamburger.classList.contains('active')) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.style.overflow = '';
                }
            }
        });
        
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
}

// Enhanced Contact Form Handling
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('.btn-submit');
            const btnText = submitBtn.querySelector('.btn-text');
            const btnLoading = submitBtn.querySelector('.btn-loading');
            const buttonBackground = submitBtn.querySelector('.button-background');
            
            // Show loading state with animation
            if (btnText) btnText.classList.add('hidden');
            if (btnLoading) btnLoading.classList.remove('hidden');
            if (buttonBackground) buttonBackground.style.opacity = '0.2';
            submitBtn.disabled = true;
            
            // Add pulsing animation to button
            submitBtn.style.animation = 'pulse 1s infinite';
            
            const formData = new FormData(this);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                subject: formData.get('subject'),
                message: formData.get('message')
            };
            
            // Simulate form submission with enhanced feedback
            setTimeout(() => {
                // Success animation
                submitBtn.style.animation = 'none';
                submitBtn.style.background = 'linear-gradient(135deg, #10B981, #059669)';
                
                showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
                
                // Reset form with animation
                this.reset();
                
                // Reset button state
                setTimeout(() => {
                    if (btnText) btnText.classList.remove('hidden');
                    if (btnLoading) btnLoading.classList.add('hidden');
                    if (buttonBackground) buttonBackground.style.opacity = '0';
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                }, 1000);
                
                // Reset form field animations
                const formGroups = this.querySelectorAll('.floating-label');
                formGroups.forEach(group => {
                    const label = group.querySelector('label');
                    const highlight = group.querySelector('.form-highlight');
                    if (label) label.style.color = 'var(--color-text-secondary)';
                    if (highlight) highlight.style.width = '0';
                });
                
            }, 2000);
        });
    }
}

// Project Links Functionality
function initProjectLinks() {
    const projectLinks = document.querySelectorAll('.project-link');
    
    projectLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') {
                e.preventDefault();
                const linkText = this.textContent.trim();
                
                // Add visual feedback
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
                
                showNotification(`${linkText} will be available soon!`, 'info');
            }
        });
    });
}

// Enhanced Skill Bars Animation
function initSkillBars() {
    // This will be called when skills section comes into view
}

function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach((bar, index) => {
        const width = bar.getAttribute('data-width');
        
        setTimeout(() => {
            bar.style.width = width;
            
            // Add glow effect during animation
            const glow = bar.querySelector('.skill-glow');
            if (glow) {
                glow.style.animationPlayState = 'running';
            }
            
            // Add bounce effect at the end
            setTimeout(() => {
                bar.style.transform = 'scaleY(1.2)';
                setTimeout(() => {
                    bar.style.transform = 'scaleY(1)';
                }, 200);
            }, 1000);
        }, index * 150);
    });
}

// Navbar Scroll Effect
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Hide navbar on scroll down, show on scroll up
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    });
}

// Active Navigation Highlighting
function initActiveNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    if (navLinks.length === 0 || sections.length === 0) return;
    
    function updateActiveOnScroll() {
        const scrollPosition = window.scrollY + 150;
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = sectionId;
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
                
                // Add pulse effect to active link
                link.style.animation = 'pulse 0.6s ease-out';
                setTimeout(() => {
                    link.style.animation = '';
                }, 600);
            }
        });
    }
    
    window.addEventListener('scroll', debounce(updateActiveOnScroll, 10));
    setTimeout(updateActiveOnScroll, 100);
}

// Performance Optimizations
function addPerformanceOptimizations() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    if (prefersReducedMotion.matches) {
        const style = document.createElement('style');
        style.textContent = `
            .wireframe-cube, .geometric-shape, .particle, .gradient-blob, .code-snippet {
                animation-duration: 0.01s !important;
            }
        `;
        document.head.appendChild(style);
    }
    
    document.addEventListener('visibilitychange', function() {
        const animatedElements = document.querySelectorAll('.wireframe-cube, .geometric-shape, .particle, .gradient-blob, .code-snippet');
        
        if (document.hidden) {
            animatedElements.forEach(element => {
                element.style.animationPlayState = 'paused';
            });
        } else {
            animatedElements.forEach(element => {
                element.style.animationPlayState = 'running';
            });
        }
    });
    
    const isMobile = window.innerWidth <= 768;
    if (isMobile) {
        const particles = document.querySelectorAll('.particle');
        const codeSnippets = document.querySelectorAll('.code-snippet');
        
        particles.forEach((particle, index) => {
            if (index > 6) {
                particle.style.display = 'none';
            }
        });
        
        codeSnippets.forEach((snippet, index) => {
            if (index > 8) {
                snippet.style.display = 'none';
            }
        });
        
        const geometricShapes = document.querySelectorAll('.geometric-shape');
        geometricShapes.forEach((shape, index) => {
            if (index > 3) {
                shape.style.display = 'none';
            }
        });
    }
}

// Enhanced Notification System
function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const iconMap = {
        success: 'check-circle',
        info: 'info-circle',
        warning: 'exclamation-triangle',
        error: 'times-circle'
    };
    
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${iconMap[type]}"></i>
            <span>${message}</span>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    const colorMap = {
        success: { bg: 'rgba(16, 185, 129, 0.9)', border: 'rgba(16, 185, 129, 0.3)', shadow: 'rgba(16, 185, 129, 0.3)' },
        info: { bg: 'rgba(59, 130, 246, 0.9)', border: 'rgba(59, 130, 246, 0.3)', shadow: 'rgba(59, 130, 246, 0.3)' },
        warning: { bg: 'rgba(245, 158, 11, 0.9)', border: 'rgba(245, 158, 11, 0.3)', shadow: 'rgba(245, 158, 11, 0.3)' },
        error: { bg: 'rgba(239, 68, 68, 0.9)', border: 'rgba(239, 68, 68, 0.3)', shadow: 'rgba(239, 68, 68, 0.3)' }
    };
    
    const colors = colorMap[type];
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 10000;
        background: ${colors.bg};
        color: white;
        padding: 16px 20px;
        border-radius: 12px;
        backdrop-filter: blur(20px);
        border: 1px solid ${colors.border};
        box-shadow: 0 10px 25px ${colors.shadow};
        transform: translateX(100%);
        transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        max-width: 350px;
        font-family: var(--font-family-base);
        font-size: 14px;
        line-height: 1.4;
    `;
    
    const notificationContent = notification.querySelector('.notification-content');
    notificationContent.style.cssText = `
        display: flex;
        align-items: center;
        gap: 12px;
    `;
    
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 4px;
        margin-left: auto;
        border-radius: 4px;
        flex-shrink: 0;
        transition: all 0.2s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in with bounce effect
    setTimeout(() => {
        notification.style.transform = 'translateX(0) scale(1.05)';
        setTimeout(() => {
            notification.style.transform = 'translateX(0) scale(1)';
        }, 150);
    }, 100);
    
    // Close functionality
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%) scale(0.8)';
        setTimeout(() => notification.remove(), 300);
    });
    
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.opacity = '0.7';
        closeBtn.style.transform = 'scale(1.1)';
    });
    
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.opacity = '1';
        closeBtn.style.transform = 'scale(1)';
    });
    
    // Auto close with progress indicator
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: absolute;
        bottom: 0;
        left: 0;
        height: 3px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 0 0 12px 12px;
        width: 100%;
        transform-origin: left;
        animation: notificationProgress 5s linear forwards;
    `;
    
    notification.appendChild(progressBar);
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes notificationProgress {
            from { transform: scaleX(1); }
            to { transform: scaleX(0); }
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%) scale(0.8)';
            setTimeout(() => {
                notification.remove();
                style.remove();
            }, 300);
        }
    }, 5000);
}

// Enhanced Scroll-to-top functionality
function addScrollToTop() {
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.setAttribute('aria-label', 'Scroll to top');
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #3B82F6, #10B981);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        z-index: 1000;
        transform: translateY(100px) scale(0.8);
        opacity: 0;
        transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        box-shadow: 0 4px 15px rgba(59, 130, 246, 0.3);
    `;
    
    document.body.appendChild(scrollToTopBtn);
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            scrollToTopBtn.style.transform = 'translateY(0) scale(1)';
            scrollToTopBtn.style.opacity = '1';
        } else {
            scrollToTopBtn.style.transform = 'translateY(100px) scale(0.8)';
            scrollToTopBtn.style.opacity = '0';
        }
    });
    
    scrollToTopBtn.addEventListener('click', function() {
        // Add click animation
        this.style.transform = window.scrollY > 500 ? 'translateY(0) scale(0.9)' : 'translateY(100px) scale(0.9)';
        setTimeout(() => {
            this.style.transform = window.scrollY > 500 ? 'translateY(0) scale(1)' : 'translateY(100px) scale(1)';
        }, 150);
        
        smoothScrollTo(0, 1000);
    });
    
    scrollToTopBtn.addEventListener('mouseenter', function() {
        this.style.transform = window.scrollY > 500 ? 'translateY(0) scale(1.1)' : 'translateY(100px) scale(1.1)';
        this.style.boxShadow = '0 6px 20px rgba(59, 130, 246, 0.4)';
    });
    
    scrollToTopBtn.addEventListener('mouseleave', function() {
        this.style.transform = window.scrollY > 500 ? 'translateY(0) scale(1)' : 'translateY(100px) scale(1)';
        this.style.boxShadow = '0 4px 15px rgba(59, 130, 246, 0.3)';
    });
}

// Utility Functions
function debounce(func, wait) {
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

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Performance optimizations
const debouncedScrollHandler = debounce(function() {
    // Handle scroll-intensive operations
}, 16);

const throttledResizeHandler = throttle(function() {
    addPerformanceOptimizations();
}, 250);

window.addEventListener('scroll', debouncedScrollHandler);
window.addEventListener('resize', throttledResizeHandler);

// Page load animations
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    setTimeout(() => {
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }
        
        const background3D = document.querySelector('.hero-3d-background');
        if (background3D) {
            background3D.style.opacity = '1';
        }
        
        // Start code snippet animations
        setTimeout(() => {
            initCodeSnippetAnimations();
        }, 1000);
        
    }, 500);
});

// Enhanced CSS injection for better mobile experience
const enhancedStyles = `
    /* Enhanced loading states */
    .hero-content {
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
    }
    
    /* Code snippet enhancements */
    .code-snippet {
        transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    
    .code-snippet:hover {
        transform: scale(1.05) rotateY(10deg) !important;
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.4) !important;
    }
    
    /* Enhanced form states */
    .floating-label {
        transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    
    /* Better mobile animations */
    @media (max-width: 768px) {
        .code-snippet {
            font-size: 10px;
            padding: 4px 8px;
        }
        
        .flip-card {
            height: auto;
        }
        
        .skill-category-inner {
            position: relative;
            transform: none !important;
        }
        
        .skill-category-back {
            transform: none !important;
            position: relative;
            margin-top: 16px;
        }
        
        .project-morphing:hover {
            transform: translateY(-5px) scale(1.02) !important;
        }
    }
    
    /* Hardware acceleration */
    .wireframe-cube,
    .geometric-shape,
    .particle,
    .gradient-blob,
    .code-snippet,
    .hero-3d-background {
        will-change: transform;
        backface-visibility: hidden;
        perspective: 1000px;
        transform-style: preserve-3d;
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = enhancedStyles;
document.head.appendChild(styleSheet);