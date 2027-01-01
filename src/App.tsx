import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react'
import { DeepMindRingBackground } from './components/ui/DeepMindRingBackground'
import CircularGallery from './components/CircularGallery/CircularGallery'
import { usePixelMusicEffects } from './hooks/usePixelMusicEffects'

type EditionKey = 'release' | 'offline' | 'test'
type PolicyTab = 'ytm-policy' | 'privacy' | 'terms'
type GalleryFilter = 'all' | 'listening' | 'library' | 'customization'

interface ReleaseAsset {
  name: string
  size: number
  downloadUrl: string
}

interface NormalizedRelease {
  tagName: string
  name: string
  publishedAt: string
  htmlUrl: string
  body: string
  assets: ReleaseAsset[]
}

const UPDATER_BASE = 'https://pixelmusic-updater.atappu805.workers.dev/updater/check'
const CACHE_KEY = 'pm_editions_cache_v4'
const CACHE_TTL_MS = 2 * 60 * 1000

const EDITION_CONFIG: Record<
  EditionKey,
  {
    id: EditionKey
    label: string
    badge: string
    badgeClass: string
    tabDesc: string
    fallbackTitle: string
    fallbackVer: string
    packageId: string
    summary: string
    workerUrl: string
    githubRepo: string
    releasesPageUrl: string
    assetFilter: (name: string) => boolean
    featured?: boolean
  }
> = {
  release: {
    id: 'release',
    label: 'Release',
    badge: 'Stable',
    badgeClass: 'badge-stable',
    tabDesc: 'Full YouTube Music, PixelJam & local library',
    fallbackTitle: 'PixelMusic Release',
    fallbackVer: 'Latest Stable',
    packageId: 'com.saurav.pixelmusic',
    summary: 'Full edition with YouTube Music streaming, PixelJam rooms, synced lyrics, and local library.',
    workerUrl: UPDATER_BASE,
    githubRepo: 'Saurav-02/PixelMusic',
    releasesPageUrl: 'https://github.com/Saurav-02/PixelMusic/releases',
    assetFilter: (name) => !name.toLowerCase().includes('offline'),
  },
  offline: {
    id: 'offline',
    label: 'Local (Offline)',
    badge: 'New',
    badgeClass: 'badge-new',
    tabDesc: 'Pure device music player · lightweight & offline-first',
    fallbackTitle: 'PixelMusic Local (Offline)',
    fallbackVer: 'v1.5 · Offline',
    packageId: 'com.saurav.pm.local',
    summary:
      'Our new lightweight, offline-only player for device music — zero streaming bloat, inbuilt EQ, tag editor & lyrics.',
    workerUrl: UPDATER_BASE + '?channel=offline',
    githubRepo: 'Saurav-02/PixelMusic',
    releasesPageUrl: 'https://github.com/Saurav-02/PixelMusic/releases',
    assetFilter: (name) => name.toLowerCase().includes('offline') || name.toLowerCase().includes('local'),
    featured: true,
  },
  test: {
    id: 'test',
    label: 'Test (Beta)',
    badge: 'Beta',
    badgeClass: 'badge-beta',
    tabDesc: 'Early-access builds & newest features',
    fallbackTitle: 'PixelMusic Test (Beta)',
    fallbackVer: 'Latest Beta',
    packageId: 'com.saurav.pixelmusic.test',
    summary: 'Early-access test builds straight from active development. Installs side-by-side with Release.',
    workerUrl: UPDATER_BASE + '?channel=test',
    githubRepo: 'Test-px/PixelMusic',
    releasesPageUrl: 'https://github.com/Test-px/PixelMusic/releases',
    assetFilter: () => true,
  },
}

const CATEGORY_LABELS: Record<Exclude<GalleryFilter, 'all'>, string> = {
  listening: 'Listening & Social',
  library: 'Library & Discovery',
  customization: 'Customization & Tools',
}

const SCREENSHOTS: Array<{
  category: Exclude<GalleryFilter, 'all'>
  title: string
  src: string
  alt: string
}> = [
  { category: 'listening', title: 'Now Playing', src: './IMG_20261002_115841.jpg', alt: 'Now Playing screen with album art and playback controls' },
  { category: 'listening', title: 'Synchronized Lyrics', src: './IMG_20261002_115849.jpg', alt: 'Synchronized lyrics screen' },
  { category: 'listening', title: 'Listening Stats', src: './IMG_20261009_231558.jpg', alt: 'Listening statistics, daily rhythm timeline and play counts' },
  { category: 'listening', title: 'PixelJam Lobby', src: './IMG_20261002_115857.jpg', alt: 'PixelJam lobby to host or join synchronized rooms in the PixelMusic app' },
  { category: 'listening', title: 'PixelJam Live Room', src: './IMG_20261002_120012.jpg', alt: 'PixelJam live room with synchronized playback, shared queue, and real-time chat' },
  { category: 'library', title: 'Home & Quick Picks', src: './IMG_20261002_115754.jpg', alt: 'Home screen with quick picks and search' },
  { category: 'library', title: 'Songs Library', src: './IMG_20261009_231523.jpg', alt: 'Songs library with quick shuffle and sorting' },
  { category: 'library', title: 'Albums Grid', src: './IMG_20261009_231532.jpg', alt: 'Albums grid view with cover art' },
  { category: 'library', title: 'Artist Directory', src: './IMG_20261009_231541.jpg', alt: 'Artist directory with artist avatars' },
  { category: 'library', title: 'Playlists & Folders', src: './IMG_20261002_115823.jpg', alt: 'Playlists and library explorer' },
  { category: 'library', title: 'Explore & Discover', src: './IMG_20261002_115810.jpg', alt: 'Explore and discover new music screen' },
  { category: 'library', title: 'Moods & Genres', src: './IMG_20261009_231549.jpg', alt: 'Moods and moments genre selector' },
  { category: 'customization', title: 'Themes & AMOLED Black', src: './IMG_20261009_231452.jpg', alt: 'Appearance settings with AMOLED black and background wallpapers' },
  { category: 'customization', title: 'Motion Blur & Navigation', src: './IMG_20261009_231503.jpg', alt: 'Navigation settings, motion blur intensity, and immersive lyrics' },
  { category: 'customization', title: 'Music Management', src: './IMG_20261009_231514.jpg', alt: 'Music management settings with folder exclusions and duration filters' },
  { category: 'customization', title: 'Equalizer & Audio FX', src: './IMG_20261002_115831.jpg', alt: 'Equalizer and audio controls' },
  { category: 'customization', title: 'Song Recognition', src: './IMG_20261002_115906.jpg', alt: 'Listening for music identification widget' },
  { category: 'customization', title: 'Recognition Result', src: './IMG_20261002_115959.jpg', alt: 'Identified song result with play on PixelMusic button' },
]

// Reusable Material 3 Expressive SVG Shapes
const CookieSvg = () => (
  <svg className="m3-shape-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M 81.4 37.0 C 94.3 50.8 94.3 49.2 81.4 63.0 C 80.7 81.9 81.9 80.7 63.0 81.4 C 49.2 94.3 50.8 94.3 37.0 81.4 C 18.1 80.7 19.3 81.9 18.6 63.0 C 5.7 49.2 5.7 50.8 18.6 37.0 C 19.3 18.1 18.1 19.3 37.0 18.6 C 50.8 5.7 49.2 5.7 63.0 18.6 C 81.9 19.3 80.7 18.1 81.4 37.0 Z" fill="currentColor" />
  </svg>
)

const TriangleSvg = () => (
  <svg className="m3-shape-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M 50 8 C 58 8 82 58 88 70 C 92 78 86 88 76 88 C 62 88 38 88 24 88 C 14 88 8 78 12 70 C 18 58 42 8 50 8 Z" fill="currentColor" />
  </svg>
)

const StarSvg = () => (
  <svg className="m3-shape-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M 29.4 21.7 C 30.9 15.4 34.8 9.0 40.6 5.6 C 46.3 2.2 53.7 2.2 59.4 5.6 C 65.2 9.0 69.1 15.4 70.6 21.7 C 77.0 21.2 84.3 22.9 89.3 27.3 C 94.3 31.7 96.6 38.7 95.1 45.3 C 93.7 51.8 88.8 57.5 83.3 60.8 C 85.8 66.8 86.4 74.3 83.7 80.4 C 81.0 86.5 75.1 90.8 68.5 91.5 C 61.8 92.1 54.9 89.2 50.0 85.0 C 45.1 89.2 38.2 92.1 31.5 91.5 C 24.9 90.8 19.0 86.5 16.3 80.4 C 13.6 74.3 14.2 66.8 16.7 60.8 C 11.2 57.5 6.3 51.8 4.9 45.3 C 3.4 38.7 5.7 31.7 10.7 27.3 C 15.7 22.9 23.0 21.2 29.4 21.7 Z" fill="currentColor" />
  </svg>
)

