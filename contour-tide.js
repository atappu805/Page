/* ==========================================================
   PixelMusic — Interactive Vector Particle Icon Background
   Builds crisp, discrete particles directly from the exact
   Android monochrome vector XML paths (ic_launcher_monochrome.xml)
   with spring-physics pointer/touch interaction.
   Zero dependencies, WebGL + 2D fallback, native DPR sharpness,
   adaptive Light/Dark Material 3 tokens, reduced-motion aware.
   ========================================================== */
(function () {
    'use strict';

    const MASK_SIZE = 512;

    // Exact SVG vector paths from PixelMusicApp/PixelMusic:
    // app/src/main/res/drawable/ic_launcher_monochrome.xml (viewport 600x600, evenodd)
    const ICON_PLAY_PATH =
        'M 191.6 53.5 C 180.5 55.6 167 60.4 156.9 65.7 C 122.7 83.7 96.2 120.2 91 156.5 C 90.2 162.3 90 203 90.2 301.5 L 90.5 438.5 L 93.2 448.2 C 108 501.8 146.4 534.2 198 536.7 C 229.2 538.1 257.6 528.8 296.5 504.2 C 344.1 474.1 352 469.5 367.8 462.5 C 382.6 456 398.2 450.8 416 446.6 C 450.3 438.4 456.9 436.7 466 433.3 C 504.5 419 530.6 395.2 541.5 364.6 C 546.3 351.4 548 340.4 548 323.9 C 548 296.9 540.8 273.1 525.8 250.5 C 516.5 236.4 503.6 224.7 472 201.9 C 442.2 180.3 408.9 156.7 376 133.8 C 365.3 126.4 346.8 113.6 335 105.3 C 278.9 66.3 270.5 61.6 245.6 55.4 C 232.6 52.1 204.3 51.1 191.6 53.5 Z ' +
        'M 231.2 81.4 C 247.9 84.4 261.4 90.2 279.8 102.4 C 290.4 109.4 293.1 111.8 288.9 110.6 C 283.8 109.2 260.3 108.7 252 109.9 C 201.6 117.3 159.6 161.8 153.1 214.5 C 152.5 219.4 152 231.4 152 241 C 152 276 147.5 291.2 128.2 321 L 120.2 333.2 L 119.5 248.4 C 118.9 171 119 162.8 120.5 155.5 C 128.2 119.1 158.4 89 195 81.5 C 203.5 79.8 221.6 79.7 231.2 81.4 Z ' +
        'M 297.3 136.5 C 310.2 138.7 321.1 142.5 335.5 149.5 C 353.1 158.1 369.2 168.8 458.5 231.6 C 479.6 246.4 494.4 260.6 501.4 272.5 C 517.3 299.9 519.9 333.4 508 359.7 C 500.4 376.5 484.7 392.1 466.2 401.4 C 455.7 406.7 444.2 410.3 419.9 416 C 395.8 421.6 382.9 425.5 369 431 C 346.2 440.1 327.3 450.3 299.8 468.1 C 263.9 491.4 245.4 497.7 216 496.7 C 194.9 496 179.3 491.1 163.3 480.2 C 144.8 467.5 130.5 445.8 125.9 423.5 C 120.3 396.6 126.7 375 151.1 338.3 C 161 323.5 166.3 313.2 170.5 300.5 C 176 284.2 177.1 276.5 178 246 C 178.5 230.3 179.4 215.2 180 212.5 C 188.1 173.9 216.4 144.7 253.5 136.5 C 261.9 134.7 286.8 134.7 297.3 136.5 Z';

    const ICON_NOTE_PATH =
        'M 351.5 192.9 C 346 194.4 317.4 201.9 288 209.6 C 255.5 218 233.4 224.3 231.6 225.5 C 230 226.6 227.7 228.8 226.6 230.3 C 224.5 233.1 224.5 233.9 224.2 301.5 L 223.9 369.8 L 219.3 368.4 C 208.8 365.2 196.4 367.1 183.6 373.8 C 163.1 384.5 152.1 405.5 157.5 423.6 C 162.8 441.5 182.2 452.4 202.7 448.9 C 221.9 445.7 239.5 430.7 246.6 411.5 C 248.3 406.9 248.5 402.3 248.8 355.3 L 249.1 304.1 L 252.8 303.1 C 274.9 297.4 352.2 278 353 278 C 353.6 278 354 289.6 354 310.6 L 354 343.2 L 351.8 342.5 C 350.5 342.2 346.3 341.6 342.3 341.3 C 321.7 339.7 299.2 355.9 292 377.6 C 289.2 385.9 289.5 397 292.8 404.2 C 295.9 411.2 303.2 418.5 310.9 422.2 C 322.9 427.9 340 427.2 351.6 420.4 C 362 414.3 370.8 403.7 375.8 391.2 L 378.5 384.5 L 378.8 292.5 C 379 202 379 200.4 377 197.2 C 374.4 193 369.4 190 365 190.1 C 363.1 190.1 357 191.4 351.5 192.9 Z ' +
        'M 354 242.4 L 354 252.8 L 329.8 258.9 C 316.4 262.2 293.4 268.1 278.5 272 C 263.7 275.8 250.9 279 250.3 279 C 249.3 279 249 276.3 249 268.7 L 249 258.5 L 300.8 245.3 C 329.2 238.1 352.8 232.1 353.3 232.1 C 353.7 232 354 236.7 354 242.4 Z';

    const THEMES = {
        light: {
            play: [0.486, 0.247, 0.137],     // #7c3f23 (--dp-color-primary)
            note: [0.137, 0.098, 0.082],     // #231915 (--dp-color-ink)
            active: [0.706, 0.416, 0.286],   // #b46a49 (--dp-color-art-accent)
            baseAlpha: 0.48
        },
        dark: {
            play: [0.878, 0.624, 0.510],     // #e09f82 (--dp-color-art-accent dark)
            note: [1.000, 0.929, 0.894],     // #ffede4 (--dp-color-on-primary dark)
            active: [0.953, 0.718, 0.608],   // #f3b79b (--dp-color-highlight dark)
            baseAlpha: 0.62
        }
    };

    function getThemeKey() {
        return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    }

    function lerp(a, b, t) {
        return a + (b - a) * t;
    }

    // Sample crisp, discrete particles directly inside the exact vector paths
    function sampleVectorParticles(isMobile) {
        const off = document.createElement('canvas');
        off.width = MASK_SIZE;
        off.height = MASK_SIZE;
        const ctx = off.getContext('2d', { willReadFrequently: true });
        if (!ctx || typeof Path2D === 'undefined') return null;

        const scale = (MASK_SIZE * 0.90) / 600;
        const offsetX = (MASK_SIZE - 600 * scale) * 0.5 - 17 * scale;
        const offsetY = (MASK_SIZE - 600 * scale) * 0.5 + 4 * scale;

        function rasterize(d) {
            ctx.clearRect(0, 0, MASK_SIZE, MASK_SIZE);
            ctx.save();
            ctx.translate(offsetX, offsetY);
            ctx.scale(scale, scale);
            ctx.fillStyle = '#ffffff';
            ctx.fill(new Path2D(d), 'evenodd');
            ctx.restore();
            const data = ctx.getImageData(0, 0, MASK_SIZE, MASK_SIZE).data;
            const mask = new Uint8Array(MASK_SIZE * MASK_SIZE);
            for (let i = 0; i < MASK_SIZE * MASK_SIZE; i++) {
                mask[i] = data[i * 4 + 3] > 120 ? 1 : 0;
            }
            return mask;
        }

        const playMask = rasterize(ICON_PLAY_PATH);
        const noteMask = rasterize(ICON_NOTE_PATH);

        let seed = 4242;
        function rand() {
            seed = (seed * 16807) % 2147483647;
            return (seed - 1) / 2147483646;
        }

        const particles = [];
        const step = isMobile ? 7 : 5;
        const jitter = step * 0.34;

        // Pass 1: Crisp interior fill particles (hex-offset for even organic clarity)
        for (let row = 0, y = 2; y < MASK_SIZE - 2; row++, y += step) {
            const xOffset = (row & 1) ? step * 0.5 : 0;
            for (let x = 2 + xOffset; x < MASK_SIZE - 2; x += step) {
                const ix = Math.round(x);
                const iy = Math.round(y);
                const idx = iy * MASK_SIZE + ix;
                const isNote = noteMask[idx] === 1;
                const isPlay = playMask[idx] === 1;
                if (!isPlay && !isNote) continue;

                const px = x + (rand() - 0.5) * jitter;
                const py = y + (rand() - 0.5) * jitter;
                particles.push({
                    nx: px / MASK_SIZE - 0.5,
                    ny: py / MASK_SIZE - 0.5,
                    kind: isNote ? 1.0 : 0.0,
                    isEdge: 0.0,
                    size: (isMobile ? 1.55 : 1.75) + rand() * 0.85,
                    phase: rand() * Math.PI * 2
                });
            }
        }

        // Pass 2: Razor-sharp contour rim particles tracing exact vector edges
        const edgeStride = isMobile ? 5 : 4;
        let edgeCounter = 0;
        for (let y = 1; y < MASK_SIZE - 1; y++) {
            for (let x = 1; x < MASK_SIZE - 1; x++) {
                const idx = y * MASK_SIZE + x;
                const isNote = noteMask[idx] === 1;
                const isPlay = playMask[idx] === 1;
                if (!isPlay && !isNote) continue;

                const mask = isNote ? noteMask : playMask;
                const isBoundary =
                    mask[idx - 1] === 0 ||
                    mask[idx + 1] === 0 ||
                    mask[idx - MASK_SIZE] === 0 ||
                    mask[idx + MASK_SIZE] === 0;

                if (isBoundary) {
                    edgeCounter++;
                    if (edgeCounter % edgeStride === 0) {
                        particles.push({
                            nx: x / MASK_SIZE - 0.5,
                            ny: y / MASK_SIZE - 0.5,
                            kind: isNote ? 1.0 : 0.0,
                            isEdge: 1.0,
                            size: (isMobile ? 1.9 : 2.15) + rand() * 0.45,
                            phase: rand() * Math.PI * 2
                        });
                    }
                }
            }
        }

        return particles;
    }

    const VERTEX_SHADER_SRC = `
        precision highp float;

        attribute vec2 a_pos;
        attribute float a_size;
        attribute float a_kind;
        attribute float a_energy;
        attribute float a_edge;

        uniform vec2 u_viewport;
        uniform float u_dpr;

        varying float v_kind;
        varying float v_energy;
        varying float v_edge;

        void main() {
            vec2 ndc = vec2(
                (a_pos.x / u_viewport.x) * 2.0 - 1.0,
                1.0 - (a_pos.y / u_viewport.y) * 2.0
            );
            gl_Position = vec4(ndc, 0.0, 1.0);
            gl_PointSize = (a_size + a_energy * 1.15) * u_dpr;

            v_kind = a_kind;
            v_energy = a_energy;
            v_edge = a_edge;
        }
    `;

    const FRAGMENT_SHADER_SRC = `
        precision highp float;

        uniform vec3 u_playColor;
        uniform vec3 u_noteColor;
        uniform vec3 u_activeColor;
        uniform float u_baseAlpha;

        varying float v_kind;
        varying float v_energy;
        varying float v_edge;

        void main() {
            vec2 cxy = gl_PointCoord * 2.0 - 1.0;
            float dist = length(cxy);
            if (dist > 1.0) discard;

            // Razor-sharp anti-aliased particle disc (zero blur/fog)
            float disc = 1.0 - smoothstep(0.68, 1.0, dist);

            vec3 baseCol = mix(u_playColor, u_noteColor, v_kind);
            vec3 col = mix(baseCol, u_activeColor, clamp(v_energy * 0.85, 0.0, 1.0));

            float alpha = (u_baseAlpha + v_edge * 0.18 + v_energy * 0.34) * disc;
            gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.96));
        }
    `;

    function compileShader(gl, type, src) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            console.warn('PixelMusic particle shader error:', gl.getShaderInfoLog(shader));
            gl.deleteShader(shader);
            return null;
        }
        return shader;
    }

    function createSimulation(particles) {
        const count = particles.length;
        const nx = new Float32Array(count);
        const ny = new Float32Array(count);
        const hx = new Float32Array(count);
        const hy = new Float32Array(count);
        const px = new Float32Array(count);
        const py = new Float32Array(count);
        const vx = new Float32Array(count);
        const vy = new Float32Array(count);
        const size = new Float32Array(count);
        const kind = new Float32Array(count);
        const edge = new Float32Array(count);
        const phase = new Float32Array(count);
        const energy = new Float32Array(count);
        const posInterleaved = new Float32Array(count * 2);

        for (let i = 0; i < count; i++) {
            const p = particles[i];
            nx[i] = p.nx;
            ny[i] = p.ny;
            size[i] = p.size;
            kind[i] = p.kind;
            edge[i] = p.isEdge;
            phase[i] = p.phase;
        }

        let vw = window.innerWidth || 1;
        let vh = window.innerHeight || 1;

        function layout(snap) {
            vw = window.innerWidth || 1;
            vh = window.innerHeight || 1;
            const iconBox = Math.min(vw, vh) * (vw < 768 ? 0.82 : 0.72);
            const cx = vw * 0.5;
            const cy = vh * 0.5;
            for (let i = 0; i < count; i++) {
                const tx = cx + nx[i] * iconBox;
                const ty = cy + ny[i] * iconBox;
                hx[i] = tx;
                hy[i] = ty;
                if (snap) {
                    px[i] = tx;
                    py[i] = ty;
                    vx[i] = 0;
                    vy[i] = 0;
                    posInterleaved[i * 2] = tx;
                    posInterleaved[i * 2 + 1] = ty;
                }
            }
        }
        layout(true);

        const pointer = {
            x: -9999,
            y: -9999,
            vx: 0,
            vy: 0,
            active: false,
            pressed: false
        };

        function updatePointer(clientX, clientY) {
            if (pointer.active) {
                pointer.vx = Math.max(-40, Math.min(40, clientX - pointer.x));
                pointer.vy = Math.max(-40, Math.min(40, clientY - pointer.y));
            } else {
                pointer.vx = 0;
                pointer.vy = 0;
            }
            pointer.x = clientX;
            pointer.y = clientY;
            pointer.active = true;
        }

        window.addEventListener('pointermove', (e) => {
            updatePointer(e.clientX, e.clientY);
        }, { passive: true });

        window.addEventListener('pointerdown', (e) => {
            updatePointer(e.clientX, e.clientY);
            pointer.pressed = true;
        }, { passive: true });

        window.addEventListener('pointerup', () => {
            pointer.pressed = false;
        }, { passive: true });

        document.addEventListener('pointerleave', () => {
            pointer.active = false;
            pointer.pressed = false;
        }, { passive: true });

        window.addEventListener('touchmove', (e) => {
            if (e.touches && e.touches.length > 0) {
                updatePointer(e.touches[0].clientX, e.touches[0].clientY);
            }
        }, { passive: true });

        window.addEventListener('touchend', () => {
            pointer.active = false;
            pointer.pressed = false;
        }, { passive: true });

        function step(dt, t) {
            const stepScale = Math.min(1.6, dt * 60);

            const interactRadius = (vw < 768 ? 105 : 138) * (pointer.pressed ? 1.25 : 1.0);
            const rSq = interactRadius * interactRadius;
            const springK = 0.072 * stepScale;
            const damp = Math.pow(0.84, stepScale);
            const pActive = pointer.active;
            const mx = pointer.x;
            const my = pointer.y;
            const mvx = pointer.vx;
            const mvy = pointer.vy;

            pointer.vx *= 0.80;
            pointer.vy *= 0.80;

            for (let i = 0; i < count; i++) {
                // Subtle, crisp ambient micro-float (1.1px) so particles feel alive without blurring
                const ph = phase[i];
                const tx = hx[i] + Math.cos(t * 0.9 + ph) * 1.1;
                const ty = hy[i] + Math.sin(t * 1.1 + ph * 1.3) * 1.1;

                let x = px[i];
                let y = py[i];
                let vxi = vx[i];
                let vyi = vy[i];

                // Spring return to exact vector icon coordinate
                vxi += (tx - x) * springK;
                vyi += (ty - y) * springK;

                // Crisp magnetic scatter + swirl on pointer / touch interaction
                if (pActive) {
                    const dx = x - mx;
                    const dy = y - my;
                    const dSq = dx * dx + dy * dy;
                    if (dSq < rSq && dSq > 0.01) {
                        const dist = Math.sqrt(dSq);
                        const falloff = 1.0 - dist / interactRadius;
                        const force = falloff * falloff * (pointer.pressed ? 11.5 : 7.8) * stepScale;
                        const invD = 1.0 / dist;
                        const nxDir = dx * invD;
                        const nyDir = dy * invD;

                        vxi += (nxDir * force) - (nyDir * force * 0.26) + mvx * falloff * 0.18;
                        vyi += (nyDir * force) + (nxDir * force * 0.26) + mvy * falloff * 0.18;
                    }
                }

                vxi *= damp;
                vyi *= damp;
                x += vxi * stepScale;
                y += vyi * stepScale;

                px[i] = x;
                py[i] = y;
                vx[i] = vxi;
                vy[i] = vyi;

                posInterleaved[i * 2] = x;
                posInterleaved[i * 2 + 1] = y;

                const disp = Math.hypot(x - tx, y - ty);
                const spd = Math.hypot(vxi, vyi);
                const targetE = Math.min(1.0, disp / 38.0 + spd / 16.0);
                energy[i] = energy[i] + (targetE - energy[i]) * 0.22;
            }
        }

        return {
            count,
            size,
            kind,
            edge,
            energy,
            posInterleaved,
            layout,
            step,
            getViewport: () => ({ vw, vh })
        };
    }

    function initWebGL(canvas, sim) {
        const gl = canvas.getContext('webgl', {
            alpha: true,
            antialias: false,
            depth: false,
            powerPreference: 'high-performance',
            preserveDrawingBuffer: false
        });
        if (!gl) return false;

        const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
        const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
        if (!vs || !fs) return false;

        const program = gl.createProgram();
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;

        gl.useProgram(program);

        const posBuf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
        gl.bufferData(gl.ARRAY_BUFFER, sim.posInterleaved, gl.DYNAMIC_DRAW);
        const aPos = gl.getAttribLocation(program, 'a_pos');
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

        const energyBuf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, energyBuf);
        gl.bufferData(gl.ARRAY_BUFFER, sim.energy, gl.DYNAMIC_DRAW);
        const aEnergy = gl.getAttribLocation(program, 'a_energy');
        gl.enableVertexAttribArray(aEnergy);
        gl.vertexAttribPointer(aEnergy, 1, gl.FLOAT, false, 0, 0);

        function bindStaticAttrib(data, name) {
            const buf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
            const loc = gl.getAttribLocation(program, name);
            gl.enableVertexAttribArray(loc);
            gl.vertexAttribPointer(loc, 1, gl.FLOAT, false, 0, 0);
        }

        bindStaticAttrib(sim.size, 'a_size');
        bindStaticAttrib(sim.kind, 'a_kind');
        bindStaticAttrib(sim.edge, 'a_edge');

        const uViewport = gl.getUniformLocation(program, 'u_viewport');
        const uDpr = gl.getUniformLocation(program, 'u_dpr');
        const uPlayColor = gl.getUniformLocation(program, 'u_playColor');
        const uNoteColor = gl.getUniformLocation(program, 'u_noteColor');
        const uActiveColor = gl.getUniformLocation(program, 'u_activeColor');
        const uBaseAlpha = gl.getUniformLocation(program, 'u_baseAlpha');

        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

        const prefersReducedMotion = !!(window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches);

        let curDpr = Math.min(window.devicePixelRatio || 1, 2.0);

        function resize(snap) {
            curDpr = Math.min(window.devicePixelRatio || 1, 2.0);
            const w = Math.max(1, Math.floor(window.innerWidth * curDpr));
            const h = Math.max(1, Math.floor(window.innerHeight * curDpr));
            if (canvas.width !== w || canvas.height !== h) {
                canvas.width = w;
                canvas.height = h;
            }
            gl.viewport(0, 0, w, h);
            sim.layout(snap);
        }
        resize(true);

        const initTheme = THEMES[getThemeKey()];
        const curTheme = {
            play: [...initTheme.play],
            note: [...initTheme.note],
            active: [...initTheme.active],
            baseAlpha: initTheme.baseAlpha
        };
        let targetTheme = initTheme;

        function render(dt, t) {
            const ease = Math.min(1, (dt || 0.016) * 7.5);
            for (let c = 0; c < 3; c++) {
                curTheme.play[c] = lerp(curTheme.play[c], targetTheme.play[c], ease);
                curTheme.note[c] = lerp(curTheme.note[c], targetTheme.note[c], ease);
                curTheme.active[c] = lerp(curTheme.active[c], targetTheme.active[c], ease);
            }
            curTheme.baseAlpha = lerp(curTheme.baseAlpha, targetTheme.baseAlpha, ease);

            if (!prefersReducedMotion) {
                sim.step(dt, t);
            }

            gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
            gl.bufferSubData(gl.ARRAY_BUFFER, 0, sim.posInterleaved);

            gl.bindBuffer(gl.ARRAY_BUFFER, energyBuf);
            gl.bufferSubData(gl.ARRAY_BUFFER, 0, sim.energy);

            const { vw, vh } = sim.getViewport();
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);

            gl.uniform2f(uViewport, vw, vh);
            gl.uniform1f(uDpr, curDpr);
            gl.uniform3fv(uPlayColor, curTheme.play);
            gl.uniform3fv(uNoteColor, curTheme.note);
            gl.uniform3fv(uActiveColor, curTheme.active);
            gl.uniform1f(uBaseAlpha, curTheme.baseAlpha);

            gl.drawArrays(gl.POINTS, 0, sim.count);
        }

        const observer = new MutationObserver(() => {
            targetTheme = THEMES[getThemeKey()];
            if (prefersReducedMotion) {
                curTheme.play = [...targetTheme.play];
                curTheme.note = [...targetTheme.note];
                curTheme.active = [...targetTheme.active];
                curTheme.baseAlpha = targetTheme.baseAlpha;
                render(0, 0);
            }
        });
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['data-theme']
        });

        window.addEventListener('resize', () => {
            resize(false);
            if (prefersReducedMotion) render(0, 0);
        }, { passive: true });

        if (prefersReducedMotion) {
            render(0, 0);
            return true;
        }

        let rafId = 0;
        let lastTime = performance.now();
        let elapsed = 0;

        function loop(now) {
            if (document.hidden) {
                rafId = 0;
                return;
            }
            const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
            lastTime = now;
            elapsed += dt;
            render(dt, elapsed);
            rafId = requestAnimationFrame(loop);
        }

        document.addEventListener('visibilitychange', () => {
            if (!document.hidden && !rafId) {
                lastTime = performance.now();
                rafId = requestAnimationFrame(loop);
            }
        });

        rafId = requestAnimationFrame(loop);
        return true;
    }

    function initCanvas2DFallback(canvas, sim) {
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const prefersReducedMotion = !!(window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches);

        let dpr = Math.min(window.devicePixelRatio || 1, 2.0);
        function resize(snap) {
            dpr = Math.min(window.devicePixelRatio || 1, 2.0);
            const w = window.innerWidth || 1;
            const h = window.innerHeight || 1;
            canvas.width = Math.floor(w * dpr);
            canvas.height = Math.floor(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            sim.layout(snap);
        }
        resize(true);
        window.addEventListener('resize', () => {
            resize(false);
            if (prefersReducedMotion) draw(0, 0);
        }, { passive: true });

        function draw(dt, t) {
            if (!prefersReducedMotion) sim.step(dt, t);
            const { vw, vh } = sim.getViewport();
            ctx.clearRect(0, 0, vw, vh);

            const isDark = getThemeKey() === 'dark';
            const playFill = isDark ? 'rgba(224, 159, 130,' : 'rgba(124, 63, 35,';
            const noteFill = isDark ? 'rgba(255, 237, 228,' : 'rgba(35, 25, 21,';
            const baseA = isDark ? 0.62 : 0.48;

            for (let i = 0; i < sim.count; i++) {
                const x = sim.posInterleaved[i * 2];
                const y = sim.posInterleaved[i * 2 + 1];
                const e = sim.energy[i];
                const r = (sim.size[i] + e * 1.1) * 0.5;
                const a = Math.min(0.95, baseA + sim.edge[i] * 0.18 + e * 0.32);
                ctx.fillStyle = (sim.kind[i] > 0.5 ? noteFill : playFill) + a.toFixed(2) + ')';
                ctx.beginPath();
                ctx.arc(x, y, r, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        if (prefersReducedMotion) {
            draw(0, 0);
            return;
        }

        let lastTime = performance.now();
        let elapsed = 0;
        function loop(now) {
            if (!document.hidden) {
                const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
                lastTime = now;
                elapsed += dt;
                draw(dt, elapsed);
            }
            requestAnimationFrame(loop);
        }
        requestAnimationFrame(loop);
    }

    function boot() {
        const canvas = document.getElementById('contourTideCanvas');
        if (!canvas) return;
        const isMobile = window.innerWidth < 768;
        const particles = sampleVectorParticles(isMobile);
        if (!particles || !particles.length) return;
        const sim = createSimulation(particles);
        if (!initWebGL(canvas, sim)) {
            initCanvas2DFallback(canvas, sim);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
