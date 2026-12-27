(() => {
  'use strict';

  const STORAGE_KEY = 'ludovica_archive_saved_v1';
  const NOTES_STORAGE_KEY = 'ludovica_place_notes_v1';
  const INVITATION_STORAGE_KEY = 'ludovica_invitation_seen';
  const WORLD_CENTER = [26, 12];
  const WORLD_ZOOM = 2;
  const WIDE_RADIUS_KM = 180;
  const FOOD_CATEGORIES = new Set(['Ristoranti', 'Cocktail Bar', 'Caffè & Pasticcerie']);
  const ALL_CATEGORIES = [
    'Hotel',
    'Ristoranti',
    'Cocktail Bar',
    'Caffè & Pasticcerie',
    'Per la casa'
  ];

  const CATEGORY_PIN_CLASSES = {
    'Ristoranti': 'pin-cat-ristoranti',
    'Hotel': 'pin-cat-hotel',
    'Cocktail Bar': 'pin-cat-cocktail',
    'Caffè & Pasticcerie': 'pin-cat-caffe',
    'Per la casa': 'pin-cat-arredamento'
  };

  const FALLBACK_IMAGE =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">' +
        '<rect width="800" height="500" fill="#FAF7F2"/>' +
        '<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" ' +
        'font-family="Georgia, serif" font-size="34" letter-spacing="6" fill="#581835">LUDOVICA</text>' +
      '</svg>'
    );

  const TRAVEL_DIARIES = [
    {
      id: 'parigi',
      city: 'Parigi',
      title: '72 ore a Parigi',
      steps: [
        {
          venueId: 'parigi-marais-cour',
          time: '15:00 · CHECK-IN · HOTEL',
          name: 'Hôtel de la Cour',
          note: 'Suite mansardata e cortile silenzioso nel Marais',
          gps: '48.8575° N · 2.3622° E — LE MARAIS',
          img: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=85'
        },
        {
          venueId: 'parigi-saint-germain-objet',
          time: '11:00 · MATTINA · 14 MIN IN TAXI',
          name: 'Galerie Saint-Sulpice',
          note: 'Lampade francesi anni Cinquanta e vasi in gres',
          gps: '48.8511° N · 2.3348° E — SAINT-GERMAIN',
          img: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=85'
        },
        {
          venueId: 'parigi-saint-germain-bistrot',
          time: '14:15 · PRANZO TARDIVO · 4 MIN A PIEDI',
          name: 'Bistrot des Lettres',
          note: 'Sole meunière e Chablis al tavolo vicino alla boiserie',
          gps: '48.8542° N · 2.3326° E — SAINT-GERMAIN',
          img: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=85'
        }
      ]
    },
    {
      id: 'stmoritz',
      city: 'St. Moritz',
      title: 'Inverno in Engadina',
      steps: [
        {
          venueId: 'stmoritz-engadina-hotel',
          time: '16:00 · CHECK-IN · HOTEL',
          name: 'Chesa Silvaplana',
          note: 'Camere in pino cirmolo e sala lettura sul lago ghiacciato',
          gps: '46.4981° N · 9.8376° E — DORF',
          img: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=85'
        },
        {
          venueId: 'stmoritz-dorf-pasticceria',
          time: '09:30 · COLAZIONE · PASTICCERIA',
          name: 'Pasticceria Engadina Dorf',
          note: 'Torta alle noci ancora tiepida e cioccolata densa vista neve',
          gps: '46.4974° N · 9.8392° E — DORF',
          img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=85'
        }
      ]
    },
    {
      id: 'costiera',
      city: 'Costiera Amalfitana',
      title: 'Estate tra Positano e Capri',
      steps: [
        {
          venueId: 'costiera-capri-limonaia',
          time: '12:00 · CHECK-IN · HOTEL',
          name: 'Casa Limonaia Capri',
          note: 'Giardino privato di agrumi lontano dalla Piazzetta',
          gps: '40.5507° N · 14.2427° E — CAPRI',
          img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85'
        },
        {
          venueId: 'costiera-positano-terrazza',
          time: '09:00 · COLAZIONE · CAFFÈ',
          name: 'Terrazza Limoni Positano',
          note: 'Sfogliatella calda, spremuta di limoni e vista sul mare calmo',
          gps: '40.6281° N · 14.4850° E — POSITANO',
          img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=85'
        }
      ]
    },
    {
      id: 'newyork',
      city: 'New York',
      title: 'Cinque giorni a New York',
      steps: [
        {
          venueId: 'ny-soho-home',
          time: '11:30 · MATTINA · DESIGN',
          name: 'Mercer Object Studio',
          note: 'Ceramiche giapponesi e stampe rare nel cuore di SoHo',
          gps: '40.7247° N · 73.9987° W — SOHO',
          img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=85'
        },
        {
          venueId: 'ny-west-village-bistro',
          time: '20:30 · CENA · RISTORANTE',
          name: 'Bleecker & Vine',
          note: 'Vini naturali e pasta ai ricci di mare nel West Village',
          gps: '40.7336° N · 74.0027° W — WEST VILLAGE',
          img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85'
        }
      ]
    },
    {
      id: 'tokyo',
      city: 'Tokyo',
      title: 'Una settimana a Tokyo',
      steps: [
        {
          venueId: 'tokyo-aoyama-kissa',
          time: '20:30 · SERA · LISTENING BAR',
          name: 'Kissa & Vinyl Bar Aoyama',
          note: 'Otto posti al bancone, vinili jazz anni Settanta e highball allo yuzu',
          gps: '35.6646° N · 139.7125° E — AOYAMA',
          img: 'https://images.unsplash.com/photo-1525268323446-0505b6fe7778?auto=format&fit=crop&w=1200&q=85'
        }
      ]
    }
  ];

  // State
  const state = {
    currentView: 'esplora',
    activeTripIndex: 0,
    savedIds: loadSavedIds(),
    activeVenueId: null,
    mapInitialized: false,
    filters: {
      search: '',
      status: 'Tutti',
      radiusKm: '5',
      categories: new Set(ALL_CATEGORIES),
      city: 'Tutte',
      budget: 'Tutti',
      onlyHearts: false,
      onlySaved: false,
      radiusOrigin: null,
      conciergeIds: null,
      conciergeQuery: ''
    }
  };

  // DOM Elements
  const els = {
    mainHeader: document.getElementById('main-header'),
    floatingDock: document.querySelector('.floating-dock'),
    dockActiveIndicator: document.querySelector('.dock-active-indicator'),
    dockBtns: document.querySelectorAll('.dock-btn[data-nav]'),
    brandLink: document.querySelector('.brand-link'),
    navSavedCount: document.getElementById('nav-saved-count'),

    views: {
      esplora: document.getElementById('view-esplora'),
      mappa: document.getElementById('view-mappa'),
      salvati: document.getElementById('view-salvati')
    },

    // Hero & Esplora
    heroOpenMapBtn: document.getElementById('hero-open-map-btn'),
    heroPortraitTrigger: document.getElementById('hero-portrait-trigger'),
    tripsScroller: document.getElementById('trips-scroller'),
    scheduleStepsList: document.getElementById('schedule-steps-list'),
    scheduleReactiveImg: document.getElementById('schedule-reactive-img'),
    scheduleReactiveGps: document.getElementById('schedule-reactive-gps'),
    scheduleOpenTripBtn: document.getElementById('schedule-open-trip-btn'),
    moodCards: document.querySelectorAll('.bento-mood-card'),
    heartsPortalBtn: document.getElementById('hearts-portal-btn'),
    catCarouselViewport: document.getElementById('cat-carousel-viewport'),
    catCarouselTrack: document.getElementById('home-category-pills'),
    catCarouselPrev: document.getElementById('cat-carousel-prev'),
    catCarouselNext: document.getElementById('cat-carousel-next'),

    // Mappa
    heartsSpecialBanner: document.getElementById('hearts-special-banner'),
    exitHeartsBtn: document.getElementById('exit-hearts-btn'),
    filtersBar: document.querySelector('.filters-bar'),
    mapSearchInput: document.getElementById('map-search-input'),
    searchRadiusWrap: document.getElementById('search-radius-wrap'),
    radiusTriggerBtn: document.getElementById('radius-trigger-btn'),
    radiusMenu: document.getElementById('radius-menu'),
    searchRadiusLabel: document.getElementById('search-radius-label'),
    nearMeBtn: document.getElementById('near-me-btn'),
    nearMeInlineBtn: document.getElementById('near-me-inline-btn'),
    statusSelectWrap: document.getElementById('status-select-wrap'),
    statusTriggerBtn: document.getElementById('status-trigger-btn'),
    statusMenu: document.getElementById('status-menu'),
    statusSelectLabel: document.getElementById('status-select-label'),
    categoryPills: document.querySelectorAll('#category-pills .cat-pill'),
    filterCity: document.getElementById('filter-city'),
    filterBudget: document.getElementById('filter-budget'),
    resultsCount: document.getElementById('results-count'),
    resetFiltersBtn: document.getElementById('reset-filters-btn'),
    emptyResetBtn: document.getElementById('empty-reset-btn'),
    venuesGrid: document.getElementById('venues-grid'),
    emptyState: document.getElementById('empty-state'),
    splitLayout: document.getElementById('split-layout'),
    resetWorldBtn: document.getElementById('reset-world-btn'),
    mobileSwitchBtns: document.querySelectorAll('.switch-btn'),

    // Salvati
    savedGrid: document.getElementById('saved-grid'),
    savedEmpty: document.getElementById('saved-empty'),
    savedGoExploreBtn: document.getElementById('saved-go-explore-btn'),
    savedTools: document.getElementById('saved-tools'),
    savedSearchInput: document.getElementById('saved-search-input'),
    savedSearchClear: document.getElementById('saved-search-clear'),
    savedFilterEmpty: document.getElementById('saved-filter-empty'),
    savedResetFilterBtn: document.getElementById('saved-reset-filter-btn'),
    savedShowMapBtn: document.getElementById('saved-show-map-btn'),
    savedMapBanner: document.getElementById('saved-map-banner'),
    exitSavedMapBtn: document.getElementById('exit-saved-map-btn'),

    // Drawer
    drawer: document.getElementById('detail-drawer'),
    drawerBackdrop: document.getElementById('drawer-backdrop'),
    drawerCloseBtn: document.getElementById('drawer-close-btn'),
    drawerBackBtn: document.getElementById('drawer-back-btn'),
    drawerContent: document.getElementById('drawer-content'),

    // Invito Sigillato
    invitationOverlay: document.getElementById('invitation-overlay'),
    invEnvelopeTrigger: document.getElementById('inv-envelope-trigger'),
    invSkipBtn: document.getElementById('inv-skip-btn'),
    replayInvitationBtn: document.getElementById('replay-invitation-btn'),

    // Concierge
    dockConciergeBtn: document.getElementById('dock-concierge-btn'),
    heroConciergeBtn: document.getElementById('hero-concierge-btn'),
    mapConciergeBtn: document.getElementById('map-concierge-btn'),
    conciergeBackdrop: document.getElementById('concierge-backdrop'),
    conciergeModal: document.getElementById('concierge-modal'),
    conciergeCloseBtn: document.getElementById('concierge-close-btn'),
    conciergePrompts: document.querySelectorAll('#concierge-prompts .concierge-prompt-pill'),
    conciergeForm: document.getElementById('concierge-form'),
    conciergeInput: document.getElementById('concierge-input'),
    conciergeResponse: document.getElementById('concierge-response'),
    conciergeScrollBody: document.getElementById('concierge-scroll-body'),
    conciergeChatThread: document.getElementById('concierge-chat-thread'),
    conciergeClearBtn: document.getElementById('concierge-clear-btn'),
    conciergeShowMapBtn: document.getElementById('concierge-show-map-btn'),
    conciergeMapBanner: document.getElementById('concierge-map-banner'),
    conciergeBannerLabel: document.getElementById('concierge-banner-label'),
    conciergeBannerQuery: document.getElementById('concierge-banner-query'),
    exitConciergeBtn: document.getElementById('exit-concierge-btn'),

    // PWA Modal
    footerPwaBtn: document.getElementById('footer-pwa-btn'),
    savedPwaBtn: document.getElementById('saved-pwa-btn'),
    pwaPromoBadge: document.getElementById('pwa-promo-badge'),
    pwaModal: document.getElementById('pwa-modal'),
    pwaBackdrop: document.getElementById('pwa-backdrop'),
    pwaCloseBtn: document.getElementById('pwa-close-btn'),
    pwaOkBtn: document.getElementById('pwa-ok-btn')
  };

  let map = null;
  let markersLayer = null;
  let userLocationMarker = null;
  const markersById = new Map();

  // Helpers
  const COUNTRY_CITY_KEYS = new Set([
    'Giappone',
    'Marocco',
    'Thailandia',
    'Perù',
    'Sudafrica',
    'Tanzania',
    'Normandia',
    'British Columbia',
    'Bali'
  ]);

  const CITY_TO_COUNTRY = {
    'Milano': 'Italia',
    'Roma': 'Italia',
    'Costiera Amalfitana': 'Italia',
    'Parigi': 'Francia',
    'Normandia': 'Francia',
    'St. Moritz': 'Svizzera',
    'Londra': 'Regno Unito',
    'New York': 'Stati Uniti',
    'Formentera': 'Spagna',
    'Stoccolma': 'Svezia',
    'Giappone': 'Giappone',
    'Tokyo': 'Giappone',
    'Marocco': 'Marocco',
    'Thailandia': 'Thailandia',
    'Bali': 'Indonesia',
    'Dubai': 'Emirati Arabi',
    'Shanghai': 'Cina',
    'Rio de Janeiro': 'Brasile',
    'Perù': 'Perù',
    'Sudafrica': 'Sudafrica',
    'Tanzania': 'Tanzania',
    'British Columbia': 'Canada'
  };

  function getVenueCountry(v) {
    if (!v) return '';
    return CITY_TO_COUNTRY[v.city] || v.city || '';
  }

  let savedFilterQuery = '';

  function getDisplayLocality(v) {
    if (!v) return '';
    if (COUNTRY_CITY_KEYS.has(v.city) && v.neighborhood) {
      return v.neighborhood.split('·')[0].trim() || v.city;
    }
    return v.city || '';
  }

  function loadSavedIds() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function persistSavedIds() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.savedIds]));
    } catch {
      // Ignore storage errors
    }
  }

  function loadPlaceNotes() {
    try {
      const raw = localStorage.getItem(NOTES_STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function savePlaceNote(venueId, text) {
    try {
      const notes = loadPlaceNotes();
      if (text && text.trim()) {
        notes[venueId] = text;
      } else {
        delete notes[venueId];
      }
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage errors
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function updateSavedCountUI() {
    const isStandalone =
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      Boolean(window.navigator.standalone);
    const showPromo = state.savedIds.size === 0 && !isStandalone;
    els.navSavedCount.textContent = showPromo ? '1' : String(state.savedIds.size);
    els.navSavedCount.classList.toggle('is-promo-dot', showPromo);
    if (els.pwaPromoBadge) {
      els.pwaPromoBadge.classList.toggle('hidden', !showPromo);
    }
    requestAnimationFrame(() => updateDockIndicator(false));
  }

  function haversineKm(lat1, lng1, lat2, lng2) {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function findDestinationCenter(query) {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    const match = VENUES.find(
      (v) => v.city.toLowerCase().includes(q) || v.neighborhood.toLowerCase().includes(q)
    );
    if (!match) return null;
    return { label: match.city, lat: match.lat, lng: match.lng, km: WIDE_RADIUS_KM };
  }

  // =========================================================
  // TOPBAR OVER HERO STATE
  // =========================================================
  let lastScrollY = window.scrollY || 0;

  const secHeartsEl = document.getElementById('sec-hearts');

  function updateDockBackgroundTheme() {
    if (!els.floatingDock) return;
    if (state.currentView !== 'esplora' || !secHeartsEl) {
      els.floatingDock.classList.remove('is-over-plum');
      return;
    }
    const dockRect = els.floatingDock.getBoundingClientRect();
    const dockMidY = dockRect.top + dockRect.height / 2;
    const plumRect = secHeartsEl.getBoundingClientRect();
    const isOverPlum = plumRect.top <= dockMidY && plumRect.bottom >= dockMidY;
    els.floatingDock.classList.toggle('is-over-plum', isOverPlum);
  }

  function updateTopbarState() {
    updateDockBackgroundTheme();
    if (!els.mainHeader) return;
    const currentY = Math.max(0, window.scrollY || 0);
    const isExplore = state.currentView === 'esplora';
    const heroEl = document.querySelector('.hero-edition');
    const isMobileViewport = window.innerWidth <= 900;
    const heroThreshold = isMobileViewport
      ? 75
      : (heroEl ? Math.max(110, heroEl.offsetHeight * 0.22) : 160);
    const isMobileOrApp = isMobileViewport || document.documentElement.classList.contains('is-standalone');
    const isOver = isExplore && (isMobileOrApp || currentY <= heroThreshold);
    els.mainHeader.classList.toggle('is-over-hero', isOver);

    if (!isExplore) {
      els.mainHeader.classList.remove('is-header-hidden');
      lastScrollY = currentY;
      return;
    }

    if (currentY <= heroThreshold) {
      els.mainHeader.classList.remove('is-header-hidden');
    } else if (currentY > lastScrollY + 6) {
      els.mainHeader.classList.add('is-header-hidden');
    } else if (currentY < lastScrollY - 6) {
      els.mainHeader.classList.remove('is-header-hidden');
    }
    lastScrollY = currentY;

    if (currentY < 750) {
      const maxShift = window.innerWidth <= 860 ? 4 : 7;
      const shift = Math.min(maxShift, currentY * 0.02);
      document.documentElement.style.setProperty('--hero-parallax', `${shift.toFixed(1)}px`);
    }
  }

  // =========================================================
  // NAVIGATION WITH SMOOTH TRANSITIONS
  // =========================================================
  function updateDockIndicator(immediate = false) {
    const indicator = els.dockActiveIndicator;
    const dock = els.floatingDock;
    if (!indicator || !dock) return;
    const activeBtn = dock.querySelector('.dock-btn.active');
    if (!activeBtn) {
      indicator.style.opacity = '0';
      return;
    }
    if (immediate) {
      indicator.style.transition = 'none';
    }
    indicator.style.width = `${activeBtn.offsetWidth}px`;
    indicator.style.transform = `translate3d(${activeBtn.offsetLeft}px, 0, 0)`;
    indicator.style.opacity = '1';
    if (immediate) {
      void indicator.offsetWidth;
      indicator.style.transition = '';
    }
  }

  function switchView(viewName, options = {}) {
    state.currentView = viewName;
    try {
      sessionStorage.setItem('ludovica_view', viewName);
      const nextUrl = viewName === 'esplora'
        ? `${window.location.pathname}${window.location.search}`
        : `#${viewName}`;
      window.history.replaceState(null, '', nextUrl);
    } catch (_) {}

    Object.entries(els.views).forEach(([key, section]) => {
      const isTarget = key === viewName;
      section.classList.toggle('hidden', !isTarget);
      if (isTarget) {
        section.classList.remove('view-entering');
        void section.offsetWidth;
        section.classList.add('view-entering');
      }
    });

    els.dockBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === viewName);
    });
    updateDockIndicator(false);

    if (viewName === 'mappa') {
      initMapIfNeeded();
      if (map) map.invalidateSize({ pan: false });
      syncFilterControlsUI();
      renderMapView(false);
      if (typeof schedulePillsEdgeFade === 'function') schedulePillsEdgeFade();
      setTimeout(() => {
        if (map) {
          map.invalidateSize({ pan: false });
          if (options.refocusMap) {
            focusMapOnFiltered(false);
          }
        }
      }, 150);
    } else if (viewName === 'salvati') {
      renderSavedView();
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
    updateTopbarState();
  }

  // =========================================================
  // MULTI-TRIP DIARIES & REACTIVE SCHEDULE
  // =========================================================
  function updateTripsEdgeMask() {
    if (!els.tripsScroller) return;
    const scroller = els.tripsScroller;
    const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
    scroller.classList.toggle('is-at-start', scroller.scrollLeft <= 6);
    scroller.classList.toggle('is-at-end', maxScroll > 0 && scroller.scrollLeft >= maxScroll - 6);
  }

  function centerActiveTripTab(index, smooth = true) {
    if (!els.tripsScroller) return;
    const activeTab = els.tripsScroller.querySelector(`.trip-tab[data-trip-idx="${index}"]`);
    if (!activeTab) return;
    if (!window.matchMedia('(max-width: 900px)').matches) {
      if (els.tripsScroller.scrollWidth > els.tripsScroller.clientWidth) {
        activeTab.scrollIntoView({
          behavior: smooth ? 'smooth' : 'auto',
          inline: 'nearest',
          block: 'nearest'
        });
      }
      return;
    }
    const tabs = els.tripsScroller.querySelectorAll('.trip-tab');
    const maxScroll = Math.max(0, els.tripsScroller.scrollWidth - els.tripsScroller.clientWidth);
    let targetLeft;
    if (index === 0) {
      targetLeft = 0;
    } else if (index === tabs.length - 1) {
      targetLeft = maxScroll;
    } else {
      targetLeft = Math.min(
        maxScroll,
        Math.max(0, activeTab.offsetLeft - (els.tripsScroller.clientWidth - activeTab.offsetWidth) / 2)
      );
    }
    els.tripsScroller.scrollTo({
      left: targetLeft,
      behavior: smooth ? 'smooth' : 'auto'
    });
    updateTripsEdgeMask();
  }

  function renderActiveTrip(index, options = {}) {
    state.activeTripIndex = index;
    const trip = TRAVEL_DIARIES[index];
    if (!trip) return;

    els.tripsScroller.querySelectorAll('.trip-tab').forEach((tab, i) => {
      const active = i === index;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    if (!options.fromScroll) {
      centerActiveTripTab(index, options.smooth !== false);
    }

    els.scheduleStepsList.innerHTML = trip.steps
      .map(
        (step, i) => `
      <article
        class="accordion-panel${i === 0 ? ' is-active' : ''}"
        data-venue-id="${escapeHtml(step.venueId)}"
        tabindex="0"
      >
        <img src="${escapeHtml(step.img)}" alt="${escapeHtml(step.name)}" class="accordion-panel-img" loading="lazy" />
        <div class="accordion-panel-scrim" aria-hidden="true"></div>

        <div class="accordion-panel-tab">
          <span class="accordion-tab-name">${escapeHtml(step.name)}</span>
          <span class="accordion-tab-plus" aria-hidden="true">+</span>
        </div>

        <div class="accordion-panel-body">
          <div class="accordion-body-top"></div>
          <div class="accordion-body-bottom">
            <h3 class="accordion-step-title">${escapeHtml(step.name)}</h3>
            <p class="accordion-step-note">${escapeHtml(step.note)}</p>
            <div class="accordion-actions">
              <button type="button" class="accordion-open-btn" data-open-venue="${escapeHtml(step.venueId)}">
                Apri scheda &rarr;
              </button>
              <button type="button" class="accordion-map-btn" data-open-trip-map>
                Apri sulla mappa &rarr;
              </button>
            </div>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    const panels = Array.from(els.scheduleStepsList.querySelectorAll('.accordion-panel'));
    const activatePanel = (target) => {
      panels.forEach((p) => p.classList.toggle('is-active', p === target));
    };

    panels.forEach((panel) => {
      panel.addEventListener('mouseenter', () => {
        if (window.matchMedia('(hover: hover)').matches) {
          activatePanel(panel);
        }
      });
      panel.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (!panel.classList.contains('is-active')) {
            activatePanel(panel);
          } else {
            openDrawer(panel.dataset.venueId);
          }
        }
      });
      panel.addEventListener('click', (e) => {
        if (e.target.closest('[data-open-trip-map]')) {
          e.stopPropagation();
          openActiveTripOnMap();
          return;
        }
        if (e.target.closest('[data-open-venue]')) return;
        if (!panel.classList.contains('is-active')) {
          activatePanel(panel);
        } else if (window.matchMedia('(hover: hover)').matches) {
          openDrawer(panel.dataset.venueId);
        }
      });
    });
  }

  function initTravelDiaries() {
    if (!els.tripsScroller || !els.scheduleStepsList) return;

    els.tripsScroller.innerHTML = TRAVEL_DIARIES.map(
      (trip, i) => `
      <button type="button" class="trip-tab${i === 0 ? ' active' : ''}" data-trip-idx="${i}" role="tab" aria-selected="${i === 0}">
        <span class="trip-tab-title">${escapeHtml(trip.title)}</span>
      </button>
    `
    ).join('');

    let isDraggingTrips = false;
    let dragStartX = 0;
    let dragStartScrollLeft = 0;
    let didDragTrips = false;

    els.tripsScroller.addEventListener('mousedown', (e) => {
      if (window.matchMedia('(max-width: 900px)').matches) return;
      if (els.tripsScroller.scrollWidth <= els.tripsScroller.clientWidth) return;
      isDraggingTrips = true;
      didDragTrips = false;
      dragStartX = e.pageX;
      dragStartScrollLeft = els.tripsScroller.scrollLeft;
      els.tripsScroller.classList.add('is-dragging');
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDraggingTrips) return;
      const dx = e.pageX - dragStartX;
      if (Math.abs(dx) > 4) didDragTrips = true;
      els.tripsScroller.scrollLeft = dragStartScrollLeft - dx;
    });

    window.addEventListener('mouseup', () => {
      if (!isDraggingTrips) return;
      isDraggingTrips = false;
      els.tripsScroller.classList.remove('is-dragging');
      setTimeout(() => {
        didDragTrips = false;
      }, 0);
    });

    els.tripsScroller.addEventListener(
      'wheel',
      (e) => {
        if (window.matchMedia('(max-width: 900px)').matches) return;
        if (els.tripsScroller.scrollWidth <= els.tripsScroller.clientWidth) return;
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          e.preventDefault();
          els.tripsScroller.scrollLeft += e.deltaY;
        }
      },
      { passive: false }
    );

    els.tripsScroller.addEventListener('click', (e) => {
      if (didDragTrips) return;
      const tab = e.target.closest('[data-trip-idx]');
      if (!tab) return;
      renderActiveTrip(Number(tab.dataset.tripIdx));
    });

    let tripScrollTimer = null;
    const getBestTripIdxFromScroll = () => {
      const tabs = Array.from(els.tripsScroller.querySelectorAll('.trip-tab'));
      if (!tabs.length) return state.activeTripIndex;
      const scroller = els.tripsScroller;
      const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
      if (scroller.scrollLeft <= 8) return 0;
      if (maxScroll > 0 && scroller.scrollLeft >= maxScroll - 8) return tabs.length - 1;
      const viewCenter = scroller.scrollLeft + scroller.clientWidth / 2;
      let bestIdx = state.activeTripIndex;
      let bestDist = Infinity;
      tabs.forEach((tab, i) => {
        const tabCenter = tab.offsetLeft + tab.offsetWidth / 2;
        const dist = Math.abs(tabCenter - viewCenter);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      });
      return bestIdx;
    };

    els.tripsScroller.addEventListener(
      'scroll',
      () => {
        if (!window.matchMedia('(max-width: 900px)').matches) return;
        updateTripsEdgeMask();
        clearTimeout(tripScrollTimer);
        tripScrollTimer = setTimeout(() => {
          const settledIdx = getBestTripIdxFromScroll();
          if (settledIdx !== state.activeTripIndex) {
            renderActiveTrip(settledIdx, { fromScroll: true });
          }
        }, 90);
      },
      { passive: true }
    );

    renderActiveTrip(0, { smooth: false });
    updateTripsEdgeMask();
  }

  function initScrollReveal() {
    const sections = Array.from(document.querySelectorAll('.scroll-reveal'));
    if (!sections.length) return;
    sections.forEach((s) => s.classList.add('is-visible'));

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const heroFrame = document.querySelector('.hero-edition-frame');
    const plumVideo = document.getElementById('hearts-portal-video');

    const items = sections
      .map((sec) => ({
        sec,
        inner: sec.querySelector('.sec-inner'),
        y: 0,
        op: 1
      }))
      .filter((item) => item.inner);

    let heroY = 0;
    let heroOp = 1;
    let videoY = 0;
    let rafId = null;

    const computeTargets = () => {
      const vh = window.innerHeight || 800;

      let targetHeroY = 0;
      let targetHeroOp = 1;
      if (heroFrame) {
        const rect = heroFrame.getBoundingClientRect();
        const startExit = -(vh * 0.12);
        if (rect.top < startExit && rect.bottom > 0) {
          const exitT = Math.min(1, Math.abs(rect.top - startExit) / (vh * 0.75));
          targetHeroY = -(exitT * 62);
          targetHeroOp = 1 - exitT * 0.45;
        }
      }

      let targetVideoY = 0;
      if (plumVideo) {
        const r = plumVideo.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh) {
          const progress = (r.top + r.height * 0.5 - vh * 0.5) / vh;
          targetVideoY = Math.max(-22, Math.min(22, progress * -32));
        }
      }

      items.forEach((item) => {
        const r = item.sec.getBoundingClientRect();
        let targetY = 0;
        let targetOp = 1;
        const enterStart = vh * 0.8;
        const enterEnd = vh * 0.18;

        if (r.top > enterStart) {
          targetY = 120;
          targetOp = 0;
        } else if (r.top > enterEnd) {
          const t = 1 - (r.top - enterEnd) / (enterStart - enterEnd);
          const clamped = Math.max(0, Math.min(1, t));
          const eased = 1 - Math.pow(1 - clamped, 2.6);
          targetY = (1 - eased) * 120;
          targetOp = Math.min(1, clamped * 1.4);
        } else if (r.bottom < vh * 0.35 && r.bottom > 0) {
          const exitT = Math.max(0, Math.min(1, 1 - r.bottom / (vh * 0.35)));
          targetY = -(exitT * 46);
          targetOp = 1 - exitT * 0.4;
        }

        item.targetY = targetY;
        item.targetOp = targetOp;
      });

      return { targetHeroY, targetHeroOp, targetVideoY };
    };

    const tick = () => {
      rafId = null;
      if (state.currentView !== 'esplora') return;

      const { targetHeroY, targetHeroOp, targetVideoY } = computeTargets();
      const ease = 0.1;
      let moving = false;

      if (heroFrame) {
        heroY += (targetHeroY - heroY) * ease;
        heroOp += (targetHeroOp - heroOp) * ease;
        if (Math.abs(targetHeroY - heroY) > 0.15 || Math.abs(targetHeroOp - heroOp) > 0.004) {
          moving = true;
        } else {
          heroY = targetHeroY;
          heroOp = targetHeroOp;
        }
        heroFrame.style.transform = `translate3d(0, ${heroY.toFixed(2)}px, 0)`;
        heroFrame.style.opacity = heroOp.toFixed(3);
      }

      if (plumVideo) {
        videoY += (targetVideoY - videoY) * ease;
        if (Math.abs(targetVideoY - videoY) > 0.15) moving = true;
        else videoY = targetVideoY;
        plumVideo.style.transform = `translate3d(0, ${videoY.toFixed(2)}px, 0) scale(1.08)`;
      }

      items.forEach((item) => {
        item.y += (item.targetY - item.y) * ease;
        item.op += (item.targetOp - item.op) * ease;
        if (Math.abs(item.targetY - item.y) > 0.15 || Math.abs(item.targetOp - item.op) > 0.004) {
          moving = true;
        } else {
          item.y = item.targetY;
          item.op = item.targetOp;
        }
        item.inner.style.transform = `translate3d(0, ${item.y.toFixed(2)}px, 0)`;
        item.inner.style.opacity = item.op.toFixed(3);
      });

      if (moving) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const kick = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    // Inizializza subito senza salto iniziale
    const initTargets = computeTargets();
    heroY = initTargets.targetHeroY;
    heroOp = initTargets.targetHeroOp;
    videoY = initTargets.targetVideoY;
    items.forEach((item) => {
      item.y = item.targetY;
      item.op = item.targetOp;
      item.inner.style.transform = `translate3d(0, ${item.y.toFixed(2)}px, 0)`;
      item.inner.style.opacity = item.op.toFixed(3);
    });

    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', kick, { passive: true });
  }

  // =========================================================
  // COMMAND PALETTE ⌘K
  // =========================================================
  function renderCmdResults(query) {
    const q = query.trim().toLowerCase();
    const matches = q
      ? VENUES.filter((v) =>
          v.category !== 'Esperienze' &&
          [v.name, v.city, v.neighborhood, v.category].join(' ').toLowerCase().includes(q)
        ).slice(0, 6)
      : VENUES.filter((v) => v.category === 'Hotel' || v.isHeart).slice(0, 6);

    els.cmdResults.innerHTML = matches
      .map(
        (v) => `
      <button type="button" class="cmd-item" data-cmd-open="${escapeHtml(v.id)}">
        <img src="${escapeHtml(v.images[0])}" alt="${escapeHtml(v.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
        <div>
          <div class="cmd-item-city">${escapeHtml(v.city)} · ${escapeHtml(v.category)}</div>
          <div class="cmd-item-name">${escapeHtml(v.name)}</div>
        </div>
      </button>
    `
      )
      .join('');
  }

  function openCmdPalette() {
    els.cmdBackdrop.classList.remove('hidden');
    els.cmdPalette.classList.remove('hidden');
    els.cmdInput.value = '';
    renderCmdResults('');
    setTimeout(() => els.cmdInput.focus(), 40);
  }

  function closeCmdPalette() {
    els.cmdBackdrop.classList.add('hidden');
    els.cmdPalette.classList.add('hidden');
  }

  // =========================================================
  // PIN ICONS
  // =========================================================
  function createVenuePinIcon(venue, isActive) {
    const catClass = CATEGORY_PIN_CLASSES[venue.category] || 'pin-cat-hotel';
    const isSaved = state.savedIds.has(venue.id);
    const centerMark = isSaved
      ? '<path class="pin-core-heart" d="M14 19.2l-.78-.71C10.1 15.65 8.2 13.92 8.2 11.8c0-1.66 1.3-2.96 2.96-2.96.94 0 1.84.44 2.42 1.13L14 10.48l.42-.51c.58-.69 1.48-1.13 2.42-1.13 1.66 0 2.96 1.3 2.96 2.96 0 2.12-1.9 3.85-5.02 6.69L14 19.2Z"/>'
      : '<circle class="pin-core" cx="14" cy="13.5" r="3.4"/>';
    return L.divIcon({
      className: 'ludovica-pin',
      html: `<div class="pin-approved ${catClass}${isActive ? ' active' : ''}${isSaved ? ' is-saved' : ''}">
        <svg class="pin-svg" viewBox="0 0 28 36" width="26" height="34" aria-hidden="true">
          <path class="pin-outer-rim" d="M14 1.5C7.1 1.5 1.5 7.1 1.5 14c0 8.6 10.6 18.8 12 20.1a.75.75 0 0 0 1 0c1.4-1.3 12-11.5 12-20.1 0-6.9-5.6-12.5-12.5-12.5Z"/>
          <path class="pin-body" d="M14 3C7.9 3 3 7.9 3 14c0 7.6 9.3 16.6 11 18.2 1.7-1.6 11-10.6 11-18.2 0-6.1-4.9-11-11-11Z"/>
          ${centerMark}
        </svg>
      </div>`,
      iconSize: [26, 34],
      iconAnchor: [13, 33],
      popupAnchor: [0, -32]
    });
  }

  // =========================================================
  // VIEW 2: MAPPA MONDIALE
  // =========================================================
  function initMapIfNeeded() {
    if (state.mapInitialized) return;
    map = L.map('map', {
      zoomControl: false,
      scrollWheelZoom: true,
      minZoom: 2,
      maxBounds: [[-80, -180], [82, 180]],
      maxBoundsViscosity: 1.0
    }).setView(WORLD_CENTER, WORLD_ZOOM);

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    if (map.attributionControl) {
      map.attributionControl.setPrefix(false);
    }

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
      maxZoom: 19,
      noWrap: true
    }).addTo(map);

    markersLayer = L.layerGroup().addTo(map);
    state.mapInitialized = true;
  }

  function hasActiveFilters() {
    const f = state.filters;
    return (
      f.onlyHearts ||
      f.onlySaved ||
      (f.conciergeIds !== null && f.conciergeIds.size > 0) ||
      f.radiusOrigin !== null ||
      f.search.trim() !== '' ||
      f.status !== 'Tutti' ||
      f.categories.size < ALL_CATEGORIES.length ||
      f.city !== 'Tutte' ||
      f.budget !== 'Tutti'
    );
  }

  function getFilteredVenues() {
    const q = state.filters.search.trim().toLowerCase();
    return VENUES.filter((v) => {
      if (state.filters.conciergeIds && !state.filters.conciergeIds.has(v.id)) return false;
      if (state.filters.onlyHearts && !v.isHeart) return false;
      if (state.filters.onlySaved && !state.savedIds.has(v.id)) return false;
      if (state.filters.status === 'saved') {
        if (!state.savedIds.has(v.id)) return false;
      } else if (state.filters.status !== 'Tutti' && v.status !== state.filters.status) {
        return false;
      }
      if (!state.filters.categories.has(v.category)) return false;
      if (state.filters.city !== 'Tutte' && v.city !== state.filters.city) return false;
      if (state.filters.budget !== 'Tutti' && v.budget !== state.filters.budget) return false;

      if (state.filters.radiusOrigin) {
        const dist = haversineKm(
          state.filters.radiusOrigin.lat,
          state.filters.radiusOrigin.lng,
          v.lat,
          v.lng
        );
        if (dist > state.filters.radiusOrigin.km) return false;
      } else if (q) {
        const hay = [v.name, v.city, v.neighborhood, v.category, v.story, v.highlight]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function syncFilterControlsUI() {
    els.views.mappa.classList.toggle('is-hearts-mode', state.filters.onlyHearts);
    els.heartsSpecialBanner.classList.toggle('hidden', !state.filters.onlyHearts);
    const hasConcierge = Boolean(state.filters.conciergeIds && state.filters.conciergeIds.size > 0);
    if (els.conciergeMapBanner) {
      els.conciergeMapBanner.classList.toggle('hidden', !hasConcierge);
    }
    if (els.savedMapBanner) {
      els.savedMapBanner.classList.add('hidden');
    }
    if (els.conciergeBannerLabel) {
      els.conciergeBannerLabel.textContent =
        hasConcierge && state.filters.conciergeTitle
          ? state.filters.conciergeTitle
          : 'Consigliati per la tua richiesta';
    }
    if (els.conciergeBannerQuery) {
      els.conciergeBannerQuery.textContent = '';
    }
    els.mapSearchInput.value = state.filters.search;
    if (!state.filters.radiusOrigin) {
      state.filters.radiusKm = '5';
    }
    if (els.radiusMenu) {
      els.radiusMenu.querySelectorAll('[data-radius-val]').forEach((opt) => {
        opt.classList.toggle('is-selected', opt.dataset.radiusVal === String(state.filters.radiusKm));
      });
    }
    if (els.searchRadiusLabel) {
      const km = state.filters.radiusOrigin ? state.filters.radiusOrigin.km : 0;
      els.searchRadiusLabel.textContent = km > 0 ? `${km} km` : '';
      els.searchRadiusLabel.classList.toggle('hidden', !(km > 0));
    }
    if (els.filterCity) els.filterCity.value = state.filters.city;
    if (els.filterBudget) els.filterBudget.value = state.filters.budget;

    const statusLabels = {
      Tutti: 'Tutti',
      approved: 'Approvati da me',
      wishlist: 'Lista desideri',
      saved: 'I tuoi salvati'
    };
    if (els.statusMenu) {
      els.statusMenu.querySelectorAll('[data-status-val]').forEach((opt) => {
        opt.classList.toggle('is-selected', opt.dataset.statusVal === state.filters.status);
      });
    }
    if (els.statusSelectLabel) {
      els.statusSelectLabel.textContent = statusLabels[state.filters.status] || 'Tutti';
    }
    if (els.statusSelectWrap) {
      els.statusSelectWrap.classList.toggle('is-active', state.filters.status !== 'Tutti');
    }
    const isNearMe = Boolean(state.filters.radiusOrigin && state.filters.radiusOrigin.isNearMe);
    [els.nearMeBtn, els.nearMeInlineBtn].forEach((btn) => {
      if (btn) btn.classList.toggle('is-active', isNearMe);
    });
    if (els.mapSearchInput) {
      const hasRadius = isNearMe || Boolean(state.filters.radiusOrigin && state.filters.radiusOrigin.km > 0);
      els.mapSearchInput.placeholder = hasRadius
        ? 'Cerca hotel, ristorante…'
        : 'Cerca hotel, ristorante, città o meta…';
    }
    const allSelected = state.filters.categories.size === ALL_CATEGORIES.length;
    els.categoryPills.forEach((pill) => {
      const cat = pill.dataset.category;
      const isActive = cat === 'Tutte' ? allSelected : state.filters.categories.has(cat);
      pill.classList.toggle('active', isActive);
      pill.setAttribute('aria-pressed', String(isActive));
    });
  }

  function syncMarkerIcons() {
    markersById.forEach(({ marker, venue }) => {
      marker.setIcon(createVenuePinIcon(venue, venue.id === state.activeVenueId));
    });
  }

  function highlightVenueCard(venueId, scrollIntoView = false) {
    state.activeVenueId = venueId;
    document.querySelectorAll('#venues-grid .venue-card').forEach((card) => {
      const match = card.dataset.id === venueId;
      card.classList.toggle('is-active', match);
      if (match && scrollIntoView) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
    syncMarkerIcons();
  }

  function renderVenueCardHTML(v, options = {}) {
    const { showHighlight = false } = options;
    const isSaved = state.savedIds.has(v.id);
    const isActive = state.activeVenueId === v.id;
    const imgs = (v.images && v.images.length) ? v.images : [FALLBACK_IMAGE];
    const hasMulti = imgs.length > 1;
    const slidesHtml = imgs
      .map(
        (src, idx) => `
          <img
            class="card-media-slide"
            src="${escapeHtml(src)}"
            alt="${escapeHtml(v.name)} — ${escapeHtml(v.city)}${hasMulti ? ` (${idx + 1}/${imgs.length})` : ''}"
            loading="lazy"
            onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
          />
        `
      )
      .join('');
    const controlsHtml = hasMulti
      ? `
          <button type="button" class="card-media-arrow is-prev" data-card-slide="-1" aria-label="Foto precedente">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
          <button type="button" class="card-media-arrow is-next" data-card-slide="1" aria-label="Foto successiva">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
          <div class="card-media-dots" aria-hidden="true">
            ${imgs.map((_, idx) => `<span class="card-media-dot${idx === 0 ? ' is-active' : ''}"></span>`).join('')}
          </div>
        `
      : '';

    return `
      <article class="venue-card${isActive ? ' is-active' : ''}" data-id="${escapeHtml(v.id)}" tabindex="0">
        <div class="card-media">
          <div class="card-media-track">
            ${slidesHtml}
          </div>
          ${controlsHtml}
          <button
            type="button"
            class="card-fav-btn${isSaved ? ' saved' : ''}"
            data-fav-id="${escapeHtml(v.id)}"
            aria-label="${isSaved ? 'Rimuovi dai salvati' : 'Salva nei preferiti'}"
            aria-pressed="${isSaved}"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
        <div class="card-body">
          <div class="card-meta-row">
            <span class="card-location">${escapeHtml(v.category)} · ${escapeHtml(v.city)}</span>
          </div>
          <h3 class="card-title">${escapeHtml(v.name)}</h3>
          <p class="card-excerpt">${escapeHtml(showHighlight && v.highlight ? v.highlight : v.story)}</p>
        </div>
      </article>
    `;
  }

  function renderMapView(refocusMap = false) {
    const filtered = getFilteredVenues();

    if (filtered.length === 0) {
      els.venuesGrid.innerHTML = '';
      els.emptyState.classList.remove('hidden');
    } else {
      els.emptyState.classList.add('hidden');
      els.venuesGrid.innerHTML = filtered.map(renderVenueCardHTML).join('');
    }

    const baseText = filtered.length === 1 ? '1 indirizzo' : `${filtered.length} indirizzi`;
    els.resultsCount.textContent = state.filters.radiusOrigin
      ? `${baseText} (entro ${state.filters.radiusOrigin.km} km)`
      : baseText;

    els.resetFiltersBtn.classList.toggle('hidden', !hasActiveFilters());

    if (!map || !markersLayer) return;

    markersLayer.clearLayers();
    markersById.clear();

    const bounds = [];
    filtered.forEach((v) => {
      const marker = L.marker([v.lat, v.lng], {
        icon: createVenuePinIcon(v, v.id === state.activeVenueId)
      });

      const isSaved = state.savedIds.has(v.id);
      const popupImg = v.images && v.images.length ? v.images[0] : FALLBACK_IMAGE;
      const popupHtml = `
        <div class="map-popup-card">
          <div class="map-popup-media">
            <img src="${escapeHtml(popupImg)}" alt="${escapeHtml(v.name)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
            <button
              type="button"
              class="map-popup-fav${isSaved ? ' saved' : ''}"
              data-fav-id="${escapeHtml(v.id)}"
              aria-label="${isSaved ? 'Rimuovi dai salvati' : 'Salva nei preferiti'}"
              aria-pressed="${isSaved}"
            >
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
          </div>
          <div class="map-popup-body">
            <div class="map-popup-city">${escapeHtml(v.category)} &middot; ${escapeHtml(v.city)}</div>
            <div class="map-popup-title">${escapeHtml(v.name)}</div>
            <div class="map-popup-actions">
              <button type="button" class="map-popup-btn" data-open-venue="${escapeHtml(v.id)}" aria-label="Apri scheda"><span class="map-popup-btn-label">Apri scheda </span><span aria-hidden="true">&rarr;</span></button>
            </div>
          </div>
        </div>
      `;

      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        marker.bindTooltip(escapeHtml(v.name), {
          direction: 'top',
          offset: [0, -30],
          className: 'ludovica-pin-tooltip'
        });
      }
      marker.bindPopup(popupHtml, {
        maxWidth: 268,
        minWidth: 185,
        className: 'ludovica-map-popup'
      });
      marker.on('popupopen', () => marker.closeTooltip());
      marker.on('click', () => {
        marker.closeTooltip();
        const isDesktop = window.innerWidth > 860;
        highlightVenueCard(v.id, isDesktop);
      });
      marker.addTo(markersLayer);
      markersById.set(v.id, { marker, venue: v });
      bounds.push([v.lat, v.lng]);
    });

    if (userLocationMarker) {
      map.removeLayer(userLocationMarker);
      userLocationMarker = null;
    }
    if (state.filters.radiusOrigin && state.filters.radiusOrigin.isNearMe) {
      const userLatLng = [state.filters.radiusOrigin.lat, state.filters.radiusOrigin.lng];
      userLocationMarker = L.marker(
        userLatLng,
        {
          interactive: false,
          zIndexOffset: 1000,
          icon: L.divIcon({
            className: 'user-location-pin-wrap',
            html: '<div class="user-location-pin" aria-label="La tua posizione"></div>',
            iconSize: [22, 22],
            iconAnchor: [11, 11]
          })
        }
      ).addTo(map);
      bounds.push(userLatLng);
    }

    if (refocusMap && bounds.length > 0) {
      focusMapBounds(bounds, true);
    }
  }

  function focusMapBounds(bounds, animate = true) {
    if (!map || !bounds || bounds.length === 0) return;
    if (state.filters.city === 'Tutte' && !hasActiveFilters()) {
      if (animate) {
        map.flyTo(WORLD_CENTER, WORLD_ZOOM, { duration: 0.9 });
      } else {
        map.setView(WORLD_CENTER, WORLD_ZOOM, { animate: false });
      }
    } else if (bounds.length === 1) {
      if (animate) {
        map.flyTo(bounds[0], 13, { duration: 0.9 });
      } else {
        map.setView(bounds[0], 13, { animate: false });
      }
    } else {
      const maxZoom =
        state.filters.radiusOrigin && state.filters.radiusOrigin.isNearMe
          ? 14
          : state.filters.radiusOrigin
          ? 9
          : 13;
      if (animate) {
        map.flyToBounds(bounds, { padding: [48, 48], maxZoom, duration: 0.9 });
      } else {
        map.fitBounds(bounds, { padding: [48, 48], maxZoom, animate: false });
      }
    }
  }

  function focusMapOnFiltered(animate = true) {
    const bounds = [];
    markersById.forEach(({ venue }) => {
      bounds.push([venue.lat, venue.lng]);
    });
    focusMapBounds(bounds, animate);
  }

  // =========================================================
  // VIEW 3: I TUOI SALVATI
  // =========================================================
  function renderSavedView() {
    const savedVenues = VENUES.filter((v) => state.savedIds.has(v.id));
    if (els.savedShowMapBtn) {
      els.savedShowMapBtn.classList.toggle('hidden', savedVenues.length === 0);
    }
    if (els.savedTools) {
      els.savedTools.classList.toggle('hidden', savedVenues.length === 0);
    }
    if (savedVenues.length === 0) {
      savedFilterQuery = '';
      if (els.savedSearchInput) els.savedSearchInput.value = '';
      if (els.savedSearchClear) els.savedSearchClear.classList.add('hidden');
      if (els.savedFilterEmpty) els.savedFilterEmpty.classList.add('hidden');
      els.savedGrid.innerHTML = '';
      els.savedEmpty.classList.remove('hidden');
      return;
    }

    els.savedEmpty.classList.add('hidden');

    const q = savedFilterQuery.trim().toLowerCase();
    const notesMap = q ? loadPlaceNotes() : null;
    const visibleVenues = savedVenues.filter((v) => {
      if (!q) return true;
      const note = notesMap ? (notesMap[v.id] || '') : '';
      const hay = [
        v.name,
        v.city,
        getDisplayLocality(v),
        getVenueCountry(v),
        v.category,
        v.story,
        v.highlight,
        note
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });

    if (els.savedFilterEmpty) {
      els.savedFilterEmpty.classList.toggle('hidden', visibleVenues.length > 0);
    }
    els.savedGrid.innerHTML = visibleVenues.map((v) => renderVenueCardHTML(v, { showHighlight: true })).join('');
  }

  // =========================================================
  // FAVORITES TOGGLE + TIMBRO A INCHIOSTRO
  // =========================================================
  function mountInkStamp(hostEl, variantClass) {
    if (!hostEl) return;
    hostEl.querySelectorAll('.ink-stamp-seal').forEach((el) => el.remove());

    const stamp = document.createElement('span');
    stamp.className = `ink-stamp-seal ${variantClass}`;
    stamp.setAttribute('aria-hidden', 'true');
    stamp.innerHTML = `
      <span class="ink-stamp-main">Salvato</span>
      <span class="ink-stamp-sub">Taccuino</span>
    `;
    hostEl.appendChild(stamp);
    void stamp.offsetWidth;
    stamp.classList.add('is-stamped');

    setTimeout(() => {
      stamp.classList.add('is-fading');
    }, 1150);

    setTimeout(() => {
      stamp.remove();
    }, 1520);
  }

  function showSaveStamp(venueId) {
    const drawerOpen = Boolean(els.drawer && els.drawer.classList.contains('open') && state.activeVenueId === venueId);
    if (drawerOpen) {
      mountInkStamp(els.drawer, 'is-drawer-stamp');
    } else {
      const cardBody = document.querySelector(`.venue-card[data-id="${CSS.escape(venueId)}"] .card-body`);
      if (cardBody) {
        mountInkStamp(cardBody, 'is-card-stamp');
      }
    }

    const savedDockBtn = document.querySelector('.dock-btn[data-nav="salvati"]');
    if (savedDockBtn) {
      savedDockBtn.classList.remove('is-stamping');
      void savedDockBtn.offsetWidth;
      savedDockBtn.classList.add('is-stamping');
      setTimeout(() => savedDockBtn.classList.remove('is-stamping'), 480);
    }
  }

  function toggleSaved(venueId) {
    const wasSaved = state.savedIds.has(venueId);
    if (wasSaved) {
      state.savedIds.delete(venueId);
    } else {
      state.savedIds.add(venueId);
    }
    persistSavedIds();
    updateSavedCountUI();

    if (state.currentView === 'mappa') {
      if (state.filters.status === 'saved') {
        const openPopupVenueId = Array.from(markersById.entries()).find(([, entry]) => entry.marker.isPopupOpen())?.[0];
        renderMapView(false);
        if (openPopupVenueId && markersById.has(openPopupVenueId)) {
          markersById.get(openPopupVenueId).marker.openPopup();
        }
      } else {
        const isNowSaved = !wasSaved;
        document.querySelectorAll(`[data-fav-id="${CSS.escape(venueId)}"]`).forEach((btn) => {
          btn.classList.toggle('saved', isNowSaved);
          btn.setAttribute('aria-pressed', String(isNowSaved));
          btn.setAttribute('aria-label', isNowSaved ? 'Rimuovi dai salvati' : 'Salva nei preferiti');
        });
      }
    }
    if (state.currentView === 'salvati') renderSavedView();

    if (state.activeVenueId === venueId && els.drawer.classList.contains('open')) {
      const venue = VENUES.find((v) => v.id === venueId);
      if (venue) renderDrawerContent(venue);
    }

    if (!wasSaved) {
      showSaveStamp(venueId);
    }
  }

  // =========================================================
  // DETAIL DRAWER + GALLERIA
  // =========================================================
  function renderDrawerContent(v) {
    const isSaved = state.savedIds.has(v.id);
    const isApproved = v.status === 'approved';
    const highlightTitle = FOOD_CATEGORIES.has(v.category)
      ? 'Il Must-Have da provare'
      : 'Cosa non perdere';

    const imgs = v.images && v.images.length ? v.images : [FALLBACK_IMAGE];
    const sideImgs = imgs.slice(1, 4);
    const extraCount = Math.max(0, imgs.length - (1 + sideImgs.length));
    const galleryClass = sideImgs.length === 0 ? 'drawer-gallery is-single' : 'drawer-gallery';
    const sideClass =
      sideImgs.length >= 3
        ? 'gallery-side has-3'
        : sideImgs.length === 2
          ? 'gallery-side has-2'
          : 'gallery-side has-1';

    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${v.name} ${v.neighborhood} ${v.city}`
    )}`;

    els.drawerContent.innerHTML = `
      <div class="${galleryClass}">
        <div class="gallery-main" data-gallery-idx="0" role="button" tabindex="0" aria-label="Ingrandisci foto principale">
          <img src="${escapeHtml(imgs[0])}" alt="${escapeHtml(v.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
        </div>
        ${
          sideImgs.length > 0
            ? `<div class="${sideClass}">
                ${sideImgs
                  .map((src, idx) => {
                    const isLastMore = extraCount > 0 && idx === sideImgs.length - 1;
                    return `
                  <div class="gallery-thumb${isLastMore ? ' has-more' : ''}" data-gallery-idx="${idx + 1}" role="button" tabindex="0" aria-label="${isLastMore ? `Vedi tutte le ${imgs.length} foto` : `Ingrandisci foto ${idx + 2}`}">
                    <img src="${escapeHtml(src)}" alt="${escapeHtml(v.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
                    ${isLastMore ? `<span class="gallery-more-overlay"><span class="gallery-more-count">+${extraCount}</span><span class="gallery-more-label">Altre foto</span></span>` : ''}
                  </div>
                `;
                  })
                  .join('')}
              </div>`
            : ''
        }
      </div>

      <div class="drawer-badges">
        <span class="drawer-cat-pill">${escapeHtml(v.category)}</span>
        <span class="drawer-status-pill ${v.status}">
          ${isApproved ? 'Approvato da me' : 'La mia lista desideri'}
        </span>
      </div>

      <h2 id="drawer-title" class="drawer-title">${escapeHtml(v.name)}</h2>

      ${
        isApproved
          ? `
        <div class="story-box">
          <p class="box-kicker">IL MIO RACCONTO</p>
          <p class="story-text">“${escapeHtml(v.story)}”</p>
        </div>

        <div class="musthave-box">
          <p class="box-kicker">${highlightTitle}</p>
          <p class="musthave-text">${escapeHtml(v.highlight)}</p>
        </div>
      `
          : `
        <div class="story-box">
          <p class="box-kicker">PERCHÉ È NELLA MIA LISTA DESIDERI</p>
          <p class="story-text">“${escapeHtml(v.story)}”</p>
        </div>

        <div class="musthave-box">
          <p class="box-kicker">COSA MI INCURIOSISCE</p>
          <p class="musthave-text">${escapeHtml(v.highlight)}</p>
        </div>
      `
      }

      <div class="practical-box">
        <p class="box-kicker">INFORMAZIONI PRATICHE</p>
        <div class="practical-row">
          <span class="practical-label">Indirizzo / Zona</span>
          <span class="practical-val">${escapeHtml(v.address)}</span>
        </div>
        <div class="practical-row">
          <span class="practical-label">Prenotazione / Orari</span>
          <span class="practical-val">${escapeHtml(v.bookingOrHours)}</span>
        </div>
      </div>

      ${
        v.video
          ? `
        <div class="drawer-video-row">
          <button
            type="button"
            class="drawer-video-pill is-inactive"
            disabled
            aria-disabled="true"
            title="Link video in arrivo prossimamente"
          >
            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
              <polygon points="6,4 20,12 6,20"></polygon>
            </svg>
            <span>${escapeHtml(v.video.platform)} · ${escapeHtml(v.video.label)}</span>
          </button>
        </div>
      `
          : ''
      }

      <div class="drawer-note-box">
        <p class="box-kicker">PER NON DIMENTICARE</p>
        <textarea
          id="drawer-note-input"
          class="drawer-note-input"
          rows="1"
          maxlength="280"
          placeholder="Aggiungi un appunto personale…"
          aria-label="Appunti personali per questo luogo"
        >${escapeHtml(loadPlaceNotes()[v.id] || '')}</textarea>
      </div>

      <div class="drawer-actions">
        <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-edition-primary">
          Apri su Google Maps
        </a>
        <button type="button" class="btn-edition-peony" id="drawer-fav-btn">
          ${isSaved ? 'Salvato nei preferiti' : 'Salva nei preferiti'}
        </button>
      </div>

      <div class="drawer-map-link-row">
        <button type="button" class="drawer-map-link" id="drawer-map-btn">
          Vedi sulla mappa &rarr;
        </button>
        <span class="drawer-link-sep" aria-hidden="true">·</span>
        <button type="button" class="drawer-map-link" id="drawer-share-btn">
          <span>Condividi</span>
          <svg viewBox="0 0 24 24" width="9" height="9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="18" cy="5" r="2.5"></circle>
            <circle cx="6" cy="12" r="2.5"></circle>
            <circle cx="18" cy="19" r="2.5"></circle>
            <line x1="8.3" y1="13.3" x2="15.7" y2="17.7"></line>
            <line x1="15.7" y1="6.3" x2="8.3" y2="10.7"></line>
          </svg>
        </button>
      </div>
    `;

    const favBtn = document.getElementById('drawer-fav-btn');
    if (favBtn) {
      favBtn.addEventListener('click', () => toggleSaved(v.id));
    }

    const noteInput = document.getElementById('drawer-note-input');
    if (noteInput) {
      const autoResizeNote = () => {
        noteInput.style.height = 'auto';
        noteInput.style.height = `${noteInput.scrollHeight}px`;
      };
      requestAnimationFrame(autoResizeNote);
      noteInput.addEventListener('input', () => {
        autoResizeNote();
        savePlaceNote(v.id, noteInput.value);
      });
    }

    const mapBtn = document.getElementById('drawer-map-btn');
    if (mapBtn) {
      mapBtn.addEventListener('click', () => {
        closeDrawer();
        if (state.currentView !== 'mappa') {
          switchView('mappa', { refocusMap: false });
        }
        if (window.innerWidth <= 860 && els.splitLayout) {
          els.splitLayout.setAttribute('data-mobile-view', 'map');
          els.mobileSwitchBtns.forEach((b) => {
            const active = b.dataset.view === 'map';
            b.classList.toggle('active', active);
            b.setAttribute('aria-selected', String(active));
          });
        }
        if (!markersById.has(v.id)) {
          resetAllFilters();
        }
        highlightVenueCard(v.id, window.innerWidth > 860);
        if (map) {
          requestAnimationFrame(() => {
            map.invalidateSize({ animate: false });
            map.setView([v.lat, v.lng], Math.max(map.getZoom(), 13), { animate: false });
            const entry = markersById.get(v.id);
            if (entry) entry.marker.openPopup();
          });
        }
      });
    }

    const shareBtn = document.getElementById('drawer-share-btn');
    if (shareBtn) {
      const showShareCopiedNotice = () => {
        const labelEl = shareBtn.querySelector('span');
        if (labelEl) {
          const orig = labelEl.textContent;
          labelEl.textContent = 'Link copiato ✓';
          shareBtn.classList.add('is-copied');
          setTimeout(() => {
            labelEl.textContent = orig;
            shareBtn.classList.remove('is-copied');
          }, 2000);
        }
        let toast = document.getElementById('editorial-toast');
        if (!toast) {
          toast = document.createElement('div');
          toast.id = 'editorial-toast';
          toast.className = 'editorial-toast';
          toast.setAttribute('role', 'status');
          toast.setAttribute('aria-live', 'polite');
          document.body.appendChild(toast);
        }
        toast.textContent = 'Link copiato negli appunti';
        toast.classList.remove('is-visible');
        void toast.offsetWidth;
        toast.classList.add('is-visible');
        clearTimeout(toast._hideTimer);
        toast._hideTimer = setTimeout(() => {
          toast.classList.remove('is-visible');
        }, 2200);
      };

      shareBtn.addEventListener('click', () => {
        const shareUrl = `${window.location.origin}${window.location.pathname}#place=${encodeURIComponent(v.id)}`;
        const shareText = `${v.name} (${v.city}) — dal taccuino di Ludovica`;

        const copyToClipboard = () => {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(shareUrl).then(showShareCopiedNotice).catch(() => {});
          } else {
            const tmp = document.createElement('textarea');
            tmp.value = shareUrl;
            tmp.setAttribute('readonly', '');
            tmp.style.position = 'fixed';
            tmp.style.opacity = '0';
            document.body.appendChild(tmp);
            tmp.select();
            try {
              if (document.execCommand('copy')) showShareCopiedNotice();
            } catch (_) {}
            tmp.remove();
          }
        };

        copyToClipboard();

        if (navigator.share) {
          navigator.share({ title: v.name, text: shareText, url: shareUrl }).catch(() => {});
        }
      });
    }

    els.drawerContent.querySelectorAll('[data-gallery-idx]').forEach((item) => {
      const openAt = () => openPhotoLightbox(imgs, Number(item.dataset.galleryIdx) || 0, v.name);
      item.addEventListener('click', openAt);
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openAt();
        }
      });
    });
  }

  // =========================================================
  // LIGHTBOX BORDEAUX CON PASSEPARTOUT
  // =========================================================
  const lightboxState = { images: [], index: 0, title: '' };

  function ensurePhotoLightbox() {
    let el = document.getElementById('photo-lightbox');
    if (el) return el;

    el = document.createElement('div');
    el.id = 'photo-lightbox';
    el.className = 'photo-lightbox';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Galleria fotografica');
    el.innerHTML = `
      <button type="button" class="lightbox-close" aria-label="Chiudi galleria">&times;</button>
      <button type="button" class="lightbox-nav lightbox-prev" aria-label="Foto precedente">&lsaquo;</button>
      <div class="lightbox-stage">
        <div class="lightbox-mat">
          <img class="lightbox-img" src="" alt="" />
        </div>
      </div>
      <button type="button" class="lightbox-nav lightbox-next" aria-label="Foto successiva">&rsaquo;</button>
      <div class="lightbox-caption">
        <div class="lightbox-title"></div>
        <div class="lightbox-counter"></div>
        <div class="lightbox-dots"></div>
      </div>
    `;
    document.body.appendChild(el);

    el.querySelector('.lightbox-close').addEventListener('click', closePhotoLightbox);
    el.querySelector('.lightbox-prev').addEventListener('click', (e) => {
      e.stopPropagation();
      stepPhotoLightbox(-1);
    });
    el.querySelector('.lightbox-next').addEventListener('click', (e) => {
      e.stopPropagation();
      stepPhotoLightbox(1);
    });
    el.addEventListener('click', (e) => {
      if (e.target === el || e.target.classList.contains('lightbox-stage')) {
        closePhotoLightbox();
      }
    });

    let touchStartX = 0;
    el.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    el.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 42) {
        stepPhotoLightbox(dx < 0 ? 1 : -1);
      }
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
      if (!el.classList.contains('open')) return;
      if (e.key === 'Escape') closePhotoLightbox();
      if (e.key === 'ArrowLeft') stepPhotoLightbox(-1);
      if (e.key === 'ArrowRight') stepPhotoLightbox(1);
    });

    return el;
  }

  function renderPhotoLightbox() {
    const el = ensurePhotoLightbox();
    const total = lightboxState.images.length;
    const src = lightboxState.images[lightboxState.index] || FALLBACK_IMAGE;
    const img = el.querySelector('.lightbox-img');
    img.classList.add('is-switching');
    img.src = src;
    img.alt = lightboxState.title;
    img.onload = () => img.classList.remove('is-switching');
    img.onerror = () => {
      img.onerror = null;
      img.src = FALLBACK_IMAGE;
      img.classList.remove('is-switching');
    };
    requestAnimationFrame(() => img.classList.remove('is-switching'));

    el.querySelector('.lightbox-title').textContent = lightboxState.title;
    el.querySelector('.lightbox-counter').textContent = total > 1 ? `${lightboxState.index + 1} / ${total}` : '';
    el.querySelector('.lightbox-prev').style.display = total > 1 ? '' : 'none';
    el.querySelector('.lightbox-next').style.display = total > 1 ? '' : 'none';

    const dotsWrap = el.querySelector('.lightbox-dots');
    if (dotsWrap) {
      if (total > 1) {
        dotsWrap.innerHTML = lightboxState.images
          .map(
            (_, idx) =>
              `<button type="button" class="lightbox-dot${idx === lightboxState.index ? ' is-active' : ''}" data-lb-idx="${idx}" aria-label="Vai alla foto ${idx + 1}"></button>`
          )
          .join('');
        dotsWrap.querySelectorAll('[data-lb-idx]').forEach((btn) => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            lightboxState.index = Number(btn.dataset.lbIdx);
            renderPhotoLightbox();
          });
        });
      } else {
        dotsWrap.innerHTML = '';
      }
    }
  }

  function stepPhotoLightbox(delta) {
    const total = lightboxState.images.length;
    if (total <= 1) return;
    lightboxState.index = (lightboxState.index + delta + total) % total;
    renderPhotoLightbox();
  }

  function openPhotoLightbox(images, startIndex, title) {
    lightboxState.images = images && images.length ? images : [FALLBACK_IMAGE];
    lightboxState.index = Math.max(0, Math.min(startIndex || 0, lightboxState.images.length - 1));
    lightboxState.title = title || '';
    const el = ensurePhotoLightbox();
    renderPhotoLightbox();
    el.classList.add('open');
  }

  function closePhotoLightbox() {
    const el = document.getElementById('photo-lightbox');
    if (el) el.classList.remove('open');
  }

  function openDrawer(venueId) {
    const venue = VENUES.find((v) => v.id === venueId);
    if (!venue) return;

    state.activeVenueId = venue.id;
    renderDrawerContent(venue);
    if (els.drawerContent) els.drawerContent.scrollTop = 0;
    if (els.drawer) els.drawer.scrollTop = 0;

    els.drawerBackdrop.classList.remove('hidden');
    els.drawer.style.transition = '';
    els.drawer.style.transform = '';
    els.drawer.classList.add('open');
    els.drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('has-drawer-open');
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      if (els.drawerContent) els.drawerContent.scrollTop = 0;
      if (els.drawer) els.drawer.scrollTop = 0;
    });

    if (state.currentView === 'mappa' && map) {
      highlightVenueCard(venue.id, false);
      const entry = markersById.get(venue.id);
      if (entry) {
        map.flyTo([venue.lat, venue.lng], Math.max(map.getZoom(), 12), { duration: 0.7 });
        entry.marker.openPopup();
      }
    }

    const placeHash = `#place=${encodeURIComponent(venue.id)}`;
    if (window.location.hash !== placeHash) {
      try {
        history.replaceState(null, '', placeHash);
      } catch (_) {}
    }
  }

  function closeDrawer() {
    els.drawer.style.transition = '';
    els.drawer.style.transform = '';
    els.drawer.classList.remove('open');
    els.drawer.setAttribute('aria-hidden', 'true');
    els.drawerBackdrop.classList.add('hidden');
    document.body.classList.remove('has-drawer-open');
    document.body.style.overflow = '';
    if (window.location.hash.startsWith('#place=')) {
      try {
        history.replaceState(null, '', `#${state.currentView || 'esplora'}`);
      } catch (_) {}
    }
  }

  function openPwaModal() {
    els.pwaBackdrop.classList.remove('hidden');
    els.pwaModal.classList.remove('hidden');
  }

  function closePwaModal() {
    els.pwaBackdrop.classList.add('hidden');
    els.pwaModal.classList.add('hidden');
  }

  function resetAllFilters() {
    state.filters = {
      search: '',
      status: 'Tutti',
      categories: new Set(ALL_CATEGORIES),
      city: 'Tutte',
      budget: 'Tutti',
      onlyHearts: false,
      onlySaved: false,
      radiusOrigin: null,
      conciergeIds: null,
      conciergeQuery: '',
      conciergeTitle: ''
    };
    syncFilterControlsUI();
    renderMapView(true);
  }

  // =========================================================
  // "IL MIO CONCIERGE" — MOTORE CLIENT-SIDE IN LINGUAGGIO NATURALE
  // =========================================================
  let lastConciergeResults = [];
  let lastConciergeQuery = '';

  function normalizeConciergeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  const conciergeGeoCache = new Map();
  const conciergeContext = {
    cities: new Set(),
    categories: new Set(),
    regionLabel: '',
    geoTarget: null,
    radiusKm: 180,
    shownIds: new Set()
  };

  function resetConciergeChat() {
    conciergeContext.cities.clear();
    conciergeContext.categories.clear();
    conciergeContext.regionLabel = '';
    conciergeContext.geoTarget = null;
    conciergeContext.radiusKm = 180;
    conciergeContext.shownIds.clear();
    lastConciergeResults = [];
    lastConciergeQuery = '';
    if (els.conciergeChatThread) els.conciergeChatThread.innerHTML = '';
    if (els.conciergeResponse) els.conciergeResponse.classList.add('hidden');
    if (els.conciergeScrollBody) els.conciergeScrollBody.scrollTop = 0;
  }

  async function geocodePlaceForConcierge(placeQuery) {
    const key = normalizeConciergeText(placeQuery);
    if (!key) return null;
    if (conciergeGeoCache.has(key)) return conciergeGeoCache.get(key);
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(placeQuery)}`;
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (!res.ok) return null;
      const data = await res.json();
      if (!Array.isArray(data) || data.length === 0) {
        conciergeGeoCache.set(key, null);
        return null;
      }
      const hit = {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon),
        label: String(data[0].display_name || placeQuery).split(',')[0].trim()
      };
      conciergeGeoCache.set(key, hit);
      return hit;
    } catch (_) {
      return null;
    }
  }

  function extractCandidatePlace(rawQuery, knownGeoTokens) {
    const cleaned = String(rawQuery || '').trim();
    const prepMatch = cleaned.match(/\b(?:a|ad|in|verso|vicino(?:\s+a)?|nei\s+dintorni\s+di|dintorni\s+di|zona)\s+([A-Za-zÀ-ÿ'’\-]+(?:\s+[A-Za-zÀ-ÿ'’\-]+){0,2})/i);
    if (prepMatch && prepMatch[1]) {
      const cand = prepMatch[1].trim();
      const candTokens = normalizeConciergeText(cand).split(' ').filter(Boolean);
      if (candTokens.some((t) => !knownGeoTokens.has(t))) {
        return cand;
      }
    }
    const normTokens = normalizeConciergeText(cleaned).split(' ').filter((t) => t.length >= 3);
    const leftover = normTokens.filter((t) => !knownGeoTokens.has(t));
    if (leftover.length >= 1 && leftover.length <= 2) {
      return leftover.join(' ');
    }
    return null;
  }

  function buildConciergeEditorialNote(venues, lead) {
    if (!venues || venues.length === 0) return lead;
    const first = venues[0];
    const detail = first.highlight ? ` (${first.highlight.replace(/\.$/, '')})` : '';
    if (venues.length === 1) {
      return `${lead} Ti direi ${first.name} a ${first.city}${detail}.`;
    }
    const second = venues[1];
    return `${lead} Partirei da ${first.name} (${getDisplayLocality(first)})${detail}, oppure ${second.name}.`;
  }

  function editDistance(a, b) {
    if (a === b) return 0;
    const al = a.length;
    const bl = b.length;
    if (Math.abs(al - bl) > 2) return 3;
    const dp = Array.from({ length: al + 1 }, (_, i) => i);
    for (let j = 1; j <= bl; j++) {
      let prev = dp[0];
      dp[0] = j;
      for (let i = 1; i <= al; i++) {
        const tmp = dp[i];
        dp[i] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, dp[i], dp[i - 1]);
        prev = tmp;
      }
    }
    return dp[al];
  }

  function fuzzyTokenMatch(token, target) {
    if (!token || !target) return false;
    if (token === target) return true;
    const maxDist = target.length >= 7 && token.length >= 6 ? 2 : target.length >= 4 && token.length >= 4 ? 1 : 0;
    return maxDist > 0 && editDistance(token, target) <= maxDist;
  }

  async function runConciergeSearch(rawQuery) {
    const norm = normalizeConciergeText(rawQuery);
    const stopWords = new Set([
      'un', 'una', 'uno', 'il', 'lo', 'la', 'i', 'gli', 'le', 'di', 'a', 'ad', 'da', 'in', 'con', 'su',
      'per', 'tra', 'fra', 'che', 'mi', 'ti', 'ci', 'si', 'cosa', 'dove', 'come', 'qualcosa', 'posto', 'posti',
      'vorrei', 'cerco', 'consigli', 'consigliami', 'mostrami', 'dammi', 'fare', 'stare', 'andare', 'sono',
      'nella', 'nel', 'nelle', 'nei', 'del', 'della', 'delle', 'degli', 'tua', 'tuo', 'mio', 'mia', 'o', 'e',
      'zona', 'vicino', 'dintorni', 'vicina', 'vicini', 'buon', 'buona', 'bello', 'bella', 'bel'
    ]);
    const tokens = norm.split(' ').filter((t) => t.length >= 2 && !stopWords.has(t));

    const regionAliases = [
      { match: ['nord italia', 'alta italia', 'settentrione'], cities: ['Milano', 'St. Moritz'], label: 'Nord Italia' },
      { match: ['sud italia', 'mezzogiorno', 'campania'], cities: ['Costiera Amalfitana'], label: 'Sud Italia' },
      { match: ['lombardia'], cities: ['Milano'], label: 'Lombardia' },
      { match: ['alpi', 'montagna', 'neve', 'sci'], cities: ['St. Moritz'], label: 'montagna' },
      { match: ['mare', 'isola', 'isole', 'spiaggia'], cities: ['Costiera Amalfitana', 'Formentera', 'Bali', 'Thailandia'], label: 'mare' },
      { match: ['europa'], cities: ['Milano', 'Parigi', 'Londra', 'Roma', 'St. Moritz', 'Costiera Amalfitana', 'Formentera', 'Stoccolma', 'Normandia'], label: 'Europa' }
    ];

    const cityAliases = {
      milano: ['Milano'],
      parigi: ['Parigi'],
      francia: ['Parigi', 'Normandia'],
      londra: ['Londra'],
      roma: ['Roma'],
      moritz: ['St. Moritz'],
      engadina: ['St. Moritz'],
      costiera: ['Costiera Amalfitana'],
      amalfi: ['Costiera Amalfitana'],
      positano: ['Costiera Amalfitana'],
      capri: ['Costiera Amalfitana'],
      new: ['New York'],
      york: ['New York'],
      manhattan: ['New York'],
      tokyo: ['Tokyo'],
      formentera: ['Formentera'],
      rio: ['Rio de Janeiro'],
      brasile: ['Rio de Janeiro'],
      giappone: ['Giappone', 'Tokyo'],
      kyoto: ['Giappone'],
      naoshima: ['Giappone'],
      hakone: ['Giappone'],
      kanazawa: ['Giappone'],
      osaka: ['Giappone'],
      thailandia: ['Thailandia'],
      bangkok: ['Thailandia'],
      samui: ['Thailandia'],
      phuket: ['Thailandia'],
      bali: ['Bali'],
      ubud: ['Bali'],
      dubai: ['Dubai'],
      stoccolma: ['Stoccolma'],
      svezia: ['Stoccolma'],
      normandia: ['Normandia'],
      deauville: ['Normandia'],
      honfleur: ['Normandia'],
      marocco: ['Marocco'],
      marrakech: ['Marocco'],
      essaouira: ['Marocco'],
      fes: ['Marocco'],
      canada: ['British Columbia'],
      british: ['British Columbia'],
      columbia: ['British Columbia'],
      vancouver: ['British Columbia'],
      tofino: ['British Columbia'],
      whistler: ['British Columbia'],
      peru: ['Perù'],
      lima: ['Perù'],
      tanzania: ['Tanzania'],
      serengeti: ['Tanzania'],
      zanzibar: ['Tanzania'],
      sudafrica: ['Sudafrica'],
      cape: ['Sudafrica'],
      franschhoek: ['Sudafrica'],
      shanghai: ['Shanghai'],
      cina: ['Shanghai'],
      italia: ['Milano', 'Roma', 'Costiera Amalfitana']
    };

    const categorySynonyms = {
      Hotel: ['hotel', 'albergo', 'alberghi', 'dormire', 'suite', 'camera', 'dimora', 'ryokan', 'riad', 'resort', 'lodge', 'silenzioso', 'sparire', 'weekend', 'riposo', 'fuga', 'piscina', 'spa', 'camino'],
      Ristoranti: ['cena', 'cenare', 'pranzo', 'pranzare', 'ristorante', 'ristoranti', 'osteria', 'trattoria', 'bistrot', 'tavola', 'mangiare', 'romantica', 'intima', 'luce', 'candele', 'pesce', 'ostriche', 'tartufo', 'vino', 'cucina'],
      'Cocktail Bar': ['cocktail', 'drink', 'aperitivo', 'bar', 'sera', 'notte', 'martini', 'negroni', 'whisky', 'vinili', 'jazz', 'musica'],
      'Caffè & Pasticcerie': ['colazione', 'caffe', 'cappuccino', 'brioche', 'croissant', 'pasticceria', 'pasticcerie', 'te', 'matcha', 'torta', 'fika', 'mattina', 'dolce'],
      'Per la casa': ['shopping', 'arredamento', 'casa', 'design', 'negozio', 'negozi', 'oggetti', 'ceramiche', 'tappeti', 'lampade', 'candele', 'lino', 'regalo', 'galleria'],
      Esperienze: ['esperienza', 'esperienze', 'museo', 'arte', 'gita', 'safari', 'barca', 'passeggiata', 'visita']
    };

    const wantsWishlist =
      norm.includes('lista desideri') || norm.includes('desideri') || norm.includes('provare') || norm.includes('wishlist');
    const wantsApproved =
      norm.includes('approvat') || norm.includes('provat') || norm.includes('sicur');
    const wantsHeart = norm.includes('cuore') || norm.includes('intoccabil') || norm.includes('preferit');
    const wantsLuxury = norm.includes('lusso') || norm.includes('luxury') || norm.includes('esclusiv');
    const wantsCheaper =
      norm.includes('economic') || norm.includes('meno car') || norm.includes('informal') || norm.includes('semplic');
    const isFollowUpMore =
      norm.includes('altr') || norm.includes('ancora') || norm.includes('piu in la') ||
      norm.includes('lontan') || norm.includes('alternativ') || norm.includes('divers');
    const hasFollowUpCue =
      isFollowUpMore || norm.includes('invece') || norm.includes('li ') || norm.endsWith(' li') ||
      norm.includes('zona') || norm.includes('specializzat') || wantsCheaper || wantsLuxury;

    const matchedCities = new Set();
    let matchedRegionLabel = '';
    regionAliases.forEach((reg) => {
      if (reg.match.some((phrase) => norm.includes(phrase))) {
        reg.cities.forEach((c) => matchedCities.add(c));
        matchedRegionLabel = reg.label;
      }
    });

    const matchedKnownTokens = new Set();

    tokens.forEach((t) => {
      if (cityAliases[t]) {
        cityAliases[t].forEach((c) => matchedCities.add(c));
        matchedKnownTokens.add(t);
        return;
      }
      for (const [alias, cities] of Object.entries(cityAliases)) {
        if (fuzzyTokenMatch(t, alias)) {
          cities.forEach((c) => matchedCities.add(c));
          matchedKnownTokens.add(t);
          break;
        }
      }
    });

    const matchedCategories = new Set();
    Object.entries(categorySynonyms).forEach(([cat, words]) => {
      const catNorm = normalizeConciergeText(cat);
      for (const t of tokens) {
        if (words.includes(t) || catNorm.includes(t) || words.some((w) => fuzzyTokenMatch(t, w))) {
          matchedCategories.add(cat);
          matchedKnownTokens.add(t);
        }
      }
    });

    // Memoria conversazionale: eredita città / categoria precedente se è un follow-up
    const hadPreviousContext = conciergeContext.cities.size > 0 || conciergeContext.geoTarget !== null;
    if (matchedCities.size === 0 && hadPreviousContext && (matchedCategories.size > 0 || hasFollowUpCue || tokens.length <= 3)) {
      conciergeContext.cities.forEach((c) => matchedCities.add(c));
      if (!matchedRegionLabel && conciergeContext.regionLabel) matchedRegionLabel = conciergeContext.regionLabel;
    } else if (matchedCities.size > 0) {
      conciergeContext.cities = new Set(matchedCities);
      conciergeContext.regionLabel = matchedRegionLabel;
      conciergeContext.geoTarget = null;
      conciergeContext.radiusKm = 180;
      if (!isFollowUpMore) conciergeContext.shownIds.clear();
    }

    if (matchedCategories.size === 0 && conciergeContext.categories.size > 0 && isFollowUpMore) {
      conciergeContext.categories.forEach((c) => matchedCategories.add(c));
    } else if (matchedCategories.size > 0) {
      conciergeContext.categories = new Set(matchedCategories);
    }

    const knownNonPlaceTokens = new Set([
      ...stopWords,
      ...matchedKnownTokens,
      ...Object.keys(cityAliases),
      ...Object.values(categorySynonyms).flat(),
      'lista', 'desideri', 'provare', 'wishlist', 'approvati', 'approvato', 'provati', 'cuore', 'preferiti', 'lusso',
      'nord', 'sud', 'italia', 'europa', 'lombardia', 'alpi', 'montagna', 'neve', 'mare', 'isola', 'isole'
    ]);

    const poolBase = matchedCategories.has('Esperienze')
      ? VENUES
      : VENUES.filter((v) => v.category !== 'Esperienze');

    const scoreVenue = (v) => {
      let score = 0;
      const vCity = normalizeConciergeText(v.city);
      const vNeigh = normalizeConciergeText(v.neighborhood);
      const vName = normalizeConciergeText(v.name);
      const vText = normalizeConciergeText(`${v.story} ${v.highlight} ${v.address}`);

      if (wantsWishlist) score += v.status === 'wishlist' ? 30 : -18;
      if (wantsApproved && v.status === 'approved') score += 16;
      if (wantsHeart && v.isHeart) score += 22;
      if (wantsLuxury && (v.budget === '€€€€' || v.budget === '€€€')) score += 14;
      if (wantsCheaper) score += (v.budget === '€' || v.budget === '€€') ? 18 : -10;

      tokens.forEach((t) => {
        if (vCity.includes(t)) score += 20;
        if (vNeigh.includes(t)) score += 20;
        if (vName.includes(t)) score += 18;
        if (vText.includes(t)) score += 9;
      });

      if (v.isHeart) score += 2;
      if (v.status === 'approved') score += 1;
      return score;
    };

    // 1. Filtro rigoroso per città/regione e categoria se specificate
    let candidatePool = poolBase;
    if (matchedCities.size > 0) {
      candidatePool = candidatePool.filter((v) => matchedCities.has(v.city));
    }
    if (matchedCategories.size > 0) {
      const byCat = candidatePool.filter((v) => matchedCategories.has(v.category));
      if (byCat.length > 0) {
        candidatePool = byCat;
      } else if (matchedCities.size > 0) {
        // Es. chiesta categoria specifica in una città che non la ha: spiega chiaramente invece di mescolare
        const cityOnly = poolBase.filter((v) => matchedCities.has(v.city));
        const cityTop = cityOnly.sort((a, b) => scoreVenue(b) - scoreVenue(a)).slice(0, 3);
        const cityNames = Array.from(matchedCities).join(', ');
        const catNames = Array.from(matchedCategories).join(', ');
        return {
          results: cityTop,
          reply: buildConciergeEditorialNote(
            cityTop,
            `A ${cityNames} al momento non ho indirizzi in ${catNames}, ma restando in zona ti consiglio questi dal mio taccuino.`
          )
        };
      }
    }

    // 2. Se nessuna città nota è stata riconosciuta, prova a geocodificare un eventuale luogo esterno (es. "Como", "Bergamo")
    if (matchedCities.size === 0) {
      let geo = conciergeContext.geoTarget;
      if (!isFollowUpMore || !geo) {
        const candidatePlace = extractCandidatePlace(rawQuery, knownNonPlaceTokens);
        if (candidatePlace) {
          geo = await geocodePlaceForConcierge(candidatePlace);
          if (geo) {
            conciergeContext.geoTarget = geo;
            conciergeContext.cities.clear();
            conciergeContext.radiusKm = 180;
            conciergeContext.shownIds.clear();
          }
        }
      } else if (isFollowUpMore) {
        conciergeContext.radiusKm += 180;
      }

      if (geo && Number.isFinite(geo.lat) && Number.isFinite(geo.lng)) {
        const geoPool = matchedCategories.size > 0
          ? poolBase.filter((v) => matchedCategories.has(v.category))
          : poolBase;
        const withDist = geoPool
          .map((v) => ({ venue: v, km: haversineKm(geo.lat, geo.lng, v.lat, v.lng) }))
          .sort((a, b) => a.km - b.km);
        const unseen = withDist.filter((item) => !conciergeContext.shownIds.has(item.venue.id));
        const baseDistPool = unseen.length > 0 ? unseen : withDist;
        const nearby = baseDistPool.filter((item) => item.km <= conciergeContext.radiusKm).slice(0, 4);
        const chosen = nearby.length > 0 ? nearby : baseDistPool.slice(0, 3);
        chosen.forEach((c) => conciergeContext.shownIds.add(c.venue.id));
        const closest = chosen[0];
        const approxKm = Math.max(1, Math.round(closest.km));
        const catNote = matchedCategories.size > 0 ? ` (${Array.from(matchedCategories).join(', ')})` : '';
        const leadText = isFollowUpMore
          ? `Allargando un po' più in là da ${geo.label}, a circa ${approxKm} km (${closest.venue.city}) trovi anche questi:`
          : `Direttamente a ${geo.label} non ho ancora indirizzi nel taccuino, ma il posto più vicino${catNote} è a circa ${approxKm} km, a ${closest.venue.city}.`;
        const reply = buildConciergeEditorialNote(chosen.map((c) => c.venue), leadText);
        return { results: chosen.map((c) => c.venue), reply };
      }
    }

    const scored = candidatePool
      .map((v) => ({ venue: v, score: scoreVenue(v) }))
      .sort((a, b) => b.score - a.score);

    const hasStrictFilter = matchedCities.size > 0 || matchedCategories.size > 0 || wantsWishlist || wantsHeart || wantsApproved;
    let poolFiltered = hasStrictFilter ? scored : scored.filter((item) => item.score > 4);
    if (isFollowUpMore) {
      const unseen = poolFiltered.filter((item) => !conciergeContext.shownIds.has(item.venue.id));
      if (unseen.length > 0) poolFiltered = unseen;
    }
    let top = poolFiltered.slice(0, 4).map((item) => item.venue);
    top.forEach((v) => conciergeContext.shownIds.add(v.id));

    let reply = '';
    if (top.length === 0) {
      top = VENUES.filter((v) => v.isHeart).slice(0, 3);
      reply = buildConciergeEditorialNote(
        top,
        'Non ho trovato una corrispondenza esatta nel mio taccuino, ma se dovessi portarti da qualche parte oggi inizierei da questi indirizzi intoccabili.'
      );
    } else if (wantsWishlist) {
      reply = buildConciergeEditorialNote(top, 'Ecco gli indirizzi dalla mia lista desideri più in linea con quello che cerchi.');
    } else if (matchedRegionLabel) {
      reply = buildConciergeEditorialNote(top, `In ${matchedRegionLabel} ho selezionato questi indirizzi dal mio taccuino.`);
    } else if (matchedCities.size === 1) {
      const onlyCity = Array.from(matchedCities)[0];
      const catPart = matchedCategories.size > 0 ? ` per ${Array.from(matchedCategories).join(' e ')}` : '';
      reply = buildConciergeEditorialNote(top, `A ${onlyCity}${catPart} andrei dritta qui.`);
    } else if (matchedCategories.has('Hotel') && !matchedCategories.has('Ristoranti')) {
      reply = buildConciergeEditorialNote(top, 'Per staccare davvero senza rumore, ecco le dimore che sceglierei subito.');
    } else if (matchedCategories.has('Ristoranti') && !matchedCategories.has('Hotel')) {
      reply = buildConciergeEditorialNote(top, 'Per una tavola con l’atmosfera giusta, ti ho isolato questi indirizzi.');
    } else {
      reply = buildConciergeEditorialNote(top, 'Per quello che hai in mente ho selezionato questi indirizzi dal mio taccuino.');
    }

    return { results: top, reply };
  }

  function syncConciergeViewport() {
    if (!els.conciergeModal || els.conciergeModal.classList.contains('hidden')) return;
    const vv = window.visualViewport;
    if (!vv) {
      document.body.classList.remove('concierge-keyboard-open');
      document.documentElement.style.removeProperty('--vv-height');
      document.documentElement.style.removeProperty('--vv-offset-top');
      return;
    }
    document.documentElement.style.setProperty('--vv-height', `${Math.round(vv.height)}px`);
    document.documentElement.style.setProperty('--vv-offset-top', `${Math.round(vv.offsetTop)}px`);
    const isKeyboardOpen = window.innerHeight - vv.height > 120;
    document.body.classList.toggle('concierge-keyboard-open', isKeyboardOpen);
    if (isKeyboardOpen && els.conciergeScrollBody) {
      els.conciergeScrollBody.scrollTop = els.conciergeScrollBody.scrollHeight;
    }
  }

  function applyConciergeTimeTouch() {
    if (!els.conciergeInput) return;
    const now = new Date();
    const mins = now.getHours() * 60 + now.getMinutes();
    if (mins >= 5 * 60 && mins <= 10 * 60 + 45) {
      els.conciergeInput.placeholder = 'Es. Un caffè o una pasticceria per stamattina…';
    } else if (mins >= 10 * 60 + 46 && mins <= 14 * 60 + 4) {
      els.conciergeInput.placeholder = 'Es. Un pranzo veloce, un caffè…';
    } else if (mins >= 14 * 60 + 5 && mins <= 17 * 60 + 29) {
      els.conciergeInput.placeholder = 'Es. Un giro alla ricerca di arredi…';
    } else if (mins >= 17 * 60 + 30 && mins <= 21 * 60 + 59) {
      els.conciergeInput.placeholder = 'Es. Un ristorante per stasera o un cocktail bar…';
    } else {
      els.conciergeInput.placeholder = 'Es. Un hotel silenzioso o un ultimo drink…';
    }
  }

  function openConciergeModal() {
    els.conciergeBackdrop.classList.remove('hidden');
    els.conciergeModal.classList.remove('hidden');
    els.conciergeModal.scrollTop = 0;
    applyConciergeTimeTouch();
    syncConciergeViewport();
    if (window.innerWidth > 860 && els.conciergeInput) {
      setTimeout(() => els.conciergeInput.focus(), 60);
    }
  }

  function closeConciergeModal() {
    els.conciergeBackdrop.classList.add('hidden');
    els.conciergeModal.classList.add('hidden');
    document.body.classList.remove('concierge-keyboard-open');
    document.documentElement.style.removeProperty('--vv-height');
    document.documentElement.style.removeProperty('--vv-offset-top');
  }

  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncConciergeViewport);
    window.visualViewport.addEventListener('scroll', syncConciergeViewport);
  }
  if (els.conciergeInput) {
    els.conciergeInput.addEventListener('focus', () => {
      setTimeout(syncConciergeViewport, 80);
      setTimeout(syncConciergeViewport, 280);
    });
  }

  // Prevent iOS Safari / Web App from scrolling the background page when Concierge is open
  document.addEventListener('touchmove', (e) => {
    if (!els.conciergeModal || els.conciergeModal.classList.contains('hidden')) return;
    const inHorizResults = e.target.closest && e.target.closest('.concierge-results-grid');
    if (inHorizResults) return;
    const scrollBody = els.conciergeScrollBody;
    const inScrollBody = scrollBody && scrollBody.contains(e.target);
    if (!inScrollBody || scrollBody.scrollHeight <= scrollBody.clientHeight) {
      if (e.cancelable) e.preventDefault();
    }
  }, { passive: false });

  if (els.conciergeScrollBody) {
    els.conciergeScrollBody.addEventListener('touchstart', () => {
      const el = els.conciergeScrollBody;
      if (el.scrollHeight <= el.clientHeight) return;
      if (el.scrollTop <= 0) el.scrollTop = 1;
      else if (el.scrollTop + el.clientHeight >= el.scrollHeight) el.scrollTop = el.scrollHeight - el.clientHeight - 1;
    }, { passive: true });
  }

  async function renderConciergeResults(query) {
    const trimmed = query.trim();
    if (!trimmed || !els.conciergeChatThread) return;

    els.conciergeResponse.classList.remove('hidden');

    const userMsg = document.createElement('div');
    userMsg.className = 'chat-msg is-user';
    userMsg.innerHTML = `<div class="chat-bubble">${escapeHtml(trimmed)}</div>`;
    els.conciergeChatThread.appendChild(userMsg);

    const scrollConciergeToConversation = (anchorEl) => {
      if (!els.conciergeScrollBody) return;
      const heroCopy = els.conciergeScrollBody.querySelector('.concierge-hero-copy');
      const minTarget = heroCopy ? heroCopy.offsetTop : 0;
      const isStickyHeader = window.innerWidth <= 860 && heroCopy;
      const stickyOffset = isStickyHeader ? heroCopy.offsetHeight + 12 : 12;
      const anchorTop = anchorEl ? Math.max(minTarget, anchorEl.offsetTop - stickyOffset) : minTarget;
      els.conciergeScrollBody.scrollTo({
        top: anchorTop,
        behavior: 'smooth'
      });
    };

    const botMsg = document.createElement('div');
    botMsg.className = 'chat-msg is-bot';
    botMsg.innerHTML = `<div class="chat-bubble">Sto consultando il taccuino…</div>`;
    els.conciergeChatThread.appendChild(botMsg);
    scrollConciergeToConversation(userMsg);

    const { results, reply } = await runConciergeSearch(trimmed);
    lastConciergeResults = results;
    lastConciergeQuery = trimmed;

    const cardsHtml = results
      .map(
        (v) => `
        <div class="concierge-result-card">
          <img src="${escapeHtml(v.images[0])}" alt="${escapeHtml(v.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
          <div class="concierge-result-meta">
            <div class="concierge-result-city">${escapeHtml(getDisplayLocality(v))}</div>
            <div class="concierge-result-name">${escapeHtml(v.name)}</div>
            <div class="concierge-result-cat">${escapeHtml(v.category)}</div>
          </div>
        </div>
      `
      )
      .join('');

    botMsg.innerHTML = `
      <div class="chat-bubble">${escapeHtml(reply)}</div>
      ${cardsHtml ? `<div class="concierge-results-grid">${cardsHtml}</div>` : ''}
    `;
    scrollConciergeToConversation(botMsg);
  }

  // =========================================================
  // EVENT LISTENERS
  // =========================================================
  window.addEventListener('scroll', updateTopbarState, { passive: true });

  els.dockBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.nav === 'mappa') {
        state.filters.onlyHearts = false;
      }
      switchView(btn.dataset.nav, { refocusMap: btn.dataset.nav === 'mappa' });
    });
  });

  function initHeroPortraitAtlas() {
    if (!els.heroPortraitTrigger) return;
    const openMapFromIllustration = () => {
      resetAllFilters();
      switchView('mappa', { refocusMap: true });
    };
    els.heroPortraitTrigger.addEventListener('click', openMapFromIllustration);
    els.heroPortraitTrigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openMapFromIllustration();
      }
    });
  }

  els.brandLink.addEventListener('click', (e) => {
    e.preventDefault();
    switchView('esplora');
  });

  els.heroOpenMapBtn.addEventListener('click', () => {
    resetAllFilters();
    switchView('mappa', { refocusMap: true });
  });

  function openActiveTripOnMap() {
    const activeTrip = TRAVEL_DIARIES[state.activeTripIndex];
    const tripIds = activeTrip && activeTrip.steps
      ? new Set(activeTrip.steps.map((s) => s.venueId))
      : null;
    state.filters = {
      search: '',
      status: 'Tutti',
      categories: new Set(ALL_CATEGORIES),
      city: 'Tutte',
      budget: 'Tutti',
      onlyHearts: false,
      conciergeIds: tripIds,
      conciergeQuery: '',
      conciergeTitle: activeTrip ? activeTrip.title : '',
      radiusOrigin: null
    };
    switchView('mappa', { refocusMap: true });
  }

  if (els.scheduleOpenTripBtn) {
    els.scheduleOpenTripBtn.addEventListener('click', openActiveTripOnMap);
  }

  els.moodCards.forEach((card) => {
    card.addEventListener('click', () => {
      const isMobile = window.matchMedia('(max-width: 860px)').matches;
      if (isMobile && !card.classList.contains('is-mood-open')) {
        els.moodCards.forEach((other) => {
          other.classList.remove('is-mood-open');
          other.setAttribute('aria-expanded', 'false');
        });
        card.classList.add('is-mood-open');
        card.setAttribute('aria-expanded', 'true');
        return;
      }

      const cat = card.dataset.moodCat;
      state.filters = {
        search: '',
        status: card.dataset.moodStatus || 'Tutti',
        categories: cat && cat !== 'Tutte' ? new Set([cat]) : new Set(ALL_CATEGORIES),
        city: 'Tutte',
        budget: 'Tutti',
        onlyHearts: false,
        onlySaved: false,
        conciergeIds: null,
        conciergeQuery: '',
        radiusOrigin: null
      };
      switchView('mappa', { refocusMap: true });
    });
  });

  function initMoodMarquees() {
    const excludedIds = ['1542314831-068cd1dbfeeb', '1551882547-ff40c63fe5fa'];
    const marquees = document.querySelectorAll('.hotel-mood-marquee');
    marquees.forEach((marquee) => {
      const track = marquee.querySelector('.hotel-mood-track');
      if (!track) return;
      const cat = marquee.dataset.moodMarquee || 'Hotel';
      const seenUrls = new Set();
      const slideUrls = [];
      VENUES.filter((v) => v.category === cat && v.images && v.images.length).forEach((item) => {
        item.images.forEach((url) => {
          if (cat === 'Hotel' && excludedIds.some((bad) => url.includes(bad))) return;
          if (seenUrls.has(url)) return;
          seenUrls.add(url);
          slideUrls.push(url);
        });
      });
      if (!slideUrls.length) return;

      track.innerHTML = slideUrls
        .slice(0, 6)
        .map(
          (url, idx) => `
          <div class="hotel-mood-slide${idx === 0 ? ' is-active' : ''}">
            <img src="${escapeHtml(url)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
          </div>
        `
        )
        .join('');

      const slides = Array.from(track.querySelectorAll('.hotel-mood-slide'));
      if (slides.length <= 1) return;

      let activeIdx = 0;
      setInterval(() => {
        if (document.hidden) return;
        slides[activeIdx].classList.remove('is-active');
        activeIdx = (activeIdx + 1) % slides.length;
        slides[activeIdx].classList.add('is-active');
      }, 4000);
    });
  }

  function initHeartsPortalVideo() {
    const video = document.getElementById('hearts-portal-video');
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', 'true');

    const tryPlay = () => {
      if (video.paused) {
        const p = video.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    };

    let fadingOut = false;
    video.addEventListener('timeupdate', () => {
      if (!video.duration || !isFinite(video.duration)) return;
      const remaining = video.duration - video.currentTime;
      if (remaining <= 0.55 && !fadingOut) {
        fadingOut = true;
        video.classList.add('is-loop-fading');
      } else if (remaining > 0.7 && fadingOut) {
        fadingOut = false;
        video.classList.remove('is-loop-fading');
      }
    });

    video.addEventListener('ended', () => {
      video.classList.add('is-loop-fading');
      video.currentTime = 0;
      tryPlay();
      requestAnimationFrame(() => {
        fadingOut = false;
        video.classList.remove('is-loop-fading');
      });
    });

    video.addEventListener('loadeddata', tryPlay);
    video.addEventListener('canplay', tryPlay);

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) tryPlay();
          });
        },
        { threshold: 0.1 }
      );
      io.observe(video);
    }

    // Fallback per iOS in modalità Risparmio Energetico al primo tocco
    const unlockOnTouch = () => {
      tryPlay();
      document.removeEventListener('touchstart', unlockOnTouch);
    };
    document.addEventListener('touchstart', unlockOnTouch, { passive: true });

    tryPlay();
  }

  initMoodMarquees();
  initHeartsPortalVideo();

  const openHeartsPortal = () => {
    state.filters = {
      search: '',
      status: 'Tutti',
      categories: new Set(ALL_CATEGORIES),
      city: 'Tutte',
      budget: 'Tutti',
      onlyHearts: true,
      conciergeIds: null,
      conciergeQuery: '',
      radiusOrigin: null
    };
    switchView('mappa', { refocusMap: true });
  };

  els.heartsPortalBtn.addEventListener('click', openHeartsPortal);
  els.heartsPortalBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openHeartsPortal();
    }
  });

  els.exitHeartsBtn.addEventListener('click', resetAllFilters);

  function initCategoryCarousel() {
    const viewport = els.catCarouselViewport;
    const track = els.catCarouselTrack;
    if (!viewport || !track) return;

    const originals = Array.from(track.querySelectorAll('.cat-carousel-card'));
    const count = originals.length;
    if (!count) return;

    // Triplica le card per ottenere uno scorrimento circolare continuo
    const beforeFrag = document.createDocumentFragment();
    const afterFrag = document.createDocumentFragment();
    originals.forEach((card) => beforeFrag.appendChild(card.cloneNode(true)));
    originals.forEach((card) => afterFrag.appendChild(card.cloneNode(true)));
    track.insertBefore(beforeFrag, track.firstChild);
    track.appendChild(afterFrag);

    const allCards = Array.from(track.querySelectorAll('.cat-carousel-card'));

    function getCenteredIndex() {
      const viewCenter = viewport.scrollLeft + viewport.clientWidth / 2;
      let bestIdx = count;
      let bestDist = Infinity;
      allCards.forEach((card, idx) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(cardCenter - viewCenter);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      return bestIdx;
    }

    function updateCenteredHighlight() {
      const activeIdx = getCenteredIndex();
      allCards.forEach((card, idx) => {
        card.classList.toggle('is-centered', idx === activeIdx);
      });
    }

    function centerCardAtIndex(idx, smooth = true) {
      const card = allCards[idx];
      if (!card) return;
      const targetLeft = card.offsetLeft - (viewport.clientWidth - card.offsetWidth) / 2;
      viewport.scrollTo({ left: targetLeft, behavior: smooth ? 'smooth' : 'auto' });
      updateCenteredHighlight();
      if (!smooth) requestAnimationFrame(updateCenteredHighlight);
    }

    let scrollTimer = null;
    viewport.addEventListener('scroll', () => {
      updateCenteredHighlight();
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const idx = getCenteredIndex();
        if (idx < count || idx >= count * 2) {
          const normalizedIdx = ((idx % count) + count) % count + count;
          centerCardAtIndex(normalizedIdx, false);
        }
      }, 130);
    }, { passive: true });

    if (els.catCarouselPrev) {
      els.catCarouselPrev.addEventListener('click', () => {
        const nextIdx = Math.max(0, getCenteredIndex() - 1);
        centerCardAtIndex(nextIdx, true);
      });
    }

    if (els.catCarouselNext) {
      els.catCarouselNext.addEventListener('click', () => {
        const nextIdx = Math.min(allCards.length - 1, getCenteredIndex() + 1);
        centerCardAtIndex(nextIdx, true);
      });
    }

    track.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      const clickedIdx = allCards.indexOf(btn);
      if (!btn.classList.contains('is-centered') && clickedIdx !== -1) {
        centerCardAtIndex(clickedIdx, true);
        return;
      }
      state.filters = {
        search: '',
        status: 'Tutti',
        categories: new Set([btn.dataset.cat]),
        city: 'Tutte',
        budget: 'Tutti',
        onlyHearts: false,
        onlySaved: false,
        conciergeIds: null,
        conciergeQuery: '',
        radiusOrigin: null
      };
      switchView('mappa', { refocusMap: true });
    });

    window.addEventListener('resize', () => {
      const currentNormalized = ((getCenteredIndex() % count) + count) % count + count;
      centerCardAtIndex(currentNormalized, false);
    });

    // Centra subito "Hotel" (indice `count` nella copia centrale)
    requestAnimationFrame(() => centerCardAtIndex(count, false));
  }

  function applyMapSearchWithRadius() {
    const query = els.mapSearchInput.value;
    state.filters.search = query;
    const val = state.filters.radiusKm || '5';
    const km = val === 'wide' ? WIDE_RADIUS_KM : Number(val);
    if (km > 0) {
      if (query.trim()) {
        const origin = findDestinationCenter(query);
        if (origin) origin.km = km;
        state.filters.radiusOrigin = origin;
      } else if (state.filters.radiusOrigin && state.filters.radiusOrigin.isNearMe) {
        state.filters.radiusOrigin.km = km;
      } else {
        state.filters.radiusOrigin = null;
      }
    } else {
      state.filters.radiusOrigin = null;
    }
    if (els.searchRadiusLabel) {
      els.searchRadiusLabel.textContent = km > 0 ? `${km} km` : '';
      els.searchRadiusLabel.classList.toggle('hidden', !(km > 0));
    }
    syncFilterControlsUI();
    renderMapView(true);
  }

  function toggleNearMeFilter() {
    if (state.filters.radiusOrigin && state.filters.radiusOrigin.isNearMe) {
      state.filters.radiusOrigin = null;
      syncFilterControlsUI();
      renderMapView(true);
      return;
    }
    if (!navigator.geolocation) {
      window.alert('La geolocalizzazione non è supportata su questo browser.');
      return;
    }
    [els.nearMeBtn, els.nearMeInlineBtn].forEach((btn) => {
      if (btn) btn.classList.add('is-loading');
    });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        [els.nearMeBtn, els.nearMeInlineBtn].forEach((btn) => {
          if (btn) btn.classList.remove('is-loading');
        });
        const km = Number(state.filters.radiusKm || 5) || 5;
        state.filters.search = '';
        state.filters.radiusOrigin = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          km,
          label: 'Vicino a me',
          isNearMe: true
        };
        syncFilterControlsUI();
        renderMapView(true);
        if (map && getFilteredVenues().length === 0) {
          map.setView([pos.coords.latitude, pos.coords.longitude], km <= 5 ? 13 : km <= 20 ? 11 : 9, {
            animate: true
          });
        }
      },
      () => {
        [els.nearMeBtn, els.nearMeInlineBtn].forEach((btn) => {
          if (btn) btn.classList.remove('is-loading');
        });
        window.alert('Per usare «Vicino a me», consenti l’accesso alla posizione nelle impostazioni del browser.');
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 120000 }
    );
  }

  [els.nearMeBtn, els.nearMeInlineBtn].forEach((btn) => {
    if (btn) btn.addEventListener('click', toggleNearMeFilter);
  });

  els.mapSearchInput.addEventListener('input', applyMapSearchWithRadius);
  function closeCustomSelectMenus() {
    if (els.radiusMenu) els.radiusMenu.classList.add('hidden');
    if (els.statusMenu) els.statusMenu.classList.add('hidden');
    if (els.searchRadiusWrap) els.searchRadiusWrap.classList.remove('is-open');
    if (els.statusSelectWrap) els.statusSelectWrap.classList.remove('is-open');
    if (els.radiusTriggerBtn) els.radiusTriggerBtn.setAttribute('aria-expanded', 'false');
    if (els.statusTriggerBtn) els.statusTriggerBtn.setAttribute('aria-expanded', 'false');
    if (els.filtersBar) els.filtersBar.classList.remove('is-menu-open');
  }

  function toggleCustomSelectMenu(wrap, menu, trigger) {
    if (!wrap || !menu || !trigger) return;
    const willOpen = menu.classList.contains('hidden');
    closeCustomSelectMenus();
    if (willOpen) {
      menu.classList.remove('hidden');
      wrap.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
      if (els.filtersBar) els.filtersBar.classList.add('is-menu-open');
    }
  }

  if (els.radiusTriggerBtn) {
    els.radiusTriggerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleCustomSelectMenu(els.searchRadiusWrap, els.radiusMenu, els.radiusTriggerBtn);
    });
  }

  if (els.statusTriggerBtn) {
    els.statusTriggerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleCustomSelectMenu(els.statusSelectWrap, els.statusMenu, els.statusTriggerBtn);
    });
  }

  if (els.radiusMenu) {
    els.radiusMenu.addEventListener('click', (e) => {
      const opt = e.target.closest('[data-radius-val]');
      if (!opt) return;
      e.stopPropagation();
      state.filters.radiusKm = opt.dataset.radiusVal;
      closeCustomSelectMenus();
      applyMapSearchWithRadius();
    });
  }

  if (els.statusMenu) {
    els.statusMenu.addEventListener('click', (e) => {
      const opt = e.target.closest('[data-status-val]');
      if (!opt) return;
      e.stopPropagation();
      state.filters.status = opt.dataset.statusVal;
      closeCustomSelectMenus();
      syncFilterControlsUI();
      renderMapView(true);
    });
  }

  document.addEventListener('scroll', (e) => {
    const track = e.target;
    if (!track || !track.classList || !track.classList.contains('card-media-track')) return;
    const width = track.clientWidth;
    if (!width) return;
    const idx = Math.round(track.scrollLeft / width);
    const media = track.parentElement;
    if (!media) return;
    media.querySelectorAll('.card-media-dot').forEach((dot, i) => {
      dot.classList.toggle('is-active', i === idx);
    });
  }, true);

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.status-select-wrap') && !e.target.closest('.search-radius-wrap')) {
      closeCustomSelectMenus();
    }
  });

  els.categoryPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const cat = pill.dataset.category;
      if (cat === 'Tutte') {
        state.filters.categories = new Set(ALL_CATEGORIES);
      } else if (state.filters.categories.size === ALL_CATEGORIES.length) {
        // Se tutte le categorie sono accese, cliccarne una isola solo quella
        state.filters.categories = new Set([cat]);
      } else if (state.filters.categories.has(cat)) {
        if (state.filters.categories.size === 1) {
          // Deselezionando l'ultima rimasta, riattiva tutte
          state.filters.categories = new Set(ALL_CATEGORIES);
        } else {
          state.filters.categories.delete(cat);
        }
      } else {
        state.filters.categories.add(cat);
      }
      syncFilterControlsUI();
      renderMapView(true);
    });
  });

  let schedulePillsEdgeFade = null;
  const categoryPillsTrack = document.getElementById('category-pills');
  if (categoryPillsTrack) {
    let pillsFadeRaf = 0;
    const updateCategoryPillsEdgeFade = () => {
      pillsFadeRaf = 0;
      if (categoryPillsTrack.scrollWidth <= categoryPillsTrack.clientWidth + 2) {
        els.categoryPills.forEach((pill) => {
          pill.style.opacity = '';
          pill.style.webkitMaskImage = '';
          pill.style.maskImage = '';
        });
        return;
      }
      const trackRect = categoryPillsTrack.getBoundingClientRect();
      if (!trackRect.width) return;
      const fadeEdge = 34;
      els.categoryPills.forEach((pill) => {
        pill.style.opacity = '';
        const rect = pill.getBoundingClientRect();
        const w = rect.width;
        const clipLeft = trackRect.left - rect.left;
        const clipRight = rect.right - trackRect.right;

        if (clipLeft <= 1 && clipRight <= 1) {
          pill.style.webkitMaskImage = '';
          pill.style.maskImage = '';
          return;
        }

        const stops = [];
        if (clipLeft > 1) {
          const start = Math.max(0, clipLeft).toFixed(1);
          const mid = Math.min(w, clipLeft + 14).toFixed(1);
          const end = Math.min(w, clipLeft + fadeEdge).toFixed(1);
          stops.push(`transparent ${start}px`, `rgba(0,0,0,0.45) ${mid}px`, `#000 ${end}px`);
        } else {
          stops.push('#000 0px');
        }

        if (clipRight > 1) {
          const visEnd = Math.max(0, w - clipRight);
          const start = Math.max(0, visEnd - fadeEdge).toFixed(1);
          const mid = Math.max(0, visEnd - 14).toFixed(1);
          const end = visEnd.toFixed(1);
          stops.push(`#000 ${start}px`, `rgba(0,0,0,0.45) ${mid}px`, `transparent ${end}px`);
        } else {
          stops.push(`#000 ${w.toFixed(1)}px`);
        }

        const mask = `linear-gradient(90deg, ${stops.join(', ')})`;
        pill.style.webkitMaskImage = mask;
        pill.style.maskImage = mask;
      });
    };
    schedulePillsEdgeFade = () => {
      if (!pillsFadeRaf) pillsFadeRaf = requestAnimationFrame(updateCategoryPillsEdgeFade);
    };
    categoryPillsTrack.addEventListener('scroll', schedulePillsEdgeFade, { passive: true });
    window.addEventListener('resize', schedulePillsEdgeFade, { passive: true });
    schedulePillsEdgeFade();
  }

  if (els.filterCity) {
    els.filterCity.addEventListener('change', (e) => {
      state.filters.radiusOrigin = null;
      state.filters.city = e.target.value;
      renderMapView(true);
    });
  }

  if (els.filterBudget) {
    els.filterBudget.addEventListener('change', (e) => {
      state.filters.budget = e.target.value;
      renderMapView(true);
    });
  }

  els.resetFiltersBtn.addEventListener('click', resetAllFilters);
  els.emptyResetBtn.addEventListener('click', resetAllFilters);
  if (els.venuesGrid && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let hoveredMapEntry = null;
    const clearHoveredPin = () => {
      if (!hoveredMapEntry) return;
      const el = hoveredMapEntry.marker.getElement();
      if (el) el.classList.remove('is-hover-highlight');
      hoveredMapEntry.marker.setZIndexOffset(0);
      hoveredMapEntry = null;
    };

    els.venuesGrid.addEventListener('mouseover', (e) => {
      if (window.innerWidth <= 860) return;
      const card = e.target.closest('.venue-card');
      if (!card) {
        clearHoveredPin();
        return;
      }
      const entry = markersById.get(card.dataset.id);
      if (hoveredMapEntry === entry) return;
      clearHoveredPin();
      if (!entry) return;
      const el = entry.marker.getElement();
      if (el) el.classList.add('is-hover-highlight');
      entry.marker.setZIndexOffset(900);
      hoveredMapEntry = entry;
    });

    els.venuesGrid.addEventListener('mouseleave', clearHoveredPin);
  }

  els.savedGoExploreBtn.addEventListener('click', () => switchView('esplora'));

  if (els.savedSearchInput) {
    els.savedSearchInput.addEventListener('input', () => {
      savedFilterQuery = els.savedSearchInput.value || '';
      if (els.savedSearchClear) {
        els.savedSearchClear.classList.toggle('hidden', !savedFilterQuery.trim());
      }
      renderSavedView();
    });
  }

  if (els.savedSearchClear) {
    els.savedSearchClear.addEventListener('click', () => {
      savedFilterQuery = '';
      if (els.savedSearchInput) els.savedSearchInput.value = '';
      els.savedSearchClear.classList.add('hidden');
      renderSavedView();
      if (els.savedSearchInput) els.savedSearchInput.focus();
    });
  }

  if (els.savedResetFilterBtn) {
    els.savedResetFilterBtn.addEventListener('click', () => {
      savedFilterQuery = '';
      if (els.savedSearchInput) els.savedSearchInput.value = '';
      if (els.savedSearchClear) els.savedSearchClear.classList.add('hidden');
      renderSavedView();
    });
  }

  els.resetWorldBtn.addEventListener('click', () => {
    if (map) map.flyTo(WORLD_CENTER, WORLD_ZOOM, { duration: 0.9 });
  });

  els.mobileSwitchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = btn.dataset.view;
      try {
        sessionStorage.setItem('ludovica_mobile_view', view);
      } catch (_) {}
      els.splitLayout.setAttribute('data-mobile-view', view);
      els.mobileSwitchBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (view === 'map' && map) {
        setTimeout(() => map.invalidateSize(), 60);
      } else if (view === 'list' && state.activeVenueId && els.venuesGrid) {
        const activeCard = Array.from(els.venuesGrid.children).find(
          (el) => el.dataset && el.dataset.id === state.activeVenueId
        );
        if (activeCard) {
          els.venuesGrid.prepend(activeCard);
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    });
  });

  document.addEventListener('scroll', (e) => {
    const track = e.target;
    if (!track || !track.classList || !track.classList.contains('card-media-track')) return;
    const width = track.clientWidth;
    if (!width) return;
    const idx = Math.round(track.scrollLeft / width);
    const media = track.parentElement;
    if (!media) return;
    media.querySelectorAll('.card-media-dot').forEach((dot, i) => {
      dot.classList.toggle('is-active', i === idx);
    });
  }, true);

  document.addEventListener('click', (e) => {
    const slideBtn = e.target.closest('[data-card-slide]');
    if (slideBtn) {
      e.stopPropagation();
      const media = slideBtn.closest('.card-media');
      const track = media ? media.querySelector('.card-media-track') : null;
      if (track && track.clientWidth) {
        const slides = track.querySelectorAll('.card-media-slide');
        const dir = Number(slideBtn.dataset.cardSlide) || 1;
        const curr = Math.round(track.scrollLeft / track.clientWidth);
        const next = (curr + dir + slides.length) % slides.length;
        track.scrollTo({ left: next * track.clientWidth, behavior: 'smooth' });
      }
      return;
    }

    const favBtn = e.target.closest('[data-fav-id]');
    if (favBtn) {
      e.stopPropagation();
      toggleSaved(favBtn.dataset.favId);
      return;
    }

    const openAttr = e.target.closest('[data-open-venue]');
    if (openAttr) {
      openDrawer(openAttr.dataset.openVenue);
      return;
    }

    const scrollAttr = e.target.closest('[data-scroll-venue]');
    if (scrollAttr) {
      highlightVenueCard(scrollAttr.dataset.scrollVenue, true);
      return;
    }

    const venueCard = e.target.closest('.venue-card');
    if (venueCard) {
      openDrawer(venueCard.dataset.id);
    }
  });

  els.drawerCloseBtn.addEventListener('click', closeDrawer);
  if (els.drawerBackBtn) els.drawerBackBtn.addEventListener('click', closeDrawer);
  els.drawerBackdrop.addEventListener('click', closeDrawer);

  // Mobile swipe-down to close detail drawer (from handle bar or top of scroll)
  (function initDrawerSwipeDown() {
    if (!els.drawer) return;
    const handleBar = els.drawer.querySelector('.drawer-handle-bar');
    let startY = 0;
    let startX = 0;
    let startTime = 0;
    let currentDeltaY = 0;
    let isDragging = false;
    let startedOnHandle = false;

    const resetSwipeStyles = () => {
      els.drawer.style.transition = '';
      els.drawer.style.transform = '';
    };

    els.drawer.addEventListener('touchstart', (e) => {
      if (window.innerWidth > 860 || !els.drawer.classList.contains('open')) return;
      if (e.touches.length !== 1) return;
      startedOnHandle = Boolean(handleBar && handleBar.contains(e.target));
      const startedOnGallery = Boolean(e.target.closest && e.target.closest('.drawer-gallery'));
      const drawerRect = els.drawer.getBoundingClientRect();
      const touchOffsetY = e.touches[0].clientY - drawerRect.top;
      const startedInSwipeZone = startedOnHandle || startedOnGallery || touchOffsetY <= 72;
      const atScrollTop = !els.drawerContent || els.drawerContent.scrollTop <= 0;
      if (!startedInSwipeZone || (!startedOnHandle && !atScrollTop)) return;
      startY = e.touches[0].clientY;
      startX = e.touches[0].clientX;
      startTime = Date.now();
      currentDeltaY = 0;
      isDragging = false;
    }, { passive: true });

    els.drawer.addEventListener('touchmove', (e) => {
      if (window.innerWidth > 860 || !els.drawer.classList.contains('open')) return;
      if (e.touches.length !== 1 || !startTime) return;
      const dy = e.touches[0].clientY - startY;
      const dx = Math.abs(e.touches[0].clientX - startX);
      const canDragDown = startedOnHandle || !els.drawerContent || els.drawerContent.scrollTop <= 0;
      if (!isDragging) {
        if (dy > 0 && dy > dx && canDragDown) {
          if (e.cancelable) e.preventDefault();
          if (dy > 6) {
            isDragging = true;
            els.drawer.style.transition = 'none';
          }
        } else if (dy < -8 || dx > 16) {
          startTime = 0;
          return;
        }
      }
      if (isDragging) {
        currentDeltaY = Math.max(0, dy);
        els.drawer.style.transform = `translateY(${currentDeltaY}px)`;
        if (e.cancelable) e.preventDefault();
      }
    }, { passive: false });

    const finishSwipe = () => {
      if (!isDragging) {
        startTime = 0;
        return;
      }
      const elapsed = Math.max(1, Date.now() - startTime);
      const velocity = currentDeltaY / elapsed;
      const shouldClose = currentDeltaY > 95 || (velocity > 0.45 && currentDeltaY > 36);
      isDragging = false;
      startTime = 0;
      currentDeltaY = 0;
      resetSwipeStyles();
      if (shouldClose) {
        closeDrawer();
      }
    };

    els.drawer.addEventListener('touchend', finishSwipe, { passive: true });
    els.drawer.addEventListener('touchcancel', finishSwipe, { passive: true });
  })();

  [els.footerPwaBtn, els.savedPwaBtn].forEach((btn) => {
    if (btn) btn.addEventListener('click', openPwaModal);
  });
  els.pwaCloseBtn.addEventListener('click', closePwaModal);
  els.pwaOkBtn.addEventListener('click', closePwaModal);
  els.pwaBackdrop.addEventListener('click', closePwaModal);

  // Concierge listeners
  [els.dockConciergeBtn, els.heroConciergeBtn, els.mapConciergeBtn].forEach((btn) => {
    if (btn) btn.addEventListener('click', openConciergeModal);
  });
  if (els.conciergeCloseBtn) els.conciergeCloseBtn.addEventListener('click', closeConciergeModal);
  if (els.conciergeBackdrop) els.conciergeBackdrop.addEventListener('click', closeConciergeModal);
  if (els.savedShowMapBtn) {
    els.savedShowMapBtn.addEventListener('click', () => {
      if (state.savedIds.size === 0) return;
      state.filters = {
        search: '',
        status: 'saved',
        categories: new Set(ALL_CATEGORIES),
        city: 'Tutte',
        budget: 'Tutti',
        onlyHearts: false,
        onlySaved: false,
        conciergeIds: null,
        conciergeQuery: '',
        conciergeTitle: '',
        radiusOrigin: null
      };
      switchView('mappa', { refocusMap: true });
    });
  }
  if (els.exitSavedMapBtn) els.exitSavedMapBtn.addEventListener('click', resetAllFilters);

  if (els.exitConciergeBtn) els.exitConciergeBtn.addEventListener('click', resetAllFilters);

  els.conciergePrompts.forEach((pill) => {
    pill.addEventListener('click', () => {
      const prompt = pill.dataset.prompt || pill.textContent;
      els.conciergeInput.value = prompt;
      renderConciergeResults(prompt);
    });
  });

  if (els.conciergeClearBtn) els.conciergeClearBtn.addEventListener('click', resetConciergeChat);

  if (els.conciergeForm) {
    els.conciergeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = els.conciergeInput.value;
      if (!val.trim()) return;
      els.conciergeInput.value = '';
      renderConciergeResults(val);
    });
  }

  if (els.conciergeResultsGrid) {
    els.conciergeResultsGrid.addEventListener('click', (e) => {
      const card = e.target.closest('[data-concierge-open]');
      if (!card) return;
      closeConciergeModal();
      openDrawer(card.dataset.conciergeOpen);
    });
  }

  if (els.conciergeShowMapBtn) {
    els.conciergeShowMapBtn.addEventListener('click', () => {
      if (!lastConciergeResults.length) return;
      state.filters = {
        search: '',
        status: 'Tutti',
        categories: new Set(ALL_CATEGORIES),
        city: 'Tutte',
        budget: 'Tutti',
        onlyHearts: false,
        radiusOrigin: null,
        conciergeIds: new Set(lastConciergeResults.map((v) => v.id)),
        conciergeQuery: lastConciergeQuery
      };
      closeConciergeModal();
      switchView('mappa', { refocusMap: true });
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closePwaModal();
      closeConciergeModal();
    }
  });

  function initSealedInvitation() {
    const overlay = els.invitationOverlay;
    if (!overlay) return;

    const markSeen = () => {
      try {
        sessionStorage.setItem(INVITATION_STORAGE_KEY, '1');
      } catch (e) {}
    };

    try {
      if (sessionStorage.getItem(INVITATION_STORAGE_KEY) === '1') {
        overlay.classList.add('hidden');
      }
    } catch (e) {}

    const openInvitation = () => {
      if (overlay.classList.contains('is-opening')) return;
      markSeen();
      overlay.classList.add('is-opening');

      setTimeout(() => {
        overlay.classList.add('is-fading');
        if (els.views.esplora) {
          els.views.esplora.classList.add('is-emerging');
        }
      }, 240);

      setTimeout(() => {
        overlay.classList.add('hidden');
        overlay.classList.remove('is-opening', 'is-fading');
        if (els.views.esplora) {
          els.views.esplora.classList.remove('is-emerging');
        }
      }, 960);
    };

    const skipInvitation = () => {
      markSeen();
      overlay.classList.add('is-fading');
      setTimeout(() => {
        overlay.classList.add('hidden');
        overlay.classList.remove('is-opening', 'is-fading');
      }, 420);
    };

    if (els.invEnvelopeTrigger) {
      els.invEnvelopeTrigger.addEventListener('click', openInvitation);
      els.invEnvelopeTrigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openInvitation();
        }
      });
    }

    if (els.invSkipBtn) {
      els.invSkipBtn.addEventListener('click', skipInvitation);
    }

    if (els.replayInvitationBtn) {
      els.replayInvitationBtn.addEventListener('click', () => {
        overlay.classList.remove('hidden', 'is-opening', 'is-fading');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  document.querySelectorAll('.embroidered-linen-patch').forEach((patch) => {
    patch.addEventListener('click', () => {
      patch.classList.toggle('is-flipped');
    });
  });

  // Init
  updateSavedCountUI();
  try {
    const savedMobileView = sessionStorage.getItem('ludovica_mobile_view');
    if ((savedMobileView === 'map' || savedMobileView === 'list') && els.splitLayout) {
      els.splitLayout.setAttribute('data-mobile-view', savedMobileView);
      els.mobileSwitchBtns.forEach((b) => {
        const active = b.dataset.view === savedMobileView;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
    }
    const hashView = window.location.hash.replace('#', '');
    const storedView = sessionStorage.getItem('ludovica_view');
    const initialView = ['esplora', 'mappa', 'salvati'].includes(hashView)
      ? hashView
      : (['esplora', 'mappa', 'salvati'].includes(storedView) ? storedView : 'esplora');
    if (initialView !== 'esplora') {
      switchView(initialView, { refocusMap: initialView === 'mappa' });
    }
  } catch (_) {}
  updateDockIndicator(true);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => updateDockIndicator(true));
  }
  window.addEventListener('resize', () => updateDockIndicator(true));
  updateTopbarState();
  initSealedInvitation();
  initHeroPortraitAtlas();
  initTravelDiaries();
  initCategoryCarousel();
  initScrollReveal();

  function openPlaceFromHash() {
    if (!window.location.hash.startsWith('#place=')) return;
    const placeId = decodeURIComponent(window.location.hash.slice('#place='.length));
    const venue = VENUES.find((v) => v.id === placeId);
    if (!venue) return;
    if (els.invitationOverlay) {
      els.invitationOverlay.classList.add('hidden');
    }
    if (state.currentView !== 'mappa') {
      switchView('mappa');
    }
    openDrawer(venue.id);
    if (map) {
      requestAnimationFrame(() => {
        map.invalidateSize({ animate: false });
        map.setView([venue.lat, venue.lng], Math.max(map.getZoom(), 13), { animate: false });
        const entry = markersById.get(venue.id);
        if (entry) entry.marker.openPopup();
      });
    }
  }

  openPlaceFromHash();
  window.addEventListener('hashchange', openPlaceFromHash);
})();