const Star8Svg = () => (
  <svg className="m3-shape-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M 50.0 16.0 C 55.9 11.5 64.7 8.8 72.6 10.8 C 80.6 12.8 87.2 19.4 89.2 27.4 C 91.2 35.3 88.5 44.1 84.0 50.0 C 88.5 55.9 91.2 64.7 89.2 72.6 C 87.2 80.6 80.6 87.2 72.6 89.2 C 64.7 91.2 55.9 88.5 50.0 84.0 C 44.1 88.5 35.3 91.2 27.4 89.2 C 19.4 87.2 12.8 80.6 10.8 72.6 C 8.8 64.7 11.5 55.9 16.0 50.0 C 11.5 44.1 8.8 35.3 10.8 27.4 C 12.8 19.4 19.4 12.8 27.4 10.8 C 35.3 8.8 44.1 11.5 50.0 16.0 Z" fill="currentColor" />
  </svg>
)

const SquircleSvg = () => (
  <svg className="m3-shape-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M 50 6 C 78 6 94 6 94 28 C 94 50 94 72 94 72 C 94 94 78 94 50 94 C 22 94 6 94 6 72 C 6 50 6 28 6 28 C 6 6 22 6 50 6 Z" fill="currentColor" />
  </svg>
)

const OvalSvg = () => (
  <svg className="m3-shape-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="6" y="20" width="88" height="60" rx="30" fill="currentColor" />
  </svg>
)

const CircleSvg = () => (
  <svg className="m3-shape-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="50" cy="50" r="44" fill="currentColor" />
  </svg>
)

const FaqPlusIcon = () => (
  <span className="faq-icon" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  </span>
)

// Release helpers
function formatBytes(bytes: number) {
  if (!bytes || bytes <= 0) return ''
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
}

function formatDate(dateStr: string) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  if (isNaN(d.getTime())) return ''
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

function extractSha256(body: string, filename: string) {
  if (!body) return null
  if (filename) {
    const cleanName = filename.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const fileMatch =
      new RegExp(cleanName + '[^\\n]*?([a-fA-F0-9]{64})', 'i').exec(body) ||
      new RegExp('([a-fA-F0-9]{64})[^\\n]*?' + cleanName, 'i').exec(body)
    if (fileMatch) return fileMatch[1]
  }
  const generalMatch = /(?:sha-?256|checksum|hash)[:\s]+([a-fA-F0-9]{64})/i.exec(body)
  return generalMatch ? generalMatch[1] : null
}

function archRank(name: string) {
  const n = (name || '').toLowerCase()
  if (n.includes('arm64') || n.includes('v8a')) return 0
  if (n.includes('universal')) return 1
  if (n.includes('armeabi') || n.includes('v7a')) return 2
  return 3
}

function archLabel(name: string) {
  const n = (name || '').toLowerCase()
  if (n.includes('arm64') || n.includes('v8a')) return 'ARM64 · Recommended'
  if (n.includes('universal')) return 'Universal · All devices'
  if (n.includes('armeabi') || n.includes('v7a')) return 'ARMv7 · 32-bit'
  return ''
}

function archInfo(name: string): { title: string; subtitle: string; recommended?: boolean } {
  const n = (name || '').toLowerCase()
  if (n.includes('arm64') || n.includes('v8a')) {
    return { title: 'ARM64', subtitle: 'Recommended · Modern Android', recommended: true }
  }
  if (n.includes('universal')) {
    return { title: 'Universal', subtitle: 'All devices' }
  }
  if (n.includes('armeabi') || n.includes('v7a')) {
    return { title: 'ARMv7', subtitle: '32-bit devices' }
  }
  return { title: name.replace(/\.apk$/i, ''), subtitle: 'APK package' }
}

interface AssetDownloadState {
  status: 'idle' | 'downloading' | 'fallback' | 'done' | 'error'
  loaded: number
  total: number
  percent: number | null
}

function normalizeReleasePayload(
  raw: Record<string, any> | null | undefined,
  cfg: (typeof EDITION_CONFIG)[EditionKey],
  fromWorker: boolean,
): NormalizedRelease | null {
  if (!raw || typeof raw !== 'object') return null
  const tagName = raw.tag_name || raw.version || raw.versionName || raw.tag || ''
  const name = raw.name || (tagName ? cfg.fallbackTitle + ' ' + tagName : cfg.fallbackTitle)
  const publishedAt = raw.published_at || raw.publishedAt || raw.date || ''
  const htmlUrl =
    raw.html_url || (tagName ? cfg.releasesPageUrl + '/tag/' + encodeURIComponent(tagName) : cfg.releasesPageUrl)
  const body = raw.body || raw.changelog || raw.notes || raw.description || ''

  let assets: ReleaseAsset[] = Array.isArray(raw.assets)
    ? raw.assets
        .map((a: Record<string, any>) => ({
          name: a.name || '',
          size: Number(a.size) || 0,
          downloadUrl: a.browser_download_url || a.download_url || a.url || '',
        }))
        .filter((a: ReleaseAsset) => Boolean(a.downloadUrl))
    : []

  if (assets.length === 0 && (raw.download_url || raw.browser_download_url || raw.url)) {
    const url = raw.download_url || raw.browser_download_url || raw.url
    const fname = url.split('?')[0].split('/').pop() || cfg.id + '.apk'
    assets = [{ name: fname, size: Number(raw.size) || 0, downloadUrl: url }]
  }

  if (!fromWorker && assets.length > 0) {
    const filtered = assets.filter((a) => cfg.assetFilter(a.name))
    if (filtered.length > 0) assets = filtered
  }

  assets.sort((a, b) => archRank(a.name) - archRank(b.name))
  return { tagName, name, publishedAt, htmlUrl, body, assets }
}

async function fetchJsonWithTimeout(url: string, headers: Record<string, string>, timeoutMs: number) {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null
  try {
    const res = await fetch(url, {
      headers: headers || { Accept: 'application/json' },
      signal: controller ? controller.signal : undefined,
    })
    if (!res.ok) throw new Error('HTTP ' + res.status)
    return await res.json()
  } finally {
    if (timer) clearTimeout(timer)
  }
}

async function fetchEditionRelease(editionKey: EditionKey): Promise<NormalizedRelease | null> {
  const cfg = EDITION_CONFIG[editionKey]
  try {
    const workerData = await fetchJsonWithTimeout(cfg.workerUrl, { Accept: 'application/json' }, 4500)
    const normalized = normalizeReleasePayload(workerData, cfg, true)
    if (normalized && (normalized.tagName || normalized.assets.length > 0)) {
      return normalized
    }
  } catch {
    // Fallback to GitHub Releases API
  }

  try {
    const ghHeaders = { Accept: 'application/vnd.github.v3+json' }
    let data: Record<string, any> | undefined
    try {
      data = await fetchJsonWithTimeout('https://api.github.com/repos/' + cfg.githubRepo + '/releases/latest', ghHeaders, 6500)
    } catch {
      const list = await fetchJsonWithTimeout(
        'https://api.github.com/repos/' + cfg.githubRepo + '/releases?per_page=5',
        ghHeaders,
        6500,
      )
      if (Array.isArray(list) && list.length > 0) {
        if (editionKey === 'offline') {
          data =
            list.find((r: Record<string, any>) =>
              (r.assets || []).some((a: Record<string, any>) => cfg.assetFilter(a.name || '')),
            ) || list[0]
        } else {
          data = list[0]
        }
      }
    }
    return normalizeReleasePayload(data, cfg, false)
  } catch (err) {
    console.warn('Could not load ' + editionKey + ' release:', err)
    return null
  }
}

// ==========================================================
// Section Components
// ==========================================================

