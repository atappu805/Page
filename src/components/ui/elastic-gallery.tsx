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

  const stepActive = (delta: number) => {
    if (!items.length) return
    const idx = items.findIndex((item) => item.id === activeId)
    const cur = idx === -1 ? 0 : idx
    const nextIdx = Math.max(0, Math.min(items.length - 1, cur + delta))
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
  }, [previewItem, activeId, items])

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

  return (
    <>
      <div className="w-full py-2">
        {/* Always horizontal flex-row so 9:20 vertical phone screenshots display cleanly on mobile & desktop */}
        <div
          className="mx-auto flex h-[450px] w-full touch-pan-y flex-row gap-1.5 sm:h-[520px] md:h-[580px] md:gap-3"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {items.map((item) => {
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
                  isActive ? 'brightness-100' : 'brightness-90 hover:brightness-100',
                )}
              >
                {/* Background Screenshot Layer */}
                <div className="absolute inset-0 h-full w-full">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className={cn(
                      'h-full w-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)]',
                      isActive ? 'scale-100' : 'scale-105',
                    )}
                  />
                  {/* Scrim: dark tint on collapsed strips so white labels stay readable over light screenshots */}
                  <div
                    className={cn(
                      'absolute inset-0 transition-opacity duration-500',
                      isActive
                        ? 'bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-100'
                        : 'bg-black/55 opacity-100',
                    )}
                  />
                </div>

                {/* Content Container */}
                <div className="absolute inset-0 flex h-full flex-col justify-end p-3.5 md:p-6">
                  {/* Active Content */}
                  <div
                    className={cn(
                      'flex flex-col gap-1 transition-all duration-500 md:gap-1.5',
                      isActive
                        ? 'translate-y-0 opacity-100 delay-150'
                        : 'pointer-events-none translate-y-8 opacity-0',
                    )}
                  >
                    <div className="flex items-center">
                      <span className="rounded-full bg-black/45 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white backdrop-blur-md md:px-3 md:py-1 md:text-xs">
                        {item.category}
                      </span>
                    </div>

                    <h3
                      className="text-lg font-bold leading-tight tracking-tight text-white md:text-3xl"
                      style={{ color: '#ffffff' }}
                    >
                      {item.title}
                    </h3>

                    <div className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-widest text-white/90 md:mt-1.5 md:text-xs">
                      <span>Full Preview</span>
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </div>
                  </div>

                  {/* Inactive Content: Clean Vertical Title on both Mobile & Desktop */}
                  <div
                    className={cn(
                      'pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 transition-all duration-300 md:bottom-7',
                      isActive ? 'scale-75 opacity-0' : 'opacity-100 delay-200',
                    )}
                  >
                    <span className="block whitespace-nowrap text-[11px] font-bold uppercase tracking-widest text-white [writing-mode:vertical-rl] md:text-base">
                      {item.title}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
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
