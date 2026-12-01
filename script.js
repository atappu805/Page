document.addEventListener('DOMContentLoaded', () => {
    // 0A. Dark Mode Toggle (persisted in localStorage, defaults to system preference)
    const themeToggle = document.getElementById('themeToggle');
    const themeColorMeta = document.getElementById('themeColorMeta');

    function applyTheme(theme, persist) {
        const isDark = theme === 'dark';
        document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
        if (themeColorMeta) {
            themeColorMeta.setAttribute('content', isDark ? '#191311' : '#faf5ef');
        }
        if (themeToggle) {
            themeToggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
            themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
            themeToggle.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        }
        if (persist) {
            try { localStorage.setItem('pm_theme', isDark ? 'dark' : 'light'); } catch (_) {}
        }
    }

    const currentTheme = document.documentElement.dataset.theme ||
        (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    applyTheme(currentTheme, false);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
            applyTheme(next, true);
        });
    }

    if (window.matchMedia) {
        const mq = window.matchMedia('(prefers-color-scheme: dark)');
        const onSystemThemeChange = (e) => {
            try {
                if (!localStorage.getItem('pm_theme')) {
                    applyTheme(e.matches ? 'dark' : 'light', false);
                }
            } catch (_) {}
        };
        if (mq.addEventListener) mq.addEventListener('change', onSystemThemeChange);
    }

    // 0B. Lightweight Navbar Scroll Elevation
    const navbarEl = document.querySelector('.navbar');
    if (navbarEl) {
        let navScrolled = false;
        const syncNavScroll = () => {
            const shouldScroll = (window.scrollY || window.pageYOffset || 0) > 24;
            if (shouldScroll !== navScrolled) {
                navScrolled = shouldScroll;
                navbarEl.classList.toggle('navbar-scrolled', navScrolled);
            }
        };
        window.addEventListener('scroll', syncNavScroll, { passive: true });
        syncNavScroll();
    }

    // 1. Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const mobileNav = document.getElementById('mobileNav');

    if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', () => {
            const isOpen = mobileNav.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', isOpen);
        });

        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });

        document.addEventListener('click', (e) => {
            if (mobileNav.classList.contains('open') && !mobileNav.contains(e.target) && !menuToggle.contains(e.target)) {
                mobileNav.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
                mobileNav.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // 2. Interactive Legal Tabs (Clean URL)
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    function switchTab(targetId) {
        tabButtons.forEach(btn => {
            const active = btn.dataset.target === targetId;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-selected', active);
        });

        tabPanes.forEach(pane => {
            pane.classList.toggle('active', pane.id === targetId);
        });
    }

    function cleanUrlHash() {
        if (window.location.hash && history.replaceState) {
            history.replaceState(null, '', window.location.pathname + window.location.search);
        }
    }

    tabButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            switchTab(btn.dataset.target);
            cleanUrlHash();
        });
    });

    document.querySelectorAll('a[href="#ytm-policy"], a[href="#privacy"], a[href="#terms"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').replace('#', '');
            switchTab(targetId);
            const legalSection = document.getElementById('legal');
            if (legalSection) {
                legalSection.scrollIntoView({ behavior: 'smooth' });
            }
            cleanUrlHash();
        });
    });

    const initialHash = window.location.hash.replace('#', '');
    if (['ytm-policy', 'privacy', 'terms'].includes(initialHash)) {
        switchTab(initialHash);
        const legalSection = document.getElementById('legal');
        if (legalSection) {
            legalSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
    cleanUrlHash();

    // ==========================================================
    // 3. Multi-Edition Live Release Center (Release / Local Offline / Test Beta)
    // ==========================================================
    const releaseCard = document.getElementById('releaseCard');
    const relVersion = document.getElementById('relVersion');
    const relMeta = document.getElementById('relMeta');
    const relPrimary = document.getElementById('relPrimary');
    const relAssets = document.getElementById('relAssets');
    const relNotes = document.getElementById('relNotes');
    const relNotesList = document.getElementById('relNotesList');
    const relChangelog = document.getElementById('relChangelog');
    const relAllReleases = document.getElementById('relAllReleases');
    const relPackageChip = document.getElementById('relPackageChip');
    const relEditionSummary = document.getElementById('relEditionSummary');
    const trustReleaseMeta = document.getElementById('trustReleaseMeta');
    const trustReleaseBtn = document.getElementById('trustReleaseBtn');
    const editionTabs = document.querySelectorAll('.edition-tab');

    const UPDATER_BASE = 'https://pixelmusic-updater.atappu805.workers.dev/updater/check';
    const CACHE_KEY = 'pm_editions_cache_v2';
    const CACHE_TTL_MS = 2 * 60 * 1000;

    const EDITION_CONFIG = {
        release: {
            id: 'release',
            label: 'Release',
            fallbackTitle: 'PixelMusic Release',
            packageId: 'com.saurav.pixelmusic',
            summary: 'Full edition with YouTube Music streaming, PixelJam rooms, synced lyrics, and local library.',
            workerUrl: UPDATER_BASE,
            githubRepo: 'Saurav-02/PixelMusic',
            releasesPageUrl: 'https://github.com/Saurav-02/PixelMusic/releases',
            verEl: document.getElementById('editionVerRelease'),
            assetFilter: (name) => !name.toLowerCase().includes('offline')
        },
        offline: {
            id: 'offline',
            label: 'Local (Offline)',
            fallbackTitle: 'PixelMusic Local (Offline)',
            packageId: 'com.saurav.pm.local',
            summary: 'Our new lightweight, offline-only player for device music — zero streaming bloat, inbuilt EQ, tag editor & lyrics.',
            workerUrl: UPDATER_BASE + '?channel=offline',
            githubRepo: 'Saurav-02/PixelMusic',
            releasesPageUrl: 'https://github.com/Saurav-02/PixelMusic/releases',
            verEl: document.getElementById('editionVerOffline'),
            assetFilter: (name) => name.toLowerCase().includes('offline') || name.toLowerCase().includes('local')
        },
        test: {
            id: 'test',
            label: 'Test (Beta)',
            fallbackTitle: 'PixelMusic Test (Beta)',
            packageId: 'com.saurav.pixelmusic.test',
            summary: 'Early-access test builds straight from active development. Installs side-by-side with Release.',
            workerUrl: UPDATER_BASE + '?channel=test',
            githubRepo: 'Test-px/PixelMusic',
            releasesPageUrl: 'https://github.com/Test-px/PixelMusic/releases',
            verEl: document.getElementById('editionVerTest'),
            assetFilter: () => true
        }
    };

    const editionDataCache = {};
    let activeEdition = 'release';

    function formatBytes(bytes) {
        if (!bytes || bytes <= 0) return '';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
    }

    function formatDate(dateStr) {
        if (!dateStr) return '';
        const d = new Date(dateStr);
        if (isNaN(d.getTime())) return '';
        return d.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    function escapeHtml(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function extractSha256(body, filename) {
        if (!body) return null;
        if (filename) {
            const cleanName = filename.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const fileMatch = new RegExp(cleanName + '[^\\n]*?([a-fA-F0-9]{64})', 'i').exec(body) ||
                              new RegExp('([a-fA-F0-9]{64})[^\\n]*?' + cleanName, 'i').exec(body);
            if (fileMatch) return fileMatch[1];
        }
        const generalMatch = /(?:sha-?256|checksum|hash)[:\s]+([a-fA-F0-9]{64})/i.exec(body);
        return generalMatch ? generalMatch[1] : null;
    }

    function archRank(name) {
        const n = (name || '').toLowerCase();
        if (n.includes('arm64') || n.includes('v8a')) return 0;
        if (n.includes('universal')) return 1;
        if (n.includes('armeabi') || n.includes('v7a')) return 2;
        return 3;
    }

    function archLabel(name) {
        const n = (name || '').toLowerCase();
        if (n.includes('arm64') || n.includes('v8a')) return 'ARM64 · Recommended';
        if (n.includes('universal')) return 'Universal · All devices';
        if (n.includes('armeabi') || n.includes('v7a')) return 'ARMv7 · 32-bit';
        return '';
    }

    function normalizeReleasePayload(raw, cfg, fromWorker) {
        if (!raw || typeof raw !== 'object') return null;
        const tagName = raw.tag_name || raw.version || raw.versionName || raw.tag || '';
        const name = raw.name || (tagName ? cfg.fallbackTitle + ' ' + tagName : cfg.fallbackTitle);
        const publishedAt = raw.published_at || raw.publishedAt || raw.date || '';
        const htmlUrl = raw.html_url || (tagName ? cfg.releasesPageUrl + '/tag/' + encodeURIComponent(tagName) : cfg.releasesPageUrl);
        const body = raw.body || raw.changelog || raw.notes || raw.description || '';

        let assets = Array.isArray(raw.assets) ? raw.assets.map(a => ({
            name: a.name || '',
            size: Number(a.size) || 0,
            downloadUrl: a.browser_download_url || a.download_url || a.url || ''
        })).filter(a => a.downloadUrl) : [];

        if (assets.length === 0 && (raw.download_url || raw.browser_download_url || raw.url)) {
            const url = raw.download_url || raw.browser_download_url || raw.url;
            const fname = url.split('?')[0].split('/').pop() || (cfg.id + '.apk');
            assets = [{ name: fname, size: Number(raw.size) || 0, downloadUrl: url }];
        }

        if (!fromWorker && assets.length > 0) {
            const filtered = assets.filter(a => cfg.assetFilter(a.name));
            if (filtered.length > 0) assets = filtered;
        }

        assets.sort((a, b) => archRank(a.name) - archRank(b.name));

        return { tagName, name, publishedAt, htmlUrl, body, assets };
    }

    async function fetchJsonWithTimeout(url, headers, timeoutMs) {
        const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
        try {
            const res = await fetch(url, {
                headers: headers || { 'Accept': 'application/json' },
                signal: controller ? controller.signal : undefined
            });
            if (!res.ok) throw new Error('HTTP ' + res.status);
            return await res.json();
        } finally {
            if (timer) clearTimeout(timer);
        }
    }

    async function fetchEditionRelease(editionKey) {
        const cfg = EDITION_CONFIG[editionKey];
        if (!cfg) return null;

        // 1. Try Cloudflare Updater Worker first
        try {
            const workerData = await fetchJsonWithTimeout(cfg.workerUrl, { 'Accept': 'application/json' }, 4500);
            const normalized = normalizeReleasePayload(workerData, cfg, true);
            if (normalized && (normalized.tagName || normalized.assets.length > 0)) {
                return normalized;
            }
        } catch (_) {
            // Fall through to GitHub Releases API
        }

        // 2. Fallback to GitHub Releases API
        try {
            const ghHeaders = { 'Accept': 'application/vnd.github.v3+json' };
            let data;
            try {
                data = await fetchJsonWithTimeout('https://api.github.com/repos/' + cfg.githubRepo + '/releases/latest', ghHeaders, 6500);
            } catch (_) {
                const list = await fetchJsonWithTimeout('https://api.github.com/repos/' + cfg.githubRepo + '/releases?per_page=5', ghHeaders, 6500);
                if (Array.isArray(list) && list.length > 0) {
                    if (editionKey === 'offline') {
                        data = list.find(r => (r.assets || []).some(a => cfg.assetFilter(a.name || ''))) || list[0];
                    } else {
                        data = list[0];
                    }
                }
            }
            return normalizeReleasePayload(data, cfg, false);
        } catch (err) {
            console.warn('Could not load ' + editionKey + ' release:', err);
            return null;
        }
    }

    function updateEditionTabBadge(editionKey, release) {
        const cfg = EDITION_CONFIG[editionKey];
        if (!cfg || !cfg.verEl) return;
        if (release && release.tagName) {
            cfg.verEl.textContent = release.tagName;
        } else if (editionKey === 'offline') {
            cfg.verEl.textContent = 'v1.5 · Offline';
        } else if (editionKey === 'test') {
            cfg.verEl.textContent = 'Latest Beta';
        } else {
            cfg.verEl.textContent = 'Latest Stable';
        }
    }

    function renderEdition(editionKey, animateSwap) {
        const cfg = EDITION_CONFIG[editionKey];
        if (!cfg || !relVersion) return;

        activeEdition = editionKey;

        editionTabs.forEach(tab => {
            const isActive = tab.dataset.edition === editionKey;
            tab.classList.toggle('active', isActive);
            tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });

        if (animateSwap && releaseCard) {
            releaseCard.classList.remove('channel-swap');
            void releaseCard.offsetWidth;
            releaseCard.classList.add('channel-swap');
        }

        if (relPackageChip) relPackageChip.textContent = cfg.packageId;
        if (relEditionSummary) relEditionSummary.textContent = cfg.summary;
        if (relAllReleases) relAllReleases.href = cfg.releasesPageUrl;

        const release = editionDataCache[editionKey];

        if (release === undefined) {
            relVersion.textContent = 'Loading ' + cfg.label + '…';
            if (relMeta) relMeta.textContent = 'Fetching latest build info…';
            if (relAssets) relAssets.innerHTML = '';
            if (relNotes) relNotes.hidden = true;
            return;
        }

        if (!release) {
            relVersion.textContent = cfg.fallbackTitle;
            if (relMeta) relMeta.textContent = 'Download the latest ' + cfg.label + ' APK directly from GitHub Releases.';
            if (relPrimary) {
                relPrimary.href = cfg.releasesPageUrl;
                relPrimary.removeAttribute('download');
                relPrimary.textContent = 'View ' + cfg.label + ' on GitHub';
            }
            if (relChangelog) relChangelog.href = cfg.releasesPageUrl;
            if (relAssets) {
                relAssets.innerHTML = '<div class="asset-row">' +
                    '<div class="asset-top">' +
                        '<a class="asset-name" href="' + cfg.releasesPageUrl + '" target="_blank" rel="noopener">' +
                            escapeHtml(cfg.fallbackTitle) + ' on GitHub' +
                        '</a>' +
                        '<span class="asset-size">Latest Build</span>' +
                    '</div>' +
                '</div>';
            }
            if (relNotes) relNotes.hidden = true;
            return;
        }

        const publishedDate = formatDate(release.publishedAt);
        const apkAssets = release.assets.filter(a => a.name.toLowerCase().endsWith('.apk'));
        const primaryAsset = apkAssets[0] || release.assets[0];

        relVersion.textContent = release.name || release.tagName || cfg.fallbackTitle;

        const metaParts = [];
        if (publishedDate) metaParts.push('Released ' + publishedDate);
        if (release.tagName && release.name !== release.tagName) metaParts.push(release.tagName);
        if (primaryAsset && primaryAsset.size) metaParts.push(formatBytes(primaryAsset.size));
        if (relMeta) relMeta.textContent = metaParts.join(' · ') || cfg.label + ' channel';

        if (relPrimary) {
            if (primaryAsset && primaryAsset.downloadUrl) {
                const primaryArch = archLabel(primaryAsset.name);
                const btnLabel = primaryArch.startsWith('ARM64') ? 'Download ARM64' : 'Download APK';
                const sizePart = primaryAsset.size ? ' · ' + formatBytes(primaryAsset.size) : '';
                relPrimary.href = primaryAsset.downloadUrl;
                relPrimary.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="flex-shrink:0"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/></svg><span>' + escapeHtml(btnLabel + sizePart) + '</span>';
                relPrimary.setAttribute('download', primaryAsset.name);
            } else {
                relPrimary.href = release.htmlUrl;
                relPrimary.removeAttribute('download');
                relPrimary.textContent = 'View on GitHub';
            }
        }

        if (relChangelog) relChangelog.href = release.htmlUrl;

        if (relAssets) {
            if (release.assets.length > 0) {
                relAssets.innerHTML = release.assets.map((asset, idx) => {
                    const isApk = asset.name.toLowerCase().endsWith('.apk');
                    const sizeStr = formatBytes(asset.size);
                    const label = isApk ? archLabel(asset.name) : '';
                    const sha = extractSha256(release.body, asset.name);
                    const metaStr = [label, sizeStr].filter(Boolean).join(' · ');
                    return '<div class="asset-row" style="--row-i:' + idx + '">' +
                        '<div class="asset-top">' +
                            '<a class="asset-name" href="' + escapeHtml(asset.downloadUrl) + '" ' + (isApk ? 'download' : '') + ' target="_blank" rel="noopener">' +
                                escapeHtml(asset.name) +
                            '</a>' +
                            (metaStr ? '<span class="asset-size">' + escapeHtml(metaStr) + '</span>' : '') +
                        '</div>' +
                        (sha ? '<div class="hash"><span class="hash-label">SHA-256: </span>' + escapeHtml(sha) + '</div>' : '') +
                    '</div>';
                }).join('');
            } else {
                relAssets.innerHTML = '';
            }
        }

        if (relNotes && relNotesList) {
            if (release.body) {
                const lines = release.body
                    .split(/\r?\n/)
                    .map(l => l.trim())
                    .filter(l => l.length > 0);
                const bulletLines = lines.filter(l => /^[-*•]\s+/.test(l) || /^\d+\.\s+/.test(l));
                const displayItems = (bulletLines.length > 0 ? bulletLines : lines.filter(l => !l.startsWith('#'))).slice(0, 8);
                if (displayItems.length > 0) {
                    relNotesList.innerHTML = displayItems.map(item => {
                        const clean = item.replace(/^([-*•]|\d+\.)\s+/, '');
                        return '<li>' + escapeHtml(clean) + '</li>';
                    }).join('');
                    relNotes.hidden = false;
                } else {
                    relNotes.hidden = true;
                }
            } else {
                relNotes.hidden = true;
            }
        }
    }

    function updateTrustCard(stableRelease) {
        if (!stableRelease) return;
        const publishedDate = formatDate(stableRelease.publishedAt);
        if (trustReleaseMeta) {
            trustReleaseMeta.textContent = (stableRelease.tagName ? stableRelease.tagName + ' · ' : '') + 'Verified build' + (publishedDate ? ' (' + publishedDate + ').' : '.');
        }
        if (trustReleaseBtn) {
            trustReleaseBtn.href = stableRelease.htmlUrl;
            if (stableRelease.tagName) trustReleaseBtn.textContent = 'View ' + stableRelease.tagName;
        }
    }

    editionTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.edition;
            if (target && target !== activeEdition) {
                renderEdition(target, true);
            }
        });
    });

    // Hero shortcuts that jump to #download and pre-select an edition
    document.querySelectorAll('[data-select-edition]').forEach(el => {
        el.addEventListener('click', () => {
            const target = el.dataset.selectEdition;
            if (target && EDITION_CONFIG[target]) {
                renderEdition(target, true);
            }
        });
    });

    async function loadAllEditions() {
        if (!relVersion) return;

        // Instant hydrate from short-TTL sessionStorage cache if warm
        try {
            const rawCache = sessionStorage.getItem(CACHE_KEY);
            if (rawCache) {
                const parsed = JSON.parse(rawCache);
                if (parsed && parsed.ts && (Date.now() - parsed.ts < CACHE_TTL_MS) && parsed.data) {
                    ['release', 'offline', 'test'].forEach(key => {
                        editionDataCache[key] = parsed.data[key] || null;
                        updateEditionTabBadge(key, editionDataCache[key]);
                    });
                    renderEdition(activeEdition, false);
                    updateTrustCard(editionDataCache.release);
                    return;
                }
            }
        } catch (_) {}

        const keys = ['release', 'offline', 'test'];
        const results = await Promise.allSettled(keys.map(k => fetchEditionRelease(k)));

        results.forEach((res, idx) => {
            const key = keys[idx];
            const data = res.status === 'fulfilled' ? res.value : null;
            editionDataCache[key] = data;
            updateEditionTabBadge(key, data);
        });

        renderEdition(activeEdition, false);
        updateTrustCard(editionDataCache.release);

        try {
            sessionStorage.setItem(CACHE_KEY, JSON.stringify({
                ts: Date.now(),
                data: editionDataCache
            }));
        } catch (_) {}
    }

    loadAllEditions();

    // ==========================================================
    // 4. Staggered Scroll-Triggered Reveal System (One-shot unobserve)
    // ==========================================================
    function initScrollReveal() {
        if (!('IntersectionObserver' in window)) return;

        const staggerGroups = ['.features-grid', '.trust-grid', '.support-grid'];
        staggerGroups.forEach(groupSel => {
            document.querySelectorAll(groupSel).forEach(group => {
                Array.from(group.children).forEach((child, idx) => {
                    child.style.setProperty('--reveal-delay', Math.min(idx * 45, 240) + 'ms');
                });
            });
        });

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
            '.legal-card'
        ];

        const targets = document.querySelectorAll(selectors.join(', '));
        if (!targets.length) return;

        targets.forEach(el => el.classList.add('reveal-item'));
        document.documentElement.classList.add('reveal-ready');

        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            rootMargin: '0px 0px -24px 0px',
            threshold: 0.04
        });

        targets.forEach(el => observer.observe(el));
    }

    initScrollReveal();

    // ==========================================================
    // 5. Material You Frameless Carousel (Zero Layout Thrash)
    // ==========================================================
    function initMaterialYouCarousel() {
        const viewport = document.getElementById('carouselViewport');
        const track = document.getElementById('carouselTrack');
        const prevBtn = document.getElementById('carouselPrevBtn');
        const nextBtn = document.getElementById('carouselNextBtn');
        const filterChips = document.querySelectorAll('.m3-filter-chip');
        const dotsContainer = document.getElementById('carouselDots');
        const counterText = document.getElementById('carouselCounterText');
        const currentTitle = document.getElementById('carouselCurrentTitle');
        const showcaseShapes = Array.from(document.querySelectorAll('.m3-carousel-bg-shapes .m3-reactive-shape'));

        if (!viewport || !track) return;

        const allCards = Array.from(track.querySelectorAll('.m3-carousel-item'));
        let visibleCards = [...allCards];
        let cardMetrics = [];
        let viewportWidth = viewport.offsetWidth || 1;
        let maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
        let activeIndex = 0;

        function measureCards() {
            viewportWidth = viewport.offsetWidth || 1;
            maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
            cardMetrics = visibleCards.map(card => ({
                left: card.offsetLeft,
                width: card.offsetWidth,
                center: card.offsetLeft + card.offsetWidth / 2
            }));
        }

        function renderDots() {
            if (!dotsContainer) return;
            const frag = document.createDocumentFragment();
            visibleCards.forEach((card, i) => {
                const dot = document.createElement('button');
                dot.className = 'm3-dot' + (i === activeIndex ? ' active' : '');
                dot.setAttribute('role', 'tab');
                dot.setAttribute('aria-label', 'Screen ' + (i + 1) + ' of ' + visibleCards.length + ': ' + (card.dataset.title || 'Screenshot'));
                dot.setAttribute('aria-selected', i === activeIndex ? 'true' : 'false');
                dot.addEventListener('click', () => scrollToCardIndex(i));
                frag.appendChild(dot);
            });
            dotsContainer.innerHTML = '';
            dotsContainer.appendChild(frag);
        }

        function scrollToCardIndex(index) {
            if (index < 0) index = 0;
            if (index >= visibleCards.length) index = visibleCards.length - 1;
            const m = cardMetrics[index];
            if (!m) return;
            const targetScroll = m.left - (viewportWidth - m.width) / 2;
            viewport.scrollTo({ left: Math.max(0, targetScroll), behavior: 'smooth' });
        }

        function updateActiveCard() {
            if (!cardMetrics.length) return;
            const viewportCenter = viewport.scrollLeft + viewportWidth / 2;
            let closestIndex = 0;
            let minDistance = Infinity;

            for (let i = 0; i < cardMetrics.length; i++) {
                const dist = Math.abs(viewportCenter - cardMetrics[i].center);
                if (dist < minDistance) {
                    minDistance = dist;
                    closestIndex = i;
                }
            }

            if (closestIndex === activeIndex && visibleCards[activeIndex] && visibleCards[activeIndex].classList.contains('is-active-card')) {
                return;
            }
            activeIndex = closestIndex;

            allCards.forEach(c => c.classList.remove('is-active-card'));
            const currentCard = visibleCards[activeIndex];
            if (currentCard) {
                currentCard.classList.add('is-active-card');
                if (counterText) {
                    const numStr = (activeIndex + 1 < 10 ? '0' : '') + (activeIndex + 1);
                    const totalStr = (visibleCards.length < 10 ? '0' : '') + visibleCards.length;
                    counterText.textContent = numStr + ' / ' + totalStr;
                }
                if (currentTitle) {
                    currentTitle.textContent = currentCard.dataset.title || '';
                }
            }

            if (dotsContainer) {
                const dots = dotsContainer.querySelectorAll('.m3-dot');
                dots.forEach((dot, i) => {
                    const isActive = i === activeIndex;
                    dot.classList.toggle('active', isActive);
                    dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
                });
            }
        }

        filterChips.forEach(chip => {
            chip.addEventListener('click', () => {
                const filter = chip.dataset.filter || 'all';
                filterChips.forEach(c => {
                    const isActive = c === chip;
                    c.classList.toggle('active', isActive);
                    c.setAttribute('aria-selected', isActive ? 'true' : 'false');
                });
                allCards.forEach(card => {
                    card.classList.toggle('filtered-out', filter !== 'all' && card.dataset.category !== filter);
                });
                visibleCards = allCards.filter(c => !c.classList.contains('filtered-out'));
                activeIndex = 0;
                renderDots();
                measureCards();
                viewport.scrollTo({ left: 0, behavior: 'smooth' });
                updateActiveCard();
            });
        });

        if (prevBtn) prevBtn.addEventListener('click', () => scrollToCardIndex(Math.max(0, activeIndex - 1)));
        if (nextBtn) nextBtn.addEventListener('click', () => scrollToCardIndex(Math.min(visibleCards.length - 1, activeIndex + 1)));

        viewport.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                scrollToCardIndex(Math.max(0, activeIndex - 1));
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                scrollToCardIndex(Math.min(visibleCards.length - 1, activeIndex + 1));
            }
        });

        let isDown = false;
        let isDragging = false;
        let startX = 0;
        let scrollStart = 0;

        allCards.forEach(card => {
            card.addEventListener('click', () => {
                if (isDragging) return;
                const idx = visibleCards.indexOf(card);
                if (idx !== -1) scrollToCardIndex(idx);
            });
        });

        viewport.addEventListener('mousedown', (e) => {
            isDown = true;
            isDragging = false;
            startX = e.pageX - viewport.offsetLeft;
            scrollStart = viewport.scrollLeft;
        });

        window.addEventListener('mouseup', () => {
            if (isDown) {
                isDown = false;
                updateActiveCard();
            }
        });

        viewport.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - viewport.offsetLeft;
            const walk = (x - startX) * 1.4;
            if (Math.abs(walk) > 6) isDragging = true;
            viewport.scrollLeft = scrollStart - walk;
        });

        let ticking = false;
        viewport.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const progress = Math.max(0, Math.min(1, viewport.scrollLeft / maxScroll));
                    for (let i = 0; i < showcaseShapes.length; i++) {
                        const shape = showcaseShapes[i];
                        const maxShiftX = parseFloat(shape.dataset.shiftX || '50');
                        const maxRot = parseFloat(shape.dataset.rot || '140');
                        shape.style.setProperty('--cx', ((progress - 0.5) * 2 * maxShiftX).toFixed(1) + 'px');
                        shape.style.setProperty('--cr', (progress * maxRot).toFixed(1) + 'deg');
                    }
                    updateActiveCard();
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });

        window.addEventListener('resize', () => {
            measureCards();
            updateActiveCard();
        }, { passive: true });

        renderDots();
        measureCards();
        updateActiveCard();
    }

    initMaterialYouCarousel();

    // ==========================================================
    // 6. Page-wide Reactive Shapes (Cached Layout Metrics -> Zero Reflow)
    // ==========================================================
    function initPageReactiveShapes() {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) return;

        const pageShapes = Array.from(document.querySelectorAll('.m3-section-bg-shapes .m3-reactive-shape, .organic-cluster .m3-reactive-shape, .m3-carousel-bg-shapes .m3-reactive-shape')).map(el => ({
            el,
            isCarousel: !!el.closest('.m3-carousel-bg-shapes'),
            pRot: el.closest('.m3-carousel-bg-shapes')
                ? 0.07 * (parseFloat(el.dataset.rot || '1') < 0 ? -1 : 1)
                : parseFloat(el.dataset.rot || '0.10') * 0.7,
            pYDir: parseFloat(el.dataset.parallaxY || '0.05') >= 0 ? 1 : -1
        }));

        const sectionMarks = Array.from(document.querySelectorAll('.section-shape-mark'));
        const featureBadges = Array.from(document.querySelectorAll('.feature-shape-badge > .m3-shape-svg'));
        const chipIcons = Array.from(document.querySelectorAll('.chip-shape-icon, .m3-filter-chip .chip-shape'));
        const contactSection = document.getElementById('contact');
        const closingContainer = document.getElementById('closingOrganic');
        const closingTriangle = document.getElementById('closingTriangle');
        const closingCookie = document.getElementById('closingCookie');
        const closingStar = document.getElementById('closingStar');
        const menuMorphPath = document.getElementById('menuToggleMorphPath');
        const menuToggleSvg = document.querySelector('.menu-toggle-shape');

        const MORPH_SHAPES = [
            [89.0, 50.0, 89.0, 61.8, 89.1, 73.8, 81.5, 81.5, 73.8, 89.1, 61.8, 89.0, 50.0, 89.0, 38.2, 89.0, 26.2, 89.1, 18.5, 81.5, 10.9, 73.8, 11.0, 61.8, 11.0, 50.0, 11.0, 38.2, 10.9, 26.2, 18.5, 18.5, 26.2, 10.9, 38.2, 11.0, 50.0, 11.0, 61.8, 11.0, 73.8, 10.9, 81.5, 18.5, 89.1, 26.2, 89.0, 38.2, 89.0, 50.0],
            [94.2, 50.0, 94.2, 64.5, 91.5, 71.0, 81.3, 81.3, 71.0, 91.5, 64.5, 94.2, 50.0, 94.2, 35.5, 94.2, 29.0, 91.5, 18.7, 81.3, 8.5, 71.0, 5.8, 64.5, 5.8, 50.0, 5.8, 35.5, 8.5, 29.0, 18.7, 18.7, 29.0, 8.5, 35.5, 5.8, 50.0, 5.8, 64.5, 5.8, 71.0, 8.5, 81.3, 18.7, 91.5, 29.0, 94.2, 35.5, 94.2, 50.0],
            [95.0, 50.0, 95.0, 66.5, 69.4, 58.8, 64.1, 64.1, 58.8, 69.4, 66.5, 95.0, 50.0, 95.0, 33.5, 95.0, 41.2, 69.4, 35.9, 64.1, 30.6, 58.8, 5.0, 66.5, 5.0, 50.0, 5.0, 33.5, 30.6, 41.2, 35.9, 35.9, 41.2, 30.6, 33.5, 5.0, 50.0, 5.0, 66.5, 5.0, 58.8, 30.6, 64.1, 35.9, 69.4, 41.2, 95.0, 33.5, 95.0, 50.0],
            [92.0, 50.0, 92.0, 61.1, 87.5, 71.8, 79.7, 79.7, 71.8, 87.5, 61.1, 92.0, 50.0, 92.0, 38.9, 92.0, 28.2, 87.5, 20.3, 79.7, 12.5, 71.8, 8.0, 61.1, 8.0, 50.0, 8.0, 38.9, 12.5, 28.2, 20.3, 20.3, 28.2, 12.5, 38.9, 8.0, 50.0, 8.0, 61.1, 8.0, 71.8, 12.5, 79.7, 20.3, 87.5, 28.2, 92.0, 38.9, 92.0, 50.0]
        ];

        function getMorphSvgPath(coords) {
            let d = 'M ' + coords[0].toFixed(1) + ' ' + coords[1].toFixed(1);
            for (let i = 2; i < coords.length; i += 6) {
                d += ' C ' + coords[i].toFixed(1) + ' ' + coords[i+1].toFixed(1) + ', '
                           + coords[i+2].toFixed(1) + ' ' + coords[i+3].toFixed(1) + ', '
                           + coords[i+4].toFixed(1) + ' ' + coords[i+5].toFixed(1);
            }
            return d + ' Z';
        }

        // Cached layout geometry so scroll rAF performs ZERO synchronous DOM reads
        let metrics = {
            vh: window.innerHeight || 800,
            vw: window.innerWidth || 400,
            maxScroll: 1,
            startScroll: 0,
            endScroll: 200,
            targetTravelY: 300
        };

        function measureLayout() {
            const vh = window.innerHeight || 800;
            const vw = window.innerWidth || 400;
            const docHeight = Math.max(
                document.body.scrollHeight || 0,
                document.documentElement.scrollHeight || 0
            );
            const maxScroll = Math.max(1, docHeight - vh);
            let startScroll = 0;
            let endScroll = Math.max(200, maxScroll - 10);
            let targetTravelY = 300;

            if (contactSection && closingContainer) {
                const contactTop = contactSection.offsetTop;
                const contactCenterDoc = contactTop + (contactSection.offsetHeight || 380) * 0.42;
                const closingCenterDoc = closingContainer.offsetTop + (closingContainer.offsetHeight || 90) * 0.5;
                targetTravelY = Math.max(300, closingCenterDoc - contactCenterDoc);
                startScroll = Math.max(0, contactTop - vh * 0.60);
                endScroll = Math.max(startScroll + 200, maxScroll - 10);
            }
            metrics = { vh, vw, maxScroll, startScroll, endScroll, targetTravelY };
        }

        let smoothScrollY = window.pageYOffset || window.scrollY || 0;
        let smoothClosingT = 0;
        let smoothTravelDistY = 0;
        let isTicking = false;

        function updateShapes() {
            const currentY = window.pageYOffset || window.scrollY || 0;
            smoothScrollY += (currentY - smoothScrollY) * 0.12;

            for (let i = 0; i < pageShapes.length; i++) {
                const item = pageShapes[i];
                const rot = (smoothScrollY * item.pRot) % 360;
                const rawY = Math.sin(smoothScrollY * 0.0018) * 18 * item.pYDir;
                if (item.isCarousel) {
                    item.el.style.transform = 'translate3d(var(--cx, 0px), ' + rawY.toFixed(1) + 'px, 0) rotate(calc(var(--cr, 0deg) + ' + rot.toFixed(1) + 'deg))';
                } else {
                    item.el.style.transform = 'translate3d(0, ' + rawY.toFixed(1) + 'px, 0) rotate(' + rot.toFixed(1) + 'deg)';
                }
            }

            for (let i = 0; i < sectionMarks.length; i++) {
                const dir = i % 2 === 0 ? 1 : -1;
                sectionMarks[i].style.transform = 'rotate(' + ((smoothScrollY * 0.16 * dir) % 360).toFixed(1) + 'deg)';
            }

            for (let i = 0; i < featureBadges.length; i++) {
                const dir = i % 2 === 0 ? 1 : -1;
                featureBadges[i].style.transform = 'rotate(' + ((smoothScrollY * 0.14 * dir) % 360).toFixed(1) + 'deg)';
            }

            for (let i = 0; i < chipIcons.length; i++) {
                const dir = i % 2 === 0 ? 1 : -1;
                chipIcons[i].style.transform = 'rotate(' + ((smoothScrollY * 0.12 * dir) % 360).toFixed(1) + 'deg)';
            }

            if (menuMorphPath) {
                const scrollProgress = Math.min(1, Math.max(0, smoothScrollY / metrics.maxScroll));
                const scaled = scrollProgress * (MORPH_SHAPES.length - 1);
                const idxA = Math.floor(scaled);
                const idxB = Math.min(MORPH_SHAPES.length - 1, idxA + 1);
                const blend = scaled - idxA;
                const shapeA = MORPH_SHAPES[idxA];
                const shapeB = MORPH_SHAPES[idxB];
                const currentCoords = new Array(shapeA.length);
                for (let i = 0; i < shapeA.length; i++) {
                    currentCoords[i] = shapeA[i] + (shapeB[i] - shapeA[i]) * blend;
                }
                menuMorphPath.setAttribute('d', getMorphSvgPath(currentCoords));
                if (menuToggleSvg) {
                    menuToggleSvg.style.transform = 'rotate(' + ((smoothScrollY * 0.12) % 360).toFixed(1) + 'deg)';
                }
            }

            let closingDelta = 0;
            if (closingCookie && closingTriangle && closingStar) {
                if (!smoothTravelDistY) smoothTravelDistY = metrics.targetTravelY;
                smoothTravelDistY += (metrics.targetTravelY - smoothTravelDistY) * 0.16;

                const rawT = (smoothScrollY - metrics.startScroll) / Math.max(1, metrics.endScroll - metrics.startScroll);
                const targetT = Math.max(0, Math.min(1, rawT));
                smoothClosingT += (targetT - smoothClosingT) * 0.16;
                closingDelta = Math.abs(targetT - smoothClosingT);
                const t = smoothClosingT;

                const maxScale = metrics.vw < 700 ? 13.5 : 16.5;
                const cookieScale = 1 + (1 - t) * (maxScale - 1);
                const cookieY = -(1 - t) * smoothTravelDistY;
                const cookieRot = (1 - t) * 180;
                const cookieOpacity = t < 0.72
                    ? (0.16 + (t / 0.72) * 0.22)
                    : (0.38 + ((t - 0.72) / 0.28) * 0.62);

                closingCookie.style.transform =
                    'translate3d(0, ' + cookieY.toFixed(1) + 'px, 0) scale(' + cookieScale.toFixed(3) + ') rotate(' + cookieRot.toFixed(1) + 'deg)';
                closingCookie.style.opacity = cookieOpacity.toFixed(3);

                const u = Math.max(0, Math.min(1, (t - 0.42) / 0.58));
                const easeU = 1 - Math.pow(1 - u, 3);

                closingTriangle.style.transform =
                    'translate3d(' + (-(1 - easeU) * 24).toFixed(1) + 'px, ' + ((1 - easeU) * 145).toFixed(1) + 'px, 0) scale(' + (0.42 + 0.58 * easeU).toFixed(3) + ') rotate(' + (-6 - (1 - easeU) * 48).toFixed(1) + 'deg)';
                closingTriangle.style.opacity = easeU.toFixed(3);

                closingStar.style.transform =
                    'translate3d(' + ((1 - easeU) * 24).toFixed(1) + 'px, ' + ((1 - easeU) * 160).toFixed(1) + 'px, 0) scale(' + (0.42 + 0.58 * easeU).toFixed(3) + ') rotate(' + (8 + (1 - easeU) * 52).toFixed(1) + 'deg)';
                closingStar.style.opacity = easeU.toFixed(3);
            }

            if (Math.abs(currentY - smoothScrollY) > 0.35 || closingDelta > 0.002) {
                requestAnimationFrame(updateShapes);
            } else {
                isTicking = false;
            }
        }

        function requestShapeUpdate() {
            if (!isTicking) {
                isTicking = true;
                requestAnimationFrame(updateShapes);
            }
        }

        let resizeTimer;
        window.addEventListener('scroll', requestShapeUpdate, { passive: true });
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                measureLayout();
                requestShapeUpdate();
            }, 120);
        }, { passive: true });

        if ('ResizeObserver' in window) {
            const ro = new ResizeObserver(() => {
                measureLayout();
                requestShapeUpdate();
            });
            ro.observe(document.body);
        }

        measureLayout();
        updateShapes();
    }

    initPageReactiveShapes();

    // ==========================================================
    // 7. Smooth Animated FAQ Details Accordion
    // ==========================================================
    function initFaqAccordion() {
        const detailsList = document.querySelectorAll('.faq details');

        detailsList.forEach(details => {
            const summary = details.querySelector('summary');
            const content = details.querySelector('.faq-content');
            if (!summary || !content) return;

            let animation = null;
            let isClosing = false;
            let isExpanding = false;

            summary.addEventListener('click', (e) => {
                e.preventDefault();
                details.style.overflow = 'hidden';

                if (isClosing || !details.open) {
                    details.style.height = `${details.offsetHeight}px`;
                    details.open = true;

                    window.requestAnimationFrame(() => {
                        isExpanding = true;
                        const startHeight = `${details.offsetHeight}px`;
                        const endHeight = `${summary.offsetHeight + content.offsetHeight}px`;

                        if (animation) animation.cancel();

                        animation = details.animate({
                            height: [startHeight, endHeight]
                        }, {
                            duration: 300,
                            easing: 'cubic-bezier(0.2, 0, 0, 1)'
                        });

                        animation.onfinish = () => {
                            isExpanding = false;
                            details.style.height = '';
                            details.style.overflow = '';
                        };
                        animation.oncancel = () => {
                            isExpanding = false;
                        };
                    });
                } else if (isExpanding || details.open) {
                    isClosing = true;
                    const startHeight = `${details.offsetHeight}px`;
                    const endHeight = `${summary.offsetHeight}px`;

                    if (animation) animation.cancel();

                    animation = details.animate({
                        height: [startHeight, endHeight]
                    }, {
                        duration: 260,
                        easing: 'cubic-bezier(0.2, 0, 0, 1)'
                    });

                    animation.onfinish = () => {
                        details.open = false;
                        isClosing = false;
                        details.style.height = '';
                        details.style.overflow = '';
                    };
                    animation.oncancel = () => {
                        isClosing = false;
                    };
                }
            });
        });
    }

    initFaqAccordion();
});
