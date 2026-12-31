import { useEffect, useRef, useState } from 'react'

export interface ElasticGalleryItem {
  id: string
  title: string
  category: string
  src: string
  alt: string
}

interface ElasticGalleryProps {
  items: ElasticGalleryItem[]
  initialActiveId?: string
}

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

// Keep decoded Image objects pinned in memory so sliding never triggers async re-decode black flashes
const preloadedImages = new Map<string, HTMLImageElement>()

function preloadAndDecode(src: string) {
  if (typeof window === 'undefined' || preloadedImages.has(src)) return
  const img = new Image()
  img.decoding = 'sync'
  img.src = src
  preloadedImages.set(src, img)
  if (typeof img.decode === 'function') {
    img.decode().catch(() => {
      // ignore decode interruptions
    })
  }
}

export function ElasticGallery({ items, initialActiveId }: ElasticGalleryProps) {
  const defaultSrc =
    items.find((item) => item.id === initialActiveId)?.src ?? items[0]?.src ?? null
  const [activeSrc, setActiveSrc] = useState<string | null>(defaultSrc)
  const [previewItem, setPreviewItem] = useState<ElasticGalleryItem | null>(null)
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)
  const didSwipeRef = useRef(false)

  // Eagerly preload & decode every screenshot once so all slides are GPU-ready
  useEffect(() => {
    items.forEach((item) => preloadAndDecode(item.src))
  }, [items])

  useEffect(() => {
    if (!items.some((item) => item.src === activeSrc)) {
      const nextDefault =
        items.find((item) => item.id === initialActiveId)?.src ?? items[0]?.src ?? null
      setActiveSrc(nextDefault)
    }
  }, [items, initialActiveId, activeSrc])

  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.src === activeSrc),
  )
  const activeItem = items[activeIndex]

  // Keep at most 5 cards expanded in the strip, while keeping ALL cards mounted
  // so sliding never unmounts/remounts <img> nodes or flashes black.
  const MAX_VISIBLE = 5
  const windowStart =
    items.length <= MAX_VISIBLE
      ? 0
      : Math.max(0, Math.min(items.length - MAX_VISIBLE, activeIndex - Math.floor(MAX_VISIBLE / 2)))
  const windowEnd = Math.min(items.length - 1, windowStart + MAX_VISIBLE - 1)

  const stepActive = (delta: number) => {
    if (!items.length) return
    const nextIdx = (activeIndex + delta + items.length) % items.length
    const nextItem = items[nextIdx]
    if (nextItem) {
      setActiveSrc(nextItem.src)
      if (previewItem) setPreviewItem(nextItem)
    }
  }

  useEffect(() => {
    if (!previewItem) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewItem(null)
      else if (e.key === 'ArrowRight') stepActive(1)
      else if (e.key === 'ArrowLeft') stepActive(-1)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [previewItem, activeIndex, items])

  const handleTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0]
    if (!t) return
    touchStartRef.current = { x: t.clientX, y: t.clientY }
    didSwipeRef.current = false
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartRef.current
    const t = e.changedTouches[0]
    touchStartRef.current = null
    if (!start || !t) return

    const dx = t.clientX - start.x
    const dy = t.clientY - start.y
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
      didSwipeRef.current = true
      stepActive(dx < 0 ? 1 : -1)
    }
  }

  const numStr = (activeIndex + 1 < 10 ? '0' : '') + (activeIndex + 1)
  const totalStr = (items.length < 10 ? '0' : '') + items.length

  return (
    <>
      <div className="w-full py-2">
        {/* Keep every slide mounted and collapse out-of-window slides to 0px so sliding is instant with zero black frames */}
        <div
          className="mx-auto flex h-[450px] w-full touch-pan-y flex-row sm:h-[520px] md:h-[580px]"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {items.map((item, idx) => {
            const isVisible = idx >= windowStart && idx <= windowEnd
            const isLastVisible = idx === windowEnd
            const isActive = activeIndex === idx
            return (
              <div
                key={item.src}
                role="button"
                tabIndex={isVisible ? 0 : -1}
                aria-hidden={!isVisible}
                aria-pressed={isActive}
                aria-label={`${item.title} — ${item.category}`}
                onMouseEnter={() => {
                  if (isVisible) setActiveSrc(item.src)
                }}
                onFocus={() => {
                  if (isVisible) setActiveSrc(item.src)
                }}
                onClick={() => {
                  if (!isVisible) return
                  if (didSwipeRef.current) {
                    didSwipeRef.current = false
                    return
                  }
                  if (isActive) {
                    setPreviewItem(item)
                  } else {
                    setActiveSrc(item.src)
                  }
                }}
                onKeyDown={(e) => {
                  if (!isVisible) return
                  if (e.key === 'ArrowRight') {
                    e.preventDefault()
                    stepActive(1)
                  } else if (e.key === 'ArrowLeft') {
                    e.preventDefault()
                    stepActive(-1)
                  } else if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    if (isActive) {
                      setPreviewItem(item)
                    } else {
                      setActiveSrc(item.src)
                    }
                  }
                }}
                className={cn(
                  'relative min-w-0 overflow-hidden rounded-[22px] bg-[var(--dp-basin-card,#241c19)] outline-none md:rounded-[26px]',
                  'transition-[flex,opacity,margin,filter,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                  isVisible
                    ? cn(
                        'cursor-pointer opacity-100',
                        !isLastVisible && 'mr-1.5 md:mr-3',
                        isActive
                          ? 'flex-[5.5] shadow-[0_14px_34px_-12px_rgba(0,0,0,0.45)] ring-1 ring-white/15 brightness-100 md:flex-[3.5]'
                          : 'flex-[0.65] brightness-[0.82] hover:brightness-95 md:flex-[1]',
                      )
                    : 'pointer-events-none mr-0 flex-[0_0_0px] opacity-0',
                )}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="eager"
                  decoding="sync"
                  draggable={false}
                  className={cn(
                    'h-full w-full select-none object-cover object-center [backface-visibility:hidden]',
                    'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    isActive ? 'scale-100' : 'scale-[1.03]',
                  )}
                />
              </div>
            )
          })}
        </div>

        {/* Clean caption, interactive step pills & prev/next controls below the gallery */}
        {activeItem && (
          <div className="m3-carousel-footer">
            <div className="m3-carousel-status" aria-live="polite">
              <span className="m3-status-badge">{numStr} / {totalStr}</span>
              <span className="m3-status-title">{activeItem.title}</span>
            </div>

            {items.length > 1 && (
              <div className="hidden items-center gap-1.5 sm:flex" role="tablist" aria-label="Select screenshot">
                {items.map((item, idx) => {
                  const isCurrent = idx === activeIndex
                  return (
                    <button
                      key={item.src}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`Show ${item.title}`}
                      onClick={() => setActiveSrc(item.src)}
                      className={cn(
                        'm3-dot h-2 rounded-full transition-all duration-300',
                        isCurrent
                          ? 'w-6 bg-[var(--dp-color-art-accent,#c46b45)]'
                          : 'w-2 bg-[var(--dp-color-on-surface-variant,rgba(160,140,130,0.45))] opacity-45 hover:opacity-80',
                      )}
                    />
                  )
                })}
              </div>
            )}

            <div className="m3-carousel-nav-buttons">
              <button
                type="button"
                className="m3-carousel-fab prev-fab"
                aria-label="Previous screenshot"
                onClick={() => stepActive(-1)}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
                </svg>
              </button>
              <button
                type="button"
                className="m3-carousel-fab next-fab"
                aria-label="Next screenshot"
                onClick={() => stepActive(1)}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Full-Screen Screenshot Lightbox */}
      {previewItem && (
        <div
          className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={previewItem.title}
          onClick={() => setPreviewItem(null)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="relative flex max-h-[90vh] flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={previewItem.src}
              alt={previewItem.alt}
              decoding="sync"
              draggable={false}
              className="max-h-[80vh] w-auto rounded-[24px] shadow-2xl"
            />
            <div className="flex items-center gap-2 rounded-full bg-[#241c19] px-4 py-2 text-sm font-semibold text-[#f7ede7]">
              <button
                type="button"
                aria-label="Previous screenshot"
                onClick={() => stepActive(-1)}
                className="rounded-full px-2 py-1 text-xs font-bold text-[#f3b79b] hover:bg-white/10"
              >
                ‹
              </button>
              <span>{previewItem.title}</span>
              <button
                type="button"
                aria-label="Next screenshot"
                onClick={() => stepActive(1)}
                className="rounded-full px-2 py-1 text-xs font-bold text-[#f3b79b] hover:bg-white/10"
              >
                ›
              </button>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="ml-1 rounded-full bg-[#f3b79b] px-3 py-1 text-xs font-bold text-[#2b1207]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
