import { useEffect, useRef } from 'react'

export type M3ShapeName = 'circle' | 'squircle' | 'cookie4' | 'clover4' | 'softBurst' | 'pill'

const SEGMENTS = 16
const DT = (Math.PI * 2) / SEGMENTS
const HANDLE_SCALE = (DT / 3) * (((4 / 3) * Math.tan(DT / 4)) / (DT / 2))

function buildPolarBezier(rFn: (t: number) => number): number[] {
  const eps = 1e-4
  const pos = (t: number): [number, number] => {
    const r = rFn(t)
    return [50 + r * Math.cos(t), 50 + r * Math.sin(t)]
  }
  const deriv = (t: number): [number, number] => {
    const [x1, y1] = pos(t - eps)
    const [x2, y2] = pos(t + eps)
    return [(x2 - x1) / (2 * eps), (y2 - y1) / (2 * eps)]
  }

  const [x0, y0] = pos(0)
  const coords: number[] = [x0, y0]
  for (let i = 0; i < SEGMENTS; i++) {
    const t0 = i * DT
    const t1 = (i + 1) * DT
    const [p0x, p0y] = pos(t0)
    const [p1x, p1y] = pos(t1)
    const [d0x, d0y] = deriv(t0)
    const [d1x, d1y] = deriv(t1)
    coords.push(
      p0x + d0x * HANDLE_SCALE,
      p0y + d0y * HANDLE_SCALE,
      p1x - d1x * HANDLE_SCALE,
      p1y - d1y * HANDLE_SCALE,
      p1x,
      p1y,
    )
  }
  return coords
}

const M3_SHAPES: Record<M3ShapeName, number[]> = {
  circle: buildPolarBezier(() => 43),
  squircle: buildPolarBezier(
    (t) => 42 / Math.pow(Math.pow(Math.abs(Math.cos(t)), 3.6) + Math.pow(Math.abs(Math.sin(t)), 3.6), 1 / 3.6),
  ),
  cookie4: buildPolarBezier((t) => 38.5 + 6.8 * Math.cos(4 * t)),
  clover4: buildPolarBezier((t) => 36.5 - 9.2 * Math.cos(4 * t)),
  softBurst: buildPolarBezier((t) => 39.2 + 5.8 * Math.cos(8 * t)),
  pill: buildPolarBezier((t) => 38 + 7.5 * Math.cos(2 * (t - Math.PI / 4))),
}

function coordsToPath(coords: number[]): string {
  let d = `M ${coords[0].toFixed(2)} ${coords[1].toFixed(2)}`
  for (let i = 2; i < coords.length; i += 6) {
    d += ` C ${coords[i].toFixed(2)} ${coords[i + 1].toFixed(2)}, ${coords[i + 2].toFixed(2)} ${coords[i + 3].toFixed(2)}, ${coords[i + 4].toFixed(2)} ${coords[i + 5].toFixed(2)}`
  }
  return d + ' Z'
}

export const M3_DEFAULT_SEQUENCE: M3ShapeName[] = [
  'softBurst',
  'cookie4',
  'clover4',
  'squircle',
  'pill',
  'circle',
]

interface M3MorphShapeProps {
  /** Target shape when controlled externally (e.g. light/dark toggle) */
  shape?: M3ShapeName
  /** Optional auto-cycling sequence of M3E shapes */
  sequence?: M3ShapeName[]
  /** Milliseconds between morphs when using sequence (default 2200) */
  intervalMs?: number
  /** Gentle quarter-turn spin on each morph step */
  rotateOnMorph?: boolean
  /** External trigger counter to advance sequence immediately on tap/click */
  stepTrigger?: number
  className?: string
  size?: number
}

