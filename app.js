(() => {
  'use strict';

  const STORAGE_KEY = 'ludovica_archive_saved_v1';
  const WORLD_CENTER = [36, 12];
  const WORLD_ZOOM = 2;
  const FOOD_CATEGORIES = new Set(['Ristoranti', 'Cocktail Bar', 'Caffè & Pasticcerie']);

  const FALLBACK_IMAGE =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">' +
        '<rect width="800" height="500" fill="#FAF7F2"/>' +
        '<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" ' +
        'font-family="Georgia, serif" font-size="34" letter-spacing="6" fill="#6B1D2F">LUDOVICA</text>' +
      '</svg>'
    );

  // State
  const state = {
    currentView: 'esplora',
    savedIds: loadSavedIds(),
    activeVenueId: null,
    mapInitialized: false,
    filters: {
      search: '',
      status: 'Tutti',
      category: 'Tutte',
      city: 'Tutte',
      budget: 'Tutti'
    }
  };

  // DOM Elements
  const els = {
    navTabs: document.querySelectorAll('.nav-tab'),
    brandLink: document.querySelector('.brand-link'),
    navSavedCount: document.getElementById('nav-saved-count'),

    views: {
      esplora: document.getElementById('view-esplora'),
      mappa: document.getElementById('view-mappa'),
      salvati: document.getElementById('view-salvati')
    },

    // Esplora Dashboard
    heroSearchForm: document.getElementById('hero-search-form'),
    heroSearchInput: document.getElementById('hero-search-input'),
    categoryIndexRows: document.querySelectorAll('#category-index .category-index-row'),
    floatingPostcard: document.getElementById('floating-postcard'),
    floatingPostcardImg: document.getElementById('floating-postcard-img'),
    floatingPostcardCaption: document.getElementById('floating-postcard-caption'),
    cityCarousel: document.getElementById('city-guide-carousel'),
    cityPrevBtn: document.getElementById('city-prev-btn'),
    cityNextBtn: document.getElementById('city-next-btn'),
    heartsGrid: document.getElementById('hearts-grid'),
    recentApprovedList: document.getElementById('recent-approved-list'),
    recentWishlistList: document.getElementById('recent-wishlist-list'),

    // Mappa Mondiale
    mapSearchInput: document.getElementById('map-search-input'),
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

    els.navTabs.forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.nav === viewName);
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
  }

  // =========================================================
  // EDITORIAL PARALLAX & SCROLL REVEAL
  // =========================================================
  function initEditorialParallax() {
    const imgs = document.querySelectorAll('.parallax-img');
    if (!imgs.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ticking = false;
    const updateParallax = () => {
      const scrollY = window.scrollY;
      imgs.forEach((img) => {
        const speed = parseFloat(img.dataset.parallax || '0.12');
        const offset = Math.min(Math.max(scrollY * speed, -40), 55);
        img.style.transform = `translate3d(0, ${offset}px, 0)`;
      });
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (state.currentView !== 'esplora' || ticking) return;
        ticking = true;
        requestAnimationFrame(updateParallax);
      },
      { passive: true }
    );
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
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    sections.forEach((s) => observer.observe(s));
  }

  // =========================================================
  // FLOATING POSTCARD ON CATEGORY INDEX (DESKTOP)
  // =========================================================
  function initFloatingPostcard() {
    const postcard = els.floatingPostcard;
    if (!postcard) return;

    let targetX = -999;
    let targetY = -999;
    let currentX = -999;
    let currentY = -999;
    let isHovered = false;
    let rafId = null;

    const animate = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      postcard.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) rotate(-3deg) scale(${isHovered ? 1 : 0.92})`;

      if (isHovered || Math.abs(targetX - currentX) > 0.5) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    };

    els.categoryIndexRows.forEach((row) => {
      row.addEventListener('mouseenter', (e) => {
        if (window.innerWidth <= 860) return;
        els.floatingPostcardImg.src = row.dataset.catImg;
        els.floatingPostcardCaption.textContent = row.dataset.catLabel;
        isHovered = true;
        postcard.classList.add('visible');

        targetX = e.clientX + 26;
        targetY = e.clientY - 90;
        if (currentX < -500) {
          currentX = targetX;
          currentY = targetY;
        }
        if (!rafId) rafId = requestAnimationFrame(animate);
      });

      row.addEventListener('mousemove', (e) => {
        if (window.innerWidth <= 860) return;
        targetX = Math.min(e.clientX + 26, window.innerWidth - 260);
        targetY = Math.max(84, Math.min(e.clientY - 95, window.innerHeight - 230));
      });

      row.addEventListener('mouseleave', () => {
        isHovered = false;
        postcard.classList.remove('visible');
      });

      row.addEventListener('click', () => {
        isHovered = false;
        postcard.classList.remove('visible');
        state.filters = {
          search: '',
          status: 'Tutti',
          category: row.dataset.cat,
          city: 'Tutte',
          budget: 'Tutti'
        };
        switchView('mappa', { refocusMap: true });
      });
    });
  }

  // =========================================================
  // VIEW 1: ESPLORA DASHBOARD RENDERING
  // =========================================================
  function renderEsploraDashboard() {
    // 1. Carosello City Guide
    els.cityCarousel.innerHTML = CITY_GUIDES.map((g) => {
      const count = VENUES.filter((v) => v.city === g.city).length;
      return `
        <button type="button" class="city-cover-card" data-city-guide="${escapeHtml(g.city)}">
          <div class="city-cover-img">
            <img src="${escapeHtml(g.image)}" alt="${escapeHtml(g.city)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
            <div class="city-cover-overlay">
              <span class="city-cover-issue">${escapeHtml(g.issue)}</span>
              <span class="city-cover-name">${escapeHtml(g.city)}</span>
            </div>
          </div>
          <div class="city-cover-footer">
            <span>${count} ${count === 1 ? 'indirizzo' : 'indirizzi'}</span>
            <span>Esplora &rarr;</span>
          </div>
        </button>
      `;
    }).join('');

    // 2. I Luoghi del Cuore di Ludovica
    const heartVenues = VENUES.filter((v) => v.isHeart);
    els.heartsGrid.innerHTML = heartVenues
      .map(
        (v) => `
      <article class="heart-card" data-open-venue="${escapeHtml(v.id)}" tabindex="0">
        <div class="heart-card-media">
          <img src="${escapeHtml(v.images[0])}" alt="${escapeHtml(v.name)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
          <span class="badge-peony">♥ Luogo del Cuore</span>
        </div>
        <div class="heart-card-body">
          <div class="card-location">${escapeHtml(v.city)} · ${escapeHtml(v.neighborhood)}</div>
          <h3 class="card-title">${escapeHtml(v.name)}</h3>
          <p class="card-excerpt">${escapeHtml(v.story)}</p>
          <div class="card-link-row">
            <span>${escapeHtml(v.category)}</span>
            <span class="heart-invite">Leggi la nota di Ludovica &rarr;</span>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    // 3. Appena Approvati vs Nella Mia Lista Desideri
    const recentApproved = VENUES.filter((v) => v.status === 'approved').slice(0, 4);
    const recentWishlist = VENUES.filter((v) => v.status === 'wishlist').slice(0, 4);

    const renderCompItem = (v) => `
      <button type="button" class="comp-item" data-open-venue="${escapeHtml(v.id)}">
        <img src="${escapeHtml(v.images[0])}" alt="${escapeHtml(v.name)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
        <div>
          <div class="comp-item-city">${escapeHtml(v.city)} · ${escapeHtml(v.neighborhood)}</div>
          <div class="comp-item-name">${escapeHtml(v.name)}</div>
          <div class="comp-item-cat">${escapeHtml(v.category)} · ${escapeHtml(v.budget)}</div>
        </div>
      </button>
    `;

    els.recentApprovedList.innerHTML = recentApproved.map(renderCompItem).join('');
    els.recentWishlistList.innerHTML = recentWishlist.map(renderCompItem).join('');
  }

  // =========================================================
  // VIEW 2: MAPPA MONDIALE (OpenStreetMap gratuito)
  // =========================================================
  function initMapIfNeeded() {
    if (state.mapInitialized) return;
    map = L.map('map', {
      zoomControl: true,
      scrollWheelZoom: true,
      worldCopyJump: true
    }).setView(WORLD_CENTER, WORLD_ZOOM);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(map);

    markersLayer = L.layerGroup().addTo(map);
    state.mapInitialized = true;
  }

  function hasActiveFilters() {
    const f = state.filters;
    return (
      f.search.trim() !== '' ||
      f.status !== 'Tutti' ||
      f.category !== 'Tutte' ||
      f.city !== 'Tutte' ||
      f.budget !== 'Tutti'
    );
  }

  function getFilteredVenues() {
    const q = state.filters.search.trim().toLowerCase();
    return VENUES.filter((v) => {
      if (state.filters.status !== 'Tutti' && v.status !== state.filters.status) return false;
      if (state.filters.category !== 'Tutte' && v.category !== state.filters.category) return false;
      if (state.filters.city !== 'Tutte' && v.city !== state.filters.city) return false;
      if (state.filters.budget !== 'Tutti' && v.budget !== state.filters.budget) return false;

      if (q) {
        const hay = [v.name, v.city, v.neighborhood, v.category, v.story, v.highlight]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function syncFilterControlsUI() {
    els.mapSearchInput.value = state.filters.search;
    els.filterCity.value = state.filters.city;
    els.filterBudget.value = state.filters.budget;

    els.statusPills.forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.status === state.filters.status);
    });
    els.categoryPills.forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.category === state.filters.category);
    });
  }

  const CATEGORY_PIN_CLASSES = {
    'Ristoranti': 'pin-cat-ristoranti',
    'Hotel': 'pin-cat-hotel',
    'Cocktail Bar': 'pin-cat-cocktail',
    'Caffè & Pasticcerie': 'pin-cat-caffe',
    'Negozi di arredamento': 'pin-cat-arredamento',
    'Esperienze': 'pin-cat-esperienze'
  };

  function createVenuePinIcon(venue, isActive) {
    const catClass = CATEGORY_PIN_CLASSES[venue.category] || 'pin-cat-hotel';
    if (venue.status === 'wishlist') {
      return L.divIcon({
        className: 'ludovica-pin',
        html: `<div class="pin-wishlist ${catClass}${isActive ? ' active' : ''}" title="${escapeHtml(venue.category)} · In Lista Desideri">★</div>`,
        iconSize: [25, 25],
        iconAnchor: [12, 12],
        popupAnchor: [0, -14]
      });
    }
    return L.divIcon({
      className: 'ludovica-pin',
      html: `<div class="pin-approved ${catClass}${isActive ? ' active' : ''}" title="${escapeHtml(venue.category)} · Approvato da Ludovica"></div>`,
      iconSize: [26, 26],
      iconAnchor: [13, 26],
      popupAnchor: [0, -26]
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
    const statusLabel = v.status === 'approved' ? 'Approvato da Ludovica' : 'In Lista Desideri';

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

    els.resultsCount.textContent = filtered.length === 1 ? '1 indirizzo' : `${filtered.length} indirizzi`;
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
          <button type="button" class="map-popup-btn" data-open-venue="${escapeHtml(v.id)}">Apri scheda &rarr;</button>
        </div>
      `;

      marker.bindPopup(popupHtml);
      marker.on('click', () => highlightVenueCard(v.id, true));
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
        map.flyToBounds(bounds, { padding: [48, 48], maxZoom: 13, duration: 0.9 });
      }
    }
  }

  // =========================================================
  // VIEW 3: I MIEI SALVATI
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
      <p class="drawer-gallery-kicker">LE FOTO DI LUDOVICA</p>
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
          ${isApproved ? 'Approvato da Ludovica' : 'Nella Lista Desideri'}
        </span>
      </div>

      <div class="drawer-location">${escapeHtml(v.city)} · ${escapeHtml(v.neighborhood)}</div>
      <h2 id="drawer-title" class="drawer-title">${escapeHtml(v.name)}</h2>

      ${
        isApproved
          ? `
        <div class="story-box">
          <p class="box-kicker">IL RACCONTO DI LUDOVICA</p>
          <p class="story-text">“${escapeHtml(v.story)}”</p>
        </div>

        <div class="musthave-box">
          <p class="box-kicker">${highlightTitle}</p>
          <p class="musthave-text">${escapeHtml(v.highlight)}</p>
        </div>
      `
          : `
        <div class="story-box wishlist-box">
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
        <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-ink btn-ink-bordeaux">
          <span>Apri su Google Maps</span>
        </a>
        <button type="button" class="btn-ink btn-ink-peony" id="drawer-fav-btn">
          <span>${isSaved ? '♥ Salvato nei preferiti' : '♡ Salva nei preferiti'}</span>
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
      category: 'Tutte',
      city: 'Tutte',
      budget: 'Tutti'
    };
    syncFilterControlsUI();
    renderMapView(true);
  }

  // =========================================================
  // EVENT LISTENERS
  // =========================================================
  els.navTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      switchView(tab.dataset.nav, { refocusMap: tab.dataset.nav === 'mappa' });
    });
  });

  els.brandLink.addEventListener('click', (e) => {
    e.preventDefault();
    switchView('esplora');
  });

  els.heroSearchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    state.filters = {
      search: els.heroSearchInput.value.trim(),
      status: 'Tutti',
      category: 'Tutte',
      city: 'Tutte',
      budget: 'Tutti'
    };
    switchView('mappa', { refocusMap: true });
  });

  els.cityCarousel.addEventListener('click', (e) => {
    const cityBtn = e.target.closest('[data-city-guide]');
    if (!cityBtn) return;
    state.filters = {
      search: '',
      status: 'Tutti',
      category: 'Tutte',
      city: cityBtn.dataset.cityGuide,
      budget: 'Tutti'
    };
    switchView('mappa', { refocusMap: true });
  });

  els.cityPrevBtn.addEventListener('click', () => {
    els.cityCarousel.scrollBy({ left: -320, behavior: 'smooth' });
  });

  els.cityNextBtn.addEventListener('click', () => {
    els.cityCarousel.scrollBy({ left: 320, behavior: 'smooth' });
  });

  els.mapSearchInput.addEventListener('input', (e) => {
    state.filters.search = e.target.value;
    renderMapView(true);
  });

  els.statusPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      state.filters.status = pill.dataset.status;
      syncFilterControlsUI();
      renderMapView(true);
    });
  });

  els.categoryPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      state.filters.category = pill.dataset.category;
      syncFilterControlsUI();
      renderMapView(true);
    });
  });

  els.filterCity.addEventListener('change', (e) => {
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
  renderEsploraDashboard();
  initEditorialParallax();
  initScrollReveal();
  initFloatingPostcard();
})();
