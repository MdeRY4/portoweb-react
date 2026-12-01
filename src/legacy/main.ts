// @ts-nocheck
/* Logika asli main.js (tidak diubah), dibungkus agar dipanggil setelah React render. */
/* ============================================================
   MATHEY — SPACE PORTFOLIO
   Main JavaScript
   ============================================================ */

export function initMain(): void {
    'use strict';

    // ===== Initialize Lucide Icons =====
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // ===== DOM Elements =====
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scrollProgress');
    const cursorGlow = document.getElementById('cursorGlow');
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const backToTop = document.getElementById('backToTop');
    const contactForm = document.getElementById('contactForm');
    const navLinks = document.querySelectorAll('.nav-link[data-section]');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const statNumbers = document.querySelectorAll('.stat-number');
    const skillFills = document.querySelectorAll('.skill-fill');
    const animateElements = document.querySelectorAll('.animate-on-scroll');

    // ===== Theme Toggle (Dark / Light 2 Modes) =====
    const themeToggles = document.querySelectorAll('.theme-toggle');
    const rootEl = document.documentElement;

    function applyTheme(theme) {
        if (theme === 'light') {
            rootEl.setAttribute('data-theme', 'light');
        } else {
            rootEl.removeAttribute('data-theme');
        }
        try {
            localStorage.setItem('mathey-theme', theme);
        } catch (e) { }
        window.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
    }

    themeToggles.forEach((btn) => {
        btn.addEventListener('click', () => {
            const isLight = rootEl.getAttribute('data-theme') === 'light';
            applyTheme(isLight ? 'dark' : 'light');
        });
    });

    // ===== Cursor Glow Effect =====
    let cursorX = 0, cursorY = 0, glowX = 0, glowY = 0;

    function updateCursorGlow() {
        if (!cursorGlow) return;
        // Smooth interpolation
        glowX += (cursorX - glowX) * 0.1;
        glowY += (cursorY - glowY) * 0.1;
        cursorGlow.style.left = glowX + 'px';
        cursorGlow.style.top = glowY + 'px';
        requestAnimationFrame(updateCursorGlow);
    }

    document.addEventListener('mousemove', (e) => {
        cursorX = e.clientX;
        cursorY = e.clientY;
    });

    // Start cursor animation
    if (window.matchMedia('(pointer: fine)').matches) {
        updateCursorGlow();
    }

    // ===== Navbar Scroll & Shrink-on-Scroll =====
    const navLogoIcon = document.querySelector('.nav-logo-icon');
    let lastScrollY = 0;
    let expandedAtScrollY = null;
    let ticking = false;

    function handleScroll() {
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;

        // Navbar background & shrink-on-scroll
        if (navbar) {
            if (scrollY > 50) {
                navbar.classList.add('scrolled');
                if (expandedAtScrollY !== null && Math.abs(scrollY - expandedAtScrollY) > 60) {
                    navbar.classList.remove('expanded');
                    expandedAtScrollY = null;
                }
            } else {
                navbar.classList.remove('scrolled', 'expanded');
                expandedAtScrollY = null;
            }
        }

        // Scroll progress
        if (scrollProgress) {
            const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
            scrollProgress.style.width = Math.min(Math.max(progress, 0), 100) + '%';
        }

        // Back to top button
        if (backToTop) {
            if (scrollY > 400) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }

        // Active nav link
        updateActiveNav();

        lastScrollY = scrollY;
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(handleScroll);
            ticking = true;
        }
    }, { passive: true });

    // Expand/collapse desktop navbar when clicking Aries logo without jumping to top
    if (navLogoIcon && navbar) {
        navLogoIcon.addEventListener('click', (e) => {
            e.preventDefault();
            if (window.innerWidth > 920 && navbar.classList.contains('scrolled')) {
                if (navbar.classList.contains('expanded')) {
                    navbar.classList.remove('expanded');
                    expandedAtScrollY = null;
                } else {
                    navbar.classList.add('expanded');
                    expandedAtScrollY = window.scrollY;
                }
            }
        });
    }

    // ===== Active Navigation Link =====
    function updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === current) {
                link.classList.add('active');
            }
        });
    }

    // ===== Mobile Menu =====
    const mobileMenuClose = document.getElementById('mobileMenuClose');

    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });
    }

    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', () => {
            window.closeMobileMenu();
        });
    }

    // Click backdrop to close
    if (mobileMenu) {
        mobileMenu.addEventListener('click', (e) => {
            if (e.target === mobileMenu) window.closeMobileMenu();
        });
    }

    window.closeMobileMenu = function () {
        if (mobileToggle) mobileToggle.classList.remove('active');
        if (mobileMenu) mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    };

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('active')) {
            window.closeMobileMenu();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 920 && mobileMenu && mobileMenu.classList.contains('active')) {
            window.closeMobileMenu();
        }
    });

    // Helper: pakai Lenis (jika aktif) agar scroll anchor ikut halus & sinkron dengan ScrollTrigger
    function smoothTo(target, offset) {
        const l = window.lenis;
        if (l) { l.scrollTo(target, { offset: offset || 0, duration: 1.5 }); return; }
        if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'smooth' });
        else target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // ===== Smooth Scroll for All Anchor Links =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') {
                e.preventDefault();
                smoothTo(0);
                return;
            }
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                smoothTo(targetElement, -88);
            }
        });
    });

    // ===== Back to Top =====
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            smoothTo(0);
        });
    }

    // ===== Scroll-triggered Animations (IntersectionObserver) =====
    // Ensure hero elements are immediately visible on load
    document.querySelectorAll('.hero-section .animate-on-scroll').forEach(el => {
        el.classList.add('visible');
    });

    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -60px 0px',
            threshold: 0.08
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        animateElements.forEach(el => observer.observe(el));
    } else {
        animateElements.forEach(el => el.classList.add('visible'));
    }

    // ===== Skills Bento Grid: Scroll-Scrubbed Expand & Animated Percentage Counters =====
    const bentoCards = document.querySelectorAll('.bento-card');
    const ringCircumference = 2 * Math.PI * 26;

    // ===== Dedicated Continuous Looping Progress Bars for "Progres, bukan kesempurnaan" =====
    const focusCard = document.querySelector('.bento-focus');
    const focusBarItems = focusCard ? Array.from(focusCard.querySelectorAll('.focus-bar-item')) : [];
    let focusLoopRunning = false;
    let focusLoopTimers = [];
    let focusRafIds = [];

    // Parse targets and initialize focus bar items at 0%
    focusBarItems.forEach((item) => {
        const pctEl = item.querySelector('.focus-bar-pct');
        const fillEl = item.querySelector('.skill-fill');
        const target = parseInt(item.getAttribute('data-percent') || (pctEl ? pctEl.textContent : '0'), 10) || 0;
        item.dataset.target = target;
        if (pctEl) pctEl.textContent = '0%';
        if (fillEl) {
            fillEl.style.transition = 'none';
            fillEl.style.width = '0%';
        }
    });

    function clearFocusLoop() {
        focusLoopTimers.forEach((t) => clearTimeout(t));
        focusLoopTimers = [];
        focusRafIds.forEach((id) => cancelAnimationFrame(id));
        focusRafIds = [];
    }

    function resetFocusBarsImmediate() {
        focusBarItems.forEach((item) => {
            const pctEl = item.querySelector('.focus-bar-pct');
            const fillEl = item.querySelector('.skill-fill');
            if (pctEl) pctEl.textContent = '0%';
            if (fillEl) {
                fillEl.style.transition = 'none';
                fillEl.style.width = '0%';
            }
        });
    }

    function animateSingleFocusBar(item, duration, onComplete) {
        const target = parseInt(item.dataset.target || '0', 10);
        const pctEl = item.querySelector('.focus-bar-pct');
        const fillEl = item.querySelector('.skill-fill');

        if (!pctEl || !fillEl) {
            if (onComplete) onComplete();
            return;
        }

        fillEl.style.transition = 'none';
        const startTime = performance.now();

        function frame(now) {
            if (!focusLoopRunning) return;
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // cubic ease out
            const currentVal = Math.round(target * eased);

            pctEl.textContent = `${currentVal}%`;
            fillEl.style.width = `${(target * eased).toFixed(2)}%`;

            if (progress < 1) {
                focusRafIds.push(requestAnimationFrame(frame));
            } else {
                pctEl.textContent = `${target}%`;
                fillEl.style.width = `${target}%`;
                if (onComplete) onComplete();
            }
        }

        focusRafIds.push(requestAnimationFrame(frame));
    }

    function retractFocusBars(duration, onComplete) {
        const startTime = performance.now();
        const startValues = focusBarItems.map((item) => {
            const fillEl = item.querySelector('.skill-fill');
            return fillEl ? parseFloat(fillEl.style.width) || parseInt(item.dataset.target || '0', 10) : 0;
        });

        function frame(now) {
            if (!focusLoopRunning) return;
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);

            focusBarItems.forEach((item, idx) => {
                const pctEl = item.querySelector('.focus-bar-pct');
                const fillEl = item.querySelector('.skill-fill');
                const startVal = startValues[idx];
                const currentVal = Math.max(0, Math.round(startVal * (1 - eased)));

                if (pctEl) pctEl.textContent = `${currentVal}%`;
                if (fillEl) fillEl.style.width = `${(startVal * (1 - eased)).toFixed(2)}%`;
            });

            if (progress < 1) {
                focusRafIds.push(requestAnimationFrame(frame));
            } else {
                resetFocusBarsImmediate();
                if (onComplete) onComplete();
            }
        }

        focusRafIds.push(requestAnimationFrame(frame));
    }

    // Run one full cycle: fill bars sequentially top-to-bottom, hold, retract, repeat
    function runFocusBarsCycle() {
        if (!focusLoopRunning) return;
        clearFocusLoop();
        resetFocusBarsImmediate();

        const barDuration = 900;   // time for each bar to fill smoothly
        const staggerDelay = 650;  // delay before next bar starts filling (top to bottom)

        // Fill bars one by one from top to bottom
        focusBarItems.forEach((item, idx) => {
            const timer = setTimeout(() => {
                if (!focusLoopRunning) return;
                animateSingleFocusBar(item, barDuration);
            }, idx * staggerDelay);
            focusLoopTimers.push(timer);
        });

        // When all bars finish filling:
        const totalFillTime = (focusBarItems.length - 1) * staggerDelay + barDuration;
        const holdDuration = 2600;   // stay fully filled so visitor comfortably reads all values
        const retractDuration = 450; // smooth retract back to 0%
        const pauseBeforeRepeat = 350;

        const cycleTimer = setTimeout(() => {
            if (!focusLoopRunning) return;
            retractFocusBars(retractDuration, () => {
                if (!focusLoopRunning) return;
                const repeatTimer = setTimeout(() => {
                    if (focusLoopRunning) {
                        runFocusBarsCycle();
                    }
                }, pauseBeforeRepeat);
                focusLoopTimers.push(repeatTimer);
            });
        }, totalFillTime + holdDuration);

        focusLoopTimers.push(cycleTimer);
    }

    function startFocusBarsLoop() {
        if (focusLoopRunning) return;
        focusLoopRunning = true;
        runFocusBarsCycle();
    }

    function stopFocusBarsLoop() {
        focusLoopRunning = false;
        clearFocusLoop();
        resetFocusBarsImmediate();
    }

    if (focusCard) {
        // Observer to ensure loop runs whenever focus card is in viewport
        const focusCardObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    startFocusBarsLoop();
                } else {
                    stopFocusBarsLoop();
                }
            });
        }, { threshold: 0.15 });
        focusCardObserver.observe(focusCard);

        // Pause loop if browser tab is hidden to save CPU/battery
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                stopFocusBarsLoop();
            } else {
                const rect = focusCard.getBoundingClientRect();
                if (rect.top < window.innerHeight && rect.bottom > 0) {
                    startFocusBarsLoop();
                }
            }
        });
    }

    // ===== Rings and Tech Stack Initialization =====
    document.querySelectorAll('.ring-item').forEach((item) => {
        const pctEl = item.querySelector('.ring-pct');
        const circle = item.querySelector('.ring-progress');
        const target = parseInt(item.getAttribute('data-percent') || '0', 10);
        item.dataset.target = target;
        if (pctEl) pctEl.textContent = '0%';
        if (circle) {
            circle.style.transition = 'none';
            circle.style.strokeDashoffset = ringCircumference.toFixed(2);
        }
    });

    function animateCardMeters(card) {
        if (card.dataset.metersAnimated === 'true') return;
        card.dataset.metersAnimated = 'true';

        // Focus bars are handled by continuous startFocusBarsLoop()
        if (card.classList.contains('bento-focus')) {
            startFocusBarsLoop();
            return;
        }

        const ringItems = card.querySelectorAll('.ring-item');
        ringItems.forEach((item, idx) => {
            const target = parseInt(item.dataset.target || '0', 10);
            const pctEl = item.querySelector('.ring-pct');
            const circle = item.querySelector('.ring-progress');
            const duration = 1150;
            const delay = idx * 130;

            setTimeout(() => {
                const start = performance.now();
                function step(now) {
                    const t = Math.min((now - start) / duration, 1);
                    const eased = 1 - Math.pow(1 - t, 3);
                    const val = target * eased;
                    if (pctEl) pctEl.textContent = `${Math.round(val)}%`;
                    if (circle) {
                        circle.style.strokeDashoffset = (ringCircumference * (1 - val / 100)).toFixed(2);
                    }
                    if (t < 1) requestAnimationFrame(step);
                }
                requestAnimationFrame(step);
            }, delay);
        });
    }

    function resetCardMeters(card) {
        if (card.dataset.metersAnimated !== 'true') return;
        card.dataset.metersAnimated = 'false';

        if (card.classList.contains('bento-focus')) {
            stopFocusBarsLoop();
            return;
        }

        card.querySelectorAll('.ring-item').forEach((item) => {
            const pctEl = item.querySelector('.ring-pct');
            const circle = item.querySelector('.ring-progress');
            if (pctEl) pctEl.textContent = '0%';
            if (circle) circle.style.strokeDashoffset = ringCircumference.toFixed(2);
        });
    }

    function updateSkillsScrollEffects() {
        const vh = window.innerHeight;

        // 1. Section Header: wave animation triggered once when scrolling into view
        const skillsHeader = document.getElementById('skillsHeader');
        if (skillsHeader) {
            const hRect = skillsHeader.getBoundingClientRect();
            // Trigger wave when header enters viewport (top enters bottom 85% of screen)
            if (hRect.top < vh * 0.88 && hRect.bottom > 0) {
                skillsHeader.classList.add('wave-active');
            }
            // Reset when completely scrolled past (above viewport) so it re-triggers when scrolling back
            if (hRect.bottom < -100) {
                skillsHeader.classList.remove('wave-active');
            }
        }

        if (!bentoCards.length) return;
        const startY = vh * 0.96;
        const endY = vh * 0.68;
        const range = startY - endY;

        bentoCards.forEach((card) => {
            if (
                card.classList.contains('bento-stack') ||
                card.classList.contains('bento-soft')
            ) {
                return;
            }

            const rect = card.getBoundingClientRect();
            const raw = (startY - rect.top) / range;
            const clamped = Math.min(Math.max(raw, 0), 1);
            const eased = 1 - Math.pow(1 - clamped, 3);

            const opacity = 0.06 + eased * 0.94;
            const translateY = (1 - eased) * 32;
            const scale = 0.92 + eased * 0.08;

            card.style.opacity = opacity.toFixed(3);
            card.style.transform = `translateY(${translateY.toFixed(1)}px) scale(${scale.toFixed(4)})`;

            if (clamped >= 0.30) {
                card.classList.add('bento-active');
                if (card.classList.contains('bento-focus')) {
                    startFocusBarsLoop();
                } else if (!card.classList.contains('bento-soft')) {
                    animateCardMeters(card);
                }
            } else if (clamped <= 0.03) {
                card.classList.remove('bento-active');
                if (card.classList.contains('bento-focus')) {
                    stopFocusBarsLoop();
                } else if (!card.classList.contains('bento-soft')) {
                    resetCardMeters(card);
                }
            }
        });
    }

    if (bentoCards.length) {
        let skillsTicking = false;
        window.addEventListener('scroll', () => {
            if (!skillsTicking) {
                requestAnimationFrame(() => {
                    updateSkillsScrollEffects();
                    skillsTicking = false;
                });
                skillsTicking = true;
            }
        }, { passive: true });
        updateSkillsScrollEffects();
    }

    // ===== Interactive Tech Tiles =====
    const techTiles = document.querySelectorAll('.tech-tile');
    const techTileCaption = document.getElementById('techTileCaption');

    if (techTiles.length && techTileCaption) {
        techTiles.forEach((tile) => {
            const activateTile = () => {
                techTiles.forEach(t => t.classList.remove('active'));
                tile.classList.add('active');
                const name = tile.getAttribute('data-tech') || '';
                const note = tile.getAttribute('data-note') || '';
                techTileCaption.innerHTML = `<strong>${name}</strong> — ${note}`;
            };

            tile.addEventListener('mouseenter', activateTile);
            tile.addEventListener('click', activateTile);
        });
    }

    // ===== Counter Animation =====
    let countersAnimated = false;
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersAnimated) {
                countersAnimated = true;
                animateCounters();
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) counterObserver.observe(heroStats);

    function animateCounters() {
        statNumbers.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'), 10);
            const duration = 2000;
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);

                // Ease out cubic
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.round(eased * target);

                counter.textContent = current;

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                }
            }

            requestAnimationFrame(updateCounter);
        });
    }

    // ===== Project Filters =====
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');

                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                    card.style.animation = 'scaleIn 0.4s var(--ease-out-expo) forwards';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // ===== Project Card Tilt Effect =====
    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / centerY * -3;
            const rotateY = (x - centerX) / centerX * 3;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // Contact form submission is handled cleanly by React in Contact.tsx

    // ===== Typing Effect for "sekarang:" Status =====
    const heroNowEl = document.getElementById('heroNowTyping');
    if (heroNowEl) {
        const statuses = [
            'Lagi menjelajahi antariksa',
            'Lagi belajar',
            'Lagi curhat ke google',
            'Lagi dengerin lagu',
            'Lagi minum kopi'
        ];
        let statusIndex = 0;
        let charIndex = statuses[0].length;
        let isDeleting = true;
        let typeSpeed = 2000;

        function typeStatus() {
            const currentText = statuses[statusIndex];

            if (isDeleting) {
                charIndex--;
                heroNowEl.textContent = currentText.substring(0, charIndex);
                typeSpeed = 42;
            } else {
                charIndex++;
                heroNowEl.textContent = currentText.substring(0, charIndex);
                typeSpeed = 78;
            }

            if (!isDeleting && charIndex === currentText.length) {
                typeSpeed = 2400;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                statusIndex = (statusIndex + 1) % statuses.length;
                typeSpeed = 380;
            }

            setTimeout(typeStatus, typeSpeed);
        }

        setTimeout(typeStatus, 1800);
    }

    // ===== Parallax on Scroll for Hero =====
    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            if (scrollY < window.innerHeight) {
                heroVisual.style.transform = `translateY(${scrollY * 0.15}px)`;
            }
        }, { passive: true });
    }

    // ===== About Section: Active Scroll-Scrubbed Words, Blocks & Timeline =====
    const scrollRevealParagraphs = document.querySelectorAll('.scroll-reveal-text');
    const srWords = [];

    scrollRevealParagraphs.forEach((p) => {
        const words = p.textContent.trim().split(/\s+/);
        p.textContent = '';
        words.forEach((word, idx) => {
            const span = document.createElement('span');
            span.className = 'sr-word';
            span.textContent = word;
            p.appendChild(span);
            srWords.push(span);
            if (idx < words.length - 1) {
                p.appendChild(document.createTextNode(' '));
            }
        });
    });

    const aboutRevealBlocks = document.querySelectorAll('.about-reveal-block');
    const aboutJourney = document.querySelector('.about-journey');
    const miniAvatar = document.querySelector('.mini-avatar');
    const miniProfile = document.querySelector('.about-mini-profile');

    function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }

    function updateAboutScrollEffects() {
        const vh = window.innerHeight;

        // 0. Mini profile & avatar pop-in animation scrubbed by scroll
        if (miniProfile && miniAvatar) {
            const pRect = miniProfile.getBoundingClientRect();
            const pStart = vh * 0.96;
            const pEnd = vh * 0.58;
            const pRaw = (pStart - pRect.top) / (pStart - pEnd);
            const pClamped = Math.min(Math.max(pRaw, 0), 1);
            const pEased = easeOutCubic(pClamped);

            const avatarScale = 0.72 + pEased * 0.28;
            const avatarRotate = (1 - pEased) * -10;
            miniAvatar.style.transform = `scale(${avatarScale.toFixed(3)}) rotate(${avatarRotate.toFixed(1)}deg)`;
        }

        // 1. Word-by-word illumination scrubbed by scroll
        if (srWords.length) {
            const wordStartY = vh * 0.86;
            const wordEndY = vh * 0.50;
            const wordRange = wordStartY - wordEndY;

            srWords.forEach((word) => {
                const rect = word.getBoundingClientRect();
                const raw = (wordStartY - rect.top) / wordRange;
                const clamped = Math.min(Math.max(raw, 0), 1);
                word.style.opacity = (0.12 + clamped * 0.88).toFixed(3);
            });
        }

        // 2. Blocks (mini-profile, meta-grid, journey items, resume button) scrubbed by scroll
        if (aboutRevealBlocks.length) {
            const blockStartY = vh * 0.94;
            const blockEndY = vh * 0.66;
            const blockRange = blockStartY - blockEndY;

            aboutRevealBlocks.forEach((block) => {
                const rect = block.getBoundingClientRect();
                const raw = (blockStartY - rect.top) / blockRange;
                const clamped = Math.min(Math.max(raw, 0), 1);
                const eased = easeOutCubic(clamped);

                const opacity = 0.08 + eased * 0.92;
                const translateY = (1 - eased) * 26;
                const scale = 0.985 + eased * 0.015;

                block.style.opacity = opacity.toFixed(3);
                block.style.transform = `translateY(${translateY.toFixed(1)}px) scale(${scale.toFixed(4)})`;
            });
        }

        // 3. Timeline vertical line draws down with scroll
        if (aboutJourney) {
            const jRect = aboutJourney.getBoundingClientRect();
            const jStart = vh * 0.88;
            const jEnd = vh * 0.45;
            const jRaw = (jStart - jRect.top) / (jStart - jEnd);
            const jClamped = Math.min(Math.max(jRaw, 0), 1);
            aboutJourney.style.setProperty('--journey-progress', jClamped.toFixed(3));
        }
    }

    if (srWords.length || aboutRevealBlocks.length) {
        let aboutTicking = false;
        window.addEventListener('scroll', () => {
            if (!aboutTicking) {
                requestAnimationFrame(() => {
                    updateAboutScrollEffects();
                    aboutTicking = false;
                });
                aboutTicking = true;
            }
        }, { passive: true });
        updateAboutScrollEffects();
    }

    // ===== Initial scroll check =====
    handleScroll();

}
