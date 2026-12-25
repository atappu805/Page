/* ==========================================================
   PixelMusic — Contour Tide Particle Ocean + App Icon Relief
   Inspired by React Bits Pro "Contour Tide":
   GPU-accelerated WebGL particle ocean rolling in waves with
   PixelMusic's app icon sculpted into the contour tide field.
   Zero dependencies, adaptive Light/Dark Material 3 tokens,
   pointer swell, parallax drift, click ripples, and 2D fallback.
   ========================================================== */
(function () {
    'use strict';

    const ICON_SRC = './Gemini_Generated_Image_9tunck9tunck9tun.png';
    const TEX_SIZE = 128;

    const CONFIG = {
        density: 1.0,
        particleSize: 1.0,
        waveHeight: 1.0,
        choppiness: 0.85,
        wavelength: 1.0,
        windAngle: 0,
        horizon: 0.10,
        fog: 1.0,
        glow: 0.35,
        foam: 1.0,
        speed: 0.85,
        interactive: true,
        parallax: 1.0,
        swell: 1.0,
        swellRadius: 0.9,
        clickRipples: true,
        dpr: 1.5
    };

    const THEMES = {
        light: {
            bg: [0.980, 0.961, 0.937],       // #faf5ef (--dp-color-ground)
            water: [0.690, 0.560, 0.490],    // warm muted taupe-terracotta ink
            crest: [0.486, 0.247, 0.137],    // #7c3f23 (--dp-color-primary)
            icon: [0.365, 0.247, 0.192],     // #5d3f31 (--dp-color-field)
            note: [0.980, 0.961, 0.937],     // parchment cutout inside ink icon
            rim: [0.486, 0.247, 0.137],      // crisp terracotta contour rim
            isDark: 0.0
        },
        dark: {
            bg: [0.098, 0.075, 0.067],       // #191311 (--dp-color-ground dark)
            water: [0.490, 0.310, 0.235],    // warm ember-cocoa water
            crest: [0.878, 0.624, 0.510],    // #e09f82 (--dp-color-art-accent dark)
            icon: [0.780, 0.480, 0.355],     // luminous terracotta relief
            note: [1.000, 0.929, 0.894],     // #ffede4 gleaming musical note crest
            rim: [0.953, 0.718, 0.608],      // #f3b79b (--dp-color-highlight dark)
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
                    const sum =
                        cur[ym * size + xm] + cur[ym * size + x] + cur[ym * size + xp] +
                        cur[y * size + xm] + cur[y * size + x] + cur[y * size + xp] +
                        cur[yp * size + xm] + cur[yp * size + x] + cur[yp * size + xp];
                    dst[y * size + x] = sum / 9.0;
                }
            }
            const tmp = cur;
            cur = dst;
            dst = tmp;
        }
        return cur;
    }

    function computeEdge(field, size) {
        const edge = new Float32Array(size * size);
        for (let y = 1; y < size - 1; y++) {
            for (let x = 1; x < size - 1; x++) {
                const gx = field[y * size + (x + 1)] - field[y * size + (x - 1)];
                const gy = field[(y + 1) * size + x] - field[(y - 1) * size + x];
                edge[y * size + x] = clamp01(Math.sqrt(gx * gx + gy * gy) * 2.4);
            }
        }
        return edge;
    }

    function packIconRGBA(bodyField, noteField, ridgeField, size) {
        const smoothBody = boxBlur(bodyField, size, 2);
        const smoothNote = boxBlur(noteField, size, 1);
        const bodyEdge = computeEdge(smoothBody, size);
        const noteEdge = computeEdge(smoothNote, size);
        const rgba = new Uint8Array(size * size * 4);

        for (let i = 0; i < size * size; i++) {
            const b = clamp01(smoothBody[i]);
            const n = clamp01(smoothNote[i]);
            const r = clamp01(ridgeField[i]);
            const e = clamp01(Math.max(bodyEdge[i] * 0.9, noteEdge[i] * 1.15));
            const idx = i * 4;
            rgba[idx] = Math.round(b * 255);
            rgba[idx + 1] = Math.round(n * 255);
            rgba[idx + 2] = Math.round(r * 255);
            rgba[idx + 3] = Math.round(e * 255);
        }
        return rgba;
    }

    // Procedural fallback matching PixelMusic's rounded play-triangle + beamed note
    function buildProceduralIconRGBA(size) {
        const body = new Float32Array(size * size);
        const note = new Float32Array(size * size);
        const ridge = new Float32Array(size * size);

        const ax = 0.30, ay = 0.22;
        const bx = 0.78, by = 0.50;
        const cx = 0.30, cy = 0.78;

        function distToSegment(px, py, x1, y1, x2, y2) {
            const dx = x2 - x1;
            const dy = y2 - y1;
            const lenSq = dx * dx + dy * dy;
            let t = lenSq > 0 ? ((px - x1) * dx + (py - y1) * dy) / lenSq : 0;
            t = clamp01(t);
            const sx = x1 + t * dx;
            const sy = y1 + t * dy;
            return Math.hypot(px - sx, py - sy);
        }

        function sign(px, py, x1, y1, x2, y2) {
            return (px - x2) * (y1 - y2) - (x1 - x2) * (py - y2);
        }

        for (let y = 0; y < size; y++) {
            const py = (y + 0.5) / size;
            for (let x = 0; x < size; x++) {
                const px = (x + 0.5) / size;
                const d1 = sign(px, py, ax, ay, bx, by);
                const d2 = sign(px, py, bx, by, cx, cy);
                const d3 = sign(px, py, cx, cy, ax, ay);
                const insideTri = (d1 >= 0 && d2 >= 0 && d3 >= 0) || (d1 <= 0 && d2 <= 0 && d3 <= 0);
                const edgeDist = Math.min(
                    distToSegment(px, py, ax, ay, bx, by),
                    distToSegment(px, py, bx, by, cx, cy),
                    distToSegment(px, py, cx, cy, ax, ay)
                );
                const sd = insideTri ? -edgeDist : edgeDist;
                const roundedSd = sd - 0.085;
                const idx = y * size + x;
                if (roundedSd <= 0) {
                    body[idx] = 1.0;
                    const depth = clamp01(-roundedSd / 0.22);
                    ridge[idx] = 0.45 + 0.55 * Math.sin(depth * 11.0) * 0.5 + 0.25 * depth;
                }

                // Beamed eighth note silhouette inside the play triangle
                const h1 = Math.hypot((px - 0.415) / 0.056, (py - 0.605) / 0.044) <= 1.0;
                const h2 = Math.hypot((px - 0.560) / 0.056, (py - 0.568) / 0.044) <= 1.0;
                const stem1 = px >= 0.442 && px <= 0.474 && py >= 0.398 && py <= 0.605;
                const stem2 = px >= 0.587 && px <= 0.619 && py >= 0.372 && py <= 0.568;
                const beamTop = 0.402 - (px - 0.442) * 0.16;
                const beam = px >= 0.442 && px <= 0.619 && py >= beamTop && py <= beamTop + 0.056;
                if (h1 || h2 || stem1 || stem2 || beam) {
                    note[idx] = 1.0;
                }
            }
        }
        return packIconRGBA(body, note, ridge, size);
    }

    // Extract exact play-triangle + musical note + contour layers from the actual app icon PNG
    function extractIconRGBAFromImage(img, size) {
        const off = document.createElement('canvas');
        off.width = size;
        off.height = size;
        const ctx = off.getContext('2d', { willReadFrequently: true });
        if (!ctx) return null;
        ctx.clearRect(0, 0, size, size);
        ctx.drawImage(img, 0, 0, size, size);

        let pixels;
        try {
            pixels = ctx.getImageData(0, 0, size, size).data;
        } catch (_) {
            return null;
        }

        const total = size * size;
        const triMask = new Uint8Array(total);
        const ridge = new Float32Array(total);

        for (let i = 0; i < total; i++) {
            const p = i * 4;
            const r = pixels[p] / 255;
            const g = pixels[p + 1] / 255;
            const b = pixels[p + 2] / 255;
            const a = pixels[p + 3] / 255;
            const maxC = Math.max(r, g, b);
            const minC = Math.min(r, g, b);
            const sat = maxC > 0.001 ? (maxC - minC) / maxC : 0;
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;

            if (a > 0.5 && sat > 0.15 && lum < 0.93) {
                triMask[i] = 1;
                ridge[i] = clamp01(0.35 + (1.0 - lum) * 0.55 + sat * 0.25);
            }
        }

        // Flood-fill from image border through non-triangle pixels to isolate enclosed white note
        const outside = new Uint8Array(total);
        const queue = new Int32Array(total);
        let head = 0;
        let tail = 0;

        function enqueue(idx) {
            if (!triMask[idx] && !outside[idx]) {
                outside[idx] = 1;
                queue[tail++] = idx;
            }
        }

        for (let x = 0; x < size; x++) {
            enqueue(x);
            enqueue((size - 1) * size + x);
        }
        for (let y = 0; y < size; y++) {
            enqueue(y * size);
            enqueue(y * size + (size - 1));
        }

        while (head < tail) {
            const cur = queue[head++];
            const cx = cur % size;
            const cy = (cur - cx) / size;
            if (cx > 0) enqueue(cur - 1);
            if (cx < size - 1) enqueue(cur + 1);
            if (cy > 0) enqueue(cur - size);
            if (cy < size - 1) enqueue(cur + size);
        }

        const body = new Float32Array(total);
        const note = new Float32Array(total);
        for (let i = 0; i < total; i++) {
            if (triMask[i]) {
                body[i] = 1.0;
            } else if (!outside[i]) {
                body[i] = 1.0;
                note[i] = 1.0;
                ridge[i] = 1.0;
            }
        }

        return packIconRGBA(body, note, ridge, size);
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
        uniform vec4 u_ripples[6];
        uniform sampler2D u_iconTex;
        uniform float u_isDark;

        varying float v_crest;
        varying float v_depth;
        varying float v_iconBody;
        varying float v_iconNote;
        varying float v_iconRim;
        varying float v_iconRidge;
        varying float v_edgeFade;

        void main() {
            float aspect = u_resolution.x / max(1.0, u_resolution.y);
            float t = u_time * 0.85;

            // World-space ocean plane
            float spreadX = mix(2.15, 3.05, clamp((aspect - 0.6) / 1.2, 0.0, 1.0));
            float x0 = (a_grid.x + a_jitter.x) * spreadX;
            float z0 = (a_grid.y + a_jitter.y) * 2.25;

            float scrollShift = u_scroll * 0.00045;

            // Multi-octave rolling Gerstner-like contour swells rolling toward viewer (+z)
            vec2 p = vec2(x0, z0);
            float w1Phase = z0 * 2.55 - t * 1.15 + sin(x0 * 0.85 + t * 0.25) * 0.55 - scrollShift * 2.2;
            float w2Phase = (z0 * 0.88 + x0 * 0.47) * 4.10 - t * 1.55 + 1.3;
            float w3Phase = (z0 * 0.92 - x0 * 0.39) * 6.40 - t * 2.05 + 2.7;
            float w4Phase = (z0 * 1.45 + x0 * 1.15) * 2.15 + t * 0.72;

            float yWave =
                sin(w1Phase) * 0.115 +
                sin(w2Phase) * 0.058 +
                sin(w3Phase) * 0.028 +
                cos(w4Phase) * 0.036;

            // Choppiness: bunch particles horizontally toward wave crests
            float chop = 0.055;
            float xDisplace =
                cos(w2Phase) * chop * 0.45 -
                cos(w3Phase) * chop * 0.25;
            float zDisplace =
                cos(w1Phase) * chop * 0.95 +
                cos(w2Phase) * chop * 0.40;

            float crest = clamp((yWave + 0.14) / 0.30, 0.0, 1.0);
            crest = pow(crest, 1.55);

            // Sample PixelMusic App Icon topography (aspect-corrected so icon stays 1:1)
            float iconScale = aspect < 0.85 ? 1.38 : 1.72;
            vec2 iconCenter = vec2(0.0, -0.04);
            vec2 iconUV = vec2(
                (x0 - iconCenter.x) / iconScale + 0.5,
                (z0 - iconCenter.y) / (iconScale * 0.92) + 0.5
            );

            float inIconBounds = step(0.0, iconUV.x) * step(iconUV.x, 1.0) *
                                 step(0.0, iconUV.y) * step(iconUV.y, 1.0);
            vec4 iconSample = texture2D(u_iconTex, clamp(iconUV, 0.0, 1.0)) * inIconBounds;

            float iconBody = iconSample.r;
            float iconNote = iconSample.g;
            float iconRidge = iconSample.b;
            float iconRim = iconSample.a;

            // Sculpt the app icon out of the rolling particle ocean
            float contourPulse = sin((iconRidge * 10.0) - t * 1.4 + z0 * 2.0) * 0.5 + 0.5;
            float iconLift = iconBody * (0.24 + iconRidge * 0.09 + contourPulse * 0.035);
            float noteLift = mix(-0.08, 0.13, u_isDark) * iconNote;

            // Interactive pointer swell
            vec2 ptrWorld = vec2(u_pointer.x * spreadX * 0.82, u_pointer.y * 1.75);
            float dPtr = length(p - ptrWorld);
            float swell = exp(-(dPtr * dPtr) / 0.65) * 0.19 * u_pointerActive;

            // Stacked click ripples
            float rippleY = 0.0;
            float rippleCrest = 0.0;
            for (int i = 0; i < 6; i++) {
                vec4 rip = u_ripples[i];
                if (rip.w > 0.001) {
                    float age = u_time - rip.z;
                    if (age >= 0.0 && age < 3.6) {
                        vec2 rWorld = vec2(rip.x * spreadX * 0.82, rip.y * 1.75);
                        float dist = length(p - rWorld);
                        float radius = age * 1.35;
                        float band = exp(-pow((dist - radius) * 3.8, 2.0));
                        float decay = exp(-age * 1.15) * rip.w;
                        float wave = sin((dist - radius) * 18.0) * band * decay;
                        rippleY += wave * 0.13;
                        rippleCrest += abs(wave) * 1.1;
                    }
                }
            }

            vec3 pos = vec3(
                x0 + xDisplace,
                yWave + iconLift + noteLift + swell + rippleY,
                z0 + zDisplace
            );

            // Subtle parallax camera drift toward pointer
            vec2 camShift = u_pointer * 0.14 * u_pointerActive;
            pos.x -= camShift.x;
            pos.z -= camShift.y * 0.45;

            // Elevated 3D perspective camera: ocean depth + clear icon silhouette
            float pitch = 0.76;
            float cp = cos(pitch);
            float sp = sin(pitch);

            vec3 camPos = pos - vec3(0.0, 0.18, 0.10);
            float ry = camPos.y * cp - camPos.z * sp;
            float rz = camPos.y * sp + camPos.z * cp;

            float camDist = 3.85;
            float zProj = camDist - rz;
            float fov = 1.68;

            vec2 ndc;
            ndc.x = (camPos.x * fov) / (max(0.45, zProj) * aspect);
            ndc.y = (ry * fov) / max(0.45, zProj) - 0.02;

            gl_Position = vec4(ndc, clamp(rz * 0.15, -0.95, 0.95), 1.0);

            float depth = clamp((1.5 - z0) / 3.8, 0.0, 1.0);
            v_depth = depth;

            float edgeX = smoothstep(1.0, 0.72, abs(a_grid.x));
            float edgeZ = smoothstep(1.0, 0.68, abs(a_grid.y));
            v_edgeFade = edgeX * edgeZ;

            v_crest = clamp(crest + rippleCrest + swell * 2.2, 0.0, 1.0);
            v_iconBody = iconBody;
            v_iconNote = iconNote;
            v_iconRim = iconRim;
            v_iconRidge = contourPulse;

            float baseSize = mix(2.7, 1.35, depth);
            float boost = 1.0 + v_crest * 0.48 + iconBody * 0.34 + iconRim * 0.55 + iconNote * (u_isDark > 0.5 ? 0.45 : -0.15);
            gl_PointSize = clamp(baseSize * boost * u_dpr, 1.1, 7.5);
        }
    `;

    const FRAGMENT_SHADER_SRC = `
        precision highp float;

        uniform vec3 u_bgColor;
        uniform vec3 u_waterColor;
        uniform vec3 u_crestColor;
        uniform vec3 u_iconColor;
        uniform vec3 u_noteColor;
        uniform vec3 u_rimColor;
        uniform float u_isDark;

        varying float v_crest;
        varying float v_depth;
        varying float v_iconBody;
        varying float v_iconNote;
        varying float v_iconRim;
        varying float v_iconRidge;
        varying float v_edgeFade;

        void main() {
            vec2 cxy = gl_PointCoord * 2.0 - 1.0;
            float r2 = dot(cxy, cxy);
            if (r2 > 1.0) discard;

            float core = smoothstep(1.0, 0.18, r2);
            float halo = exp(-r2 * 2.6) * 0.35;
            float shape = clamp(core * 0.85 + halo, 0.0, 1.0);

            vec3 col = mix(u_waterColor, u_crestColor, clamp(v_crest * 0.92, 0.0, 1.0));

            vec3 iconTint = mix(u_iconColor, u_rimColor, v_iconRidge * 0.38 + v_crest * 0.25);
            col = mix(col, iconTint, v_iconBody * 0.88);
            col = mix(col, u_rimColor, clamp(v_iconRim * 0.72, 0.0, 1.0));
            col = mix(col, u_noteColor, clamp(v_iconNote * 0.95, 0.0, 1.0));

            float fogFactor = smoothstep(0.08, 0.96, v_depth);
            col = mix(col, u_bgColor, fogFactor * 0.62);

            float baseAlpha = mix(0.28, 0.34, u_isDark);
            float crestAlpha = v_crest * mix(0.26, 0.34, u_isDark);
            float iconAlpha = v_iconBody * mix(0.32, 0.36, u_isDark) + v_iconRim * 0.22;

            float alpha = (baseAlpha + crestAlpha + iconAlpha) * shape * v_edgeFade * (1.0 - fogFactor * 0.58);

            if (u_isDark < 0.5) {
                alpha *= (1.0 - v_iconNote * 0.86);
            } else {
                alpha += v_iconNote * 0.26 * shape;
            }

            alpha = clamp(alpha, 0.0, 0.88);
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

    function initWebGL(canvas) {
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
        const cols = Math.round((isMobile ? 148 : 225) * CONFIG.density);
        const rows = Math.round((isMobile ? 96 : 145) * CONFIG.density);
        const count = cols * rows;

        const gridData = new Float32Array(count * 2);
        const jitterData = new Float32Array(count * 2);
        let ptr = 0;
        let seed = 1337;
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
                jitterData[ptr] = (rand() - 0.5) * stepX * 0.92;
                jitterData[ptr + 1] = (rand() - 0.5) * stepY * 0.92;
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

        function uploadIconData(rgba) {
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, iconTex);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, TEX_SIZE, TEX_SIZE, 0, gl.RGBA, gl.UNSIGNED_BYTE, rgba);
        }

        uploadIconData(buildProceduralIconRGBA(TEX_SIZE));

        const uniforms = {
            time: gl.getUniformLocation(program, 'u_time'),
            resolution: gl.getUniformLocation(program, 'u_resolution'),
            dpr: gl.getUniformLocation(program, 'u_dpr'),
            scroll: gl.getUniformLocation(program, 'u_scroll'),
            pointer: gl.getUniformLocation(program, 'u_pointer'),
            pointerActive: gl.getUniformLocation(program, 'u_pointerActive'),
            ripples: gl.getUniformLocation(program, 'u_ripples[0]') || gl.getUniformLocation(program, 'u_ripples'),
            iconTex: gl.getUniformLocation(program, 'u_iconTex'),
            bgColor: gl.getUniformLocation(program, 'u_bgColor'),
            waterColor: gl.getUniformLocation(program, 'u_waterColor'),
            crestColor: gl.getUniformLocation(program, 'u_crestColor'),
            iconColor: gl.getUniformLocation(program, 'u_iconColor'),
            noteColor: gl.getUniformLocation(program, 'u_noteColor'),
            rimColor: gl.getUniformLocation(program, 'u_rimColor'),
            isDark: gl.getUniformLocation(program, 'u_isDark')
        };

        gl.uniform1i(uniforms.iconTex, 0);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

        let curDpr = Math.min(window.devicePixelRatio || 1, CONFIG.dpr);
        let width = 1;
        let height = 1;

        function resize() {
            curDpr = Math.min(window.devicePixelRatio || 1, CONFIG.dpr);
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
            bg: [...initialPalette.bg],
            water: [...initialPalette.water],
            crest: [...initialPalette.crest],
            icon: [...initialPalette.icon],
            note: [...initialPalette.note],
            rim: [...initialPalette.rim],
            isDark: initialPalette.isDark
        };
        let targetPalette = initialPalette;

        let targetPtrX = 0, targetPtrY = 0;
        let smoothPtrX = 0, smoothPtrY = 0;
        let targetPtrActive = 0, smoothPtrActive = 0;
        let smoothScroll = window.scrollY || 0;

        const ripples = new Float32Array(6 * 4);
        let rippleCursor = 0;
        let elapsedSec = 0;

        function lerpColor(cur, dst, t) {
            cur[0] = lerp(cur[0], dst[0], t);
            cur[1] = lerp(cur[1], dst[1], t);
            cur[2] = lerp(cur[2], dst[2], t);
        }

        function renderFrame(dt) {
            elapsedSec += dt;

            const themeEase = Math.min(1, dt * 6.5);
            lerpColor(currentPalette.bg, targetPalette.bg, themeEase);
            lerpColor(currentPalette.water, targetPalette.water, themeEase);
            lerpColor(currentPalette.crest, targetPalette.crest, themeEase);
            lerpColor(currentPalette.icon, targetPalette.icon, themeEase);
            lerpColor(currentPalette.note, targetPalette.note, themeEase);
            lerpColor(currentPalette.rim, targetPalette.rim, themeEase);
            currentPalette.isDark = lerp(currentPalette.isDark, targetPalette.isDark, themeEase);

            const ptrEase = Math.min(1, dt * 5.0 || 0.12);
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
            gl.uniform4fv(uniforms.ripples, ripples);

            gl.uniform3fv(uniforms.bgColor, currentPalette.bg);
            gl.uniform3fv(uniforms.waterColor, currentPalette.water);
            gl.uniform3fv(uniforms.crestColor, currentPalette.crest);
            gl.uniform3fv(uniforms.iconColor, currentPalette.icon);
            gl.uniform3fv(uniforms.noteColor, currentPalette.note);
            gl.uniform3fv(uniforms.rimColor, currentPalette.rim);
            gl.uniform1f(uniforms.isDark, currentPalette.isDark);

            gl.drawArrays(gl.POINTS, 0, count);
        }

        // Load actual app icon PNG and upgrade the topography texture seamlessly
        const iconImg = new Image();
        iconImg.decoding = 'async';
        iconImg.onload = () => {
            const extracted = extractIconRGBAFromImage(iconImg, TEX_SIZE);
            if (extracted) {
                uploadIconData(extracted);
                if (prefersReducedMotion) renderFrame(0);
            }
        };
        iconImg.src = ICON_SRC;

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

        if (CONFIG.interactive) {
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
        }

        if (CONFIG.clickRipples) {
            window.addEventListener('pointerdown', (e) => {
                const vw = window.innerWidth || 1;
                const vh = window.innerHeight || 1;
                const nx = (e.clientX / vw) * 2.0 - 1.0;
                const ny = (e.clientY / vh) * 2.0 - 1.0;
                const base = rippleCursor * 4;
                ripples[base] = nx;
                ripples[base + 1] = ny;
                ripples[base + 2] = elapsedSec;
                ripples[base + 3] = 1.0;
                rippleCursor = (rippleCursor + 1) % 6;
            }, { passive: true });
        }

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
    function initCanvas2DFallback(canvas) {
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let iconRGBA = buildProceduralIconRGBA(TEX_SIZE);
        const iconImg = new Image();
        iconImg.decoding = 'async';
        iconImg.onload = () => {
            const extracted = extractIconRGBAFromImage(iconImg, TEX_SIZE);
            if (extracted) iconRGBA = extracted;
        };
        iconImg.src = ICON_SRC;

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

        const cols = 64;
        const rows = 42;
        const prefersReducedMotion = !!(window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches);

        function draw(t) {
            ctx.clearRect(0, 0, w, h);
            const isDark = getCurrentThemeKey() === 'dark';
            const minDim = Math.min(w, h);
            const iconBox = minDim * 0.56;

            for (let r = 0; r < rows; r++) {
                const v = r / (rows - 1);
                const pyBase = h * (0.14 + v * 0.80);
                for (let c = 0; c < cols; c++) {
                    const u = c / (cols - 1);
                    const px = w * (0.04 + u * 0.92);
                    const wave = Math.sin(v * 11 - t * 1.3 + Math.sin(u * 5) * 0.6) * 8;

                    const ix = Math.floor(((px - w * 0.5) / iconBox + 0.5) * TEX_SIZE);
                    const iy = Math.floor(((pyBase - h * 0.5) / iconBox + 0.5) * TEX_SIZE);
                    let body = 0, note = 0;
                    if (ix >= 0 && ix < TEX_SIZE && iy >= 0 && iy < TEX_SIZE) {
                        const idx = (iy * TEX_SIZE + ix) * 4;
                        body = iconRGBA[idx] / 255;
                        note = iconRGBA[idx + 1] / 255;
                    }

                    const py = pyBase + wave - body * 14 + (isDark ? -note * 8 : note * 4);
                    let alpha = (0.16 + body * 0.30) * (0.35 + v * 0.65);
                    if (!isDark && note > 0.4) alpha *= 0.12;
                    if (isDark && note > 0.4) alpha = 0.72;

                    ctx.fillStyle = isDark
                        ? (note > 0.4 ? 'rgba(255, 237, 228,' + alpha.toFixed(2) + ')' : 'rgba(224, 159, 130,' + alpha.toFixed(2) + ')')
                        : 'rgba(124, 63, 35,' + alpha.toFixed(2) + ')';
                    ctx.beginPath();
                    ctx.arc(px, py, 1.3 + body * 0.9 + (isDark ? note * 0.8 : 0), 0, Math.PI * 2);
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
        if (!initWebGL(canvas)) {
            initCanvas2DFallback(canvas);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
