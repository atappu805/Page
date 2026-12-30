import { useEffect } from 'react'

const MORPH_SHAPES = [
  [89.0, 50.0, 89.0, 61.8, 89.1, 73.8, 81.5, 81.5, 73.8, 89.1, 61.8, 89.0, 50.0, 89.0, 38.2, 89.0, 26.2, 89.1, 18.5, 81.5, 10.9, 73.8, 11.0, 61.8, 11.0, 50.0, 11.0, 38.2, 10.9, 26.2, 18.5, 18.5, 26.2, 10.9, 38.2, 11.0, 50.0, 11.0, 61.8, 11.0, 73.8, 10.9, 81.5, 18.5, 89.1, 26.2, 89.0, 38.2, 89.0, 50.0],
  [94.2, 50.0, 94.2, 64.5, 91.5, 71.0, 81.3, 81.3, 71.0, 91.5, 64.5, 94.2, 50.0, 94.2, 35.5, 94.2, 29.0, 91.5, 18.7, 81.3, 8.5, 71.0, 5.8, 64.5, 5.8, 50.0, 5.8, 35.5, 8.5, 29.0, 18.7, 18.7, 29.0, 8.5, 35.5, 5.8, 50.0, 5.8, 64.5, 5.8, 71.0, 8.5, 81.3, 18.7, 91.5, 29.0, 94.2, 35.5, 94.2, 50.0],
  [95.0, 50.0, 95.0, 66.5, 69.4, 58.8, 64.1, 64.1, 58.8, 69.4, 66.5, 95.0, 50.0, 95.0, 33.5, 95.0, 41.2, 69.4, 35.9, 64.1, 30.6, 58.8, 5.0, 66.5, 5.0, 50.0, 5.0, 33.5, 30.6, 41.2, 35.9, 35.9, 41.2, 30.6, 33.5, 5.0, 50.0, 5.0, 66.5, 5.0, 58.8, 30.6, 64.1, 35.9, 69.4, 41.2, 95.0, 33.5, 95.0, 50.0],
  [92.0, 50.0, 92.0, 61.1, 87.5, 71.8, 79.7, 79.7, 71.8, 87.5, 61.1, 92.0, 50.0, 92.0, 38.9, 92.0, 28.2, 87.5, 20.3, 79.7, 12.5, 71.8, 8.0, 61.1, 8.0, 50.0, 8.0, 38.9, 12.5, 28.2, 20.3, 20.3, 28.2, 12.5, 38.9, 8.0, 50.0, 8.0, 61.1, 8.0, 71.8, 12.5, 79.7, 20.3, 87.5, 28.2, 92.0, 38.9, 92.0, 50.0],
]

function getMorphSvgPath(coords: number[]) {
  let d = 'M ' + coords[0].toFixed(1) + ' ' + coords[1].toFixed(1)
  for (let i = 2; i < coords.length; i += 6) {
    d +=
      ' C ' +
      coords[i].toFixed(1) +
      ' ' +
      coords[i + 1].toFixed(1) +
      ', ' +
      coords[i + 2].toFixed(1) +
      ' ' +
      coords[i + 3].toFixed(1) +
      ', ' +
      coords[i + 4].toFixed(1) +
      ' ' +
      coords[i + 5].toFixed(1)
  }
  return d + ' Z'
}

interface TrackedNode {
  el: HTMLElement
  top: number
  bottom: number
}

function getDocTop(el: HTMLElement) {
  let top = 0
  let cur: HTMLElement | null = el
  while (cur) {
    top += cur.offsetTop
    cur = cur.offsetParent as HTMLElement | null
  }
  return top
}

