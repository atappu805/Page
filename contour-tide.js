/* ==========================================================
   PixelMusic — Luxury 3D Sculptural App Icon Background
   Renders a tactile, studio-lit 3D physical emblem of the
   PixelMusic Android monochrome vector icon
   (ic_launcher_monochrome.xml) crafted from refractive frosted
   glass & brushed warm bronze, framed by subtle orbital acoustic
   rings and warm ambient dust.
   Requires Three.js r128
   (https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js)
   with automatic lightweight Canvas 2D fallback if WebGL is
   unavailable.
   ========================================================== */
(function () {
  'use strict';

  const THREE_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';

  // Exact SVG vector paths from PixelMusicApp/PixelMusic:
  // app/src/main/res/drawable/ic_launcher_monochrome.xml (viewport 600x600, evenodd)
  const ICON_PLAY_PATH =
    'M 191.6 53.5 C 180.5 55.6 167 60.4 156.9 65.7 C 122.7 83.7 96.2 120.2 91 156.5 C 90.2 162.3 90 203 90.2 301.5 L 90.5 438.5 L 93.2 448.2 C 108 501.8 146.4 534.2 198 536.7 C 229.2 538.1 257.6 528.8 296.5 504.2 C 344.1 474.1 352 469.5 367.8 462.5 C 382.6 456 398.2 450.8 416 446.6 C 450.3 438.4 456.9 436.7 466 433.3 C 504.5 419 530.6 395.2 541.5 364.6 C 546.3 351.4 548 340.4 548 323.9 C 548 296.9 540.8 273.1 525.8 250.5 C 516.5 236.4 503.6 224.7 472 201.9 C 442.2 180.3 408.9 156.7 376 133.8 C 365.3 126.4 346.8 113.6 335 105.3 C 278.9 66.3 270.5 61.6 245.6 55.4 C 232.6 52.1 204.3 51.1 191.6 53.5 Z ' +
    'M 231.2 81.4 C 247.9 84.4 261.4 90.2 279.8 102.4 C 290.4 109.4 293.1 111.8 288.9 110.6 C 283.8 109.2 260.3 108.7 252 109.9 C 201.6 117.3 159.6 161.8 153.1 214.5 C 152.5 219.4 152 231.4 152 241 C 152 276 147.5 291.2 128.2 321 L 120.2 333.2 L 119.5 248.4 C 118.9 171 119 162.8 120.5 155.5 C 128.2 119.1 158.4 89 195 81.5 C 203.5 79.8 221.6 79.7 231.2 81.4 Z ' +
    'M 297.3 136.5 C 310.2 138.7 321.1 142.5 335.5 149.5 C 353.1 158.1 369.2 168.8 458.5 231.6 C 479.6 246.4 494.4 260.6 501.4 272.5 C 517.3 299.9 519.9 333.4 508 359.7 C 500.4 376.5 484.7 392.1 466.2 401.4 C 455.7 406.7 444.2 410.3 419.9 416 C 395.8 421.6 382.9 425.5 369 431 C 346.2 440.1 327.3 450.3 299.8 468.1 C 263.9 491.4 245.4 497.7 216 496.7 C 194.9 496 179.3 491.1 163.3 480.2 C 144.8 467.5 130.5 445.8 125.9 423.5 C 120.3 396.6 126.7 375 151.1 338.3 C 161 323.5 166.3 313.2 170.5 300.5 C 176 284.2 177.1 276.5 178 246 C 178.5 230.3 179.4 215.2 180 212.5 C 188.1 173.9 216.4 144.7 253.5 136.5 C 261.9 134.7 286.8 134.7 297.3 136.5 Z';

  const ICON_NOTE_PATH =
    'M 351.5 192.9 C 346 194.4 317.4 201.9 288 209.6 C 255.5 218 233.4 224.3 231.6 225.5 C 230 226.6 227.7 228.8 226.6 230.3 C 224.5 233.1 224.5 233.9 224.2 301.5 L 223.9 369.8 L 219.3 368.4 C 208.8 365.2 196.4 367.1 183.6 373.8 C 163.1 384.5 152.1 405.5 157.5 423.6 C 162.8 441.5 182.2 452.4 202.7 448.9 C 221.9 445.7 239.5 430.7 246.6 411.5 C 248.3 406.9 248.5 402.3 248.8 355.3 L 249.1 304.1 L 252.8 303.1 C 274.9 297.4 352.2 278 353 278 C 353.6 278 354 289.6 354 310.6 L 354 343.2 L 351.8 342.5 C 350.5 342.2 346.3 341.6 342.3 341.3 C 321.7 339.7 299.2 355.9 292 377.6 C 289.2 385.9 289.5 397 292.8 404.2 C 295.9 411.2 303.2 418.5 310.9 422.2 C 322.9 427.9 340 427.2 351.6 420.4 C 362 414.3 370.8 403.7 375.8 391.2 L 378.5 384.5 L 378.8 292.5 C 379 202 379 200.4 377 197.2 C 374.4 193 369.4 190 365 190.1 C 363.1 190.1 357 191.4 351.5 192.9 Z ' +
    'M 354 242.4 L 354 252.8 L 329.8 258.9 C 316.4 262.2 293.4 268.1 278.5 272 C 263.7 275.8 250.9 279 250.3 279 C 249.3 279 249 276.3 249 268.7 L 249 258.5 L 300.8 245.3 C 329.2 238.1 352.8 232.1 353.3 232.1 C 353.7 232 354 236.7 354 242.4 Z';

  // Material You Expressive Warm Tonal Material Palettes
  const PALETTES = {
    light: {
      ribbonColor: 0x8c4a2b, // Rich warm terracotta-bronze (--dp-color-primary)
      ribbonEmissive: 0x2b1207,
      noteColor: 0xf4ebe2, // Warm alabaster ceramic (--dp-color-surface)
      noteEmissive: 0x3b2316,
      glassColor: 0xf8d8c4, // Warm peach-champagne glass (--dp-color-highlight)
      ringColor: 0xb46a49, // Brushed copper-gold (--dp-color-art-accent)
      dustColor: 0x7c3f23,
      keyLight: 0xfff5eb,
      rimLight: 0xe69873,
      fillLight: 0xd9c3b0,
      canvasOpacity: 0.42
    },
    dark: {
      ribbonColor: 0xc97b57, // Luminous burnished copper
      ribbonEmissive: 0x3d1c0d,
      noteColor: 0xffede4, // Warm ivory pearl
      noteEmissive: 0x4f2c1b,
      glassColor: 0x5d3f31, // Smoked amber-cocoa glass
      ringColor: 0xe8a587, // Champagne rose gold
      dustColor: 0xf3b79b,
      keyLight: 0xffe8d6,
      rimLight: 0xf09d75,
      fillLight: 0x8f614c,
      canvasOpacity: 0.56
    }
  };

  function getThemeKey() {
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  // Dynamically load Three.js r128 from whitelisted cdnjs if not already present on the page
  function ensureThreeJS(callback) {
    if (window.THREE) {
      callback(window.THREE);
      return;
    }
    const existing = document.querySelector('script[data-pm-three]');
    if (existing) {
      existing.addEventListener('load', () => callback(window.THREE));
      existing.addEventListener('error', () => callback(null));
      return;
    }
    const script = document.createElement('script');
    script.src = THREE_CDN;
    script.async = true;
    script.dataset.pmThree = '1';
    script.onload = () => callback(window.THREE);
    script.onerror = () => callback(null);
    document.head.appendChild(script);
  }

  // Parse SVG path 'M ... Z M ... Z' subpaths into Three.js Shape objects with proper hole winding
  function svgSubpathsToThreeShapes(THREE, pathData) {
    const subpaths = pathData
      .split(/(?=[Mm]\s)/)
      .map((s) => s.trim())
      .filter(Boolean);

    const parsed = subpaths.map((sub) => {
      const shape = new THREE.Shape();
      const tokens = sub.match(/[MmLlCcQqZz]|[-+]?(?:\d*\.\d+|\d+)(?:[eE][-+]?\d+)?/g) || [];
      let i = 0;
      let cmd = '';
      let cx = 0;
      let cy = 0;
      let sx = 0;
      let sy = 0;
      const pts = [];

      const toX = (x) => (x - 317) / 100;
      const toY = (y) => -(y - 296) / 100;

      while (i < tokens.length) {
        const tok = tokens[i];
        if (/^[MmLlCcQqZz]$/.test(tok)) {
          cmd = tok;
          i++;
        }
        if (cmd === 'M') {
          cx = parseFloat(tokens[i++]);
          cy = parseFloat(tokens[i++]);
          sx = cx;
          sy = cy;
          shape.moveTo(toX(cx), toY(cy));
          pts.push(new THREE.Vector2(toX(cx), toY(cy)));
          cmd = 'L';
        } else if (cmd === 'L') {
          cx = parseFloat(tokens[i++]);
          cy = parseFloat(tokens[i++]);
          shape.lineTo(toX(cx), toY(cy));
          pts.push(new THREE.Vector2(toX(cx), toY(cy)));
        } else if (cmd === 'C') {
          const x1 = parseFloat(tokens[i++]);
          const y1 = parseFloat(tokens[i++]);
          const x2 = parseFloat(tokens[i++]);
          const y2 = parseFloat(tokens[i++]);
          cx = parseFloat(tokens[i++]);
          cy = parseFloat(tokens[i++]);
          shape.bezierCurveTo(
            toX(x1), toY(y1),
            toX(x2), toY(y2),
            toX(cx), toY(cy)
          );
          pts.push(new THREE.Vector2(toX(cx), toY(cy)));
        } else if (cmd === 'Z' || cmd === 'z') {
          shape.closePath();
          cx = sx;
          cy = sy;
        } else {
          i++;
        }
      }

      const area = THREE.ShapeUtils.area(pts);
      return { shape, pts, absArea: Math.abs(area) };
    });

    // Largest contour is the outer silhouette; inner contours become precision cutouts (holes)
    parsed.sort((a, b) => b.absArea - a.absArea);
    if (!parsed.length) return [];
    const primary = parsed[0].shape;
    for (let k = 1; k < parsed.length; k++) {
      primary.holes.push(parsed[k].shape);
    }
    return [primary];
  }

  // Procedural Studio Softbox Environment Map (zero external texture URLs required)
  function createStudioEnvMap(THREE, renderer) {
    const size = 256;
    const c = document.createElement('canvas');
    c.width = size * 2;
    c.height = size;
    const ctx = c.getContext('2d');

    // Warm architectural studio gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 0, size);
    bgGrad.addColorStop(0.0, '#fff7ef');
    bgGrad.addColorStop(0.45, '#e8d7c8');
    bgGrad.addColorStop(0.55, '#8c624c');
    bgGrad.addColorStop(1.0, '#2e1d15');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, c.width, c.height);

    // Crisp overhead & side softbox specular strips for luxury metallic/glass reflections
    ctx.fillStyle = 'rgba(255, 250, 244, 0.92)';
    ctx.beginPath();
    ctx.ellipse(size * 0.55, size * 0.22, size * 0.36, size * 0.07, -0.15, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 232, 212, 0.78)';
    ctx.beginPath();
    ctx.ellipse(size * 1.48, size * 0.34, size * 0.28, size * 0.09, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Warm copper bounce reflection from below
    ctx.fillStyle = 'rgba(214, 138, 98, 0.55)';
    ctx.beginPath();
    ctx.ellipse(size * 1.0, size * 0.78, size * 0.65, size * 0.10, 0, 0, Math.PI * 2);
    ctx.fill();

    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.encoding = THREE.sRGBEncoding;

    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const envRT = pmrem.fromEquirectangular(tex);
    tex.dispose();
    pmrem.dispose();
    return envRT.texture;
  }

  function initThreeBackground(THREE, canvas) {
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
    } catch (err) {
      return false;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.outputEncoding = THREE.sRGBEncoding;

    const scene = new THREE.Scene();
    const envMap = createStudioEnvMap(THREE, renderer);
    scene.environment = envMap;

    const camera = new THREE.PerspectiveCamera(
      34,
      Math.max(1, window.innerWidth) / Math.max(1, window.innerHeight),
      0.1,
      100
    );
    camera.position.set(0, 0, 11.2);

    // Three-point luxury studio lighting rig
    const ambientLight = new THREE.HemisphereLight(0xfff5ec, 0x4d3022, 0.75);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff5eb, 1.85);
    keyLight.position.set(5.5, 6.8, 7.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe69873, 1.45);
    rimLight.position.set(-6.2, -3.5, -4.5);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xd9c3b0, 1.15, 24);
    fillLight.position.set(-4.5, 3.2, 6.0);
    scene.add(fillLight);

    // Root sculpture group (gently tilted for architectural 3D depth)
    const sculptureGroup = new THREE.Group();
    sculptureGroup.rotation.set(0.08, -0.22, -0.05);
    scene.add(sculptureGroup);

    // 1. Frosted Refractive Squircle Medallion Backplate (Material You Squircle)
    const squircleShape = new THREE.Shape();
    const r = 2.68;
    const k = 1.42; // superellipse-like smooth squircle control
    squircleShape.moveTo(0, r);
    squircleShape.bezierCurveTo(k, r, r, k, r, 0);
    squircleShape.bezierCurveTo(r, -k, k, -r, 0, -r);
    squircleShape.bezierCurveTo(-k, -r, -r, -k, -r, 0);
    squircleShape.bezierCurveTo(-r, k, -k, r, 0, r);

    const backplateGeo = new THREE.ExtrudeGeometry(squircleShape, {
      depth: 0.24,
      bevelEnabled: true,
      bevelSegments: 8,
      steps: 1,
      bevelSize: 0.14,
      bevelThickness: 0.14,
      curveSegments: 32
    });
    backplateGeo.center();

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8d8c4,
      metalness: 0.05,
      roughness: 0.22,
      transmission: 0.78,
      thickness: 1.4,
      ior: 1.48,
      reflectivity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      transparent: true,
      opacity: 0.62
    });
    const backplateMesh = new THREE.Mesh(backplateGeo, glassMat);
    backplateMesh.position.z = -0.34;
    sculptureGroup.add(backplateMesh);

    // 2. Sculpted Brushed-Bronze Play Ribbon (Outer App Icon Path)
    const playShapes = svgSubpathsToThreeShapes(THREE, ICON_PLAY_PATH);
    const playGeo = new THREE.ExtrudeGeometry(playShapes, {
      depth: 0.36,
      bevelEnabled: true,
      bevelSegments: 7,
      steps: 1,
      bevelSize: 0.065,
      bevelThickness: 0.075,
      curveSegments: 28
    });
    playGeo.translate(0, 0, -0.18);

    const ribbonMat = new THREE.MeshPhysicalMaterial({
      color: 0x8c4a2b,
      emissive: 0x2b1207,
      emissiveIntensity: 0.22,
      metalness: 0.84,
      roughness: 0.24,
      clearcoat: 0.65,
      clearcoatRoughness: 0.18,
      reflectivity: 1.0
    });
    const playMesh = new THREE.Mesh(playGeo, ribbonMat);
    playMesh.position.z = 0.04;
    sculptureGroup.add(playMesh);

    // 3. Elevated Porcelain-Gold Musical Note (Inner App Icon Path floating in front)
    const noteShapes = svgSubpathsToThreeShapes(THREE, ICON_NOTE_PATH);
    const noteGeo = new THREE.ExtrudeGeometry(noteShapes, {
      depth: 0.34,
      bevelEnabled: true,
      bevelSegments: 7,
      steps: 1,
      bevelSize: 0.055,
      bevelThickness: 0.065,
      curveSegments: 28
    });
    noteGeo.translate(0, 0, -0.17);

    const noteMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4ebe2,
      emissive: 0x3b2316,
      emissiveIntensity: 0.16,
      metalness: 0.38,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 1.0
    });
    const noteMesh = new THREE.Mesh(noteGeo, noteMat);
    noteMesh.position.z = 0.38;
    sculptureGroup.add(noteMesh);

    // 4. Precision Brushed-Gold Acoustic Orbital Rings
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xb46a49,
      metalness: 0.92,
      roughness: 0.22,
      transparent: true,
      opacity: 0.55
    });

    const outerRingGeo = new THREE.TorusGeometry(3.45, 0.016, 16, 128);
    const outerRing = new THREE.Mesh(outerRingGeo, ringMat);
    outerRing.rotation.set(1.18, 0.32, 0.15);
    sculptureGroup.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(3.05, 0.011, 16, 128);
    const innerRing = new THREE.Mesh(innerRingGeo, ringMat);
    innerRing.rotation.set(-1.12, -0.28, 0.42);
    sculptureGroup.add(innerRing);

    // 5. Minimal Ambient Golden Dust Motes suspended in depth
    const dustCount = window.innerWidth < 768 ? 36 : 68;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const radius = 3.2 + Math.random() * 3.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      dustPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      dustPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.85;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 4.5;
    }

    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0x7c3f23,
      size: 0.045,
      transparent: true,
      opacity: 0.42,
      depthWrite: false
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    // Responsive framing so the sculpture sits gracefully behind hero & sections
    function updateLayout() {
      const vw = Math.max(1, window.innerWidth);
      const vh = Math.max(1, window.innerHeight);
      camera.aspect = vw / vh;
      camera.updateProjectionMatrix();
      renderer.setSize(vw, vh, false);

      if (vw < 768) {
        sculptureGroup.scale.setScalar(0.66);
        sculptureGroup.position.set(0, 0.25, 0);
      } else {
        sculptureGroup.scale.setScalar(0.92);
        sculptureGroup.position.set(1.45, 0.05, 0);
      }
    }
    updateLayout();

    // Adaptive Light/Dark Theme Synchronization
    function applyPalette(key) {
      const p = PALETTES[key] || PALETTES.light;
      ribbonMat.color.setHex(p.ribbonColor);
      ribbonMat.emissive.setHex(p.ribbonEmissive);
      noteMat.color.setHex(p.noteColor);
      noteMat.emissive.setHex(p.noteEmissive);
      glassMat.color.setHex(p.glassColor);
      ringMat.color.setHex(p.ringColor);
      dustMat.color.setHex(p.dustColor);
      keyLight.color.setHex(p.keyLight);
      rimLight.color.setHex(p.rimLight);
      fillLight.color.setHex(p.fillLight);
      canvas.style.opacity = String(p.canvasOpacity);
    }

    canvas.style.transition = 'opacity 0.5s ease';
    applyPalette(getThemeKey());

    const themeObserver = new MutationObserver(() => {
      applyPalette(getThemeKey());
      if (prefersReducedMotion) renderer.render(scene, camera);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });

    // Smooth Pointer & Scroll Parallax + Drag-to-Inspect Interaction
    const pointer = { nx: 0, ny: 0, dragging: false, lastX: 0, lastY: 0 };
    let userYaw = 0;
    let userPitch = 0;
    let yawVel = 0;
    let pitchVel = 0;
    let scrollNorm = 0;

    window.addEventListener('pointermove', (e) => {
      const vw = Math.max(1, window.innerWidth);
      const vh = Math.max(1, window.innerHeight);
      pointer.nx = (e.clientX / vw) * 2 - 1;
      pointer.ny = (e.clientY / vh) * 2 - 1;

      if (pointer.dragging) {
        const dx = e.clientX - pointer.lastX;
        const dy = e.clientY - pointer.lastY;
        yawVel = Math.max(-0.06, Math.min(0.06, dx * 0.005));
        pitchVel = Math.max(-0.04, Math.min(0.04, dy * 0.004));
        userYaw += yawVel;
        userPitch = Math.max(-0.55, Math.min(0.55, userPitch + pitchVel));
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

    window.addEventListener('scroll', () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollNorm = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    }, { passive: true });

    window.addEventListener('resize', () => {
      updateLayout();
      if (prefersReducedMotion) renderer.render(scene, camera);
    }, { passive: true });

    const prefersReducedMotion = !!(
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
      return true;
    }

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    function animate(now) {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      if (!pointer.dragging) {
        userYaw += yawVel;
        userPitch += pitchVel;
        yawVel *= 0.92;
        pitchVel *= 0.92;
        userYaw *= 0.985;
        userPitch *= 0.985;
      }

      // Slow, regal breathing & sculptural parallax
      const idleYaw = Math.sin(elapsed * 0.42) * 0.22;
      const idlePitch = Math.cos(elapsed * 0.34) * 0.08;
      const floatY = Math.sin(elapsed * 0.75) * 0.11;

      const targetRotY = -0.22 + idleYaw + pointer.nx * 0.28 + userYaw + scrollNorm * 0.45;
      const targetRotX = 0.08 + idlePitch + pointer.ny * 0.18 + userPitch - scrollNorm * 0.18;

      sculptureGroup.rotation.y += (targetRotY - sculptureGroup.rotation.y) * Math.min(1, dt * 4.2);
      sculptureGroup.rotation.x += (targetRotX - sculptureGroup.rotation.x) * Math.min(1, dt * 4.2);

      const basePosY = window.innerWidth < 768 ? 0.25 : 0.05;
      sculptureGroup.position.y = basePosY + floatY;

      // Layered depth parallax: musical note floats slightly independently in Z & tilt
      noteMesh.position.z = 0.38 + Math.sin(elapsed * 1.1) * 0.035;
      noteMesh.rotation.z = Math.sin(elapsed * 0.55) * 0.025;

      // Slow gyroscopic drift on the orbital acoustic rings
      outerRing.rotation.z = 0.15 + elapsed * 0.08;
      innerRing.rotation.z = 0.42 - elapsed * 0.11;

      // Subtle ambient dust rotation
      dustPoints.rotation.y = elapsed * 0.025;
      dustPoints.rotation.x = Math.sin(elapsed * 0.15) * 0.05;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    }

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(animate);
      }
    });

    rafId = requestAnimationFrame(animate);
    return true;
  }

  // Minimal 2D Fallback if WebGL is disabled
  function initCanvas2DFallback(canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx || typeof Path2D === 'undefined') return;

    function draw() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, vw, vh);

      const isDark = getThemeKey() === 'dark';
      const size = Math.min(vw, vh) * (vw < 768 ? 0.62 : 0.48);
      const cx = vw < 768 ? vw * 0.5 : vw * 0.64;
      const cy = vh * 0.5;
      const scale = size / 600;

      ctx.save();
      ctx.translate(cx - 300 * scale, cy - 300 * scale);
      ctx.scale(scale, scale);

      ctx.fillStyle = isDark ? 'rgba(201, 123, 87, 0.18)' : 'rgba(124, 63, 35, 0.12)';
      ctx.fill(new Path2D(ICON_PLAY_PATH), 'evenodd');

      ctx.fillStyle = isDark ? 'rgba(255, 237, 228, 0.24)' : 'rgba(180, 106, 73, 0.18)';
      ctx.fill(new Path2D(ICON_NOTE_PATH), 'evenodd');

      ctx.restore();
    }

    draw();
    window.addEventListener('resize', draw, { passive: true });
  }

  function boot() {
    const canvas = document.getElementById('contourTideCanvas');
    if (!canvas) return;
    ensureThreeJS((THREE) => {
      if (!THREE || !initThreeBackground(THREE, canvas)) {
        initCanvas2DFallback(canvas);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
