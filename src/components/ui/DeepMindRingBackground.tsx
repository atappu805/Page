import { useEffect, useRef, useState } from 'react'
import deepmindRingEngine, { setThemeMode, type DeepMindRingHandle } from '../../lib/deepmindRingEngine'

export function DeepMindRingBackground({ isDark }: { isDark: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const isDarkRef = useRef(isDark)
  isDarkRef.current = isDark
  const [webglFailed, setWebglFailed] = useState(false)

  useEffect(() => {
    setThemeMode(isDark)
  }, [isDark])

  useEffect(() => {
    const root = containerRef.current
    if (!root) return

    const controller = new AbortController()
    let handle: DeepMindRingHandle | null = null
    let disposed = false

    const reducedMotionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const initialReducedMotion = reducedMotionQuery?.matches ?? false

    const handleVisibilityChange = () => {
      if (!handle || disposed) return
      if (document.hidden) {
        handle.pause()
      } else {
        handle.resume()
      }
    }

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (!handle || disposed) return
      handle.update({ reducedMotion: event.matches })
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    reducedMotionQuery?.addEventListener?.('change', handleMotionChange)

    setThemeMode(isDarkRef.current)

    deepmindRingEngine
      .mount({
        root,
        signal: controller.signal,
        config: {
          lockup: 'none',
          lockup_position: 'follow',
          position_x: 0,
          position_y: 0,
          zoom: 100,
        },
        colorMode: isDarkRef.current ? 'dark' : 'light',
        reducedMotion: initialReducedMotion,
        lowPower: false,
        hasPoster: false,
      })
      .then((mounted) => {
        if (disposed || controller.signal.aborted) {
          mounted?.destroy()
          return
        }
        handle = mounted
        if (handle) {
          setWebglFailed(false)
          setThemeMode(isDarkRef.current)
          if (!document.hidden) {
            handle.resume()
          }
        } else {
          setWebglFailed(true)
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted && err?.name !== 'AbortError') {
          console.warn('[DeepMindRingBackground] WebGL2 ring failed to mount:', err)
          setWebglFailed(true)
        }
      })

    return () => {
      disposed = true
      controller.abort()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      reducedMotionQuery?.removeEventListener?.('change', handleMotionChange)
      handle?.destroy()
      handle = null
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="ribbon-bg-layer pointer-events-none fixed left-0 right-0 top-0 z-0 overflow-hidden"
      style={{ backgroundColor: isDark ? '#191311' : '#faf5ef' }}
    >
      <div ref={containerRef} className="absolute inset-0 h-full w-full" />
      {webglFailed && (
        <div
          className="absolute inset-0 h-full w-full"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 50% 52%, rgba(25,19,17,0) 24%, rgba(243,183,155,0.52) 32%, rgba(196,107,69,0.28) 38%, rgba(124,63,35,0.12) 52%, rgba(25,19,17,0) 70%)'
              : 'radial-gradient(circle at 50% 52%, rgba(250,245,239,0) 24%, rgba(180,106,73,0.30) 32%, rgba(232,168,136,0.22) 39%, rgba(248,216,196,0.14) 52%, rgba(250,245,239,0) 70%)',
          }}
        />
      )}
    </div>
  )
}