export function M3MorphShape({
  shape,
  sequence,
  intervalMs = 2200,
  rotateOnMorph = false,
  stepTrigger = 0,
  className = '',
  size,
}: M3MorphShapeProps) {
  const pathRef = useRef<SVGPathElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  const initialName: M3ShapeName = shape ?? sequence?.[0] ?? 'cookie4'
  const stateRef = useRef({
    from: M3_SHAPES[initialName],
    to: M3_SHAPES[initialName],
    current: M3_SHAPES[initialName].slice(),
    progress: 1,
    velocity: 0,
    rotFrom: 0,
    rotTo: 0,
    rotCurrent: 0,
    seqIndex: 0,
    rafId: 0,
    lastTime: 0,
  })

  const startMorphTo = (nextName: M3ShapeName, addRotation: boolean) => {
    const st = stateRef.current
    const reduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

    st.from = st.current.slice()
    st.to = M3_SHAPES[nextName]
    st.rotFrom = st.rotCurrent
    if (addRotation && !reduced) {
      st.rotTo = st.rotCurrent + 45
    }

    if (reduced) {
      st.current = st.to.slice()
      st.progress = 1
      st.velocity = 0
      if (pathRef.current) pathRef.current.setAttribute('d', coordsToPath(st.current))
      return
    }

    st.progress = 0
    st.velocity = 0
    st.lastTime = performance.now()

    if (st.rafId) cancelAnimationFrame(st.rafId)

    // Material 3 Expressive spring (stiffness=220, dampingRatio=0.62)
    const stiffness = 220
    const damping = 2 * 0.62 * Math.sqrt(stiffness)

    const tick = (now: number) => {
      const dt = Math.min((now - st.lastTime) / 1000, 0.032)
      st.lastTime = now

      const force = stiffness * (1 - st.progress) - damping * st.velocity
      st.velocity += force * dt
      st.progress += st.velocity * dt

      const t = st.progress
      const len = st.from.length
      for (let i = 0; i < len; i++) {
        st.current[i] = st.from[i] + (st.to[i] - st.from[i]) * t
      }
      st.rotCurrent = st.rotFrom + (st.rotTo - st.rotFrom) * t

      if (pathRef.current) {
        pathRef.current.setAttribute('d', coordsToPath(st.current))
      }
      if (svgRef.current && addRotation) {
        svgRef.current.style.transform = `rotate(${st.rotCurrent.toFixed(2)}deg)`
      }

      if (Math.abs(1 - st.progress) > 0.002 || Math.abs(st.velocity) > 0.002) {
        st.rafId = requestAnimationFrame(tick)
      } else {
        st.progress = 1
        st.velocity = 0
        st.current = st.to.slice()
        st.rotCurrent = st.rotTo
        if (pathRef.current) pathRef.current.setAttribute('d', coordsToPath(st.current))
        if (svgRef.current && addRotation) {
          svgRef.current.style.transform = `rotate(${st.rotCurrent.toFixed(2)}deg)`
        }
        st.rafId = 0
      }
    }

    st.rafId = requestAnimationFrame(tick)
  }

  // Controlled shape change
  useEffect(() => {
    if (!shape) return
    if (stateRef.current.to !== M3_SHAPES[shape]) {
      startMorphTo(shape, rotateOnMorph)
    }
  }, [shape, rotateOnMorph])

  // Auto-cycling sequence
  useEffect(() => {
    if (!sequence || sequence.length < 2) return
    const reduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const id = window.setInterval(() => {
      const st = stateRef.current
      st.seqIndex = (st.seqIndex + 1) % sequence.length
      startMorphTo(sequence[st.seqIndex], rotateOnMorph)
    }, intervalMs)

    return () => window.clearInterval(id)
  }, [sequence, intervalMs, rotateOnMorph])

  // Manual tap/click step trigger
  useEffect(() => {
    if (!sequence || sequence.length < 2 || stepTrigger === 0) return
    const st = stateRef.current
    st.seqIndex = (st.seqIndex + 1) % sequence.length
    startMorphTo(sequence[st.seqIndex], rotateOnMorph)
  }, [stepTrigger])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (stateRef.current.rafId) cancelAnimationFrame(stateRef.current.rafId)
    }
  }, [])

  return (
    <svg
      ref={svgRef}
      className={`m3-shape-svg ${className}`.trim()}
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path ref={pathRef} d={coordsToPath(M3_SHAPES[initialName])} fill="currentColor" />
    </svg>
  )
}
