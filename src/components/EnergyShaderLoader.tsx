import { useEffect, useRef, useState } from 'react'

interface EnergyShaderLoaderProps {
  isDark: boolean
}

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`

// Faithful recreation of PixelMusic's Energy Shader:
// warm glowing rotated squircle core + radial bloom + stippled halftone dot aura
const FRAG_SRC = `
precision mediump float;
varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_res;
uniform vec3 u_bg;
uniform vec3 u_coreA;
uniform vec3 u_coreB;
uniform vec3 u_glow;
uniform float u_reduced;

float sdRoundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);

  float t = u_reduced > 0.5 ? 0.0 : u_time;

  // Gentle breathing & organic rotation matching PixelMusic's Energy Shader
  float angle = 0.62 + sin(t * 0.9) * 0.14 + t * 0.22;
  float c = cos(angle);
  float s = sin(angle);
  vec2 p = mat2(c, -s, s, c) * uv;

  // Subtle organic wave along the squircle perimeter
  float wave = sin(p.x * 9.0 + t * 2.2) * cos(p.y * 9.0 - t * 1.8) * 0.008;
  float breathe = 1.0 + sin(t * 1.7) * 0.045;

  float d = sdRoundedBox(p, vec2(0.205 * breathe), 0.068 * breathe) + wave;

  // Warm diagonal energy gradient inside the core
  float grad = clamp((p.x + p.y) * 1.8 + 0.5 + sin(t * 1.3) * 0.12, 0.0, 1.0);
  vec3 coreColor = mix(u_coreA, u_coreB, grad);

  // Soft interior highlight
  float innerGlow = smoothstep(0.18, -0.14, d);
  coreColor += vec3(0.12, 0.06, 0.02) * innerGlow * (0.85 + 0.15 * sin(t * 2.4));

  // Crisp-soft core mask
  float coreMask = 1.0 - smoothstep(-0.008, 0.022, d);

  // Soft ambient halo
  float halo = exp(-max(d, 0.0) * 9.5) * 0.68;

  // Signature stippled halftone dot-matrix aura around the perimeter
  float gridScale = 64.0;
  vec2 cell = fract(gl_FragCoord.xy / (min(u_res.x, u_res.y) / gridScale)) - 0.5;
  float dotDist = length(cell);
  float auraBand = smoothstep(0.135, 0.005, max(d, 0.0)) * smoothstep(-0.015, 0.012, d);
  float dotRadius = auraBand * 0.44;
  float halftone = (1.0 - smoothstep(dotRadius - 0.08, dotRadius + 0.08, dotDist)) * auraBand;

  vec3 col = u_bg;
  col = mix(col, u_glow, clamp(halo, 0.0, 0.85));
  col = mix(col, mix(u_coreA, u_glow, 0.35), clamp(halftone * 0.85, 0.0, 0.9));
  col = mix(col, coreColor, coreMask);

  gl_FragColor = vec4(col, 1.0);
}
`

export function EnergyShaderLoader({ isDark }: EnergyShaderLoaderProps) {
  const [phase, setPhase] = useState<'visible' | 'exiting' | 'gone'>('visible')
  const [fallbackMode, setFallbackMode] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const minDuration = reduced ? 240 : 850
    const maxDuration = reduced ? 500 : 1800
    const start = performance.now()
    let exitTimer: ReturnType<typeof setTimeout> | undefined
    let goneTimer: ReturnType<typeof setTimeout> | undefined
    let finished = false

    const triggerExit = () => {
      if (finished) return
      finished = true
      const elapsed = performance.now() - start
      const wait = Math.max(0, minDuration - elapsed)
      exitTimer = setTimeout(() => {
        setPhase('exiting')
        goneTimer = setTimeout(() => {
          setPhase('gone')
        }, reduced ? 220 : 440)
      }, wait)
    }

    if (document.readyState === 'complete') {
      triggerExit()
    } else {
      window.addEventListener('load', triggerExit, { once: true })
    }

    const hardCap = setTimeout(triggerExit, maxDuration)

    return () => {
      window.removeEventListener('load', triggerExit)
      clearTimeout(hardCap)
      if (exitTimer) clearTimeout(exitTimer)
      if (goneTimer) clearTimeout(goneTimer)
    }
  }, [])

  useEffect(() => {
    if (phase === 'gone') return
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl', { alpha: false, antialias: true, powerPreference: 'low-power' })
    if (!gl) {
      setFallbackMode(true)
      return
    }

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)
      if (!sh) return null
      gl.shaderSource(sh, src)
      gl.compileShader(sh)
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh)
        return null
      }
      return sh
    }

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC)
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC)
    if (!vs || !fs) {
      setFallbackMode(true)
      return
    }

    const prog = gl.createProgram()
    if (!prog) {
      setFallbackMode(true)
      return
    }
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setFallbackMode(true)
      return
    }

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)

    const aPos = gl.getAttribLocation(prog, 'a_pos')
    const uTime = gl.getUniformLocation(prog, 'u_time')
    const uRes = gl.getUniformLocation(prog, 'u_res')
    const uBg = gl.getUniformLocation(prog, 'u_bg')
    const uCoreA = gl.getUniformLocation(prog, 'u_coreA')
    const uCoreB = gl.getUniformLocation(prog, 'u_coreB')
    const uGlow = gl.getUniformLocation(prog, 'u_glow')
    const uReduced = gl.getUniformLocation(prog, 'u_reduced')

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const size = Math.round(240 * dpr)
    canvas.width = size
    canvas.height = size
    gl.viewport(0, 0, size, size)

    gl.useProgram(prog)
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    // Theme-matched colors aligned with PixelMusic's Material You warm palette
    if (isDark) {
      gl.uniform3f(uBg, 25 / 255, 19 / 255, 17 / 255) // #191311
      gl.uniform3f(uCoreA, 255 / 255, 134 / 255, 66 / 255) // warm tangerine
      gl.uniform3f(uCoreB, 255 / 255, 196 / 255, 140 / 255) // soft peach highlight
      gl.uniform3f(uGlow, 214 / 255, 108 / 255, 58 / 255) // terracotta bloom
    } else {
      gl.uniform3f(uBg, 250 / 255, 245 / 255, 239 / 255) // #faf5ef
      gl.uniform3f(uCoreA, 236 / 255, 114 / 255, 56 / 255) // vibrant terracotta-orange
      gl.uniform3f(uCoreB, 255 / 255, 184 / 255, 122 / 255) // warm apricot
      gl.uniform3f(uGlow, 243 / 255, 158 / 255, 108 / 255) // soft peach aura
    }
    gl.uniform2f(uRes, size, size)
    gl.uniform1f(uReduced, reduced ? 1.0 : 0.0)

    let rafId = 0
    const t0 = performance.now()

    const render = (now: number) => {
      gl.uniform1f(uTime, (now - t0) * 0.001)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      if (!reduced) {
        rafId = requestAnimationFrame(render)
      }
    }

    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      gl.deleteBuffer(buf)
      gl.deleteProgram(prog)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [isDark, phase])

  if (phase === 'gone') return null

  return (
    <div
      className={`pm-loader${phase === 'exiting' ? ' is-exiting' : ''}`}
      role="status"
      aria-label="Loading PixelMusic"
    >
      <div className="pm-loader-stage">
        {fallbackMode ? (
          <div className="pm-energy-fallback" aria-hidden="true" />
        ) : (
          <canvas
            ref={canvasRef}
            className="pm-energy-canvas"
            width={240}
            height={240}
            aria-hidden="true"
          />
        )}
        <div className="pm-loader-brand">
          <img
            src="./Gemini_Generated_Image_9tunck9tunck9tun.png"
            alt=""
            width={32}
            height={32}
            className="pm-loader-icon"
          />
          <span className="pm-loader-name">PixelMusic</span>
          <span className="pm-eq-bars" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
        </div>
        <p className="pm-loader-sub">Material 3 Expressive · Android</p>
      </div>
    </div>
  )
}
