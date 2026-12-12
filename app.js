(() => {
  'use strict';

  const STORAGE_KEY = 'ludovica_archive_saved_v1';
  const WORLD_CENTER = [26, 12];
  const WORLD_ZOOM = 2;
  const WIDE_RADIUS_KM = 180;
  const FOOD_CATEGORIES = new Set(['Ristoranti', 'Cocktail Bar', 'Caffè & Pasticcerie']);
  const ALL_CATEGORIES = [
    'Hotel',
    'Ristoranti',
    'Cocktail Bar',
    'Caffè & Pasticcerie',
    'Negozi di arredamento',
    'Esperienze'
  ];

  const CATEGORY_PIN_CLASSES = {
    'Ristoranti': 'pin-cat-ristoranti',
    'Hotel': 'pin-cat-hotel',
    'Cocktail Bar': 'pin-cat-cocktail',
    'Caffè & Pasticcerie': 'pin-cat-caffe',
    'Negozi di arredamento': 'pin-cat-arredamento',
    'Esperienze': 'pin-cat-esperienze'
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
          venueId: 'stmoritz-muottas-esperienza',
          time: '17:30 · TRAMONTO · SPA',
          name: 'Bagni Termali & Rifugio Suvretta',
          note: 'Vasche calde all’aperto tra la neve e rösti al tartufo',
          gps: '46.4892° N · 9.8147° E — SUVRETTA',
          img: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85'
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
          venueId: 'costiera-positano-gozzo',
          time: '17:00 · MARE · ESPERIENZA',
          name: 'Tramonto in Gozzo verso Li Galli',
          note: 'Bagno al largo davanti agli isolotti con vino bianco ghiacciato',
          gps: '40.6281° N · 14.4850° E — POSITANO',
          img: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=85'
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
      categories: new Set(ALL_CATEGORIES),
      city: 'Tutte',
      budget: 'Tutti',
      onlyHearts: false,
      radiusOrigin: null
    }
  };

  // DOM Elements
  const els = {
    mainHeader: document.getElementById('main-header'),
    dockBtns: document.querySelectorAll('.dock-btn[data-nav]'),
    dockHotelsBtn: document.getElementById('dock-hotels-btn'),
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
    mapSearchInput: document.getElementById('map-search-input'),
    mapRadiusSelect: document.getElementById('map-radius-select'),
    statusPills: document.querySelectorAll('#status-pills .status-pill'),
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

    // Drawer
    drawer: document.getElementById('detail-drawer'),
    drawerBackdrop: document.getElementById('drawer-backdrop'),
    drawerCloseBtn: document.getElementById('drawer-close-btn'),
    drawerContent: document.getElementById('drawer-content'),

    // PWA Modal
    saveHomeBtn: document.getElementById('save-home-btn'),
    pwaModal: document.getElementById('pwa-modal'),
    pwaBackdrop: document.getElementById('pwa-backdrop'),
    pwaCloseBtn: document.getElementById('pwa-close-btn'),
    pwaOkBtn: document.getElementById('pwa-ok-btn')
  };

  let map = null;
  let markersLayer = null;
  const markersById = new Map();

  // Helpers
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

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function updateSavedCountUI() {
    els.navSavedCount.textContent = String(state.savedIds.size);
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
  function updateTopbarState() {
    if (!els.mainHeader) return;
    const isOver = state.currentView === 'esplora' && window.scrollY < 160;
    els.mainHeader.classList.toggle('is-over-hero', isOver);
  }

  // =========================================================
  // NAVIGATION WITH SMOOTH TRANSITIONS
  // =========================================================
  function switchView(viewName, options = {}) {
    state.currentView = viewName;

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

    if (viewName === 'mappa') {
      initMapIfNeeded();
      syncFilterControlsUI();
      renderMapView(Boolean(options.refocusMap));
      setTimeout(() => {
        if (map) map.invalidateSize();
      }, 80);
    } else if (viewName === 'salvati') {
      renderSavedView();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    updateTopbarState();
  }

  // =========================================================
  // MULTI-TRIP DIARIES & REACTIVE SCHEDULE
  // =========================================================
  function renderActiveTrip(index) {
    state.activeTripIndex = index;
    const trip = TRAVEL_DIARIES[index];
    if (!trip) return;

    els.tripsScroller.querySelectorAll('.trip-tab').forEach((tab, i) => {
      const active = i === index;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    const first = trip.steps[0];
    if (first) {
      els.scheduleReactiveImg.src = first.img;
      els.scheduleReactiveGps.textContent = first.gps;
    }

    els.scheduleStepsList.innerHTML = trip.steps
      .map(
        (step, i) => `
      <button
        type="button"
        class="reactive-step${i === 0 ? ' is-active' : ''}"
        data-open-venue="${escapeHtml(step.venueId)}"
        data-step-img="${escapeHtml(step.img)}"
        data-step-gps="${escapeHtml(step.gps)}"
      >
        <span class="mono-step-time">${escapeHtml(step.time)}</span>
        <span class="step-heading">${escapeHtml(step.name)}</span>
        <span class="step-sub">${escapeHtml(step.note)}</span>
      </button>
    `
      )
      .join('');

    els.scheduleStepsList.querySelectorAll('.reactive-step').forEach((stepEl) => {
      const activateStep = () => {
        els.scheduleStepsList.querySelectorAll('.reactive-step').forEach((s) =>
          s.classList.toggle('is-active', s === stepEl)
        );
        const nextImg = stepEl.dataset.stepImg;
        const nextGps = stepEl.dataset.stepGps;
        if (nextImg && els.scheduleReactiveImg.src !== nextImg) {
          els.scheduleReactiveImg.style.opacity = '0.35';
          setTimeout(() => {
            els.scheduleReactiveImg.src = nextImg;
            els.scheduleReactiveImg.style.opacity = '1';
          }, 120);
        }
        if (nextGps && els.scheduleReactiveGps) {
          els.scheduleReactiveGps.textContent = nextGps;
        }
      };

      stepEl.addEventListener('mouseenter', activateStep);
      stepEl.addEventListener('focus', activateStep);
    });
  }

  function initTravelDiaries() {
    if (!els.tripsScroller || !els.scheduleStepsList) return;

    els.tripsScroller.innerHTML = TRAVEL_DIARIES.map(
      (trip, i) => `
      <button type="button" class="trip-tab${i === 0 ? ' active' : ''}" data-trip-idx="${i}" role="tab" aria-selected="${i === 0}">
        <span class="trip-tab-city">${escapeHtml(trip.city)}</span>
        <span class="trip-tab-title">${escapeHtml(trip.title)}</span>
      </button>
    `
    ).join('');

    els.tripsScroller.addEventListener('click', (e) => {
      const tab = e.target.closest('[data-trip-idx]');
      if (!tab) return;
      renderActiveTrip(Number(tab.dataset.tripIdx));
    });

    renderActiveTrip(0);
  }

  function initScrollReveal() {
    const sections = document.querySelectorAll('.scroll-reveal');
    if (!sections.length) return;

    if (!('IntersectionObserver' in window)) {
      sections.forEach((s) => s.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    sections.forEach((s) => observer.observe(s));
  }

  // =========================================================
  // COMMAND PALETTE ⌘K
  // =========================================================
  function renderCmdResults(query) {
    const q = query.trim().toLowerCase();
    const matches = q
      ? VENUES.filter((v) =>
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
    return L.divIcon({
      className: 'ludovica-pin',
      html: `<div class="pin-approved ${catClass}${isActive ? ' active' : ''}" title="${escapeHtml(venue.name)} · ${escapeHtml(venue.category)}"></div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 28],
      popupAnchor: [0, -28]
    });
  }

  // =========================================================
  // VIEW 2: MAPPA MONDIALE
  // =========================================================
  function initMapIfNeeded() {
    if (state.mapInitialized) return;
    map = L.map('map', {
      zoomControl: true,
      scrollWheelZoom: true,
      minZoom: 2,
      maxBounds: [[-80, -180], [82, 180]],
      maxBoundsViscosity: 1.0
    }).setView(WORLD_CENTER, WORLD_ZOOM);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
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
      if (state.filters.onlyHearts && !v.isHeart) return false;
      if (state.filters.status !== 'Tutti' && v.status !== state.filters.status) return false;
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
    els.mapSearchInput.value = state.filters.search;
    els.filterCity.value = state.filters.city;
    els.filterBudget.value = state.filters.budget;

    els.statusPills.forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.status === state.filters.status);
    });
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
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
    syncMarkerIcons();
  }

  function renderVenueCardHTML(v) {
    const isSaved = state.savedIds.has(v.id);
    const isActive = state.activeVenueId === v.id;
    const statusLabel = v.status === 'approved' ? 'Approvato da me' : 'La mia lista desideri';

    return `
      <article class="venue-card${isActive ? ' is-active' : ''}" data-id="${escapeHtml(v.id)}" tabindex="0">
        <div class="card-media">
          <img
            src="${escapeHtml(v.images[0])}"
            alt="${escapeHtml(v.name)} — ${escapeHtml(v.city)}"
            loading="lazy"
            onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
          />
          <span class="card-status-pill ${v.status}">${statusLabel}</span>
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
            <span class="card-location">${escapeHtml(v.city)} · ${escapeHtml(v.neighborhood)}</span>
            <span class="card-budget">${escapeHtml(v.budget)}</span>
          </div>
          <h3 class="card-title">${escapeHtml(v.name)}</h3>
          <p class="card-excerpt">${escapeHtml(v.story)}</p>
          <div class="card-link-row">
            <span>${escapeHtml(v.category)}</span>
            <span>Dettagli &rarr;</span>
          </div>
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

      const popupHtml = `
        <div>
          <div class="map-popup-city">${escapeHtml(v.city)} · ${escapeHtml(v.category)}</div>
          <div class="map-popup-title">${escapeHtml(v.name)}</div>
          <div class="map-popup-actions">
            <button type="button" class="map-popup-btn" data-open-venue="${escapeHtml(v.id)}">Apri scheda &rarr;</button>
            <button type="button" class="map-popup-link" data-scroll-venue="${escapeHtml(v.id)}">Vedi nella lista &darr;</button>
          </div>
        </div>
      `;

      marker.bindPopup(popupHtml);
      marker.on('click', () => highlightVenueCard(v.id, false));
      marker.addTo(markersLayer);
      markersById.set(v.id, { marker, venue: v });
      bounds.push([v.lat, v.lng]);
    });

    if (refocusMap && bounds.length > 0) {
      if (state.filters.city === 'Tutte' && !hasActiveFilters()) {
        map.flyTo(WORLD_CENTER, WORLD_ZOOM, { duration: 0.9 });
      } else if (bounds.length === 1) {
        map.flyTo(bounds[0], 13, { duration: 0.9 });
      } else {
        const maxZoom = state.filters.radiusOrigin ? 9 : 13;
        map.flyToBounds(bounds, { padding: [48, 48], maxZoom, duration: 0.9 });
      }
    }
  }

  // =========================================================
  // VIEW 3: I TUOI SALVATI
  // =========================================================
  function renderSavedView() {
    const savedVenues = VENUES.filter((v) => state.savedIds.has(v.id));
    if (savedVenues.length === 0) {
      els.savedGrid.innerHTML = '';
      els.savedEmpty.classList.remove('hidden');
      return;
    }

    els.savedEmpty.classList.add('hidden');
    els.savedGrid.innerHTML = savedVenues.map(renderVenueCardHTML).join('');
  }

  // =========================================================
  // FAVORITES TOGGLE
  // =========================================================
  function toggleSaved(venueId) {
    if (state.savedIds.has(venueId)) {
      state.savedIds.delete(venueId);
    } else {
      state.savedIds.add(venueId);
    }
    persistSavedIds();
    updateSavedCountUI();

    if (state.currentView === 'mappa') renderMapView(false);
    if (state.currentView === 'salvati') renderSavedView();

    if (state.activeVenueId === venueId && els.drawer.classList.contains('open')) {
      const venue = VENUES.find((v) => v.id === venueId);
      if (venue) renderDrawerContent(venue);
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
    const sideImgs = imgs.slice(1, 3);

    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${v.name} ${v.neighborhood} ${v.city}`
    )}`;

    els.drawerContent.innerHTML = `
      <p class="drawer-gallery-kicker">LE MIE FOTO</p>
      <div class="drawer-gallery">
        <div class="gallery-main">
          <img src="${escapeHtml(imgs[0])}" alt="${escapeHtml(v.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
        </div>
        ${
          sideImgs.length > 0
            ? `<div class="gallery-side">
                ${sideImgs
                  .map(
                    (src) => `
                  <div class="gallery-thumb">
                    <img src="${escapeHtml(src)}" alt="${escapeHtml(v.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
                  </div>
                `
                  )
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

      <div class="drawer-location">${escapeHtml(v.city)} · ${escapeHtml(v.neighborhood)}</div>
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
          <span class="practical-label">Fascia budget</span>
          <span class="practical-val">${escapeHtml(v.budget)}</span>
        </div>
        <div class="practical-row">
          <span class="practical-label">Prenotazione / Orari</span>
          <span class="practical-val">${escapeHtml(v.bookingOrHours)}</span>
        </div>
      </div>

      <div class="drawer-actions">
        <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-edition-primary">
          Apri su Google Maps
        </a>
        <button type="button" class="btn-edition-peony" id="drawer-fav-btn">
          ${isSaved ? 'Salvato nei preferiti' : 'Salva nei preferiti'}
        </button>
      </div>
    `;

    const favBtn = document.getElementById('drawer-fav-btn');
    if (favBtn) {
      favBtn.addEventListener('click', () => toggleSaved(v.id));
    }
  }

  function openDrawer(venueId) {
    const venue = VENUES.find((v) => v.id === venueId);
    if (!venue) return;

    state.activeVenueId = venue.id;
    renderDrawerContent(venue);

    els.drawerBackdrop.classList.remove('hidden');
    els.drawer.classList.add('open');
    els.drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (state.currentView === 'mappa' && map) {
      highlightVenueCard(venue.id, false);
      const entry = markersById.get(venue.id);
      if (entry) {
        map.flyTo([venue.lat, venue.lng], Math.max(map.getZoom(), 12), { duration: 0.7 });
        entry.marker.openPopup();
      }
    }
  }

  function closeDrawer() {
    els.drawer.classList.remove('open');
    els.drawer.setAttribute('aria-hidden', 'true');
    els.drawerBackdrop.classList.add('hidden');
    document.body.style.overflow = '';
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
      radiusOrigin: null
    };
    syncFilterControlsUI();
    renderMapView(true);
  }

  function openHotelsOnly() {
    state.filters = {
      search: '',
      status: 'Tutti',
      categories: new Set(['Hotel']),
      city: 'Tutte',
      budget: 'Tutti',
      onlyHearts: false,
      radiusOrigin: null
    };
    switchView('mappa', { refocusMap: true });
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

  els.dockHotelsBtn.addEventListener('click', openHotelsOnly);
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

  els.scheduleOpenTripBtn.addEventListener('click', () => {
    const activeTrip = TRAVEL_DIARIES[state.activeTripIndex];
    state.filters = {
      search: '',
      status: 'Tutti',
      categories: new Set(ALL_CATEGORIES),
      city: activeTrip ? activeTrip.city : 'Tutte',
      budget: 'Tutti',
      onlyHearts: false,
      radiusOrigin: null
    };
    switchView('mappa', { refocusMap: true });
  });

  els.moodCards.forEach((card) => {
    card.addEventListener('click', () => {
      const cat = card.dataset.moodCat;
      state.filters = {
        search: '',
        status: card.dataset.moodStatus || 'Tutti',
        categories: cat && cat !== 'Tutte' ? new Set([cat]) : new Set(ALL_CATEGORIES),
        city: 'Tutte',
        budget: 'Tutti',
        onlyHearts: false,
        radiusOrigin: null
      };
      switchView('mappa', { refocusMap: true });
    });
  });

  els.heartsPortalBtn.addEventListener('click', () => {
    state.filters = {
      search: '',
      status: 'Tutti',
      categories: new Set(ALL_CATEGORIES),
      city: 'Tutte',
      budget: 'Tutti',
      onlyHearts: true,
      radiusOrigin: null
    };
    switchView('mappa', { refocusMap: true });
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
      state.filters = {
        search: '',
        status: 'Tutti',
        categories: new Set([btn.dataset.cat]),
        city: 'Tutte',
        budget: 'Tutti',
        onlyHearts: false,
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
    const useWide = els.mapRadiusSelect && els.mapRadiusSelect.value === 'wide';
    state.filters.radiusOrigin = useWide ? findDestinationCenter(query) : null;
    renderMapView(true);
  }

  els.mapSearchInput.addEventListener('input', applyMapSearchWithRadius);
  if (els.mapRadiusSelect) {
    els.mapRadiusSelect.addEventListener('change', applyMapSearchWithRadius);
  }

  els.statusPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      state.filters.status = pill.dataset.status;
      syncFilterControlsUI();
      renderMapView(true);
    });
  });

  els.categoryPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const cat = pill.dataset.category;
      if (cat === 'Tutte') {
        state.filters.categories = new Set(ALL_CATEGORIES);
      } else {
        if (state.filters.categories.has(cat)) {
          state.filters.categories.delete(cat);
        } else {
          state.filters.categories.add(cat);
        }
      }
      syncFilterControlsUI();
      renderMapView(true);
    });
  });

  els.filterCity.addEventListener('change', (e) => {
    state.filters.radiusOrigin = null;
    state.filters.city = e.target.value;
    renderMapView(true);
  });

  els.filterBudget.addEventListener('change', (e) => {
    state.filters.budget = e.target.value;
    renderMapView(true);
  });

  els.resetFiltersBtn.addEventListener('click', resetAllFilters);
  els.emptyResetBtn.addEventListener('click', resetAllFilters);
  els.savedGoExploreBtn.addEventListener('click', () => switchView('esplora'));

  els.resetWorldBtn.addEventListener('click', () => {
    if (map) map.flyTo(WORLD_CENTER, WORLD_ZOOM, { duration: 0.9 });
  });

  els.mobileSwitchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = btn.dataset.view;
      els.splitLayout.setAttribute('data-mobile-view', view);
      els.mobileSwitchBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (view === 'map' && map) {
        setTimeout(() => map.invalidateSize(), 60);
      }
    });
  });

  document.addEventListener('click', (e) => {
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
  els.drawerBackdrop.addEventListener('click', closeDrawer);

  els.saveHomeBtn.addEventListener('click', openPwaModal);
  els.pwaCloseBtn.addEventListener('click', closePwaModal);
  els.pwaOkBtn.addEventListener('click', closePwaModal);
  els.pwaBackdrop.addEventListener('click', closePwaModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closePwaModal();
    }
  });

  // Init
  updateSavedCountUI();
  updateTopbarState();
  initHeroPortraitAtlas();
  initTravelDiaries();
  initCategoryCarousel();
  initScrollReveal();
})();