function Navbar({
  isDark,
  onToggleTheme,
}: {
  isDark: boolean
  onToggleTheme: () => void
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuToggleRef = useRef<HTMLButtonElement>(null)
  const mobileNavRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const syncNavScroll = () => {
      setScrolled((window.scrollY || window.pageYOffset || 0) > 24)
    }
    window.addEventListener('scroll', syncNavScroll, { passive: true })
    syncNavScroll()
    return () => window.removeEventListener('scroll', syncNavScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node
      if (
        mobileNavRef.current &&
        menuToggleRef.current &&
        !mobileNavRef.current.contains(target) &&
        !menuToggleRef.current.contains(target)
      ) {
        setMobileOpen(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    document.addEventListener('click', onDocClick)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('click', onDocClick)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  const closeMobile = () => setMobileOpen(false)

  return (
    <>
      <div className="navbar-wrapper">
        <div className="container">
          <nav className={`navbar${scrolled ? ' navbar-scrolled' : ''}`} aria-label="Primary">
            <a href="#top" className="brand">
              <img
                src="./Gemini_Generated_Image_9tunck9tunck9tun.png"
                alt=""
                className="brand-logo"
                width={36}
                height={36}
                onError={(e) => {
                  ;(e.currentTarget as HTMLImageElement).style.display = 'none'
                }}
              />
              <span>PixelMusic</span>
            </a>

            <ul className="nav-links">
              <li><a href="#features">Features</a></li>
              <li><a href="#showcase">Gallery</a></li>
              <li><a href="./jam">PixelJam</a></li>
              <li><a href="#download">Download</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#legal">Policies</a></li>
            </ul>

            <div className="nav-actions">
              <button
                className="theme-toggle"
                id="themeToggle"
                type="button"
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                aria-pressed={isDark}
                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                onClick={onToggleTheme}
              >
                <svg className="theme-icon icon-moon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z" />
                </svg>
                <svg className="theme-icon icon-sun" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0-5a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1zm0 16a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1zm9-7a1 1 0 1 1 0 2h-2a1 1 0 1 1 0-2h2zM5 11a1 1 0 1 1 0 2H3a1 1 0 1 1 0-2h2zm12.66-5.66a1 1 0 0 1 1.41 1.41l-1.41 1.42a1 1 0 0 1-1.42-1.42l1.42-1.41zM7.76 16.24a1 1 0 0 1 0 1.42l-1.42 1.41a1 1 0 1 1-1.41-1.41l1.41-1.42a1 1 0 0 1 1.42 0zm11.31 2.83a1 1 0 0 1-1.41 0l-1.42-1.41a1 1 0 0 1 1.42-1.42l1.41 1.42a1 1 0 0 1 0 1.41zM7.76 7.76a1 1 0 0 1-1.42 0L4.93 6.34a1 1 0 1 1 1.41-1.41l1.42 1.41a1 1 0 0 1 0 1.42z" />
                </svg>
              </button>
              <a href="#download" className="btn btn-primary">Download APK</a>
              <button
                ref={menuToggleRef}
                className="menu-toggle"
                id="menuToggle"
                type="button"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobileNav"
                onClick={() => setMobileOpen((prev) => !prev)}
              >
                <svg className="menu-toggle-shape" viewBox="0 0 100 100" aria-hidden="true">
                  <path
                    id="menuToggleMorphPath"
                    d="M 89.0 50.0 C 89.0 61.8, 89.1 73.8, 81.5 81.5 C 73.8 89.1, 61.8 89.0, 50.0 89.0 C 38.2 89.0, 26.2 89.1, 18.5 81.5 C 10.9 73.8, 11.0 61.8, 11.0 50.0 C 11.0 38.2, 10.9 26.2, 18.5 18.5 C 26.2 10.9, 38.2 11.0, 50.0 11.0 C 61.8 11.0, 73.8 10.9, 81.5 18.5 C 89.1 26.2, 89.0 38.2, 89.0 50.0 Z"
                  />
                </svg>
                <span className="menu-toggle-icon" aria-hidden="true">
                  <span className="bar bar-top" />
                  <span className="bar bar-mid" />
                  <span className="bar bar-bot" />
                </span>
              </button>
            </div>
          </nav>
        </div>
      </div>

      <div ref={mobileNavRef} className={`mobile-nav${mobileOpen ? ' open' : ''}`} id="mobileNav">
        <a href="#features" onClick={closeMobile}>Features</a>
        <a href="#showcase" onClick={closeMobile}>App Gallery</a>
        <a href="./jam" onClick={closeMobile}>PixelJam</a>
        <a href="#download" onClick={closeMobile}>Download</a>
        <a href="#faq" onClick={closeMobile}>FAQ</a>
        <a href="#support" onClick={closeMobile}>Support</a>
        <a href="#contact" onClick={closeMobile}>Contact</a>
        <a href="#legal" onClick={closeMobile}>Policies</a>
        <a href="#download" className="btn btn-primary" onClick={closeMobile}>Download Latest APK</a>
      </div>
    </>
  )
}

function HeroSection({ onSelectEdition }: { onSelectEdition: (ed: EditionKey) => void }) {
  return (
    <div className="hero-grid">
      <section className="hero" aria-labelledby="hero-title">
        <h1 id="hero-title" className="pm-blur-rise-heading">
          {['Pure', 'Sound.', 'Clean', 'Aesthetics.'].map((word, i) => (
            <React.Fragment key={word + i}>
              <span className="pm-blur-rise-word" style={{ '--word-i': i } as React.CSSProperties}>
                {word}
              </span>
              {i < 3 ? ' ' : null}
            </React.Fragment>
          ))}
          <br />
          {['Your', 'Music,', 'Everywhere.'].map((word, i) => (
            <React.Fragment key={word + i}>
              <span className="pm-blur-rise-word" style={{ '--word-i': i + 4 } as React.CSSProperties}>
                {word}
              </span>
              {i < 2 ? ' ' : null}
            </React.Fragment>
          ))}
        </h1>
        <p className="hero-desc">
          PixelMusic is a free, open-source Android music player built with Material 3 Expressive. Choose the full{' '}
          <strong>Release</strong> edition with YouTube Music &amp; PixelJam, our new lightweight{' '}
          <strong>Local (Offline)</strong> player, or early-access <strong>Test (Beta)</strong> builds.
        </p>
        <div className="hero-actions">
          <a href="#download" className="btn btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z" />
            </svg>
            Download APK
          </a>
          <a
            href="#download"
            className="btn btn-secondary"
            onClick={() => onSelectEdition('offline')}
          >
            Try Local (Offline)
          </a>
          <a href="./jam" className="btn btn-secondary">
            Open PixelJam
          </a>
        </div>
        <ul className="chip-row" aria-label="Highlights">
          <li>
            <span className="chip-shape-icon" aria-hidden="true"><CookieSvg /></span>
            Local Music
          </li>
          <li>
            <span className="chip-shape-icon" aria-hidden="true"><TriangleSvg /></span>
            Inbuilt EQ
          </li>
          <li>
            <span className="chip-shape-icon" aria-hidden="true"><StarSvg /></span>
            Synced Lyrics
          </li>
          <li>
            <span className="chip-shape-icon" aria-hidden="true"><SquircleSvg /></span>
            Dynamic Themes
          </li>
        </ul>
      </section>

      <div className="hero-visual">
        <div className="hero-stage" role="group" aria-label="PixelMusic screenshots">
          <div className="organic-cluster" aria-hidden="true">
            <div className="m3-reactive-shape hero-shape-cookie" data-rot="0.10" data-parallax-y="0.06">
              <CookieSvg />
            </div>
            <div className="m3-reactive-shape hero-shape-squircle" data-rot="-0.08" data-parallax-y="-0.05">
              <SquircleSvg />
            </div>
            <div className="m3-reactive-shape hero-shape-star" data-rot="0.14" data-parallax-y="0.04">
              <StarSvg />
            </div>
          </div>
          <div className="stage-card"><img src="./IMG_20261002_115849.jpg" alt="Synchronized lyrics screen" width={1080} height={2400} decoding="async" /></div>
          <div className="stage-card"><img src="./IMG_20261009_231523.jpg" alt="Songs library with quick shuffle and sorting" width={1080} height={2400} decoding="async" /></div>
          <div className="stage-card"><img src="./IMG_20261002_115841.jpg" alt="Now Playing screen with album art and playback controls" width={1080} height={2400} fetchPriority="high" /></div>
          <div className="stage-card"><img src="./IMG_20261002_115831.jpg" alt="Equalizer and audio controls" width={1080} height={2400} decoding="async" /></div>
          <div className="stage-card"><img src="./IMG_20261009_231452.jpg" alt="Appearance settings with AMOLED black" width={1080} height={2400} decoding="async" /></div>
        </div>
      </div>
    </div>
  )
}

function ShowcaseSection({ isDark }: { isDark: boolean }) {
  const [filter, setFilter] = useState<GalleryFilter>('all')
  const [activeIndex, setActiveIndex] = useState(0)

  const visibleShots = useMemo(
    () => (filter === 'all' ? SCREENSHOTS : SCREENSHOTS.filter((s) => s.category === filter)),
    [filter],
  )

  const galleryItems = useMemo(
    () =>
      visibleShots.map((shot) => ({
        image: shot.src,
        text: shot.title,
        description: shot.alt,
        alt: shot.alt,
      })),
    [visibleShots],
  )

  const safeIndex = activeIndex % Math.max(1, visibleShots.length)
  const activeShot = visibleShots[safeIndex] || visibleShots[0]

  return (
    <section id="showcase" className="showcase-container m3-carousel-section" aria-labelledby="showcase-title">
      <div className="m3-carousel-bg-shapes" aria-hidden="true">
        <div className="m3-reactive-shape shape-showcase-cookie" data-shift-x="65" data-rot="160">
          <CookieSvg />
        </div>
        <div className="m3-reactive-shape shape-showcase-star" data-shift-x="-55" data-rot="-140">
          <StarSvg />
        </div>
        <div className="m3-reactive-shape shape-showcase-triangle" data-shift-x="45" data-rot="110">
          <TriangleSvg />
        </div>
      </div>

      <div className="showcase-top-row">
        <div className="showcase-header">
          <h2 id="showcase-title">
            <span className="section-shape-mark mark-cookie" aria-hidden="true"><CookieSvg /></span>
            Designed for Android
          </h2>
          <p>Drag or scroll through real screens · tap any card for full view.</p>
        </div>

        <div className="m3-filter-bar" role="tablist" aria-label="Showcase categories">
          {(
            [
              { id: 'all', label: 'All (18)', Icon: CookieSvg },
              { id: 'listening', label: 'Listening & Social', Icon: StarSvg },
              { id: 'library', label: 'Library & Discovery', Icon: SquircleSvg },
              { id: 'customization', label: 'Customization & Tools', Icon: TriangleSvg },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              className={`m3-filter-chip${filter === id ? ' active' : ''}`}
              role="tab"
              aria-selected={filter === id}
              onClick={() => {
                setFilter(id)
                setActiveIndex(0)
              }}
            >
              <span className="chip-shape" aria-hidden="true"><Icon /></span>
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="pm-circular-gallery-wrap">
        <CircularGallery
          items={galleryItems}
          bend={2.2}
          textColor={isDark ? '#f4ebe2' : '#231915'}
          borderRadius={0.08}
          font='600 26px "Google Sans Flex"'
          itemSize={1.15}
          itemAspect={0.49}
          gap={0.28}
          wave={0.85}
          fadeEdges={0.1}
          shadow={0.28}
          scrollSpeed={2}
          scrollEase={0.06}
          snap={true}
          openOnClick={true}
          onActiveChange={(idx) => setActiveIndex(idx)}
        />
      </div>

      {activeShot && (
        <div className="pm-circular-gallery-meta" aria-live="polite">
          <span className="pm-circular-gallery-count">
            {safeIndex + 1} / {visibleShots.length}
          </span>
          <span className="pm-circular-gallery-cat">{CATEGORY_LABELS[activeShot.category]}</span>
        </div>
      )}
    </section>
  )
}

function FeaturesSection() {
  return (
    <section id="features" className="m3-section-with-shapes" aria-labelledby="features-title">
      <div className="m3-section-bg-shapes" aria-hidden="true">
        <div className="m3-reactive-shape shape-features-triangle" data-rot="0.09" data-parallax-y="0.06">
          <TriangleSvg />
        </div>
        <div className="m3-reactive-shape shape-features-cookie" data-rot="-0.08" data-parallax-y="-0.05">
          <CookieSvg />
        </div>
      </div>
      <div className="section-header">
        <h2 id="features-title">
          <span className="section-shape-mark mark-light" aria-hidden="true"><StarSvg /></span>
          Built-in Capabilities
        </h2>
        <p>What PixelMusic does today.</p>
      </div>
      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-head">
            <span className="feature-shape-badge shape-bg-cookie" aria-hidden="true">
              <CookieSvg />
              <svg className="feature-glyph" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
              </svg>
            </span>
            <h3>YouTube Music via WebView</h3>
          </div>
          <p>Sign in to YouTube Music inside the app to reach your library, mixes and playlists. Sign-in and activity are handled by Google.</p>
        </div>

        <div className="feature-card">
          <div className="feature-head">
            <span className="feature-shape-badge shape-bg-star" aria-hidden="true">
              <StarSvg />
              <svg className="feature-glyph" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 20h4V4h-4v16zm-6 0h4v-8H4v8zM16 9v11h4V9h-4z" />
              </svg>
            </span>
            <h3>Inbuilt Equalizer &amp; Audio FX</h3>
          </div>
          <p>Tune your sound with multi-band frequency controls, bass boost, virtualizer, and custom audio presets tailored for headphones, Bluetooth, and speakers.</p>
        </div>

        <div className="feature-card">
          <div className="feature-head">
            <span className="feature-shape-badge shape-bg-star" aria-hidden="true">
              <StarSvg />
              <svg className="feature-glyph" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
              </svg>
            </span>
            <h3>Local High-Fidelity Playback</h3>
          </div>
          <p>Plays FLAC, WAV, ALAC, Opus, AAC and MP3 files with gapless transitions and configurable audio offload.</p>
        </div>

        <div className="feature-card">
          <div className="feature-head">
            <span className="feature-shape-badge shape-bg-oval" aria-hidden="true">
              <OvalSvg />
              <svg className="feature-glyph" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm-7 13c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
              </svg>
            </span>
            <h3>Synchronized Lyrics</h3>
          </div>
          <p>Line-by-line scrolling, word-by-word highlight mode, translations, and automatic detection of local .lrc files.</p>
        </div>

        <div className="feature-card">
          <div className="feature-head">
            <span className="feature-shape-badge shape-bg-squircle" aria-hidden="true">
              <SquircleSvg />
              <svg className="feature-glyph" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" />
              </svg>
            </span>
            <h3>Library &amp; Folder Explorer</h3>
          </div>
          <p>Index your device with folder blacklist rules and storage filters, build playlists, and edit tags.</p>
        </div>

        <div className="feature-card">
          <div className="feature-head">
            <span className="feature-shape-badge shape-bg-triangle" aria-hidden="true">
              <TriangleSvg />
              <svg className="feature-glyph" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
              </svg>
            </span>
            <h3>Material You Theming</h3>
          </div>
          <p>Colors adapt to album art and the Android system theme, with squircle corners, fluid seekbars and gesture navigation.</p>
        </div>

        <div className="feature-card">
          <div className="feature-head">
            <span className="feature-shape-badge shape-bg-cookie" aria-hidden="true">
              <CookieSvg />
              <svg className="feature-glyph" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
              </svg>
            </span>
            <h3>PixelJam Live Rooms</h3>
          </div>
          <p>
            Listen together in real time exclusively inside the PixelMusic Android app — host private rooms, join 24/7 radio stations, share queues, grant co-host, and chat live.{' '}
            <a href="./jam" className="feature-inline-link">Open PixelJam →</a>
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-head">
            <span className="feature-shape-badge shape-bg-star8" aria-hidden="true">
              <Star8Svg />
              <svg className="feature-glyph" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
              </svg>
            </span>
            <h3>Ad-Free &amp; Open Source</h3>
          </div>
          <p>PixelMusic shows no ads, and its full source is public so you can inspect what it does. Your local library stays on your device.</p>
        </div>
      </div>
    </section>
  )
}

function DownloadSection({
  activeEdition,
  onSelectEdition,
  editions,
  swapKey,
}: {
  activeEdition: EditionKey
  onSelectEdition: (ed: EditionKey) => void
  editions: Partial<Record<EditionKey, NormalizedRelease | null>>
  swapKey: number
}) {
  const [verifyOpen, setVerifyOpen] = useState(false)
  const [downloads, setDownloads] = useState<Record<string, AssetDownloadState>>({})
  const controllersRef = useRef<Record<string, AbortController>>({})
  const timersRef = useRef<Record<string, number>>({})

  useEffect(() => {
    return () => {
      Object.values(controllersRef.current).forEach((c) => c.abort())
      Object.values(timersRef.current).forEach((t) => window.clearTimeout(t))
    }
  }, [])

  const cfg = EDITION_CONFIG[activeEdition]
  const release = editions[activeEdition]
  const isLoading = release === undefined

  const publishedDate = release ? formatDate(release.publishedAt) : ''
  const apkAssets = release ? release.assets.filter((a) => a.name.toLowerCase().endsWith('.apk')) : []
  const displayAssets = release ? (apkAssets.length > 0 ? apkAssets : release.assets) : []
  const primaryAsset = displayAssets[0]
  const secondaryAssets = displayAssets.slice(1)

  const metaParts: string[] = []
  if (publishedDate) metaParts.push('Released ' + publishedDate)
  if (release?.tagName && release.name !== release.tagName) metaParts.push(release.tagName)

  const shaList = release
    ? displayAssets
        .map((a) => ({ name: a.name, sha: extractSha256(release.body, a.name) }))
        .filter((item): item is { name: string; sha: string } => Boolean(item.sha))
    : []

  const notesItems = (() => {
    if (!release?.body) return []
    const lines = release.body
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0)
    const bulletLines = lines.filter((l) => /^[-*•]\s+/.test(l) || /^\d+\.\s+/.test(l))
    return (bulletLines.length > 0 ? bulletLines : lines.filter((l) => !l.startsWith('#')))
      .slice(0, 8)
      .map((item) => item.replace(/^([-*•]|\d+\.)\s+/, ''))
  })()

  const scheduleReset = useCallback((key: string, delayMs = 3200) => {
    if (timersRef.current[key]) window.clearTimeout(timersRef.current[key])
    timersRef.current[key] = window.setTimeout(() => {
      setDownloads((prev) => {
        const next = { ...prev }
        delete next[key]
        return next
      })
      delete timersRef.current[key]
    }, delayMs)
  }, [])

  const triggerSameTabFallback = useCallback((asset: ReleaseAsset) => {
    const iframe = document.createElement('iframe')
    iframe.style.display = 'none'
    iframe.setAttribute('aria-hidden', 'true')
    iframe.src = asset.downloadUrl
    document.body.appendChild(iframe)
    window.setTimeout(() => {
      iframe.remove()
    }, 60000)
  }, [])

  const cancelDownload = useCallback((key: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const ctrl = controllersRef.current[key]
    if (ctrl) {
      ctrl.abort()
      delete controllersRef.current[key]
    }
    if (timersRef.current[key]) {
      window.clearTimeout(timersRef.current[key])
      delete timersRef.current[key]
    }
    setDownloads((prev) => {
      const next = { ...prev }
      delete next[key]
      return next
    })
  }, [])

  const startDirectDownload = useCallback(
    async (asset: ReleaseAsset) => {
      const key = asset.downloadUrl
      const existing = downloads[key]
      if (existing && (existing.status === 'downloading' || existing.status === 'fallback')) {
        return
      }

      if (timersRef.current[key]) {
        window.clearTimeout(timersRef.current[key])
        delete timersRef.current[key]
      }

      const controller = new AbortController()
      controllersRef.current[key] = controller

      setDownloads((prev) => ({
        ...prev,
        [key]: { status: 'downloading', loaded: 0, total: asset.size || 0, percent: 0 },
      }))

      try {
        const res = await fetch(asset.downloadUrl, {
          signal: controller.signal,
          mode: 'cors',
          credentials: 'omit',
        })
        if (!res.ok) throw new Error('HTTP ' + res.status)

        const contentLength = Number(res.headers.get('Content-Length') || 0)
        const total = contentLength > 0 ? contentLength : asset.size || 0

        if (!res.body || typeof res.body.getReader !== 'function') {
          const blob = await res.blob()
          const blobUrl = URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.href = blobUrl
          a.download = asset.name
          a.style.display = 'none'
          document.body.appendChild(a)
          a.click()
          a.remove()
          window.setTimeout(() => URL.revokeObjectURL(blobUrl), 60000)
          delete controllersRef.current[key]
          setDownloads((prev) => ({
            ...prev,
            [key]: { status: 'done', loaded: blob.size, total: blob.size, percent: 100 },
          }))
          scheduleReset(key)
          return
        }

        const reader = res.body.getReader()
        const chunks: BlobPart[] = []
        let loaded = 0
        let lastPaint = 0

        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          if (value) {
            chunks.push(value)
            loaded += value.byteLength
            const now = performance.now()
            if (now - lastPaint >= 75 || (total > 0 && loaded >= total)) {
              lastPaint = now
              const pct = total > 0 ? Math.min(99, Math.round((loaded / total) * 100)) : null
              setDownloads((prev) => ({
                ...prev,
                [key]: { status: 'downloading', loaded, total, percent: pct },
              }))
            }
          }
        }

        const blob = new Blob(chunks, { type: 'application/vnd.android.package-archive' })
        const blobUrl = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = blobUrl
        a.download = asset.name
        a.style.display = 'none'
        document.body.appendChild(a)
        a.click()
        a.remove()
        window.setTimeout(() => URL.revokeObjectURL(blobUrl), 60000)

        delete controllersRef.current[key]
        setDownloads((prev) => ({
          ...prev,
          [key]: { status: 'done', loaded: blob.size, total: blob.size, percent: 100 },
        }))
        scheduleReset(key)
      } catch (err: unknown) {
        delete controllersRef.current[key]
        if (err instanceof DOMException && err.name === 'AbortError') {
          return
        }
        // Fallback: trigger same-tab native browser download without opening a new page
        triggerSameTabFallback(asset)
        setDownloads((prev) => ({
          ...prev,
          [key]: { status: 'fallback', loaded: 0, total: asset.size || 0, percent: null },
        }))
        scheduleReset(key, 3500)
      }
    },
    [downloads, scheduleReset, triggerSameTabFallback],
  )

  const renderDownloadButton = (asset: ReleaseAsset, isPrimary: boolean) => {
    const info = archInfo(asset.name)
    const st = downloads[asset.downloadUrl]
    const isDownloading = st?.status === 'downloading'
    const isFallback = st?.status === 'fallback'
    const isDone = st?.status === 'done'
    const progressRatio = isDownloading
      ? st.percent !== null
        ? Math.max(0.03, st.percent / 100)
        : 0.35
      : isDone
        ? 1
        : 0

    const sizeStr = formatBytes(asset.size)
    const rightText = isDownloading
      ? st.percent !== null
        ? `${st.percent}%`
        : formatBytes(st.loaded) || '…'
      : isFallback
        ? 'Started'
        : isDone
          ? 'Saved'
          : sizeStr

    const subtitleText = isDownloading
      ? st.total > 0
        ? `${formatBytes(st.loaded) || '0 B'} / ${formatBytes(st.total)}`
        : 'Downloading APK…'
      : isFallback
        ? 'Downloading in browser…'
        : isDone
          ? 'APK saved to device'
          : info.subtitle

    return (
      <div
        key={asset.downloadUrl}
        className={`pm-dl-item${isPrimary ? ' is-primary' : ' is-secondary'}${isDownloading ? ' is-active' : ''}${isDone ? ' is-done' : ''}`}
      >
        <button
          type="button"
          className={`pm-dl-btn${isPrimary ? ' pm-dl-btn--primary' : ' pm-dl-btn--secondary'}`}
          onClick={() => startDirectDownload(asset)}
          aria-busy={isDownloading || isFallback}
        >
          <span
            className={`pm-dl-fill${isDownloading && st.percent === null ? ' is-indeterminate' : ''}`}
            style={{ transform: `scaleX(${progressRatio})` }}
            aria-hidden="true"
          />
          <span className="pm-dl-content">
            <span className="pm-dl-left">
              <span className="pm-dl-icon" aria-hidden="true">
                {isDone ? (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3v12" />
                    <polyline points="7 10 12 15 17 10" />
                    <path d="M5 20h14" />
                  </svg>
                )}
              </span>
              <span className="pm-dl-text">
                <span className="pm-dl-title">
                  {isPrimary ? `Download ${info.title}` : info.title}
                </span>
                <span className="pm-dl-sub">{subtitleText}</span>
              </span>
            </span>
            <span className="pm-dl-right">
              {rightText && <span className="pm-dl-meta">{rightText}</span>}
              {isDownloading && (
                <span
                  role="button"
                  tabIndex={0}
                  className="pm-dl-cancel"
                  aria-label={`Cancel ${info.title} download`}
                  onClick={(e) => cancelDownload(asset.downloadUrl, e)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      cancelDownload(asset.downloadUrl, e as unknown as React.MouseEvent)
                    }
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </span>
              )}
            </span>
          </span>
        </button>
      </div>
    )
  }

  return (
    <section id="download" className="download-section m3-section-with-shapes" aria-labelledby="download-title">
      <div className="m3-section-bg-shapes" aria-hidden="true">
        <div className="m3-reactive-shape shape-download-oval" data-rot="0.08" data-parallax-y="0.05">
          <OvalSvg />
        </div>
        <div className="m3-reactive-shape shape-download-star" data-rot="-0.10" data-parallax-y="-0.06">
          <Star8Svg />
        </div>
      </div>
      <div className="section-header">
        <h2 id="download-title">
          <span className="section-shape-mark mark-light" aria-hidden="true"><TriangleSvg /></span>
          Download PixelMusic
        </h2>
        <p>Choose your edition — all three install side-by-side and update live through our updater.</p>
      </div>

      <div className="edition-switcher" role="tablist" aria-label="PixelMusic Editions">
        {(['release', 'offline', 'test'] as EditionKey[]).map((key) => {
          const item = EDITION_CONFIG[key]
          const rel = editions[key]
          const verText = rel === undefined ? 'Loading…' : rel?.tagName || item.fallbackVer
          const isActive = activeEdition === key
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`edition-tab${item.featured ? ' is-featured-new' : ''}${isActive ? ' active' : ''}`}
              onClick={() => onSelectEdition(key)}
            >
              <span className="edition-tab-top">
                <span className="edition-tab-title">{item.label}</span>
                <span className={`edition-pill-badge ${item.badgeClass}`}>{item.badge}</span>
              </span>
              <span className="edition-tab-desc">{item.tabDesc}</span>
              <span className="edition-tab-ver">{verText}</span>
            </button>
          )
        })}
      </div>

      <div
        key={swapKey}
        className={`download-card${swapKey > 0 ? ' channel-swap' : ''}`}
        id="releaseCard"
        role="tabpanel"
        aria-live="polite"
      >
        <div className="edition-highlight-bar" id="editionHighlightBar">
          <span className="edition-pkg-chip" id="relPackageChip">{cfg.packageId}</span>
          <span className="edition-summary-text" id="relEditionSummary">{cfg.summary}</span>
        </div>

        <div className="release-head pm-release-head">
          <div>
            <div className="release-version" id="relVersion">
              {isLoading
                ? `Loading ${cfg.label}…`
                : release
                  ? release.name || release.tagName || cfg.fallbackTitle
                  : cfg.fallbackTitle}
            </div>
            <div className="release-meta" id="relMeta">
              {isLoading
                ? 'Fetching latest build info…'
                : release
                  ? metaParts.join(' · ') || `${cfg.label} channel`
                  : `Download the latest ${cfg.label} APK directly from GitHub Releases.`}
            </div>
          </div>
        </div>

        <div className="pm-dl-stack" id="relAssets">
          {!isLoading && primaryAsset && renderDownloadButton(primaryAsset, true)}

          {!isLoading && secondaryAssets.length > 0 && (
            <div className="pm-dl-others" aria-label="Other Android architectures">
              {secondaryAssets.map((asset) => renderDownloadButton(asset, false))}
            </div>
          )}

          {!isLoading && !primaryAsset && (
            <a
              className="btn btn-primary"
              id="relPrimary"
              href={release?.htmlUrl || cfg.releasesPageUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {`View ${cfg.label} on GitHub`}
            </a>
          )}
        </div>

        {notesItems.length > 0 && (
          <div className="whatsnew" id="relNotes">
            <h3>What&apos;s new</h3>
            <ul id="relNotesList">
              {notesItems.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="release-actions">
          <a
            className="btn btn-secondary"
            id="relChangelog"
            href={release?.htmlUrl || cfg.releasesPageUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Full changelog
          </a>
          <a
            className="btn btn-secondary"
            id="relAllReleases"
            href={cfg.releasesPageUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            All releases
          </a>
        </div>

        <div className={`verify pm-verify${verifyOpen ? ' is-open' : ''}`}>
          <button
            type="button"
            className="pm-verify-trigger"
            aria-expanded={verifyOpen}
            aria-controls="verify-panel"
            onClick={() => setVerifyOpen((v) => !v)}
          >
            <span>How to verify your download</span>
            <svg className="pm-verify-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          <div id="verify-panel" className="pm-verify-panel" role="region">
            <div className="pm-verify-inner">
              <div className="pm-verify-body">
                {shaList.length > 0 && (
                  <div className="pm-dl-sha-list">
                    {shaList.map((item) => (
                      <div key={item.name} className="hash">
                        <span className="hash-label">{archInfo(item.name).title} SHA-256: </span>
                        {item.sha}
                      </div>
                    ))}
                  </div>
                )}
                <p>Compare the SHA-256 checksum with your downloaded copy:</p>
                <pre>sha256sum PixelMusic-*.apk</pre>
                <p>To check the signing certificate on a computer with Android build-tools installed:</p>
                <pre>apksigner verify --print-certs PixelMusic-*.apk</pre>
                <p>Only install APKs from this repository&apos;s Releases page.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function TrustSection({ stableRelease }: { stableRelease: NormalizedRelease | null | undefined }) {
  const publishedDate = stableRelease ? formatDate(stableRelease.publishedAt) : ''
  const releaseMetaText = stableRelease
    ? (stableRelease.tagName ? `${stableRelease.tagName} · ` : '') +
      'Verified build' +
      (publishedDate ? ` (${publishedDate}).` : '.')
    : 'Verified production APK build and release notes.'

  return (
    <section id="trust" className="trust-section" aria-labelledby="trust-title">
      <div className="section-header">
        <h2 id="trust-title">
          <span className="section-shape-mark mark-primary" aria-hidden="true"><Star8Svg /></span>
          Open and Verifiable
        </h2>
        <p>Everything you need to check the project for yourself.</p>
      </div>
      <div className="trust-grid">
        <div className="trust-item">
          <div>
            <h3>Source code</h3>
            <p>Inspect the full codebase, review commit history, and verify dependencies.</p>
          </div>
          <a className="btn btn-secondary trust-btn" href="https://github.com/Saurav-02/PixelMusic" target="_blank" rel="noopener noreferrer">
            View Source
          </a>
        </div>
        <div className="trust-item">
          <div>
            <h3>Latest release</h3>
            <p id="trustReleaseMeta">{releaseMetaText}</p>
          </div>
          <a
            id="trustReleaseBtn"
            className="btn btn-secondary trust-btn"
            href={stableRelease?.htmlUrl || 'https://github.com/Saurav-02/PixelMusic/releases/latest'}
            target="_blank"
            rel="noopener noreferrer"
          >
            {stableRelease?.tagName ? `View ${stableRelease.tagName}` : 'See Latest Release'}
          </a>
        </div>
        <div className="trust-item">
          <div>
            <h3>License</h3>
            <p>Free and open-source software distributed under the GNU General Public License.</p>
          </div>
          <a className="btn btn-secondary trust-btn" href="https://github.com/Saurav-02/PixelMusic#license" target="_blank" rel="noopener noreferrer">
            Read License
          </a>
        </div>
        <div className="trust-item">
          <div>
            <h3>Report a security issue</h3>
            <p>Disclose potential vulnerabilities privately to project maintainers.</p>
          </div>
          <a className="btn btn-secondary trust-btn" href="https://github.com/Saurav-02/PixelMusic/security/advisories/new" target="_blank" rel="noopener noreferrer">
            Report Issue
          </a>
        </div>
      </div>
    </section>
  )
}

const FAQ_ITEMS: Array<{ q: string; a: React.ReactNode }> = [
  {
    q: 'What is the difference between Release, Local (Offline), and Test (Beta)?',
    a: (
      <>
        <p><strong>Release (Stable)</strong> (<code>com.saurav.pixelmusic</code>) is the full app with YouTube Music streaming, PixelJam rooms, Shazam recognition, Last.fm scrobbling, and your local library.</p>
        <p><strong>Local (Offline)</strong> (<code>com.saurav.pm.local</code>) is our new lightweight, offline-only music player for device songs — with the same Material 3 Expressive UI, inbuilt EQ, tag editor, and lyrics providers, without streaming dependencies.</p>
        <p><strong>Test (Beta)</strong> (<code>*.test</code>) delivers early-access builds directly from development. All three editions have separate package IDs and can be installed side-by-side.</p>
      </>
    ),
  },
  {
    q: 'How do I install the APK?',
    a: (
      <ol>
        <li>Download the APK from the Download section above.</li>
        <li>Open it on your phone and allow installs from your browser or file manager when Android asks.</li>
        <li>Tap Install, then turn that permission back off if you like.</li>
      </ol>
    ),
  },
  {
    q: 'How does PixelJam work?',
    a: (
      <p>PixelJam lets you host or join synchronized listening rooms directly inside the PixelMusic Android app using a 6-character room code or invite link. Choose Host Only or Collaborative mode, share your up-next queue, suggest songs, and chat in real time — no account or browser player required.</p>
    ),
  },
  {
    q: 'Does PixelMusic have an inbuilt equalizer?',
    a: (
      <p>Yes! PixelMusic includes an inbuilt multi-band Equalizer with bass boost, audio virtualizer, and customizable sound presets so you can fine-tune sound quality across your headphones, car audio, or speakers.</p>
    ),
  },
  {
    q: 'How do I update PixelMusic?',
    a: (
      <p>Download the APK for your device architecture (most phones use <code>arm64-v8a</code>) from this page or use the in-app updater. You can install newer versions or downgrade to a previous release directly over your existing app without uninstalling — your library and settings stay intact.</p>
    ),
  },
  {
    q: 'Which permissions does it ask for, and why?',
    a: (
      <p>Media/audio access to find and play local music, notifications for playback controls, and internet access for YouTube Music and online features. The exact list is in the app&apos;s manifest in the source repository.</p>
    ),
  },
  {
    q: "YouTube Music won't sign in or play. What can I try?",
    a: (
      <p>
        Update Android System WebView and Chrome from Google Play, then clear the web data from PixelMusic&apos;s settings and sign in again. If it still fails, report it directly to our official Telegram bot{' '}
        <a href="https://t.me/thePixelMusicBot" target="_blank" rel="noopener noreferrer">@thePixelMusicBot</a> with your Android version and what you saw.
      </p>
    ),
  },
  {
    q: 'My local songs or lyrics are missing.',
    a: (
      <p>Check that media permission is granted, that the folder isn&apos;t blacklisted in the library settings, and rescan the library. Lyrics files need to be .lrc files next to the song.</p>
    ),
  },
]

function FaqSection() {
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>({})

  const toggleItem = useCallback((idx: number) => {
    setOpenIndices((prev) => ({ ...prev, [idx]: !prev[idx] }))
  }, [])

  return (
    <section id="faq" className="faq-section" aria-labelledby="faq-title">
      <div className="section-header">
        <h2 id="faq-title">
          <span className="section-shape-mark mark-accent" aria-hidden="true"><CircleSvg /></span>
          FAQ
        </h2>
        <p>Installation, updates, permissions and common fixes.</p>
      </div>
      <div className="faq">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = !!openIndices[idx]
          const panelId = `faq-panel-${idx}`
          return (
            <div key={item.q} className={`faq-item${isOpen ? ' is-open' : ''}`}>
              <button
                type="button"
                className="faq-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(idx)}
              >
                <span>{item.q}</span>
                <FaqPlusIcon />
              </button>
              <div id={panelId} className="faq-panel" role="region">
                <div className="faq-panel-inner">
                  <div className="faq-content">{item.a}</div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function SupportSection() {
  return (
    <section id="support" className="support-section" aria-labelledby="support-title">
      <div className="section-header">
        <h2 id="support-title">
          <span className="section-shape-mark mark-cookie" aria-hidden="true"><OvalSvg /></span>
          Support &amp; Community
        </h2>
        <p>Connect directly with our official Telegram bot <strong>@thePixelMusicBot</strong> for bug reports, feature suggestions, and beta APK distribution.</p>
      </div>
      <div className="support-grid">
        <a className="support-card" href="https://t.me/thePixelMusicBot" target="_blank" rel="noopener noreferrer">
          <h3>Report a bug</h3>
          <p>Send bug reports, logs, and crash details directly to @thePixelMusicBot.</p>
        </a>
        <a className="support-card" href="https://t.me/thePixelMusicBot" target="_blank" rel="noopener noreferrer">
          <h3>Request a feature</h3>
          <p>Share your ideas, UI feedback, and feature suggestions with @thePixelMusicBot.</p>
        </a>
        <a className="support-card" href="https://t.me/thePixelMusicBot" target="_blank" rel="noopener noreferrer">
          <h3>Beta APK &amp; Early Access</h3>
          <p>Get instant access to test beta releases and upcoming app builds via the bot.</p>
        </a>
        <a className="support-card" href="https://t.me/thePixelMusicBot" target="_blank" rel="noopener noreferrer">
          <h3>Official Telegram Bot</h3>
          <p>All-in-one assistant for app downloads, feedback, and direct community support.</p>
        </a>
      </div>
    </section>
  )
}

function ContactSection() {
  const TelegramIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.52 2.77-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .37z" />
    </svg>
  )

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="section-header">
        <h2 id="contact-title">
          <span className="section-shape-mark mark-primary" aria-hidden="true"><CookieSvg /></span>
          Connect &amp; Contact
        </h2>
        <p>Have questions or feedback? Reach out directly.</p>
      </div>

      <div className="contact-compact-card">
        <div className="contact-profile">
          <img
            src="https://raw.githubusercontent.com/atappu805/Clean/main/app/src/main/res/drawable/saurav_profile.jpg"
            alt="Saurav Biswas"
            className="contact-avatar"
            width={60}
            height={60}
            loading="lazy"
            onError={(e) => {
              ;(e.currentTarget as HTMLImageElement).style.display = 'none'
            }}
          />
          <div className="contact-profile-info">
            <h3>Saurav Biswas</h3>
            <p>Lead Developer · PixelMusic</p>
          </div>
        </div>

        <div className="contact-chips">
          <a href="https://t.me/thePixelMusicBot" target="_blank" rel="noopener noreferrer" className="contact-chip chip-primary" aria-label="Official Bot: @thePixelMusicBot">
            <TelegramIcon />
            <span>@thePixelMusicBot (Official Bot)</span>
          </a>
          <a href="https://t.me/Saurav124x" target="_blank" rel="noopener noreferrer" className="contact-chip chip-field" aria-label="Telegram: @Saurav124x">
            <TelegramIcon />
            <span>@Saurav124x</span>
          </a>
          <a href="https://www.instagram.com/holy_saurav" target="_blank" rel="noopener noreferrer" className="contact-chip chip-accent" aria-label="Instagram: @holy_saurav">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            <span>@holy_saurav</span>
          </a>
          <a href="mailto:atappu805@gmail.com" className="contact-chip chip-highlight" aria-label="Email: atappu805@gmail.com">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
            <span>atappu805@gmail.com</span>
          </a>
          <a href="https://t.me/Xyg901" target="_blank" rel="noopener noreferrer" className="contact-chip chip-collab" aria-label="UI Collaborator: @Xyg901">
            <TelegramIcon />
            <span>@Xyg901 (UI Collaborator)</span>
          </a>
        </div>
      </div>
    </section>
  )
}

function PoliciesSection({
  activeTab,
  onSelectTab,
}: {
  activeTab: PolicyTab
  onSelectTab: (tab: PolicyTab) => void
}) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const vp = viewportRef.current
    const inner = contentRef.current
    if (!vp || !inner) return

    const syncHeight = () => {
      vp.style.height = `${inner.offsetHeight}px`
    }

    syncHeight()
    window.addEventListener('resize', syncHeight, { passive: true })
    return () => window.removeEventListener('resize', syncHeight)
  }, [activeTab])

  return (
    <section id="legal" className="legal-section" aria-labelledby="legal-title">
      <div className="section-header">
        <h2 id="legal-title">
          <span className="section-shape-mark mark-accent" aria-hidden="true"><SquircleSvg /></span>
          Policies &amp; Compliance
        </h2>
        <p>How PixelMusic handles YouTube Music, your data, and use of the app.</p>
      </div>

      <div className="legal-tab-nav" role="tablist" aria-label="Policies">
        {(
          [
            { id: 'ytm-policy', label: 'YouTube Music Policy' },
            { id: 'privacy', label: 'Privacy Policy' },
            { id: 'terms', label: 'Terms of Service' },
          ] as const
        ).map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={`tab-btn${activeTab === id ? ' active' : ''}`}
            role="tab"
            aria-selected={activeTab === id}
            onClick={() => onSelectTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="legal-card" role="tabpanel" id={activeTab}>
        <div ref={viewportRef} className="legal-card-viewport">
          <div ref={contentRef} key={activeTab} className="legal-content-swap">
            {activeTab === 'ytm-policy' && (
              <>
                <h2>YouTube Music &amp; WebView Policy</h2>
                <p className="policy-meta">Version 1.1 · Effective October 9, 2026</p>
                <aside className="callout">
                  <p>PixelMusic opens YouTube Music in an Android WebView. When you sign in, browse or play content, that activity is handled by Google under Google&apos;s terms and privacy policies.</p>
                </aside>
                <h3>1. Sign-in</h3>
                <p>Sign-in happens on the YouTube Music website shown inside PixelMusic&apos;s WebView, and Google processes your authentication. PixelMusic does not provide its own Google password form.</p>

                <h3>2. What Google handles and what stays on your device</h3>
                <ul>
                  <li><strong>Handled by Google:</strong> account activity such as playback history, liked songs and recommendations, according to your Google account settings.</li>
                  <li><strong>Stored on your device:</strong> WebView cookies and session data that keep you signed in, plus your local library index and app settings.</li>
                  <li><strong>Network requests:</strong> sign-in, browsing and playback requests go to YouTube Music and its supporting services.</li>
                </ul>

                <h3>3. Signing out and clearing data</h3>
                <p>Sign out in YouTube Music, or clear the WebView data in PixelMusic&apos;s settings where available. Clearing data on your device removes locally stored session information but does not delete activity already saved to your Google account. Manage connected devices and account activity in your Google Account settings.</p>

                <h3>4. Third-party policies</h3>
                <ul>
                  <li><strong>Google Privacy Policy:</strong> <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">policies.google.com/privacy</a></li>
                  <li><strong>YouTube Terms of Service:</strong> <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">youtube.com/t/terms</a></li>
                </ul>
                <p>PixelMusic is an independent project and is not affiliated with or endorsed by Google or YouTube.</p>
              </>
            )}

            {activeTab === 'privacy' && (
              <>
                <h2>Privacy Policy</h2>
                <p className="policy-meta">Version 1.1 · Effective October 9, 2026</p>
                <p>This policy explains what the PixelMusic app does with data. The app&apos;s source code is public, so you can check these statements against the implementation.</p>

                <h3>1. What PixelMusic itself collects</h3>
                <p>The PixelMusic project does not run a server that collects your personal information, and the app is not built to show ads. Your local library index, playlists and settings are stored on your device.</p>

                <h3>2. What third parties handle</h3>
                <p>When you use YouTube Music or other online sources inside the app, those services receive the requests needed to work and process them under their own policies. See the YouTube Music Policy tab for details.</p>

                <h3>3. Permissions</h3>
                <ul>
                  <li><strong>Audio files &amp; media:</strong> to index and play music stored on your device.</li>
                  <li><strong>Notifications &amp; foreground service:</strong> to show playback controls while audio plays.</li>
                  <li><strong>Internet:</strong> to stream content you request, such as YouTube Music.</li>
                </ul>

                <h3>4. Verify it yourself</h3>
                <p>Source code: <a href="https://github.com/Saurav-02/PixelMusic" target="_blank" rel="noopener noreferrer">github.com/Saurav-02/PixelMusic</a>. Third-party libraries and their licenses are listed in the repository.</p>

                <h3>5. Questions and security reports</h3>
                <p>Ask privacy questions or report security concerns directly via our official Telegram bot <a href="https://t.me/thePixelMusicBot" target="_blank" rel="noopener noreferrer">@thePixelMusicBot</a>.</p>

                <h3>6. Changes</h3>
                <p>If this policy changes, the version number and effective date above will be updated.</p>
              </>
            )}

            {activeTab === 'terms' && (
              <>
                <h2>Terms of Service</h2>
                <p className="policy-meta">Version 1.1 · Effective October 9, 2026</p>

                <h3>1. Acceptance</h3>
                <p>By downloading, installing or using PixelMusic you agree to these terms. If you disagree, stop using the app.</p>

                <h3>2. Software license</h3>
                <p>PixelMusic is distributed under the open-source license in its <a href="https://github.com/Saurav-02/PixelMusic" target="_blank" rel="noopener noreferrer">GitHub repository</a>. That license governs how you may use, copy and modify the code.</p>

                <h3>3. Third-party services</h3>
                <p>Use of YouTube Music or other external services is also governed by those providers&apos; terms and policies.</p>

                <h3>4. Disclaimer</h3>
                <p>PixelMusic is provided &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; without warranties of any kind, express or implied. The maintainers are not liable for damages arising from use of this software.</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function ClosingOrganic() {
  return (
    <div className="closing-organic" id="closingOrganic" aria-hidden="true">
      <span className="closing-shape-svg shape-grass" id="closingTriangle">
        <svg className="m3-shape-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="8" y="22" width="84" height="56" rx="14" fill="currentColor" />
        </svg>
      </span>
      <span className="closing-shape-slot" id="closingCookieSlot">
        <span className="closing-shape-svg shape-moss" id="closingCookie">
          <CookieSvg />
        </span>
      </span>
      <span className="closing-shape-svg shape-terracotta" id="closingStar">
        <svg className="m3-shape-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M 25 25 L 75 75 M 75 25 L 25 75" stroke="currentColor" strokeWidth="26" strokeLinecap="round" />
        </svg>
      </span>
    </div>
  )
}

function Footer({ onOpenPolicy }: { onOpenPolicy: (tab: PolicyTab) => void }) {
  const handlePolicyClick = (tab: PolicyTab) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    onOpenPolicy(tab)
    document.getElementById('legal')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer>
      <div className="container">
        <div className="footer-brand">
          <img
            src="./Gemini_Generated_Image_9tunck9tunck9tun.png"
            alt=""
            style={{ width: 22, height: 22, borderRadius: 6 }}
            onError={(e) => {
              ;(e.currentTarget as HTMLImageElement).style.display = 'none'
            }}
          />
          <span>PixelMusic Project</span>
        </div>
        <div className="footer-links">
          <a href="#features">Features</a>
          <a href="#showcase">Gallery</a>
          <a href="#download">Download</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
          <a href="https://t.me/thePixelMusicBot" target="_blank" rel="noopener noreferrer">Telegram Bot (@thePixelMusicBot)</a>
          <a href="#ytm-policy" onClick={handlePolicyClick('ytm-policy')}>YouTube Music Policy</a>
          <a href="#privacy" onClick={handlePolicyClick('privacy')}>Privacy Policy</a>
          <a href="#terms" onClick={handlePolicyClick('terms')}>Terms of Service</a>
          <a href="https://github.com/Saurav-02/PixelMusic" target="_blank" rel="noopener noreferrer">GitHub Repository</a>
        </div>
        <p className="footer-copy">© 2026 PixelMusic Project. Free and open source software. Not affiliated with Google or YouTube.</p>
      </div>
    </footer>
  )
}

// ==========================================================
// Main App
// ==========================================================

export default function App() {
  usePixelMusicEffects()

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false
    const attr = document.documentElement.dataset.theme
    if (attr === 'dark') return true
    if (attr === 'light') return false
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
  })

  const [activeEdition, setActiveEdition] = useState<EditionKey>('release')
  const [swapKey, setSwapKey] = useState(0)
  const [editions, setEditions] = useState<Partial<Record<EditionKey, NormalizedRelease | null>>>({})
  const [activePolicy, setActivePolicy] = useState<PolicyTab>('ytm-policy')

  const applyTheme = useCallback((dark: boolean, persist: boolean) => {
    setIsDark(dark)
    const themeColor = dark ? '#191311' : '#eadfd4'
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light'
    const oldMeta = document.getElementById('themeColorMeta')
    const newMeta = document.createElement('meta')
    newMeta.name = 'theme-color'
    newMeta.id = 'themeColorMeta'
    newMeta.content = themeColor
    if (oldMeta && oldMeta.parentNode) {
      oldMeta.parentNode.replaceChild(newMeta, oldMeta)
    } else {
      document.head.appendChild(newMeta)
    }
    if (persist) {
      try {
        localStorage.setItem('pm_theme', dark ? 'dark' : 'light')
      } catch {
        // ignore storage errors
      }
    }
  }, [])

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)')
    if (!mq?.addEventListener) return
    const onSystemChange = (e: MediaQueryListEvent) => {
      try {
        if (!localStorage.getItem('pm_theme')) applyTheme(e.matches, false)
      } catch {
        // ignore
      }
    }
    mq.addEventListener('change', onSystemChange)
    return () => mq.removeEventListener('change', onSystemChange)
  }, [applyTheme])

  useEffect(() => {
    const initialHash = window.location.hash.replace('#', '')
    if (initialHash === 'ytm-policy' || initialHash === 'privacy' || initialHash === 'terms') {
      setActivePolicy(initialHash)
      document.getElementById('legal')?.scrollIntoView({ behavior: 'smooth' })
    }
    if (window.location.hash && history.replaceState) {
      history.replaceState(null, '', window.location.pathname + window.location.search)
    }
  }, [])

  useEffect(() => {
    let cancelled = false

    async function loadAllEditions() {
      try {
        const rawCache = sessionStorage.getItem(CACHE_KEY)
        if (rawCache) {
          const parsed = JSON.parse(rawCache)
          if (parsed?.ts && Date.now() - parsed.ts < CACHE_TTL_MS && parsed.data) {
            if (!cancelled) setEditions(parsed.data)
            return
          }
        }
      } catch {
        // ignore cache errors
      }

      const keys: EditionKey[] = ['release', 'offline', 'test']
      const results = await Promise.allSettled(keys.map((k) => fetchEditionRelease(k)))
      if (cancelled) return

      const next: Partial<Record<EditionKey, NormalizedRelease | null>> = {}
      results.forEach((res, idx) => {
        next[keys[idx]] = res.status === 'fulfilled' ? res.value : null
      })
      setEditions(next)

      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: next }))
      } catch {
        // ignore
      }
    }

    loadAllEditions()
    return () => {
      cancelled = true
    }
  }, [])

  const handleSelectEdition = useCallback((ed: EditionKey) => {
    setActiveEdition((prev) => {
      if (prev !== ed) setSwapKey((k) => k + 1)
      return ed
    })
  }, [])

  return (
    <>
      <div className="pm-scrub-bar" aria-hidden="true">
        <div className="pm-scrub-fill" id="pmScrubFill" />
      </div>
      <DeepMindRingBackground isDark={isDark} />
      <a className="skip-link" href="#main">Skip to content</a>

      <Navbar isDark={isDark} onToggleTheme={() => applyTheme(!isDark, true)} />

      <main className="container" id="main">
        <span id="top" />
        <HeroSection onSelectEdition={handleSelectEdition} />
        <ShowcaseSection isDark={isDark} />
        <FeaturesSection />
        <DownloadSection
          activeEdition={activeEdition}
          onSelectEdition={handleSelectEdition}
          editions={editions}
          swapKey={swapKey}
        />
        <TrustSection stableRelease={editions.release} />
        <FaqSection />
        <SupportSection />
        <ContactSection />
        <PoliciesSection activeTab={activePolicy} onSelectTab={setActivePolicy} />
      </main>

      <ClosingOrganic />
      <svg className="pm-wave-divider" viewBox="0 0 420 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M2 9C32 1 62 1 92 9C122 17 152 17 182 9C212 1 242 1 272 9C302 17 332 17 362 9C382 3.5 402 3.5 418 9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <Footer onOpenPolicy={setActivePolicy} />
    </>
  )
}