export function usePixelMusicEffects() {
  useEffect(() => {
    const cleanups: Array<() => void> = []

    // 1. Staggered Scroll-Triggered Reveal System
    if ('IntersectionObserver' in window) {
      const staggerGroups = ['.features-grid', '.trust-grid', '.support-grid']
      staggerGroups.forEach((groupSel) => {
        document.querySelectorAll(groupSel).forEach((group) => {
          Array.from(group.children).forEach((child, idx) => {
            ;(child as HTMLElement).style.setProperty('--reveal-delay', Math.min(idx * 40, 200) + 'ms')
          })
        })
      })

      const selectors = [
        '.showcase-container',
        '.section-header',
        '.feature-card',
        '.edition-switcher',
        '.download-card',
        '.trust-item',
        '.faq details',
        '.support-card',
        '.contact-compact-card',
        '.legal-tab-nav',
        '.legal-card',
      ]

      const targets = document.querySelectorAll(selectors.join(', '))
      if (targets.length) {
        targets.forEach((el) => el.classList.add('reveal-item'))
        document.documentElement.classList.add('reveal-ready')

        const observer = new IntersectionObserver(
          (entries, obs) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible')
                obs.unobserve(entry.target)
              }
            })
          },
          { root: null, rootMargin: '0px 0px -16px 0px', threshold: 0.02 },
        )

        targets.forEach((el) => observer.observe(el))
        cleanups.push(() => observer.disconnect())
      }
    }

    // 2. Viewport-culled Reactive Shapes (zero off-screen DOM writes)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!prefersReducedMotion) {
      const pageShapes = Array.from(
        document.querySelectorAll<HTMLElement>(
          '.m3-section-bg-shapes .m3-reactive-shape, .organic-cluster .m3-reactive-shape, .m3-carousel-bg-shapes .m3-reactive-shape',
        ),
      ).map((el) => ({
        el,
        top: 0,
        bottom: 0,
        isCarousel: !!el.closest('.m3-carousel-bg-shapes'),
        pRot: el.closest('.m3-carousel-bg-shapes')
          ? 0.07 * (parseFloat(el.dataset.rot || '1') < 0 ? -1 : 1)
          : parseFloat(el.dataset.rot || '0.10') * 0.7,
        pYDir: parseFloat(el.dataset.parallaxY || '0.05') >= 0 ? 1 : -1,
      }))

      const sectionMarks: TrackedNode[] = Array.from(document.querySelectorAll<HTMLElement>('.section-shape-mark')).map(
        (el) => ({ el, top: 0, bottom: 0 }),
      )
      const featureBadges: TrackedNode[] = Array.from(
        document.querySelectorAll<HTMLElement>('.feature-shape-badge > .m3-shape-svg'),
      ).map((el) => ({ el, top: 0, bottom: 0 }))
      const chipIcons: TrackedNode[] = Array.from(
        document.querySelectorAll<HTMLElement>('.chip-shape-icon, .m3-filter-chip .chip-shape'),
      ).map((el) => ({ el, top: 0, bottom: 0 }))

      const contactSection = document.getElementById('contact')
      const closingContainer = document.getElementById('closingOrganic')
      const closingTriangle = document.getElementById('closingTriangle')
      const closingCookie = document.getElementById('closingCookie')
      const closingStar = document.getElementById('closingStar')
      const menuMorphPath = document.getElementById('menuToggleMorphPath')
      const menuToggleSvg = document.querySelector<HTMLElement>('.menu-toggle-shape')
      const menuToggleBtn = document.getElementById('menuToggle')

      let metrics = {
        vh: window.innerHeight || 800,
        vw: window.innerWidth || 400,
        maxScroll: 1,
        startScroll: 0,
        endScroll: 200,
        targetTravelY: 300,
        menuVisible: false,
      }

      const measureNode = (n: TrackedNode) => {
        const top = getDocTop(n.el)
        n.top = top
        n.bottom = top + (n.el.offsetHeight || 120)
      }

      const measureLayout = () => {
        const vh = window.innerHeight || 800
        const vw = window.innerWidth || 400
        const docHeight = Math.max(document.body.scrollHeight || 0, document.documentElement.scrollHeight || 0)
        const maxScroll = Math.max(1, docHeight - vh)
        let startScroll = 0
        let endScroll = Math.max(200, maxScroll - 10)
        let targetTravelY = 300

        if (contactSection && closingContainer) {
          const contactTop = contactSection.offsetTop
          const contactCenterDoc = contactTop + (contactSection.offsetHeight || 380) * 0.42
          const closingCenterDoc = closingContainer.offsetTop + (closingContainer.offsetHeight || 90) * 0.5
          targetTravelY = Math.max(300, closingCenterDoc - contactCenterDoc)
          startScroll = Math.max(0, contactTop - vh * 0.6)
          endScroll = Math.max(startScroll + 200, maxScroll - 10)
        }

        pageShapes.forEach(measureNode)
        sectionMarks.forEach(measureNode)
        featureBadges.forEach(measureNode)
        chipIcons.forEach(measureNode)

        metrics = {
          vh,
          vw,
          maxScroll,
          startScroll,
          endScroll,
          targetTravelY,
          menuVisible: !!menuToggleBtn && menuToggleBtn.offsetWidth > 0,
        }
      }

      let smoothScrollY = window.pageYOffset || window.scrollY || 0
      let smoothClosingT = 0
      let smoothTravelDistY = 0
      let lastMorphProgress = -1
      let isTicking = false
      let rafId = 0

      const updateShapes = () => {
        const currentY = window.pageYOffset || window.scrollY || 0
        smoothScrollY += (currentY - smoothScrollY) * 0.16

        const viewTop = smoothScrollY - 180
        const viewBottom = smoothScrollY + metrics.vh + 180

        for (let i = 0; i < pageShapes.length; i++) {
          const item = pageShapes[i]
          if (item.bottom < viewTop || item.top > viewBottom) continue
          const rot = (smoothScrollY * item.pRot) % 360
          const rawY = Math.sin(smoothScrollY * 0.0018) * 18 * item.pYDir
          if (item.isCarousel) {
            item.el.style.transform =
              'translate3d(var(--cx, 0px), ' +
              rawY.toFixed(1) +
              'px, 0) rotate(calc(var(--cr, 0deg) + ' +
              rot.toFixed(1) +
              'deg))'
          } else {
            item.el.style.transform = 'translate3d(0, ' + rawY.toFixed(1) + 'px, 0) rotate(' + rot.toFixed(1) + 'deg)'
          }
        }

        for (let i = 0; i < sectionMarks.length; i++) {
          const n = sectionMarks[i]
          if (n.bottom < viewTop || n.top > viewBottom) continue
          const dir = i % 2 === 0 ? 1 : -1
          n.el.style.transform = 'rotate(' + ((smoothScrollY * 0.16 * dir) % 360).toFixed(1) + 'deg)'
        }

        for (let i = 0; i < featureBadges.length; i++) {
          const n = featureBadges[i]
          if (n.bottom < viewTop || n.top > viewBottom) continue
          const dir = i % 2 === 0 ? 1 : -1
          n.el.style.transform = 'rotate(' + ((smoothScrollY * 0.14 * dir) % 360).toFixed(1) + 'deg)'
        }

        for (let i = 0; i < chipIcons.length; i++) {
          const n = chipIcons[i]
          if (n.bottom < viewTop || n.top > viewBottom) continue
          const dir = i % 2 === 0 ? 1 : -1
          n.el.style.transform = 'rotate(' + ((smoothScrollY * 0.12 * dir) % 360).toFixed(1) + 'deg)'
        }

        if (metrics.menuVisible && menuMorphPath) {
          const scrollProgress = Math.min(1, Math.max(0, smoothScrollY / metrics.maxScroll))
          if (Math.abs(scrollProgress - lastMorphProgress) > 0.0025) {
            lastMorphProgress = scrollProgress
            const scaled = scrollProgress * (MORPH_SHAPES.length - 1)
            const idxA = Math.floor(scaled)
            const idxB = Math.min(MORPH_SHAPES.length - 1, idxA + 1)
            const blend = scaled - idxA
            const shapeA = MORPH_SHAPES[idxA]
            const shapeB = MORPH_SHAPES[idxB]
            const currentCoords = new Array(shapeA.length)
            for (let i = 0; i < shapeA.length; i++) {
              currentCoords[i] = shapeA[i] + (shapeB[i] - shapeA[i]) * blend
            }
            menuMorphPath.setAttribute('d', getMorphSvgPath(currentCoords))
          }
          if (menuToggleSvg) {
            menuToggleSvg.style.transform = 'rotate(' + ((smoothScrollY * 0.12) % 360).toFixed(1) + 'deg)'
          }
        }

        let closingDelta = 0
        if (closingCookie && closingTriangle && closingStar && smoothScrollY + metrics.vh >= metrics.startScroll - 200) {
          if (!smoothTravelDistY) smoothTravelDistY = metrics.targetTravelY
          smoothTravelDistY += (metrics.targetTravelY - smoothTravelDistY) * 0.18

          const rawT = (smoothScrollY - metrics.startScroll) / Math.max(1, metrics.endScroll - metrics.startScroll)
          const targetT = Math.max(0, Math.min(1, rawT))
          smoothClosingT += (targetT - smoothClosingT) * 0.18
          closingDelta = Math.abs(targetT - smoothClosingT)
          const t = smoothClosingT

          const maxScale = metrics.vw < 700 ? 13.5 : 16.5
          const cookieScale = 1 + (1 - t) * (maxScale - 1)
          const cookieY = -(1 - t) * smoothTravelDistY
          const cookieRot = (1 - t) * 180
          const cookieOpacity =
            t < 0.72 ? 0.16 + (t / 0.72) * 0.22 : 0.38 + ((t - 0.72) / 0.28) * 0.62

          closingCookie.style.transform =
            'translate3d(0, ' +
            cookieY.toFixed(1) +
            'px, 0) scale(' +
            cookieScale.toFixed(3) +
            ') rotate(' +
            cookieRot.toFixed(1) +
            'deg)'
          closingCookie.style.opacity = cookieOpacity.toFixed(3)

          const u = Math.max(0, Math.min(1, (t - 0.42) / 0.58))
          const easeU = 1 - Math.pow(1 - u, 3)

          closingTriangle.style.transform =
            'translate3d(' +
            (-(1 - easeU) * 24).toFixed(1) +
            'px, ' +
            ((1 - easeU) * 145).toFixed(1) +
            'px, 0) scale(' +
            (0.42 + 0.58 * easeU).toFixed(3) +
            ') rotate(' +
            (-6 - (1 - easeU) * 48).toFixed(1) +
            'deg)'
          closingTriangle.style.opacity = easeU.toFixed(3)

          closingStar.style.transform =
            'translate3d(' +
            ((1 - easeU) * 24).toFixed(1) +
            'px, ' +
            ((1 - easeU) * 160).toFixed(1) +
            'px, 0) scale(' +
            (0.42 + 0.58 * easeU).toFixed(3) +
            ') rotate(' +
            (8 + (1 - easeU) * 52).toFixed(1) +
            'deg)'
          closingStar.style.opacity = easeU.toFixed(3)
        }

        if (Math.abs(currentY - smoothScrollY) > 0.5 || closingDelta > 0.003) {
          rafId = requestAnimationFrame(updateShapes)
        } else {
          isTicking = false
        }
      }

      const requestShapeUpdate = () => {
        if (!isTicking) {
          isTicking = true
          rafId = requestAnimationFrame(updateShapes)
        }
      }

      let resizeTimer: ReturnType<typeof setTimeout> | undefined
      const onResize = () => {
        if (resizeTimer) clearTimeout(resizeTimer)
        resizeTimer = setTimeout(() => {
          measureLayout()
          requestShapeUpdate()
        }, 160)
      }

      window.addEventListener('scroll', requestShapeUpdate, { passive: true })
      window.addEventListener('resize', onResize, { passive: true })

      // Re-measure once after images/fonts settle instead of a continuous body ResizeObserver
      const settleTimer = setTimeout(() => {
        measureLayout()
        requestShapeUpdate()
      }, 600)

      measureLayout()
      updateShapes()

      cleanups.push(() => {
        cancelAnimationFrame(rafId)
        clearTimeout(settleTimer)
        if (resizeTimer) clearTimeout(resizeTimer)
        window.removeEventListener('scroll', requestShapeUpdate)
        window.removeEventListener('resize', onResize)
      })
    }

    // 3. Smooth Animated FAQ Details Accordion
    const detailsList = document.querySelectorAll<HTMLDetailsElement>('.faq details')
    detailsList.forEach((details) => {
      const summary = details.querySelector('summary')
      const content = details.querySelector<HTMLElement>('.faq-content')
      if (!summary || !content) return

      let animation: Animation | null = null
      let isClosing = false
      let isExpanding = false

      const onSummaryClick = (e: Event) => {
        e.preventDefault()
        details.style.overflow = 'hidden'

        if (isClosing || !details.open) {
          const startHeight = `${details.offsetHeight}px`
          details.style.height = startHeight
          details.open = true
          content.style.opacity = '0'

          window.requestAnimationFrame(() => {
            isExpanding = true
            const endHeight = `${summary.offsetHeight + content.offsetHeight}px`
            content.style.opacity = '1'

            if (animation) animation.cancel()

            animation = details.animate({ height: [startHeight, endHeight] }, {
              duration: 280,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            })

            animation.onfinish = () => {
              isExpanding = false
              details.style.height = ''
              details.style.overflow = ''
            }
            animation.oncancel = () => {
              isExpanding = false
            }
          })
        } else if (isExpanding || details.open) {
          isClosing = true
          const startHeight = `${details.offsetHeight}px`
          const endHeight = `${summary.offsetHeight}px`
          content.style.opacity = '0'

          if (animation) animation.cancel()

          animation = details.animate({ height: [startHeight, endHeight] }, {
            duration: 220,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          })

          animation.onfinish = () => {
            details.open = false
            isClosing = false
            details.style.height = ''
            details.style.overflow = ''
            content.style.opacity = ''
          }
          animation.oncancel = () => {
            isClosing = false
          }
        }
      }

      summary.addEventListener('click', onSummaryClick)
      cleanups.push(() => {
        animation?.cancel()
        summary.removeEventListener('click', onSummaryClick)
      })
    })

    return () => {
      cleanups.forEach((fn) => fn())
    }
  }, [])
}
