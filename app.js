(() => {
  'use strict';

  const STORAGE_KEY = 'the_edit_favorites_v1';
  const MILAN_CENTER = [45.4685, 9.1882];
  const MILAN_ZOOM = 13;
  const FALLBACK_IMAGE =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">' +
        '<rect width="800" height="500" fill="#F3F0E9"/>' +
        '<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" ' +
        'font-family="Georgia, serif" font-size="36" letter-spacing="6" fill="#B89B72">THE EDIT</text>' +
      '</svg>'
    );

  // State
  const state = {
    favorites: loadFavorites(),
    activeVenueId: null,
    filters: {
      search: '',
      city: 'Tutte',
      category: 'Tutti',
      budget: 'Tutti',
      occasion: 'Tutte',
      onlyFavorites: false
    }
  };

  // DOM Elements
  const els = {
    searchInput: document.getElementById('search-input'),
    filterCity: document.getElementById('filter-city'),
    filterCategory: document.getElementById('filter-category'),
    filterBudget: document.getElementById('filter-budget'),
    filterOccasion: document.getElementById('filter-occasion'),
    favoritesToggle: document.getElementById('favorites-toggle'),
    favoritesCount: document.getElementById('favorites-count'),
    resultsCount: document.getElementById('results-count'),
    resetFiltersBtn: document.getElementById('reset-filters-btn'),
    emptyResetBtn: document.getElementById('empty-reset-btn'),
    venuesGrid: document.getElementById('venues-grid'),
    emptyState: document.getElementById('empty-state'),
    splitLayout: document.getElementById('split-layout'),
    centerMilanBtn: document.getElementById('center-milan-btn'),
    mobileSwitchBtns: document.querySelectorAll('.switch-btn'),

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

  // Map initialization
  const map = L.map('map', {
    zoomControl: true,
    scrollWheelZoom: true
  }).setView(MILAN_CENTER, MILAN_ZOOM);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap &copy; CARTO',
    subdomains: 'abcd',
    maxZoom: 19
  }).addTo(map);

  const markersLayer = L.layerGroup().addTo(map);
  const markersById = new Map();

  // Helpers
  function loadFavorites() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function saveFavorites() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.favorites]));
    } catch {
      // Ignore storage quota errors in private mode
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

  function getFilteredVenues() {
    const q = state.filters.search.trim().toLowerCase();

    return VENUES.filter((v) => {
      if (state.filters.onlyFavorites && !state.favorites.has(v.id)) return false;
      if (state.filters.city !== 'Tutte' && v.city !== state.filters.city) return false;
      if (state.filters.category !== 'Tutti' && v.category !== state.filters.category) return false;
      if (state.filters.budget !== 'Tutti' && v.budget !== state.filters.budget) return false;
      if (state.filters.occasion !== 'Tutte' && !v.occasions.includes(state.filters.occasion)) return false;

      if (q) {
        const haystack = [
          v.name,
          v.city,
          v.neighborhood,
          v.category,
          v.personalNote,
          v.mustOrder,
          ...v.occasions
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }

  function hasActiveFilters() {
    return (
      state.filters.search.trim() !== '' ||
      state.filters.city !== 'Tutte' ||
      state.filters.category !== 'Tutti' ||
      state.filters.budget !== 'Tutti' ||
      state.filters.occasion !== 'Tutte' ||
      state.filters.onlyFavorites
    );
  }

  function updateFavoritesUI() {
    els.favoritesCount.textContent = String(state.favorites.size);
    els.favoritesToggle.setAttribute('aria-pressed', String(state.filters.onlyFavorites));

    document.querySelectorAll('.card-fav-btn').forEach((btn) => {
      const isFav = state.favorites.has(btn.dataset.id);
      btn.classList.toggle('is-fav', isFav);
      btn.setAttribute('aria-pressed', String(isFav));
    });

    const drawerFavBtn = document.getElementById('drawer-fav-btn');
    if (drawerFavBtn) {
      const isFav = state.favorites.has(drawerFavBtn.dataset.id);
      drawerFavBtn.classList.toggle('is-fav', isFav);
      drawerFavBtn.setAttribute('aria-pressed', String(isFav));
    }
  }

  function toggleFavorite(venueId) {
    if (state.favorites.has(venueId)) {
      state.favorites.delete(venueId);
    } else {
      state.favorites.add(venueId);
    }
    saveFavorites();
    updateFavoritesUI();

    if (state.filters.onlyFavorites) {
      renderAll();
    }
  }

  // Render Cards
  function renderCards(venues) {
    if (venues.length === 0) {
      els.venuesGrid.innerHTML = '';
      els.emptyState.classList.remove('hidden');
      return;
    }

    els.emptyState.classList.add('hidden');

    els.venuesGrid.innerHTML = venues
      .map((venue, index) => {
        const isFav = state.favorites.has(venue.id);
        const isHighlighted = state.activeVenueId === venue.id;
        return `
          <article
            class="venue-card ${isHighlighted ? 'is-highlighted' : ''}"
            data-id="${escapeHtml(venue.id)}"
            tabindex="0"
            role="button"
            aria-label="Apri scheda di ${escapeHtml(venue.name)}"
          >
            <div class="card-media">
              <img
                src="${escapeHtml(venue.image)}"
                alt="${escapeHtml(venue.name)} — ${escapeHtml(venue.neighborhood)}"
                loading="lazy"
                onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
              />
              <span class="card-badge">${escapeHtml(venue.category)}</span>
              <button
                type="button"
                class="card-fav-btn ${isFav ? 'is-fav' : ''}"
                data-id="${escapeHtml(venue.id)}"
                aria-label="Salva nei preferiti"
                aria-pressed="${isFav}"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
            </div>

            <div class="card-body">
              <div class="card-meta-row">
                <span>${index + 1}. ${escapeHtml(venue.neighborhood)} · ${escapeHtml(venue.city)}</span>
                <span class="card-price">${escapeHtml(venue.budget)}</span>
              </div>

              <h2 class="card-title">${escapeHtml(venue.name)}</h2>
              <p class="card-quote">${escapeHtml(venue.personalNote)}</p>

              <div class="card-footer">
                <span class="card-occasions">${escapeHtml(venue.occasions.join(' · '))}</span>
                <span class="card-cta">Dettagli &rarr;</span>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // Render Map Markers
  function createPinIcon(index, isActive) {
    return L.divIcon({
      className: 'edit-pin-wrapper',
      html: `<div class="edit-pin ${isActive ? 'is-active' : ''}"><span class="edit-pin-inner">${index + 1}</span></div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 30],
      popupAnchor: [0, -30]
    });
  }

  function renderMarkers(venues) {
    markersLayer.clearLayers();
    markersById.clear();

    venues.forEach((venue, index) => {
      const isActive = state.activeVenueId === venue.id;
      const marker = L.marker([venue.lat, venue.lng], {
        icon: createPinIcon(index, isActive),
        zIndexOffset: isActive ? 500 : 0
      });

      const popupHtml = `
        <div class="map-popup">
          <div class="map-popup-kicker">${escapeHtml(venue.category)} · ${escapeHtml(venue.budget)}</div>
          <h3 class="map-popup-title">${escapeHtml(venue.name)}</h3>
          <p class="map-popup-sub">${escapeHtml(venue.neighborhood)}, ${escapeHtml(venue.city)}</p>
          <button type="button" class="map-popup-btn" data-open-id="${escapeHtml(venue.id)}">Leggi la nota</button>
        </div>
      `;

      marker.bindPopup(popupHtml);

      marker.on('click', () => {
        highlightVenue(venue.id, { scrollCard: true, panMap: false });
      });

      marker.addTo(markersLayer);
      markersById.set(venue.id, { marker, index, venue });
    });
  }

  function highlightVenue(venueId, options = { scrollCard: false, panMap: true }) {
    state.activeVenueId = venueId;

    // Update cards highlight
    document.querySelectorAll('.venue-card').forEach((card) => {
      const match = card.dataset.id === venueId;
      card.classList.toggle('is-highlighted', match);
      if (match && options.scrollCard) {
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });

    // Update pin icons
    markersById.forEach(({ marker, index, venue }) => {
      const isActive = venue.id === venueId;
      marker.setIcon(createPinIcon(index, isActive));
      marker.setZIndexOffset(isActive ? 500 : 0);

      if (isActive && options.panMap) {
        map.flyTo([venue.lat, venue.lng], Math.max(map.getZoom(), 14), {
          duration: 0.6
        });
        marker.openPopup();
      }
    });
  }

  function fitMapToVenues(venues) {
    if (venues.length === 0) return;

    if (state.filters.city === 'Tutte' && !state.filters.onlyFavorites && !state.filters.search.trim()) {
      map.flyTo(MILAN_CENTER, MILAN_ZOOM, { duration: 0.7 });
      return;
    }

    if (venues.length === 1) {
      map.flyTo([venues[0].lat, venues[0].lng], 14, { duration: 0.7 });
      return;
    }

    const bounds = L.latLngBounds(venues.map((v) => [v.lat, v.lng]));
    map.flyToBounds(bounds, { padding: [50, 50], maxZoom: 14, duration: 0.7 });
  }

  // Render All
  function renderAll(options = { refitMap: false }) {
    const filtered = getFilteredVenues();

    els.resultsCount.textContent =
      filtered.length === 1 ? '1 indirizzo' : `${filtered.length} indirizzi`;

    els.resetFiltersBtn.classList.toggle('hidden', !hasActiveFilters());

    // Mark active selects
    [
      [els.filterCity, 'Tutte'],
      [els.filterCategory, 'Tutti'],
      [els.filterBudget, 'Tutti'],
      [els.filterOccasion, 'Tutte']
    ].forEach(([selectEl, defaultVal]) => {
      selectEl.classList.toggle('is-filtered', selectEl.value !== defaultVal);
    });

    renderCards(filtered);
    renderMarkers(filtered);
    updateFavoritesUI();

    if (options.refitMap) {
      fitMapToVenues(filtered);
    }
  }

  // Detail Drawer
  function openDrawer(venueId) {
    const venue = VENUES.find((v) => v.id === venueId);
    if (!venue) return;

    highlightVenue(venueId, { scrollCard: false, panMap: true });

    const isFav = state.favorites.has(venue.id);
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${venue.name} ${venue.neighborhood} ${venue.city}`
    )}`;

    els.drawerContent.innerHTML = `
      <div class="drawer-hero">
        <img
          src="${escapeHtml(venue.image)}"
          alt="${escapeHtml(venue.name)}"
          onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
        />
        <span class="drawer-hero-badge">${escapeHtml(venue.category)}</span>
      </div>

      <div class="drawer-body">
        <div class="drawer-header-top">
          <div>
            <div class="drawer-location">${escapeHtml(venue.neighborhood)} · ${escapeHtml(venue.city)}</div>
            <h2 id="drawer-title" class="drawer-title">${escapeHtml(venue.name)}</h2>
          </div>

          <button
            type="button"
            id="drawer-fav-btn"
            class="drawer-fav-btn ${isFav ? 'is-fav' : ''}"
            data-id="${escapeHtml(venue.id)}"
            aria-label="Salva nei preferiti"
            aria-pressed="${isFav}"
          >
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>

        <div class="drawer-tags">
          <span class="tag-pill price-pill">${escapeHtml(venue.budget)}</span>
          ${venue.occasions.map((occ) => `<span class="tag-pill">${escapeHtml(occ)}</span>`).join('')}
        </div>

        <section class="editorial-note">
          <h3 class="section-label">La mia nota personale</h3>
          <p>“${escapeHtml(venue.personalNote)}”</p>
        </section>

        <section class="practical-box">
          <h3 class="section-label">Dettagli pratici</h3>
          <dl class="practical-list">
            <div class="practical-item">
              <dt>Cosa ordinare assolutamente</dt>
              <dd>${escapeHtml(venue.mustOrder)}</dd>
            </div>
            <div class="practical-item">
              <dt>Quando andare / Dress code</dt>
              <dd>${escapeHtml(venue.whenAndDressCode)}</dd>
            </div>
            <div class="practical-item">
              <dt>Come prenotare</dt>
              <dd>${escapeHtml(venue.bookingText)}</dd>
            </div>
          </dl>
        </section>

        <div class="drawer-actions">
          <a href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener noreferrer" class="btn-outline">
            Apri su Google Maps
          </a>
          <a href="${escapeHtml(venue.bookingUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary">
            Prenota / Info
          </a>
        </div>
      </div>
    `;

    els.drawerBackdrop.classList.remove('hidden');
    requestAnimationFrame(() => {
      els.drawerBackdrop.classList.add('is-open');
      els.drawer.classList.add('is-open');
    });
    els.drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeDrawer() {
    els.drawer.classList.remove('is-open');
    els.drawerBackdrop.classList.remove('is-open');
    els.drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');

    setTimeout(() => {
      if (!els.drawer.classList.contains('is-open')) {
        els.drawerBackdrop.classList.add('hidden');
      }
    }, 300);
  }

  // PWA Modal
  function openPwaModal() {
    els.pwaBackdrop.classList.remove('hidden');
    els.pwaModal.classList.remove('hidden');
    requestAnimationFrame(() => {
      els.pwaBackdrop.classList.add('is-open');
      els.pwaModal.classList.add('is-open');
    });
    document.body.classList.add('no-scroll');
  }

  function closePwaModal() {
    els.pwaModal.classList.remove('is-open');
    els.pwaBackdrop.classList.remove('is-open');
    document.body.classList.remove('no-scroll');

    setTimeout(() => {
      if (!els.pwaModal.classList.contains('is-open')) {
        els.pwaBackdrop.classList.add('hidden');
        els.pwaModal.classList.add('hidden');
      }
    }, 240);
  }

  // Reset Filters
  function resetAllFilters() {
    state.filters.search = '';
    state.filters.city = 'Tutte';
    state.filters.category = 'Tutti';
    state.filters.budget = 'Tutti';
    state.filters.occasion = 'Tutte';
    state.filters.onlyFavorites = false;

    els.searchInput.value = '';
    els.filterCity.value = 'Tutte';
    els.filterCategory.value = 'Tutti';
    els.filterBudget.value = 'Tutti';
    els.filterOccasion.value = 'Tutte';

    renderAll({ refitMap: true });
  }

  // Event Listeners
  els.searchInput.addEventListener('input', (e) => {
    state.filters.search = e.target.value;
    renderAll();
  });

  els.filterCity.addEventListener('change', (e) => {
    state.filters.city = e.target.value;
    renderAll({ refitMap: true });
  });

  els.filterCategory.addEventListener('change', (e) => {
    state.filters.category = e.target.value;
    renderAll();
  });

  els.filterBudget.addEventListener('change', (e) => {
    state.filters.budget = e.target.value;
    renderAll();
  });

  els.filterOccasion.addEventListener('change', (e) => {
    state.filters.occasion = e.target.value;
    renderAll();
  });

  els.favoritesToggle.addEventListener('click', () => {
    state.filters.onlyFavorites = !state.filters.onlyFavorites;
    renderAll({ refitMap: true });
  });

  els.resetFiltersBtn.addEventListener('click', resetAllFilters);
  els.emptyResetBtn.addEventListener('click', resetAllFilters);

  els.centerMilanBtn.addEventListener('click', () => {
    map.flyTo(MILAN_CENTER, MILAN_ZOOM, { duration: 0.7 });
  });

  // Card clicks (delegation)
  els.venuesGrid.addEventListener('click', (e) => {
    const favBtn = e.target.closest('.card-fav-btn');
    if (favBtn) {
      e.stopPropagation();
      toggleFavorite(favBtn.dataset.id);
      return;
    }

    const card = e.target.closest('.venue-card');
    if (card) {
      openDrawer(card.dataset.id);
    }
  });

  els.venuesGrid.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.venue-card');
      if (card && !e.target.closest('.card-fav-btn')) {
        e.preventDefault();
        openDrawer(card.dataset.id);
      }
    }
  });

  // Popup button click (delegation on document)
  document.addEventListener('click', (e) => {
    const popupBtn = e.target.closest('.map-popup-btn');
    if (popupBtn) {
      openDrawer(popupBtn.dataset.openId);
    }
  });

  // Drawer favorite button (delegation)
  els.drawerContent.addEventListener('click', (e) => {
    const favBtn = e.target.closest('#drawer-fav-btn');
    if (favBtn) {
      toggleFavorite(favBtn.dataset.id);
    }
  });

  // Drawer close
  els.drawerCloseBtn.addEventListener('click', closeDrawer);
  els.drawerBackdrop.addEventListener('click', closeDrawer);

  // PWA Modal open/close
  els.saveHomeBtn.addEventListener('click', openPwaModal);
  els.pwaCloseBtn.addEventListener('click', closePwaModal);
  els.pwaOkBtn.addEventListener('click', closePwaModal);
  els.pwaBackdrop.addEventListener('click', closePwaModal);

  // Escape key closes drawer or modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (els.drawer.classList.contains('is-open')) closeDrawer();
      if (els.pwaModal.classList.contains('is-open')) closePwaModal();
    }
  });

  // Mobile View Switcher
  els.mobileSwitchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = btn.dataset.view;
      els.splitLayout.dataset.mobileView = view;

      els.mobileSwitchBtns.forEach((b) => {
        const isActive = b.dataset.view === view;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });

      if (view === 'map') {
        setTimeout(() => {
          map.invalidateSize();
        }, 60);
      }
    });
  });

  // Initial Render
  renderAll();
})();
