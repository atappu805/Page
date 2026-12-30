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

export function ElasticGallery({ items, initialActiveId }: ElasticGalleryProps) {
  const defaultId = initialActiveId ?? items[0]?.id ?? null
  const [activeId, setActiveId] = useState<string | null>(defaultId)
  const [previewItem, setPreviewItem] = useState<ElasticGalleryItem | null>(null)
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)
  const didSwipeRef = useRef(false)

  useEffect(() => {
    if (!items.some((item) => item.id === activeId)) {
      setActiveId(initialActiveId ?? items[0]?.id ?? null)
    }
  }, [items, initialActiveId, activeId])

  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === activeId),
  )
  const activeItem = items[activeIndex]

  // Keep at most 5 cards in the elastic strip at once (sliding window for All 18)
  const MAX_VISIBLE = 5
  const windowStart =
    items.length <= MAX_VISIBLE
      ? 0
      : Math.max(0, Math.min(items.length - MAX_VISIBLE, activeIndex - Math.floor(MAX_VISIBLE / 2)))
  const visibleItems =
    items.length <= MAX_VISIBLE ? items : items.slice(windowStart, windowStart + MAX_VISIBLE)

  const stepActive = (delta: number) => {
    if (!items.length) return
    const nextIdx = Math.max(0, Math.min(items.length - 1, activeIndex + delta))
    const nextItem = items[nextIdx]
    if (nextItem) {
      setActiveId(nextItem.id)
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
        {/* Always horizontal flex-row so 9:20 vertical phone screenshots display cleanly on mobile & desktop */}
        <div
          className="mx-auto flex h-[450px] w-full touch-pan-y flex-row gap-1.5 sm:h-[520px] md:h-[580px] md:gap-3"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {visibleItems.map((item) => {
            const isActive = activeId === item.id
            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                aria-label={`${item.title} — ${item.category}`}
                onMouseEnter={() => setActiveId(item.id)}
                onFocus={() => setActiveId(item.id)}
                onClick={() => {
                  if (didSwipeRef.current) {
                    didSwipeRef.current = false
                    return
                  }
                  if (isActive) {
                    setPreviewItem(item)
                  } else {
                    setActiveId(item.id)
                  }
                }}
                onKeyDown={(e) => {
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
                      setActiveId(item.id)
                    }
                  }
                }}
                className={cn(
                  'relative min-w-0 cursor-pointer overflow-hidden rounded-[22px] bg-[#191311] outline-none md:rounded-[26px]',
                  'transition-[flex,filter] duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]',
                  isActive ? 'flex-[5.5] md:flex-[3.5]' : 'flex-[0.65] md:flex-[1]',
                  isActive ? 'brightness-100' : 'brightness-75 hover:brightness-90',
                )}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className={cn(
                    'h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]',
                    isActive ? 'scale-100' : 'scale-105',
                  )}
                />
              </div>
            )
          })}
        </div>

        {/* Clean caption & step counter below the gallery (zero overlay on screenshots) */}
        {activeItem && (
          <div className="m3-carousel-footer">
            <div className="m3-carousel-status" aria-live="polite">
              <span className="m3-status-badge">{numStr} / {totalStr}</span>
              <span className="m3-status-title">{activeItem.title}</span>
            </div>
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
              draggable={false}
              className="max-h-[80vh] w-auto rounded-[24px] shadow-2xl"
            />
            <div className="flex items-center gap-3 rounded-full bg-[#241c19] px-5 py-2 text-sm font-semibold text-[#f7ede7]">
              <span>{previewItem.title}</span>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="ml-2 rounded-full bg-[#f3b79b] px-3 py-1 text-xs font-bold text-[#2b1207]"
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
