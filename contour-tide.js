/* ==========================================================
   PixelMusic — Contour Tide Particle Icon Background
   Uses the exact Android monochrome vector paths from
   PixelMusicApp/PixelMusic (ic_launcher_monochrome.xml)
   to sculpt the app icon out of calm, gently breathing
   Contour Tide particles.
   Zero dependencies, adaptive Light/Dark Material 3 tokens,
   prefers-reduced-motion support, and 2D Canvas fallback.
   ========================================================== */
(function () {
    'use strict';

    const TEX_SIZE = 256;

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
            bg: [0.980, 0.961, 0.937],       // #faf5ef (--dp-color-ground)
            ambient: [0.710, 0.595, 0.530],  // subtle warm taupe contour dots
            play: [0.486, 0.247, 0.137],     // #7c3f23 (--dp-color-primary)
            note: [0.365, 0.247, 0.192],     // #5d3f31 (--dp-color-field)
            accent: [0.706, 0.416, 0.286],   // #b46a49 (--dp-color-art-accent)
            isDark: 0.0
        },
        dark: {
            bg: [0.098, 0.075, 0.067],       // #191311 (--dp-color-ground dark)
            ambient: [0.470, 0.310, 0.240],  // subtle warm cocoa contour dots
            play: [0.878, 0.624, 0.510],     // #e09f82 (--dp-color-art-accent dark)
            note: [0.953, 0.718, 0.608],     // #f3b79b (--dp-color-highlight dark)
            accent: [1.000, 0.929, 0.894],   // #ffede4 soft crest highlight
            isDark: 1.0
        }
    };

    function getCurrentThemeKey() {
        return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    }

    function lerp(a, b, t) {
        return a + (b - a) * t;
    }

    function clamp01(v) {
        return v < 0 ? 0 : (v > 1 ? 1 : v);
    }

    function boxBlur(src, size, passes) {
        let cur = new Float32Array(src);
        let dst = new Float32Array(size * size);
        for (let p = 0; p < passes; p++) {
            for (let y = 0; y < size; y++) {
                const ym = y > 0 ? y - 1 : 0;
                const yp = y < size - 1 ? y + 1 : size - 1;
                for (let x = 0; x < size; x++) {
                    const xm = x > 0 ? x - 1 : 0;
                    const xp = x < size - 1 ? x + 1 : size - 1;
                    dst[y * size + x] = (
                        cur[ym * size + xm] + cur[ym * size + x] + cur[ym * size + xp] +
                        cur[y * size + xm] + cur[y * size + x] + cur[y * size + xp] +
                        cur[yp * size + xm] + cur[yp * size + x] + cur[yp * size + xp]
                    ) / 9.0;
                }
            }
            const tmp = cur;
            cur = dst;
            dst = tmp;
        }
        return cur;
    }

    // Rasterize the exact Android vector XML paths into an RGBA mask texture:
    // R = outer play-triangle contour ribbon, G = musical note, B = soft halo, A = crisp edge
    function buildVectorIconRGBA(size) {
        const off = document.createElement('canvas');
        off.width = size;
        off.height = size;
        const ctx = off.getContext('2d', { willReadFrequently: true });
        if (!ctx || typeof Path2D === 'undefined') return null;

        // Center the 600x600 vector cleanly with balanced padding (bbox X: 90..548, Y: 51..538)
        const scale = (size * 0.86) / 600;
        const offsetX = (size - 600 * scale) * 0.5 - 16 * scale;
        const offsetY = (size - 600 * scale) * 0.5 + 4 * scale;

        function rasterizePath(d) {
            ctx.clearRect(0, 0, size, size);
            ctx.save();
            ctx.translate(offsetX, offsetY);
            ctx.scale(scale, scale);
            ctx.fillStyle = '#ffffff';
            ctx.fill(new Path2D(d), 'evenodd');
            ctx.restore();

            const data = ctx.getImageData(0, 0, size, size).data;
            const out = new Float32Array(size * size);
            for (let i = 0; i < size * size; i++) {
                out[i] = data[i * 4 + 3] / 255;
            }
            return out;
        }

        const playMask = rasterizePath(ICON_PLAY_PATH);
        const noteMask = rasterizePath(ICON_NOTE_PATH);

        const union = new Float32Array(size * size);
        for (let i = 0; i < size * size; i++) {
            union[i] = Math.max(playMask[i], noteMask[i]);
        }

        const halo = boxBlur(union, size, 5);
        const rgba = new Uint8Array(size * size * 4);

        for (let y = 0; y < size; y++) {
            for (let x = 0; x < size; x++) {
                const i = y * size + x;
                const p = playMask[i];
                const n = noteMask[i];
                const h = halo[i];

                let edge = 0;
                if (x > 0 && x < size - 1 && y > 0 && y < size - 1) {
                    const gx = union[i + 1] - union[i - 1];
                    const gy = union[i + size] - union[i - size];
                    edge = clamp01(Math.sqrt(gx * gx + gy * gy) * 1.4);
                }

                const idx = i * 4;
                rgba[idx] = Math.round(clamp01(p) * 255);
                rgba[idx + 1] = Math.round(clamp01(n) * 255);
                rgba[idx + 2] = Math.round(clamp01(h) * 255);
                rgba[idx + 3] = Math.round(edge * 255);
            }
        }
        return rgba;
    }

    const VERTEX_SHADER_SRC = `
        precision highp float;

        attribute vec2 a_grid;
        attribute vec2 a_jitter;

        uniform float u_time;
        uniform vec2 u_resolution;
        uniform float u_dpr;
        uniform float u_scroll;
        uniform vec2 u_pointer;
        uniform float u_pointerActive;
        uniform sampler2D u_iconTex;

        varying float v_play;
        varying float v_note;
        varying float v_halo;
        varying float v_edge;
        varying float v_shimmer;
        varying float v_edgeFade;

        void main() {
            float aspect = u_resolution.x / max(1.0, u_resolution.y);
            float t = u_time * 0.42;

            vec2 pos = a_grid + a_jitter;

            // Calm, subtle contour-tide drift (no choppy waves or tap ripples)
            float scrollPhase = u_scroll * 0.00055;
            float drift =
                sin(pos.y * 5.2 - t * 0.95 + pos.x * 1.8 - scrollPhase) * 0.009 +
                cos(pos.x * 4.1 + t * 0.65 - pos.y * 2.2) * 0.006;

            // Aspect-corrected 1:1 UV spanning ~65% of the smaller viewport dimension
            float minSpan = min(aspect, 1.0) * 2.0;
            float iconSize = minSpan * 0.76;
            vec2 iconPos = vec2(pos.x * aspect, pos.y);
            vec2 iconUV = vec2(
                iconPos.x / iconSize + 0.5,
                0.5 - iconPos.y / iconSize
            );

            float inBounds = step(0.0, iconUV.x) * step(iconUV.x, 1.0) *
                             step(0.0, iconUV.y) * step(iconUV.y, 1.0);
            vec4 iconSample = texture2D(u_iconTex, clamp(iconUV, 0.0, 1.0)) * inBounds;

            float playMask = iconSample.r;
            float noteMask = iconSample.g;
            float haloMask = iconSample.b;
            float edgeMask = iconSample.a;
            float iconUnion = max(playMask, noteMask);

            // Soft contour shimmer moving slowly across the icon
            float shimmer = sin(pos.x * 3.8 - pos.y * 3.2 - t * 1.15) * 0.5 + 0.5;

            // Subtle parallax drift toward pointer
            vec2 parallax = u_pointer * (0.014 + iconUnion * 0.012) * u_pointerActive;
            float liftY = iconUnion * 0.012 + drift * (1.0 - iconUnion * 0.55);

            vec2 finalNDC = vec2(
                pos.x - parallax.x + drift * 0.35,
                pos.y + liftY + parallax.y * 0.65
            );

            gl_Position = vec4(finalNDC, 0.0, 1.0);

            float fadeX = smoothstep(1.0, 0.78, abs(a_grid.x));
            float fadeY = smoothstep(1.0, 0.78, abs(a_grid.y));
            v_edgeFade = fadeX * fadeY;

            v_play = playMask;
            v_note = noteMask;
            v_halo = haloMask;
            v_edge = edgeMask;
            v_shimmer = shimmer;

            float baseSize = 1.45;
            float iconBoost = iconUnion * 1.35 + edgeMask * 0.35 + shimmer * iconUnion * 0.30;
            gl_PointSize = clamp((baseSize + iconBoost) * u_dpr, 1.1, 4.8);
        }
    `;

    const FRAGMENT_SHADER_SRC = `
        precision highp float;

        uniform vec3 u_ambientColor;
        uniform vec3 u_playColor;
        uniform vec3 u_noteColor;
        uniform vec3 u_accentColor;
        uniform float u_isDark;

        varying float v_play;
        varying float v_note;
        varying float v_halo;
        varying float v_edge;
        varying float v_shimmer;
        varying float v_edgeFade;

        void main() {
            vec2 cxy = gl_PointCoord * 2.0 - 1.0;
            float r2 = dot(cxy, cxy);
            if (r2 > 1.0) discard;

            float core = smoothstep(1.0, 0.16, r2);
            float haloGlow = exp(-r2 * 2.8) * 0.30;
            float shape = clamp(core * 0.88 + haloGlow, 0.0, 1.0);

            float iconUnion = max(v_play, v_note);

            vec3 col = u_ambientColor;
            vec3 playTint = mix(u_playColor, u_accentColor, v_shimmer * 0.28 + v_edge * 0.18);
            vec3 noteTint = mix(u_noteColor, u_accentColor, v_shimmer * 0.34 + v_edge * 0.22);

            col = mix(col, playTint, v_play);
            col = mix(col, noteTint, v_note);

            float ambientAlpha = mix(0.11, 0.13, u_isDark) + v_halo * 0.06;
            float iconAlpha = iconUnion * mix(0.46, 0.56, u_isDark) + v_edge * 0.10;

            float alpha = (ambientAlpha + iconAlpha) * shape * v_edgeFade;
            alpha = clamp(alpha, 0.0, 0.78);
            if (alpha < 0.01) discard;

            gl_FragColor = vec4(col, alpha);
        }
    `;

    function compileShader(gl, type, src) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            console.warn('ContourTide shader error:', gl.getShaderInfoLog(shader));
            gl.deleteShader(shader);
            return null;
        }
        return shader;
    }

    function initWebGL(canvas, iconRGBA) {
        const prefersReducedMotion = !!(window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches);

        const gl = canvas.getContext('webgl', {
            alpha: true,
            antialias: false,
            depth: false,
            powerPreference: 'high-performance',
            preserveDrawingBuffer: false
        });
        if (!gl) return false;
        if (gl.getParameter(gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS) < 1) return false;

        const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
        const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
        if (!vs || !fs) return false;

        const program = gl.createProgram();
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            console.warn('ContourTide program link error:', gl.getProgramInfoLog(program));
            return false;
        }

        gl.useProgram(program);

        const isMobile = window.innerWidth < 768;
        const cols = isMobile ? 145 : 230;
        const rows = isMobile ? 120 : 155;
        const count = cols * rows;

        const gridData = new Float32Array(count * 2);
        const jitterData = new Float32Array(count * 2);
        let ptr = 0;
        let seed = 2026;
        function rand() {
            seed = (seed * 16807) % 2147483647;
            return (seed - 1) / 2147483646;
        }

        const stepX = 2.0 / cols;
        const stepY = 2.0 / rows;
        for (let r = 0; r < rows; r++) {
            const gy = -1.0 + (r + 0.5) * stepY;
            for (let c = 0; c < cols; c++) {
                const gx = -1.0 + (c + 0.5) * stepX;
                gridData[ptr] = gx;
                gridData[ptr + 1] = gy;
                jitterData[ptr] = (rand() - 0.5) * stepX * 0.72;
                jitterData[ptr + 1] = (rand() - 0.5) * stepY * 0.72;
                ptr += 2;
            }
        }

        const gridBuf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, gridBuf);
        gl.bufferData(gl.ARRAY_BUFFER, gridData, gl.STATIC_DRAW);
        const aGrid = gl.getAttribLocation(program, 'a_grid');
        gl.enableVertexAttribArray(aGrid);
        gl.vertexAttribPointer(aGrid, 2, gl.FLOAT, false, 0, 0);

        const jitterBuf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, jitterBuf);
        gl.bufferData(gl.ARRAY_BUFFER, jitterData, gl.STATIC_DRAW);
        const aJitter = gl.getAttribLocation(program, 'a_jitter');
        gl.enableVertexAttribArray(aJitter);
        gl.vertexAttribPointer(aJitter, 2, gl.FLOAT, false, 0, 0);

        const iconTex = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, iconTex);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, TEX_SIZE, TEX_SIZE, 0, gl.RGBA, gl.UNSIGNED_BYTE, iconRGBA);

        const uniforms = {
            time: gl.getUniformLocation(program, 'u_time'),
            resolution: gl.getUniformLocation(program, 'u_resolution'),
            dpr: gl.getUniformLocation(program, 'u_dpr'),
            scroll: gl.getUniformLocation(program, 'u_scroll'),
            pointer: gl.getUniformLocation(program, 'u_pointer'),
            pointerActive: gl.getUniformLocation(program, 'u_pointerActive'),
            iconTex: gl.getUniformLocation(program, 'u_iconTex'),
            ambientColor: gl.getUniformLocation(program, 'u_ambientColor'),
            playColor: gl.getUniformLocation(program, 'u_playColor'),
            noteColor: gl.getUniformLocation(program, 'u_noteColor'),
            accentColor: gl.getUniformLocation(program, 'u_accentColor'),
            isDark: gl.getUniformLocation(program, 'u_isDark')
        };

        gl.uniform1i(uniforms.iconTex, 0);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

        let curDpr = Math.min(window.devicePixelRatio || 1, 1.5);
        let width = 1;
        let height = 1;

        function resize() {
            curDpr = Math.min(window.devicePixelRatio || 1, 1.5);
            width = Math.max(1, Math.floor(window.innerWidth * curDpr));
            height = Math.max(1, Math.floor(window.innerHeight * curDpr));
            if (canvas.width !== width || canvas.height !== height) {
                canvas.width = width;
                canvas.height = height;
            }
            gl.viewport(0, 0, width, height);
        }
        resize();

        const initialPalette = THEMES[getCurrentThemeKey()];
        const currentPalette = {
            ambient: [...initialPalette.ambient],
            play: [...initialPalette.play],
            note: [...initialPalette.note],
            accent: [...initialPalette.accent],
            isDark: initialPalette.isDark
        };
        let targetPalette = initialPalette;

        let targetPtrX = 0, targetPtrY = 0;
        let smoothPtrX = 0, smoothPtrY = 0;
        let targetPtrActive = 0, smoothPtrActive = 0;
        let smoothScroll = window.scrollY || 0;
        let elapsedSec = 0;

        function lerpColor(cur, dst, t) {
            cur[0] = lerp(cur[0], dst[0], t);
            cur[1] = lerp(cur[1], dst[1], t);
            cur[2] = lerp(cur[2], dst[2], t);
        }

        function renderFrame(dt) {
            elapsedSec += dt;

            const themeEase = Math.min(1, dt * 6.5);
            lerpColor(currentPalette.ambient, targetPalette.ambient, themeEase);
            lerpColor(currentPalette.play, targetPalette.play, themeEase);
            lerpColor(currentPalette.note, targetPalette.note, themeEase);
            lerpColor(currentPalette.accent, targetPalette.accent, themeEase);
            currentPalette.isDark = lerp(currentPalette.isDark, targetPalette.isDark, themeEase);

            const ptrEase = Math.min(1, dt * 4.0 || 0.10);
            smoothPtrX = lerp(smoothPtrX, targetPtrX, ptrEase);
            smoothPtrY = lerp(smoothPtrY, targetPtrY, ptrEase);
            smoothPtrActive = lerp(smoothPtrActive, targetPtrActive, ptrEase);
            smoothScroll = lerp(smoothScroll, window.scrollY || 0, ptrEase);

            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);

            gl.uniform1f(uniforms.time, elapsedSec);
            gl.uniform2f(uniforms.resolution, width, height);
            gl.uniform1f(uniforms.dpr, curDpr);
            gl.uniform1f(uniforms.scroll, smoothScroll);
            gl.uniform2f(uniforms.pointer, smoothPtrX, smoothPtrY);
            gl.uniform1f(uniforms.pointerActive, smoothPtrActive);

            gl.uniform3fv(uniforms.ambientColor, currentPalette.ambient);
            gl.uniform3fv(uniforms.playColor, currentPalette.play);
            gl.uniform3fv(uniforms.noteColor, currentPalette.note);
            gl.uniform3fv(uniforms.accentColor, currentPalette.accent);
            gl.uniform1f(uniforms.isDark, currentPalette.isDark);

            gl.drawArrays(gl.POINTS, 0, count);
        }

        function syncTargetTheme() {
            targetPalette = THEMES[getCurrentThemeKey()];
            if (prefersReducedMotion) {
                Object.keys(currentPalette).forEach(k => {
                    currentPalette[k] = Array.isArray(targetPalette[k]) ? [...targetPalette[k]] : targetPalette[k];
                });
                renderFrame(0);
            }
        }

        const themeObserver = new MutationObserver(syncTargetTheme);
        themeObserver.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['data-theme']
        });

        window.addEventListener('pointermove', (e) => {
            const vw = window.innerWidth || 1;
            const vh = window.innerHeight || 1;
            targetPtrX = (e.clientX / vw) * 2.0 - 1.0;
            targetPtrY = (e.clientY / vh) * 2.0 - 1.0;
            targetPtrActive = 1.0;
        }, { passive: true });

        document.addEventListener('pointerleave', () => {
            targetPtrActive = 0.0;
        }, { passive: true });

        window.addEventListener('resize', () => {
            resize();
            if (prefersReducedMotion) renderFrame(0);
        }, { passive: true });

        if (prefersReducedMotion) {
            renderFrame(0);
            return true;
        }

        let rafId = 0;
        let lastTime = performance.now();

        function loop(now) {
            if (document.hidden) {
                rafId = 0;
                return;
            }
            const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
            lastTime = now;
            renderFrame(dt);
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

    // Lightweight 2D Canvas fallback if WebGL is unavailable
    function initCanvas2DFallback(canvas, iconRGBA) {
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let w = 1, h = 1, dpr = 1;
        function resize() {
            dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = Math.floor(w * dpr);
            canvas.height = Math.floor(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        resize();
        window.addEventListener('resize', resize, { passive: true });

        const cols = 72;
        const rows = 54;
        const prefersReducedMotion = !!(window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches);

        function draw(t) {
            ctx.clearRect(0, 0, w, h);
            const isDark = getCurrentThemeKey() === 'dark';
            const minDim = Math.min(w, h);
            const iconBox = minDim * 0.76;

            for (let r = 0; r < rows; r++) {
                const v = r / (rows - 1);
                const pyBase = h * (0.04 + v * 0.92);
                for (let c = 0; c < cols; c++) {
                    const u = c / (cols - 1);
                    const px = w * (0.04 + u * 0.92);
                    const drift = Math.sin(v * 7.5 - t * 0.65 + u * 2.2) * 2.5;

                    const ix = Math.floor(((px - w * 0.5) / iconBox + 0.5) * TEX_SIZE);
                    const iy = Math.floor(((pyBase - h * 0.5) / iconBox + 0.5) * TEX_SIZE);
                    let play = 0, note = 0;
                    if (ix >= 0 && ix < TEX_SIZE && iy >= 0 && iy < TEX_SIZE) {
                        const idx = (iy * TEX_SIZE + ix) * 4;
                        play = iconRGBA[idx] / 255;
                        note = iconRGBA[idx + 1] / 255;
                    }

                    const union = Math.max(play, note);
                    const py = pyBase + drift * (1 - union * 0.6);
                    const alpha = 0.10 + union * (isDark ? 0.54 : 0.44);

                    ctx.fillStyle = isDark
                        ? (note > 0.4 ? 'rgba(243, 183, 155,' + alpha.toFixed(2) + ')' : 'rgba(224, 159, 130,' + alpha.toFixed(2) + ')')
                        : 'rgba(124, 63, 35,' + alpha.toFixed(2) + ')';
                    ctx.beginPath();
                    ctx.arc(px, py, 1.0 + union * 1.1, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        }

        if (prefersReducedMotion) {
            draw(0);
            return;
        }

        const start = performance.now();
        function frame(now) {
            if (!document.hidden) {
                draw((now - start) / 1000);
            }
            requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
    }

    function boot() {
        const canvas = document.getElementById('contourTideCanvas');
        if (!canvas) return;
        const iconRGBA = buildVectorIconRGBA(TEX_SIZE);
        if (!iconRGBA) return;
        if (!initWebGL(canvas, iconRGBA)) {
            initCanvas2DFallback(canvas, iconRGBA);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
