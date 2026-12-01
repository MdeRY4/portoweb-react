// @ts-nocheck
/* Logika asli starfield.js (tidak diubah), dibungkus agar dipanggil setelah React render. */
/* ============================================================
   MATHEY — SPACE PORTFOLIO
   Realistic Interactive Night Sky Aurora & Starlight Canvas
   ============================================================ */

export function initStarfield(): () => void {
    'use strict';

    const canvas = document.getElementById('starfield');
    if (!canvas) return () => {};

    const ctx = canvas.getContext('2d');

    // Half-resolution offscreen buffer for silky, atmospheric aurora rendering
    const bufCanvas = document.createElement('canvas');
    const bufCtx = bufCanvas.getContext('2d');

    let width = 0;
    let height = 0;
    let bufW = 0;
    let bufH = 0;
    let stars = [];
    let animFrameId = null;
    let lastTimestamp = performance.now();
    let elapsed = 0;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Smooth cursor state (normalized 0..1 + velocity for magnetic wind reaction)
    const pointer = {
        active: false,
        targetX: 0.5,
        targetY: 0.38,
        x: 0.5,
        y: 0.38,
        prevX: 0.5,
        prevY: 0.38,
        vx: 0,
        vy: 0,
        strength: 0,
    };

    const STAR_COLORS = [
        '255, 255, 255',
        '215, 240, 255',
        '186, 230, 253',
        '167, 243, 208',
        '253, 230, 138',
    ];

    const LIGHT_STAR_COLORS = [
        '15, 118, 110',
        '2, 132, 199',
        '13, 148, 136',
        '217, 119, 6',
    ];

    function isLightTheme() {
        return document.documentElement.getAttribute('data-theme') === 'light';
    }

    /**
     * Realistic aurora curtain definitions:
     * Sharp luminous lower edge -> vivid emerald/cyan plasma core -> soft upward magnetic rays
     */
    const CURTAIN_CONFIGS = [
        {
            // Main sweeping emerald-teal curtain
            baseYRatio: 0.44,
            heightRatio: 0.38,
            amp1: 30,
            amp2: 18,
            amp3: 9,
            freq1: 0.0042,
            freq2: 0.0095,
            freq3: 0.021,
            speed: 0.16,
            phase: 0.4,
            depth: 1.0,
            alpha: 0.30,
            rayFreq: 0.13,
            raySpeed: 0.45,
            stops: [
                { pos: 0.00, color: '14, 165, 233', a: 0.00 },
                { pos: 0.28, color: '16, 185, 129', a: 0.16 },
                { pos: 0.58, color: '20, 184, 166', a: 0.48 },
                { pos: 0.80, color: '52, 211, 153', a: 0.92 },
                { pos: 0.90, color: '110, 231, 183', a: 1.00 },
                { pos: 0.95, color: '34, 211, 238', a: 0.65 },
                { pos: 1.00, color: '34, 211, 238', a: 0.00 },
            ],
        },
        {
            // Secondary glacier-cyan ribbon weaving behind
            baseYRatio: 0.36,
            heightRatio: 0.34,
            amp1: 36,
            amp2: 16,
            amp3: 8,
            freq1: 0.0034,
            freq2: 0.0078,
            freq3: 0.017,
            speed: -0.11,
            phase: 2.3,
            depth: 0.72,
            alpha: 0.24,
            rayFreq: 0.10,
            raySpeed: -0.35,
            stops: [
                { pos: 0.00, color: '56, 189, 248', a: 0.00 },
                { pos: 0.32, color: '14, 165, 233', a: 0.20 },
                { pos: 0.65, color: '34, 211, 238', a: 0.65 },
                { pos: 0.86, color: '45, 212, 191', a: 0.98 },
                { pos: 0.94, color: '167, 243, 208', a: 0.70 },
                { pos: 1.00, color: '16, 185, 129', a: 0.00 },
            ],
        },
        {
            // Subtle lower twilight horizon arc with warm solar-amber whisper
            baseYRatio: 0.54,
            heightRatio: 0.26,
            amp1: 22,
            amp2: 13,
            amp3: 6,
            freq1: 0.0052,
            freq2: 0.011,
            freq3: 0.024,
            speed: 0.09,
            phase: 4.1,
            depth: 0.55,
            alpha: 0.18,
            rayFreq: 0.16,
            raySpeed: 0.28,
            stops: [
                { pos: 0.00, color: '20, 184, 166', a: 0.00 },
                { pos: 0.35, color: '16, 185, 129', a: 0.25 },
                { pos: 0.72, color: '52, 211, 153', a: 0.75 },
                { pos: 0.88, color: '251, 191, 36', a: 0.55 },
                { pos: 0.95, color: '245, 158, 11', a: 0.30 },
                { pos: 1.00, color: '245, 158, 11', a: 0.00 },
            ],
        },
        {
            // High-altitude diffuse atmospheric veil
            baseYRatio: 0.27,
            heightRatio: 0.28,
            amp1: 24,
            amp2: 12,
            amp3: 5,
            freq1: 0.0028,
            freq2: 0.0062,
            freq3: 0.014,
            speed: -0.07,
            phase: 1.1,
            depth: 0.38,
            alpha: 0.16,
            rayFreq: 0.08,
            raySpeed: -0.22,
            stops: [
                { pos: 0.00, color: '14, 165, 233', a: 0.00 },
                { pos: 0.40, color: '34, 211, 238', a: 0.32 },
                { pos: 0.78, color: '52, 211, 153', a: 0.80 },
                { pos: 0.92, color: '16, 185, 129', a: 0.45 },
                { pos: 1.00, color: '16, 185, 129', a: 0.00 },
            ],
        },
    ];

    /**
     * Pre-bake each curtain's vertical gradient into a reusable 2x256 sprite
     * for smooth 60fps performance without per-frame gradient allocations.
     */
    function buildCurtainSprites() {
        for (let i = 0; i < CURTAIN_CONFIGS.length; i++) {
            const c = CURTAIN_CONFIGS[i];
            const sprite = document.createElement('canvas');
            sprite.width = 2;
            sprite.height = 256;
            const sCtx = sprite.getContext('2d');
            const grad = sCtx.createLinearGradient(0, 0, 0, 256);

            for (let j = 0; j < c.stops.length; j++) {
                const st = c.stops[j];
                grad.addColorStop(st.pos, `rgba(${st.color}, ${st.a})`);
            }

            sCtx.fillStyle = grad;
            sCtx.fillRect(0, 0, 2, 256);
            c.sprite = sprite;
        }
    }

    function init() {
        buildCurtainSprites();
        resize();
        createStars();
        bindPointerEvents();

        if (prefersReducedMotion) {
            renderFrame(0);
        } else {
            lastTimestamp = performance.now();
            animate(lastTimestamp);
        }

        window.addEventListener('resize', handleResize);
        window.addEventListener('themechange', () => {
            if (prefersReducedMotion) renderFrame(0);
        });
    }

    function bindPointerEvents() {
        window.addEventListener('mousemove', (e) => {
            if (!width || !height) return;
            pointer.active = true;
            pointer.targetX = e.clientX / width;
            pointer.targetY = e.clientY / height;
        }, { passive: true });

        window.addEventListener('touchmove', (e) => {
            if (!width || !height || !e.touches || !e.touches.length) return;
            pointer.active = true;
            pointer.targetX = e.touches[0].clientX / width;
            pointer.targetY = e.touches[0].clientY / height;
        }, { passive: true });

        document.addEventListener('mouseleave', () => {
            pointer.active = false;
        });
    }

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Offscreen aurora buffer at ~48% scale for natural atmospheric softness
        bufW = Math.max(320, Math.floor(width * 0.48));
        bufH = Math.max(200, Math.floor(height * 0.48));
        bufCanvas.width = bufW;
        bufCanvas.height = bufH;
    }

    function handleResize() {
        resize();
        createStars();
        if (prefersReducedMotion) {
            renderFrame(0);
        }
    }

    function createStars() {
        stars = [];
        const count = Math.min(200, Math.max(85, Math.floor((width * height) / 10000)));
        for (let i = 0; i < count; i++) {
            const yBias = Math.pow(Math.random(), 1.3);
            stars.push({
                x: Math.random() * width,
                y: yBias * height * 0.88,
                radius: 0.35 + Math.random() * 1.15,
                color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
                baseAlpha: 0.2 + Math.random() * 0.55,
                twinkleSpeed: 0.35 + Math.random() * 1.0,
                twinkleOffset: Math.random() * Math.PI * 2,
                depth: 0.15 + Math.random() * 0.35,
            });
        }
    }

    function updatePointer(dt) {
        const lerp = 1 - Math.exp(-dt * 4.5);
        pointer.prevX = pointer.x;
        pointer.prevY = pointer.y;

        if (!pointer.active) {
            pointer.targetX += (0.5 - pointer.targetX) * (1 - Math.exp(-dt * 0.8));
            pointer.targetY += (0.38 - pointer.targetY) * (1 - Math.exp(-dt * 0.8));
        }

        pointer.x += (pointer.targetX - pointer.x) * lerp;
        pointer.y += (pointer.targetY - pointer.y) * lerp;

        const instVx = Math.max(-2.2, Math.min(2.2, (pointer.x - pointer.prevX) / Math.max(0.008, dt)));
        const instVy = Math.max(-2.2, Math.min(2.2, (pointer.y - pointer.prevY) / Math.max(0.008, dt)));

        pointer.vx = pointer.vx * 0.90 + instVx * 0.10;
        pointer.vy = pointer.vy * 0.90 + instVy * 0.10;

        const targetStrength = pointer.active ? 1 : 0;
        pointer.strength += (targetStrength - pointer.strength) * (1 - Math.exp(-dt * 2.5));
    }

    function drawStars(t) {
        const lightMode = isLightTheme();
        ctx.globalCompositeOperation = 'source-over';
        const pxShift = (pointer.x - 0.5) * -14;
        const pyShift = (pointer.y - 0.5) * -8;

        for (let i = 0; i < stars.length; i++) {
            const s = stars[i];
            const breathe = 0.55 + 0.45 * Math.sin(t * s.twinkleSpeed + s.twinkleOffset);
            const alpha = s.baseAlpha * breathe * (lightMode ? 0.52 : 1);
            const starColor = lightMode ? LIGHT_STAR_COLORS[i % LIGHT_STAR_COLORS.length] : s.color;

            const sx = s.x + pxShift * s.depth;
            const sy = s.y + pyShift * s.depth;

            ctx.beginPath();
            ctx.arc(sx, sy, s.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${starColor}, ${alpha.toFixed(3)})`;
            ctx.fill();

            if (!lightMode && s.radius > 1.15 && alpha > 0.45) {
                ctx.beginPath();
                ctx.arc(sx, sy, s.radius * 2.8, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${starColor}, ${(alpha * 0.14).toFixed(3)})`;
                ctx.fill();
            }
        }
    }

    function drawAuroraToBuffer(t) {
        bufCtx.setTransform(1, 0, 0, 1, 0, 0);
        bufCtx.clearRect(0, 0, bufW, bufH);
        bufCtx.globalCompositeOperation = 'lighter';

        const scaleX = bufW / Math.max(1, width);
        const scaleY = bufH / Math.max(1, height);

        // Cursor position in buffer coordinates
        const cursorX = pointer.x * bufW;
        const cursorY = pointer.y * bufH;
        const influenceRadius = bufW * 0.24;
        const invTwoR2 = 1 / (2 * influenceRadius * influenceRadius);

        // Global parallax offset from cursor
        const offsetX = (pointer.x - 0.5) * bufW * 0.085;
        const offsetY = (pointer.y - 0.5) * bufH * 0.06;

        for (let cIdx = 0; cIdx < CURTAIN_CONFIGS.length; cIdx++) {
            const c = CURTAIN_CONFIGS[cIdx];
            const baseY = bufH * c.baseYRatio + offsetY * c.depth;
            const baseH = bufH * c.heightRatio;
            const drift = t * c.speed + c.phase;
            const step = 3; // Fine 3px buffer columns (~6px screen)
            const sliceW = 5;

            for (let x = -12; x <= bufW + 12; x += step) {
                const wx = x - offsetX * c.depth;

                // Multi-octave organic fold curve
                const w1 = Math.sin(wx * c.freq1 + drift);
                const w2 = Math.sin(wx * c.freq2 - drift * 0.68 + 1.3);
                const w3 = Math.cos(wx * c.freq3 + drift * 1.15);

                // Local magnetic wind interaction near cursor
                const dx = x - cursorX;
                const dy = baseY - cursorY;
                const distSq = dx * dx + dy * dy * 0.45;
                const proximity = pointer.strength * Math.exp(-distSq * invTwoR2);

                const cursorWave = Math.sin(dx * 0.032 - t * 2.1) * 14 * proximity;
                const cursorLift = (pointer.y - 0.5) * -28 * proximity + pointer.vy * 14 * proximity;
                const cursorPush = pointer.vx * 18 * proximity;

                const bottomY =
                    baseY +
                    (w1 * c.amp1 + w2 * c.amp2 + w3 * c.amp3) * scaleY * 1.9 +
                    cursorWave +
                    cursorLift * c.depth;

                // Curtain folds brighten & stretch upward naturally
                const foldSlope = Math.cos(wx * c.freq1 + drift);
                const foldIntensity = 0.55 + 0.45 * Math.pow(Math.abs(foldSlope), 0.7);
                const rayFilament =
                    0.45 +
                    0.55 * Math.pow(0.5 + 0.5 * Math.sin(wx * c.rayFreq + t * c.raySpeed + w2 * 1.8), 1.7);
                const fineSparkle = 0.78 + 0.22 * Math.sin(wx * 0.29 - t * 0.9);

                const curtainH =
                    baseH *
                    (0.68 + 0.34 * (0.5 + 0.5 * Math.sin(wx * c.freq2 * 0.7 + drift * 0.5)) + 0.18 * proximity) *
                    (0.82 + 0.18 * rayFilament);

                // Patch fade along the horizon + soft screen edges
                const patchFade = Math.max(
                    0.12,
                    0.56 + 0.44 * Math.sin(wx * 0.003 + drift * 0.45 + c.phase)
                );
                const normX = Math.min(1, Math.max(0, x / bufW));
                const edgeFade = Math.sin(normX * Math.PI);

                const localAlpha =
                    c.alpha *
                    foldIntensity *
                    rayFilament *
                    fineSparkle *
                    patchFade *
                    (0.28 + 0.72 * edgeFade) *
                    (1 + 0.38 * proximity);

                if (localAlpha <= 0.003) continue;

                // Converging magnetic field tilt across sky + gentle sway from cursor movement
                const centerNorm = (x / bufW) - 0.5;
                const magneticTilt = centerNorm * 0.22 + (dx / Math.max(1, bufW)) * 0.35 * proximity + cursorPush * 0.008;

                bufCtx.globalAlpha = Math.min(0.65, localAlpha);
                bufCtx.setTransform(1, 0, magneticTilt, 1, x, bottomY);
                bufCtx.drawImage(c.sprite, -sliceW * 0.5, -curtainH, sliceW, curtainH);
            }
        }

        bufCtx.setTransform(1, 0, 0, 1, 0, 0);
        bufCtx.globalAlpha = 1;
    }

    function renderFrame(t) {
        ctx.clearRect(0, 0, width, height);

        // 1. Calm starlight behind the aurora
        drawStars(t);

        // 2. Render fine magnetic aurora curtains onto offscreen buffer
        drawAuroraToBuffer(t);

        // 3. Composite softly onto main sky for atmospheric realism
        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        if (isLightTheme()) {
            ctx.globalCompositeOperation = 'source-over';
            ctx.globalAlpha = 0.34;
            ctx.drawImage(bufCanvas, 0, 0, width, height);
        } else {
            ctx.globalCompositeOperation = 'screen';
            ctx.drawImage(bufCanvas, 0, 0, width, height);

            // Subtle second pass bloom around brightest curtains
            ctx.globalAlpha = 0.28;
            ctx.drawImage(bufCanvas, 0, -4, width, height + 4);
        }
        ctx.restore();
    }

    function animate(now) {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTimestamp) * 0.001));
        lastTimestamp = now;

        if (!document.hidden) {
            elapsed += dt;
            updatePointer(dt);
            renderFrame(elapsed);
        }

        animFrameId = requestAnimationFrame(animate);
    }

    window.addEventListener('beforeunload', () => {
        if (animFrameId) cancelAnimationFrame(animFrameId);
    });

    init();
    return () => { if (animFrameId) cancelAnimationFrame(animFrameId); };
}
