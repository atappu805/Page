/* ==========================================================
   PixelMusic — 3D Floating Particle Globe Icon Background
   Sculpts a slow, minimal 3D particle globe floating in space
   with the exact Android monochrome vector icon
   (ic_launcher_monochrome.xml) embossed on its curved surface.
   Zero dependencies, WebGL + 2D fallback, native DPR sharpness,
   gentle 3D tilt/spin interaction, adaptive Light/Dark tokens.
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
            globe: [0.640, 0.515, 0.450],    // soft warm taupe globe shell
            play: [0.486, 0.247, 0.137],     // #7c3f23 (--dp-color-primary)
            note: [0.137, 0.098, 0.082],     // #231915 (--dp-color-ink)
            accent: [0.706, 0.416, 0.286],   // #b46a49 (--dp-color-art-accent)
            baseAlpha: 0.58
        },
        dark: {
            globe: [0.560, 0.380, 0.300],    // subtle warm cocoa globe shell
            play: [0.878, 0.624, 0.510],     // #e09f82 (--dp-color-art-accent dark)
            note: [1.000, 0.929, 0.894],     // #ffede4 (--dp-color-on-primary dark)
            accent: [0.953, 0.718, 0.608],   // #f3b79b (--dp-color-highlight dark)
            baseAlpha: 0.72
        }
    };

    function getThemeKey() {
        return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    }

    function lerp(a, b, t) {
        return a + (b - a) * t;
    }

    // Build 3D particle cloud:
    // kind 0 = globe shell + distant space dust
    // kind 1 = embossed play-triangle contour ribbon (front & back hemispheres)
    // kind 2 = embossed musical note (front & back hemispheres)
    function build3DGlobeParticles(isMobile) {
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

        let seed = 8051;
        function rand() {
            seed = (seed * 16807) % 2147483647;
            return (seed - 1) / 2147483646;
        }

        const particles = [];

        // 1. Minimal Fibonacci sphere forming the 3D globe structure
        const globeCount = isMobile ? 560 : 920;
        const goldenAngle = Math.PI * (3 - Math.sqrt(5));
        for (let i = 0; i < globeCount; i++) {
            const y = 1 - (i / (globeCount - 1)) * 2;
            const rad = Math.sqrt(Math.max(0, 1 - y * y));
            const theta = goldenAngle * i;
            const r = 0.985;
            particles.push({
                bx: Math.cos(theta) * rad * r,
                by: y * r,
                bz: Math.sin(theta) * rad * r,
                kind: 0,
                weight: 0.38,
                size: (isMobile ? 1.1 : 1.2) + rand() * 0.35,
                phase: rand() * Math.PI * 2
            });
        }

        // 2. Subtle floating space dust particles orbiting far around the globe
        const dustCount = isMobile ? 36 : 64;
        for (let i = 0; i < dustCount; i++) {
            const u = rand() * 2 - 1;
            const theta = rand() * Math.PI * 2;
            const rad = Math.sqrt(Math.max(0, 1 - u * u));
            const dist = 1.45 + rand() * 1.15;
            particles.push({
                bx: Math.cos(theta) * rad * dist,
                by: u * dist * 0.85,
                bz: Math.sin(theta) * rad * dist,
                kind: 0,
                weight: 0.28,
                size: 0.95 + rand() * 0.55,
                phase: rand() * Math.PI * 2
            });
        }

        // Helper to project a normalized 2D icon sample onto front (+1) and back (-1) of the 3D globe
        const wrapSpan = 1.56;
        function addIconSample(nx, ny, isNote, isEdge) {
            const lon = nx * wrapSpan;
            const lat = -ny * wrapSpan;
            const cosLat = Math.cos(lat);
            const sinLat = Math.sin(lat);
            const sinLon = Math.sin(lon);
            const cosLon = Math.cos(lon);

            // Subtle 3D relief: musical note floats slightly higher off the sphere than the play ribbon
            const r = isNote ? 1.06 : 1.022;
            const baseSize = isEdge
                ? ((isMobile ? 1.65 : 1.85) + rand() * 0.35)
                : ((isMobile ? 1.35 : 1.50) + rand() * 0.45);
            const weight = isEdge ? 1.0 : 0.84;
            const kind = isNote ? 2 : 1;

            // Front hemisphere (+z)
            particles.push({
                bx: r * cosLat * sinLon,
                by: r * sinLat,
                bz: r * cosLat * cosLon,
                kind,
                weight,
                size: baseSize,
                phase: rand() * Math.PI * 2
            });

            // Opposite hemisphere (-z, upright & unmirrored when rotated 180 deg around Y)
            particles.push({
                bx: -r * cosLat * sinLon,
                by: r * sinLat,
                bz: -r * cosLat * cosLon,
                kind,
                weight,
                size: baseSize,
                phase: rand() * Math.PI * 2
            });
        }

        // 3. Sample exact vector interior particles
        const step = isMobile ? 9 : 7;
        const jitter = step * 0.32;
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
                addIconSample(px / MASK_SIZE - 0.5, py / MASK_SIZE - 0.5, isNote, false);
            }
        }

        // 4. Sample razor-sharp contour rim particles tracing exact vector edges
        const edgeStride = isMobile ? 7 : 5;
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
                        addIconSample(x / MASK_SIZE - 0.5, y / MASK_SIZE - 0.5, isNote, true);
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
        attribute float a_alpha;
        attribute float a_kind;
        attribute float a_energy;

        uniform vec2 u_viewport;
        uniform float u_dpr;

        varying float v_alpha;
        varying float v_kind;
        varying float v_energy;

        void main() {
            vec2 ndc = vec2(
                (a_pos.x / u_viewport.x) * 2.0 - 1.0,
                1.0 - (a_pos.y / u_viewport.y) * 2.0
            );
            gl_Position = vec4(ndc, 0.0, 1.0);
            gl_PointSize = max(1.0, (a_size + a_energy * 0.35) * u_dpr);

            v_alpha = a_alpha;
            v_kind = a_kind;
            v_energy = a_energy;
        }
    `;

    const FRAGMENT_SHADER_SRC = `
        precision highp float;

        uniform vec3 u_globeColor;
        uniform vec3 u_playColor;
        uniform vec3 u_noteColor;
        uniform vec3 u_accentColor;
        uniform float u_baseAlpha;

        varying float v_alpha;
        varying float v_kind;
        varying float v_energy;

        void main() {
            vec2 cxy = gl_PointCoord * 2.0 - 1.0;
            float dist = length(cxy);
            if (dist > 1.0) discard;

            float disc = 1.0 - smoothstep(0.68, 1.0, dist);

            vec3 col = u_globeColor;
            if (v_kind > 1.5) {
                col = u_noteColor;
            } else if (v_kind > 0.5) {
                col = u_playColor;
            }
            col = mix(col, u_accentColor, clamp(v_energy * 0.45, 0.0, 1.0));

            float alpha = clamp(v_alpha * u_baseAlpha, 0.0, 0.90) * disc;
            if (alpha < 0.01) discard;

            gl_FragColor = vec4(col, alpha);
        }
    `;

    function compileShader(gl, type, src) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            console.warn('PixelMusic 3D globe shader error:', gl.getShaderInfoLog(shader));
            gl.deleteShader(shader);
            return null;
        }
        return shader;
    }

    function createGlobeSimulation(particles) {
        const count = particles.length;
        const bx = new Float32Array(count);
        const by = new Float32Array(count);
        const bz = new Float32Array(count);
        const baseSize = new Float32Array(count);
        const weight = new Float32Array(count);
        const kind = new Float32Array(count);
        const phase = new Float32Array(count);

        const ox = new Float32Array(count);
        const oy = new Float32Array(count);
        const ovx = new Float32Array(count);
        const ovy = new Float32Array(count);

        const posOut = new Float32Array(count * 2);
        const sizeOut = new Float32Array(count);
        const alphaOut = new Float32Array(count);
        const energyOut = new Float32Array(count);

        for (let i = 0; i < count; i++) {
            const p = particles[i];
            bx[i] = p.bx;
            by[i] = p.by;
            bz[i] = p.bz;
            baseSize[i] = p.size;
            weight[i] = p.weight;
            kind[i] = p.kind;
            phase[i] = p.phase;
        }

        let vw = window.innerWidth || 1;
        let vh = window.innerHeight || 1;

        function setViewport(w, h) {
            vw = w || 1;
            vh = h || 1;
        }

        let yaw = -0.18;
        let pitch = 0.10;
        let yawVel = 0;
        let pitchVel = 0;
        const baseSpinSpeed = 0.14; // calm ~45s full rotation

        const pointer = {
            x: -9999,
            y: -9999,
            nx: 0,
            ny: 0,
            active: false,
            dragging: false,
            lastX: 0,
            lastY: 0
        };

        window.addEventListener('pointermove', (e) => {
            pointer.x = e.clientX;
            pointer.y = e.clientY;
            pointer.nx = (e.clientX / Math.max(1, vw)) * 2 - 1;
            pointer.ny = (e.clientY / Math.max(1, vh)) * 2 - 1;
            pointer.active = true;

            if (pointer.dragging) {
                const dx = e.clientX - pointer.lastX;
                const dy = e.clientY - pointer.lastY;
                yawVel = Math.max(-0.08, Math.min(0.08, dx * 0.0045));
                pitchVel = Math.max(-0.05, Math.min(0.05, dy * 0.0035));
                yaw += yawVel;
                pitch = Math.max(-0.65, Math.min(0.65, pitch + pitchVel));
                pointer.lastX = e.clientX;
                pointer.lastY = e.clientY;
            }
        }, { passive: true });

        window.addEventListener('pointerdown', (e) => {
            const tag = e.target && e.target.tagName;
            if (tag === 'A' || tag === 'BUTTON' || tag === 'INPUT' || tag === 'SUMMARY') return;
            pointer.dragging = true;
            pointer.lastX = e.clientX;
            pointer.lastY = e.clientY;
        }, { passive: true });

        window.addEventListener('pointerup', () => {
            pointer.dragging = false;
        }, { passive: true });

        document.addEventListener('pointerleave', () => {
            pointer.active = false;
            pointer.dragging = false;
        }, { passive: true });

        let smoothTiltX = 0;
        let smoothTiltY = 0;

        function step(dt, t, staticFrame) {
            const stepScale = Math.min(1.6, (dt || 0.016) * 60);

            if (!staticFrame) {
                if (!pointer.dragging) {
                    yaw += baseSpinSpeed * dt + yawVel;
                    yawVel *= Math.pow(0.92, stepScale);
                    pitchVel *= Math.pow(0.90, stepScale);
                    pitch = lerp(pitch, 0.10, Math.min(1, dt * 0.8));
                }

                const targetTiltX = pointer.active ? pointer.nx * 0.24 : 0;
                const targetTiltY = pointer.active ? pointer.ny * 0.18 : 0;
                smoothTiltX = lerp(smoothTiltX, targetTiltX, Math.min(1, dt * 2.8));
                smoothTiltY = lerp(smoothTiltY, targetTiltY, Math.min(1, dt * 2.8));
            }

            const totalYaw = yaw + smoothTiltX;
            const totalPitch = pitch + smoothTiltY;
            const roll = -0.08;

            const cy = Math.cos(totalYaw), sy = Math.sin(totalYaw);
            const cx = Math.cos(totalPitch), sx = Math.sin(totalPitch);
            const cz = Math.cos(roll), sz = Math.sin(roll);

            // Zero-gravity calm floating bob in space
            const floatY = staticFrame ? 0 : Math.sin(t * 0.65) * 0.032;

            const minDim = Math.min(vw, vh);
            const globeRadiusPx = minDim * (vw < 768 ? 0.40 : 0.35);
            const centerX = vw * 0.5;
            const centerY = vh * 0.5;
            const camDist = 3.35;
            const fovScale = globeRadiusPx * 2.35;

            const interactRadius = vw < 768 ? 72 : 94;
            const rSq = interactRadius * interactRadius;
            const springK = 0.024 * stepScale;
            const damp = Math.pow(0.90, stepScale);
            const pActive = pointer.active && !staticFrame;
            const mx = pointer.x;
            const my = pointer.y;

            for (let i = 0; i < count; i++) {
                const x0 = bx[i];
                const y0 = by[i];
                const z0 = bz[i];

                const x1 = x0 * cy + z0 * sy;
                const z1 = -x0 * sy + z0 * cy;

                const y2 = y0 * cx - z1 * sx;
                const z2 = y0 * sx + z1 * cx;

                const rx = x1 * cz - y2 * sz;
                const ry = x1 * sz + y2 * cz + floatY;
                const rz = z2;

                const invZ = 1.0 / Math.max(0.8, camDist - rz);
                const projX = centerX + rx * fovScale * invZ;
                const projY = centerY - ry * fovScale * invZ;

                const depthNorm = Math.max(0, Math.min(1, (rz + 1.1) / 2.2));
                const frontBias = depthNorm * depthNorm;

                let oxi = ox[i];
                let oyi = oy[i];
                let ovxi = ovx[i];
                let ovyi = ovy[i];

                if (!staticFrame) {
                    ovxi += -oxi * springK;
                    ovyi += -oyi * springK;

                    if (pActive && rz > 0.05) {
                        const dx = (projX + oxi) - mx;
                        const dy = (projY + oyi) - my;
                        const dSq = dx * dx + dy * dy;
                        if (dSq < rSq && dSq > 0.01) {
                            const dist = Math.sqrt(dSq);
                            const falloff = 1.0 - dist / interactRadius;
                            const force = falloff * falloff * 1.15 * depthNorm * stepScale;
                            const invD = 1.0 / dist;
                            ovxi += dx * invD * force;
                            ovyi += dy * invD * force;
                        }
                    }

                    ovxi *= damp;
                    ovyi *= damp;
                    oxi += ovxi * stepScale;
                    oyi += ovyi * stepScale;

                    ox[i] = oxi;
                    oy[i] = oyi;
                    ovx[i] = ovxi;
                    ovy[i] = ovyi;
                }

                posOut[i * 2] = projX + oxi;
                posOut[i * 2 + 1] = projY + oyi;

                const perspScale = camDist * invZ;
                sizeOut[i] = baseSize[i] * perspScale * (0.65 + 0.45 * depthNorm);

                const k = kind[i];
                let a;
                if (k === 0) {
                    a = weight[i] * (0.14 + 0.72 * frontBias);
                } else {
                    a = weight[i] * (0.06 + 0.94 * Math.pow(depthNorm, 2.2));
                }

                const disp = Math.hypot(oxi, oyi);
                const e = Math.min(1.0, disp / 22.0);
                energyOut[i] = e;
                alphaOut[i] = Math.min(1.0, a + e * 0.15);
            }
        }

        return {
            count,
            kind,
            posOut,
            sizeOut,
            alphaOut,
            energyOut,
            setViewport,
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

        function createDynAttrib(data, name, comps) {
            const buf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
            const loc = gl.getAttribLocation(program, name);
            gl.enableVertexAttribArray(loc);
            gl.vertexAttribPointer(loc, comps, gl.FLOAT, false, 0, 0);
            return buf;
        }

        const posBuf = createDynAttrib(sim.posOut, 'a_pos', 2);
        const sizeBuf = createDynAttrib(sim.sizeOut, 'a_size', 1);
        const alphaBuf = createDynAttrib(sim.alphaOut, 'a_alpha', 1);
        const energyBuf = createDynAttrib(sim.energyOut, 'a_energy', 1);

        const kindBuf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, kindBuf);
        gl.bufferData(gl.ARRAY_BUFFER, sim.kind, gl.STATIC_DRAW);
        const aKind = gl.getAttribLocation(program, 'a_kind');
        gl.enableVertexAttribArray(aKind);
        gl.vertexAttribPointer(aKind, 1, gl.FLOAT, false, 0, 0);

        const uViewport = gl.getUniformLocation(program, 'u_viewport');
        const uDpr = gl.getUniformLocation(program, 'u_dpr');
        const uGlobeColor = gl.getUniformLocation(program, 'u_globeColor');
        const uPlayColor = gl.getUniformLocation(program, 'u_playColor');
        const uNoteColor = gl.getUniformLocation(program, 'u_noteColor');
        const uAccentColor = gl.getUniformLocation(program, 'u_accentColor');
        const uBaseAlpha = gl.getUniformLocation(program, 'u_baseAlpha');

        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

        const prefersReducedMotion = !!(window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches);

        let curDpr = Math.min(window.devicePixelRatio || 1, 2.0);

        function resize() {
            curDpr = Math.min(window.devicePixelRatio || 1, 2.0);
            const vw = window.innerWidth || 1;
            const vh = window.innerHeight || 1;
            const w = Math.max(1, Math.floor(vw * curDpr));
            const h = Math.max(1, Math.floor(vh * curDpr));
            if (canvas.width !== w || canvas.height !== h) {
                canvas.width = w;
                canvas.height = h;
            }
            gl.viewport(0, 0, w, h);
            sim.setViewport(vw, vh);
        }
        resize();

        const initTheme = THEMES[getThemeKey()];
        const curTheme = {
            globe: [...initTheme.globe],
            play: [...initTheme.play],
            note: [...initTheme.note],
            accent: [...initTheme.accent],
            baseAlpha: initTheme.baseAlpha
        };
        let targetTheme = initTheme;

        function render(dt, t) {
            const ease = Math.min(1, (dt || 0.016) * 7.0);
            for (let c = 0; c < 3; c++) {
                curTheme.globe[c] = lerp(curTheme.globe[c], targetTheme.globe[c], ease);
                curTheme.play[c] = lerp(curTheme.play[c], targetTheme.play[c], ease);
                curTheme.note[c] = lerp(curTheme.note[c], targetTheme.note[c], ease);
                curTheme.accent[c] = lerp(curTheme.accent[c], targetTheme.accent[c], ease);
            }
            curTheme.baseAlpha = lerp(curTheme.baseAlpha, targetTheme.baseAlpha, ease);

            sim.step(dt, t, prefersReducedMotion);

            gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
            gl.bufferSubData(gl.ARRAY_BUFFER, 0, sim.posOut);

            gl.bindBuffer(gl.ARRAY_BUFFER, sizeBuf);
            gl.bufferSubData(gl.ARRAY_BUFFER, 0, sim.sizeOut);

            gl.bindBuffer(gl.ARRAY_BUFFER, alphaBuf);
            gl.bufferSubData(gl.ARRAY_BUFFER, 0, sim.alphaOut);

            gl.bindBuffer(gl.ARRAY_BUFFER, energyBuf);
            gl.bufferSubData(gl.ARRAY_BUFFER, 0, sim.energyOut);

            const { vw, vh } = sim.getViewport();
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);

            gl.uniform2f(uViewport, vw, vh);
            gl.uniform1f(uDpr, curDpr);
            gl.uniform3fv(uGlobeColor, curTheme.globe);
            gl.uniform3fv(uPlayColor, curTheme.play);
            gl.uniform3fv(uNoteColor, curTheme.note);
            gl.uniform3fv(uAccentColor, curTheme.accent);
            gl.uniform1f(uBaseAlpha, curTheme.baseAlpha);

            gl.drawArrays(gl.POINTS, 0, sim.count);
        }

        const observer = new MutationObserver(() => {
            targetTheme = THEMES[getThemeKey()];
            if (prefersReducedMotion) {
                curTheme.globe = [...targetTheme.globe];
                curTheme.play = [...targetTheme.play];
                curTheme.note = [...targetTheme.note];
                curTheme.accent = [...targetTheme.accent];
                curTheme.baseAlpha = targetTheme.baseAlpha;
                render(0, 0);
            }
        });
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['data-theme']
        });

        window.addEventListener('resize', () => {
            resize();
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
        function resize() {
            dpr = Math.min(window.devicePixelRatio || 1, 2.0);
            const vw = window.innerWidth || 1;
            const vh = window.innerHeight || 1;
            canvas.width = Math.floor(vw * dpr);
            canvas.height = Math.floor(vh * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            sim.setViewport(vw, vh);
        }
        resize();
        window.addEventListener('resize', () => {
            resize();
            if (prefersReducedMotion) draw(0, 0);
        }, { passive: true });

        function draw(dt, t) {
            sim.step(dt, t, prefersReducedMotion);
            const { vw, vh } = sim.getViewport();
            ctx.clearRect(0, 0, vw, vh);

            const isDark = getThemeKey() === 'dark';
            const globeFill = isDark ? 'rgba(143, 97, 76,' : 'rgba(163, 131, 115,';
            const playFill = isDark ? 'rgba(224, 159, 130,' : 'rgba(124, 63, 35,';
            const noteFill = isDark ? 'rgba(255, 237, 228,' : 'rgba(35, 25, 21,';
            const baseA = isDark ? 0.72 : 0.58;

            for (let i = 0; i < sim.count; i++) {
                const a = Math.min(0.90, sim.alphaOut[i] * baseA);
                if (a < 0.02) continue;
                const x = sim.posOut[i * 2];
                const y = sim.posOut[i * 2 + 1];
                const r = sim.sizeOut[i] * 0.5;
                const k = sim.kind[i];
                ctx.fillStyle = (k === 2 ? noteFill : (k === 1 ? playFill : globeFill)) + a.toFixed(2) + ')';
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
        const particles = build3DGlobeParticles(isMobile);
        if (!particles || !particles.length) return;
        const sim = createGlobeSimulation(particles);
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
