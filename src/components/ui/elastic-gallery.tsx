import { useEffect, useState } from 'react'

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

  useEffect(() => {
    if (!items.some((item) => item.id === activeId)) {
      setActiveId(initialActiveId ?? items[0]?.id ?? null)
    }
  }, [items, initialActiveId, activeId])

  useEffect(() => {
    if (!previewItem) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewItem(null)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [previewItem])

  return (
    <>
      <div className="w-full py-2">
        <div className="mx-auto flex h-[540px] w-full flex-col gap-2.5 md:h-[580px] md:flex-row md:gap-3.5">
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
                  if (isActive) {
                    setPreviewItem(item)
                  } else {
                    setActiveId(item.id)
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    if (isActive) {
                      setPreviewItem(item)
                    } else {
                      setActiveId(item.id)
                    }
                  }
                }}
                className={cn(
                  'relative cursor-pointer overflow-hidden rounded-[24px] bg-[#191311] outline-none',
                  'transition-[flex,filter] duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]',
                  isActive ? 'flex-[4.5] md:flex-[4]' : 'flex-[1]',
                  isActive ? 'brightness-100' : 'brightness-[0.6] hover:brightness-[0.78]',
                )}
              >
                {/* Background Screenshot Layer */}
                <div className="absolute inset-0 h-full w-full">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      'h-full w-full object-cover object-top transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)]',
                      isActive ? 'scale-100' : 'scale-110',
                    )}
                  />
                  {/* Gradient Scrim for Text Readability */}
                  <div
                    className={cn(
                      'absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10 transition-opacity duration-500',
                      isActive ? 'opacity-100' : 'opacity-65',
                    )}
                  />
                </div>

                {/* Content Container */}
                <div className="absolute inset-0 flex h-full flex-col justify-end p-4 md:p-7">
                  {/* Active Content */}
                  <div
                    className={cn(
                      'flex flex-col gap-1.5 transition-all duration-500',
                      isActive
                        ? 'translate-y-0 opacity-100 delay-150'
                        : 'pointer-events-none translate-y-10 opacity-0',
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md md:px-3 md:text-xs">
                        {item.category}
                      </span>
                    </div>

                    <h3
                      className="text-xl font-bold leading-tight tracking-tight text-white md:text-3xl"
                      style={{ color: '#ffffff' }}
                    >
                      {item.title}
                    </h3>

                    <div className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-white/85 md:mt-2 md:text-xs">
                      <span>Full Preview</span>
                      <svg
                        width="14"
                        height="14"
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

                  {/* Inactive Content: Vertical Title (Desktop) / Compact Row Label (Mobile) */}
                  <div
                    className={cn(
                      'pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between transition-all duration-400 md:inset-x-auto md:bottom-7 md:left-1/2 md:-translate-x-1/2',
                      isActive ? 'scale-75 opacity-0' : 'opacity-100 delay-200',
                    )}
                  >
                    {/* Desktop: Vertical Title */}
                    <span className="hidden whitespace-nowrap text-base font-bold uppercase tracking-widest text-white/95 [writing-mode:vertical-rl] md:block">
                      {item.title}
                    </span>

                    {/* Mobile: Number + Title on the collapsed strip */}
                    <span className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-white md:hidden">
                      <span className="opacity-70">{item.id}</span>
                      <span className="truncate">{item.title}</span>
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
        >
          <div
            className="relative flex max-h-[90vh] flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={previewItem.src}
              alt={previewItem.alt}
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
