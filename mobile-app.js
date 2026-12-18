/* ==========================================================================
   LATIH KARIR — ADAPTIVE MOBILE & TABLET APP SHELL CONTROLLER
   Zero Desktop Regression · Progressive Enhancement for <= 1120px
   ========================================================================== */
(function () {
  if (window.__karirMobileAppInit) return;
  window.__karirMobileAppInit = true;

  const path = (window.location.pathname || '').split('/').pop().toLowerCase() || 'index.html';
  const isLogin = path === 'login.html' || document.body.classList.contains('auth-body');
  const isDetail = path === 'loker-detail.html' || document.body.classList.contains('ki-detail-body');
  const isIndex = path === '' || path === 'index.html' || !!document.querySelector('.ki-explorer');
  const isCv = path === 'cv.html' || document.body.classList.contains('ki-cv-page');
  const isWawancara = path === 'wawancara.html' || document.body.classList.contains('ki-interview-page');
  const isTracker = path === 'tracker.html' || document.body.classList.contains('ki-tracker-page');
  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getAuthUser() {
    if (window.KarirAuth && typeof window.KarirAuth.getAuth === 'function') {
      return window.KarirAuth.getAuth();
    }
    try {
      const raw = localStorage.getItem('karirinfo_auth_v1');
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function getTrackedCount() {
    try {
      const tr = JSON.parse(localStorage.getItem('karirinfo_tracker_v1') || '[]');
      if (Array.isArray(tr) && tr.length > 0) return tr.length;
      const saved = JSON.parse(localStorage.getItem('karirinfo_saved_ids_v1') || '[]');
      return Array.isArray(saved) ? saved.length : 0;
    } catch (e) {
      return 0;
    }
  }

  /* ------------------------------------------------------------------------
     1. SHARED EDITORIAL BACKDROP & SHEET MANAGER
     ------------------------------------------------------------------------ */
  let backdrop = null;
  let activeCloseCb = null;

  function ensureBackdrop() {
    if (backdrop) return backdrop;
    backdrop = document.createElement('div');
    backdrop.className = 'ki-sheet-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.addEventListener('click', () => closeActiveOverlay());
    document.body.appendChild(backdrop);
    return backdrop;
  }

  function openOverlay(closeCb) {
    if (activeCloseCb && activeCloseCb !== closeCb) {
      activeCloseCb(true);
    }
    activeCloseCb = closeCb;
    ensureBackdrop().classList.add('is-open');
    document.body.classList.add('ki-sheet-open');
  }

  function closeActiveOverlay() {
    if (activeCloseCb) {
      const cb = activeCloseCb;
      activeCloseCb = null;
      cb(false);
    }
    if (backdrop) backdrop.classList.remove('is-open');
    document.body.classList.remove('ki-sheet-open');
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeCloseCb) {
      closeActiveOverlay();
    }
  });

  /* ------------------------------------------------------------------------
     2. EDITORIAL HUB & ACCOUNT SHEET (Replaces legacy top dropdown on <=1120)
     ------------------------------------------------------------------------ */
  let hubSheet = null;

  function buildHubSheetHtml() {
    const user = getAuthUser();
    const isCurrent = (file) => (path === file ? ' is-current' : '');

    const userBlock = user
      ? '<div class="ki-hub-user">' +
          '<div class="ki-hub-user__left">' +
            '<span class="ki-hub-user__avatar">' + escHtml(user.initials || 'KI') + '</span>' +
            '<div class="ki-hub-user__meta">' +
              '<strong>' + escHtml(user.name) + '</strong>' +
              '<span>' + escHtml(user.email) + ' &middot; ' + escHtml(user.points) + ' Poin</span>' +
            '</div>' +
          '</div>' +
          '<a href="profil.html" class="ki-hub-user__cta">Profil &rarr;</a>' +
        '</div>'
      : '<div class="ki-hub-user">' +
          '<div class="ki-hub-user__left">' +
            '<span class="ki-hub-user__avatar">+30</span>' +
            '<div class="ki-hub-user__meta">' +
              '<strong>Mulai Gratis Latih Karir</strong>' +
              '<span>Klaim +30 Poin AI CV, Wawancara &amp; Tracker</span>' +
            '</div>' +
          '</div>' +
          '<a href="login.html" class="ki-hub-user__cta">Masuk &rarr;</a>' +
        '</div>';

    const logoutBlock = user
      ? '<button type="button" class="ki-hub-logout" id="kiHubLogoutBtn">' +
          '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
            '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>' +
          '</svg>' +
          '<span>Keluar dari Akun</span>' +
        '</button>'
      : '';

    return (
      '<div class="ki-sheet__handle" aria-hidden="true"></div>' +
      '<div class="ki-sheet__head">' +
        '<div class="ki-sheet__title-wrap">' +
          '<span class="ki-sheet__eyebrow">LATIH KARIR &middot; NAVIGASI</span>' +
          '<h2 class="ki-sheet__title">Menu &amp; Akun Karier</h2>' +
        '</div>' +
        '<button type="button" class="ki-sheet__close" data-close-hub aria-label="Tutup Menu">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
            '<path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>' +
          '</svg>' +
        '</button>' +
      '</div>' +
      '<div class="ki-sheet__body">' +
        userBlock +
        '<div class="ki-hub-sec-label">Ruang Kerja Utama</div>' +
        '<div class="ki-hub-grid">' +
          '<a href="index.html" class="ki-hub-tile' + isCurrent('index.html') + '">' +
            '<span class="ki-hub-tile__ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2"/><path d="M20 20l-3.8-3.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span>' +
            '<span class="ki-hub-tile__txt"><strong>Cari Loker</strong><small>16.912+ loker 9 portal</small></span>' +
          '</a>' +
          '<a href="cv.html" class="ki-hub-tile' + isCurrent('cv.html') + '">' +
            '<span class="ki-hub-tile__ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3l1.8 4.8L19 9.6l-5.2 1.8L12 16.5l-1.8-5.1L5 9.6l5.2-1.8L12 3z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></span>' +
            '<span class="ki-hub-tile__txt"><strong>Cek CV AI</strong><small>Skor &amp; ATS Builder</small></span>' +
          '</a>' +
          '<a href="wawancara.html" class="ki-hub-tile' + isCurrent('wawancara.html') + '">' +
            '<span class="ki-hub-tile__ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="2" y="6" width="14" height="12" rx="2.5" stroke="currentColor" stroke-width="2"/><path d="M16 10l6-3.5v11L16 14" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></span>' +
            '<span class="ki-hub-tile__txt"><strong>Wawancara AI</strong><small>Simulasi video live STAR</small></span>' +
          '</a>' +
          '<a href="tracker.html" class="ki-hub-tile' + isCurrent('tracker.html') + '">' +
            '<span class="ki-hub-tile__ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="5" height="16" rx="1.5" stroke="currentColor" stroke-width="2"/><rect x="10" y="4" width="5" height="11" rx="1.5" stroke="currentColor" stroke-width="2"/><rect x="17" y="4" width="4" height="14" rx="1.5" stroke="currentColor" stroke-width="2"/></svg></span>' +
            '<span class="ki-hub-tile__txt"><strong>Tracker</strong><small>Pantau progres lamar</small></span>' +
          '</a>' +
        '</div>' +
        '<div class="ki-hub-sec-label">Akun, Poin &amp; Lainnya</div>' +
        '<div class="ki-hub-grid">' +
          '<a href="poin.html" class="ki-hub-tile' + isCurrent('poin.html') + '">' +
            '<span class="ki-hub-tile__ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M12 7v10M9 10h5a2 2 0 0 1 0 4H9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span>' +
            '<span class="ki-hub-tile__txt"><strong>Dompet Poin</strong><small>Check-in &amp; misi gratis</small></span>' +
          '</a>' +
          '<a href="profil.html" class="ki-hub-tile' + isCurrent('profil.html') + '">' +
            '<span class="ki-hub-tile__ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="2"/><path d="M4 20c0-3.8 3.6-6 8-6s8 2.2 8 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span>' +
            '<span class="ki-hub-tile__txt"><strong>Profil &amp; Akun</strong><small>Preferensi &amp; privasi</small></span>' +
          '</a>' +
          '<a href="panduan.html" class="ki-hub-tile' + isCurrent('panduan.html') + '">' +
            '<span class="ki-hub-tile__ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></span>' +
            '<span class="ki-hub-tile__txt"><strong>Panduan HRD</strong><small>Simulasi wawancara</small></span>' +
          '</a>' +
          '<a href="harga.html" class="ki-hub-tile' + isCurrent('harga.html') + '">' +
            '<span class="ki-hub-tile__ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="7" cy="7" r="1.5" fill="currentColor"/></svg></span>' +
            '<span class="ki-hub-tile__txt"><strong>Harga &amp; Poin</strong><small>Transparan tanpa langganan</small></span>' +
          '</a>' +
          '<a href="status.html" class="ki-hub-tile' + isCurrent('status.html') + '">' +
            '<span class="ki-hub-tile__ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
            '<span class="ki-hub-tile__txt"><strong>Status Portal</strong><small>Kesehatan 9 sumber resmi</small></span>' +
          '</a>' +
          '<a href="masukan.html" class="ki-hub-tile' + isCurrent('masukan.html') + '">' +
            '<span class="ki-hub-tile__ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></span>' +
            '<span class="ki-hub-tile__txt"><strong>Masukan</strong><small>Saran fitur &amp; evaluasi</small></span>' +
          '</a>' +
          '<a href="admin.html" class="ki-hub-tile' + isCurrent('admin.html') + '">' +
            '<span class="ki-hub-tile__ico"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="9" rx="1.5" stroke="currentColor" stroke-width="2"/><rect x="14" y="3" width="7" height="5" rx="1.5" stroke="currentColor" stroke-width="2"/><rect x="14" y="12" width="7" height="9" rx="1.5" stroke="currentColor" stroke-width="2"/><rect x="3" y="16" width="7" height="5" rx="1.5" stroke="currentColor" stroke-width="2"/></svg></span>' +
            '<span class="ki-hub-tile__txt"><strong>Control Center</strong><small>Dashboard Admin</small></span>' +
          '</a>' +
        '</div>' +
        logoutBlock +
      '</div>'
    );
  }

  function openHubSheet() {
    if (!hubSheet) {
      hubSheet = document.createElement('section');
      hubSheet.className = 'ki-sheet';
      hubSheet.setAttribute('role', 'dialog');
      hubSheet.setAttribute('aria-modal', 'true');
      hubSheet.setAttribute('aria-label', 'Menu & Akun Latih Karir');
      document.body.appendChild(hubSheet);
    }
    hubSheet.innerHTML = buildHubSheetHtml();
    const closeBtn = hubSheet.querySelector('[data-close-hub]');
    if (closeBtn) closeBtn.addEventListener('click', () => closeActiveOverlay());

    const logoutBtn = hubSheet.querySelector('#kiHubLogoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        if (window.KarirAuth && typeof window.KarirAuth.clearAuth === 'function') {
          window.KarirAuth.clearAuth();
        }
        closeActiveOverlay();
        if (/(?:cv|wawancara|tracker|poin|profil|admin)\.html$/i.test(path)) {
          window.location.href = 'index.html';
        } else {
          updateDockBadges();
        }
      });
    }

    openOverlay(() => {
      hubSheet.classList.remove('is-open');
    });
    requestAnimationFrame(() => hubSheet.classList.add('is-open'));
  }

  // Upgrade header hamburger button to open Editorial Hub Sheet cleanly
  const mobileToggle = document.getElementById('mobileMenuToggle');
  if (mobileToggle) {
    mobileToggle.addEventListener(
      'click',
      (e) => {
        if (window.innerWidth <= 1120) {
          e.preventDefault();
          e.stopImmediatePropagation();
          const legacyDrawer = document.getElementById('mobileMenuDrawer');
          if (legacyDrawer) legacyDrawer.hidden = true;
          openHubSheet();
        }
      },
      true
    );
  }

  /* ------------------------------------------------------------------------
     3. FLOATING SCULPTURAL BOTTOM APP DOCK (5 Tabs on Mobile <= 768px)
     ------------------------------------------------------------------------ */
  let dockEl = null;

  function updateDockBadges() {
    if (!dockEl) return;
    const trackerBadge = dockEl.querySelector('#kiDockTrackerBadge');
    const poinBadge = dockEl.querySelector('#kiDockPoinBadge');
    const trackedCount = getTrackedCount();
    if (trackerBadge) {
      trackerBadge.textContent = trackedCount > 99 ? '99+' : String(trackedCount);
      trackerBadge.hidden = trackedCount <= 0;
    }
    const user = getAuthUser();
    if (poinBadge) {
      if (user && typeof user.points === 'number') {
        poinBadge.textContent = String(user.points);
        poinBadge.hidden = false;
      } else {
        poinBadge.hidden = true;
      }
    }
  }

  function initBottomDock() {
    if (isLogin || !document.getElementById('landingNav')) return;
    document.body.classList.add('ki-has-mb-dock');

    const isSecondary = ['poin.html', 'profil.html', 'panduan.html', 'harga.html', 'status.html', 'masukan.html', 'admin.html'].includes(path);
    const activeCls = (cond) => (cond ? ' is-active' : '');

    dockEl = document.createElement('nav');
    dockEl.className = 'ki-mb-dock';
    dockEl.setAttribute('aria-label', 'Navigasi Aplikasi Mobile');
    dockEl.innerHTML =
      '<a href="index.html" class="ki-mb-dock__item' + activeCls(isIndex) + '">' +
        '<span class="ki-mb-dock__ico">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
            '<circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2.1"/>' +
            '<path d="M20 20l-3.8-3.8" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>' +
          '</svg>' +
        '</span>' +
        '<span>Loker</span>' +
      '</a>' +
      '<a href="cv.html" class="ki-mb-dock__item' + activeCls(isCv) + '">' +
        '<span class="ki-mb-dock__ico">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
            '<path d="M12 3l1.8 4.8L19 9.6l-5.2 1.8L12 16.5l-1.8-5.1L5 9.6l5.2-1.8L12 3z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
          '</svg>' +
          '<span class="ki-mb-dock__badge ki-mb-dock__badge--ai">AI</span>' +
        '</span>' +
        '<span>Cek CV</span>' +
      '</a>' +
      '<a href="wawancara.html" class="ki-mb-dock__item' + activeCls(isWawancara) + '">' +
        '<span class="ki-mb-dock__ico">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
            '<rect x="2" y="6" width="14" height="12" rx="2.4" stroke="currentColor" stroke-width="2"/>' +
            '<path d="M16 10l6-3.5v11L16 14" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
          '</svg>' +
          '<span class="ki-mb-dock__badge ki-mb-dock__badge--ai">AI</span>' +
        '</span>' +
        '<span>Wawancara</span>' +
      '</a>' +
      '<a href="tracker.html" class="ki-mb-dock__item' + activeCls(isTracker) + '">' +
        '<span class="ki-mb-dock__ico">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
            '<rect x="3" y="4" width="5" height="16" rx="1.4" stroke="currentColor" stroke-width="2"/>' +
            '<rect x="10" y="4" width="5" height="11" rx="1.4" stroke="currentColor" stroke-width="2"/>' +
            '<rect x="17" y="4" width="4" height="14" rx="1.4" stroke="currentColor" stroke-width="2"/>' +
          '</svg>' +
          '<span class="ki-mb-dock__badge tnum" id="kiDockTrackerBadge" hidden>0</span>' +
        '</span>' +
        '<span>Tracker</span>' +
      '</a>' +
      '<button type="button" class="ki-mb-dock__item' + activeCls(isSecondary) + '" id="kiDockMenuBtn">' +
        '<span class="ki-mb-dock__ico">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
            '<rect x="3" y="3" width="7" height="7" rx="2" stroke="currentColor" stroke-width="2"/>' +
            '<rect x="14" y="3" width="7" height="7" rx="2" stroke="currentColor" stroke-width="2"/>' +
            '<rect x="3" y="14" width="7" height="7" rx="2" stroke="currentColor" stroke-width="2"/>' +
            '<rect x="14" y="14" width="7" height="7" rx="2" stroke="currentColor" stroke-width="2"/>' +
          '</svg>' +
        '</span>' +
        '<span>Menu</span>' +
      '</button>';

    document.body.appendChild(dockEl);
    dockEl.querySelector('#kiDockMenuBtn').addEventListener('click', openHubSheet);
    updateDockBadges();
    window.addEventListener('storage', updateDockBadges);
  }

  /* ------------------------------------------------------------------------
     4. MENU 1 — LOKER (index.html): FILTER SHEET & STICKY QUICK BAR
     ------------------------------------------------------------------------ */
  function initIndexMobileUX() {
    const explorer = document.querySelector('.ki-explorer');
    const rail = document.querySelector('.ki-explorer__rail');
    const catRail = document.getElementById('dlCatRail');
    if (!explorer || !rail) return;

    // 4A. Wrap existing rail children into scrollable body + sticky sheet header/footer (0 duplicated inputs!)
    const sheetHead = document.createElement('div');
    sheetHead.className = 'ki-rail-sheet-head';
    sheetHead.innerHTML =
      '<strong>Filter &amp; Bidang Loker</strong>' +
      '<button type="button" class="ki-sheet__close" id="kiCloseFilterSheet" aria-label="Tutup Filter">' +
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>' +
      '</button>';

    const sheetScroll = document.createElement('div');
    sheetScroll.className = 'ki-rail-sheet-scroll';
    while (rail.firstChild) {
      sheetScroll.appendChild(rail.firstChild);
    }

    const sheetFoot = document.createElement('div');
    sheetFoot.className = 'ki-rail-sheet-foot';
    sheetFoot.innerHTML =
      '<button type="button" class="ki-rail-sheet-reset" id="kiSheetResetBtn">Reset</button>' +
      '<button type="button" class="ki-rail-sheet-apply" id="kiSheetApplyBtn">Terapkan Filter</button>';

    rail.appendChild(sheetHead);
    rail.appendChild(sheetScroll);
    rail.appendChild(sheetFoot);

    // 4B. Build sticky mobile/tablet filter trigger bar right above .ki-explorer
    const filterBar = document.createElement('div');
    filterBar.className = 'ki-mb-filterbar';
    filterBar.innerHTML =
      '<button type="button" class="ki-mb-filter-trigger" id="kiOpenFilterBtn">' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
          '<path d="M4 6h16M7 12h10M10 18h4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>' +
        '</svg>' +
        '<span>Filter</span>' +
        '<span class="ki-mb-filter-badge tnum" id="kiFilterActiveCount" hidden>0</span>' +
      '</button>' +
      '<button type="button" class="ki-mb-search-jump" id="kiMbSearchJump" aria-label="Cari lowongan" title="Cari lowongan">' +
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
          '<circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2.2"/>' +
          '<path d="M20 20l-3.8-3.8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>' +
        '</svg>' +
      '</button>' +
      '<div class="ki-mb-cat-strip" id="kiMbCatStrip" role="tablist" aria-label="Filter Bidang Cepat"></div>';
    explorer.parentNode.insertBefore(filterBar, explorer);

    // Populate synced quick category pills from #dlCatRail
    const catStrip = filterBar.querySelector('#kiMbCatStrip');
    if (catRail && catStrip) {
      const origPills = Array.from(catRail.querySelectorAll('.ki-cat-pill'));
      origPills.forEach((pill) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'ki-mb-cat-chip' + (pill.classList.contains('is-active') ? ' is-active' : '');
        chip.dataset.cat = pill.dataset.cat || 'all';
        chip.textContent = (pill.textContent || '').trim();
        chip.addEventListener('click', () => {
          pill.click();
          syncCatStrip();
        });
        catStrip.appendChild(chip);
      });

      function syncCatStrip() {
        origPills.forEach((pill) => {
          const match = catStrip.querySelector('[data-cat="' + (pill.dataset.cat || 'all') + '"]');
          if (match) match.classList.toggle('is-active', pill.classList.contains('is-active'));
        });
      }

      const catObs = new MutationObserver(syncCatStrip);
      catObs.observe(catRail, { subtree: true, attributes: true, attributeFilter: ['class'] });
    }

    // Count active filters & sync Apply CTA text
    const filterSelectIds = ['dlCityFilter', 'dlModeFilter', 'dlLevelFilter', 'dlTypeFilter', 'dlPortalFilter'];
    const salaryBtn = document.getElementById('dlSalaryToggle');
    const savedBtn = document.getElementById('dlSavedBtn');
    const badgeEl = filterBar.querySelector('#kiFilterActiveCount');
    const applyBtn = sheetFoot.querySelector('#kiSheetApplyBtn');
    const summaryEl = document.getElementById('dlResultSummary');

    function updateFilterBadge() {
      let count = 0;
      filterSelectIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.value && el.value !== 'all') count++;
      });
      if (salaryBtn && salaryBtn.getAttribute('aria-pressed') === 'true') count++;
      if (savedBtn && savedBtn.getAttribute('aria-pressed') === 'true') count++;
      if (badgeEl) {
        badgeEl.textContent = String(count);
        badgeEl.hidden = count === 0;
      }
      if (applyBtn && summaryEl) {
        const txt = (summaryEl.textContent || '').trim();
        const m = txt.match(/(\d+)/);
        applyBtn.textContent = m ? 'Lihat ' + m[1] + ' Lowongan' : 'Terapkan Filter';
      }
    }

    filterSelectIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('change', () => setTimeout(updateFilterBadge, 20));
    });
    if (salaryBtn) salaryBtn.addEventListener('click', () => setTimeout(updateFilterBadge, 20));
    if (savedBtn) savedBtn.addEventListener('click', () => setTimeout(updateFilterBadge, 20));
    if (summaryEl) {
      new MutationObserver(updateFilterBadge).observe(summaryEl, { childList: true, characterData: true, subtree: true });
    }
    updateFilterBadge();

    const railAnchor = document.createComment('ki-rail-anchor');
    let railRestoreTimer = null;

    function openFilterSheet() {
      if (railRestoreTimer) {
        clearTimeout(railRestoreTimer);
        railRestoreTimer = null;
      }
      if (rail.parentNode !== document.body) {
        rail.parentNode.insertBefore(railAnchor, rail);
        document.body.appendChild(rail);
      }
      openOverlay(() => {
        rail.classList.remove('is-drawer-open');
        railRestoreTimer = setTimeout(() => {
          if (railAnchor.parentNode && !rail.classList.contains('is-drawer-open')) {
            railAnchor.parentNode.insertBefore(rail, railAnchor);
            railAnchor.remove();
          }
        }, 300);
      });
      requestAnimationFrame(() => requestAnimationFrame(() => rail.classList.add('is-drawer-open')));
    }

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1120 && railAnchor.parentNode) {
        closeActiveOverlay();
        rail.classList.remove('is-drawer-open');
        railAnchor.parentNode.insertBefore(rail, railAnchor);
        railAnchor.remove();
      }
    });
    filterBar.querySelector('#kiOpenFilterBtn').addEventListener('click', openFilterSheet);
    const mbSearchBtn = filterBar.querySelector('#kiMbSearchJump');
    if (mbSearchBtn) {
      mbSearchBtn.addEventListener('click', () => {
        const kw = document.getElementById('dlKeywordInput');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (kw) setTimeout(() => kw.focus({ preventScroll: true }), 360);
      });
    }
    sheetHead.querySelector('#kiCloseFilterSheet').addEventListener('click', closeActiveOverlay);
    applyBtn.addEventListener('click', closeActiveOverlay);
    sheetFoot.querySelector('#kiSheetResetBtn').addEventListener('click', () => {
      const origReset = document.getElementById('dlResetBtn');
      if (origReset) origReset.click();
      setTimeout(updateFilterBadge, 30);
    });
  }

  /* ------------------------------------------------------------------------
     5. MENU 2 — DETAIL LOWONGAN (loker-detail.html): TABS + STICKY APPLY DOCK
     ------------------------------------------------------------------------ */
  function initDetailMobileUX() {
    const hero = document.querySelector('.ki-kd-hero');
    const grid = document.querySelector('.ki-kd-grid, .ki-detail-grid');
    const anchor = hero || grid;
    if (!anchor) return;

    document.body.dataset.detailTab = 'detail';

    // Add compact Share icon in breadcrumb bar (since duplicate hero buttons hide on mobile)
    const crumb = document.querySelector('.ki-detail-crumb');
    const origShare = document.getElementById('kdShareBtn');
    if (crumb && origShare && !crumb.querySelector('.ki-mb-detail-share')) {
      const shareIco = document.createElement('button');
      shareIco.type = 'button';
      shareIco.className = 'ki-mb-detail-share';
      shareIco.setAttribute('aria-label', 'Bagikan Lowongan');
      shareIco.innerHTML =
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
          '<circle cx="18" cy="5" r="3" stroke="currentColor" stroke-width="2"/>' +
          '<circle cx="6" cy="12" r="3" stroke="currentColor" stroke-width="2"/>' +
          '<circle cx="18" cy="19" r="3" stroke="currentColor" stroke-width="2"/>' +
          '<path d="M8.6 13.5l6.8 3.9M15.4 6.6l-6.8 3.9" stroke="currentColor" stroke-width="2"/>' +
        '</svg>';
      shareIco.addEventListener('click', () => origShare.click());
      crumb.appendChild(shareIco);
    }

    // 5A. Segmented Tab Bar: Detail | AI Copilot | Serupa (placed right below breadcrumb for instant switching!)
    const seg = document.createElement('div');
    seg.className = 'ki-mb-seg';
    seg.setAttribute('role', 'tablist');
    seg.setAttribute('aria-label', 'Navigasi Detail Lowongan');
    seg.innerHTML =
      '<button type="button" class="ki-mb-seg__btn is-active" data-dtab="detail" role="tab" aria-selected="true">Detail</button>' +
      '<button type="button" class="ki-mb-seg__btn" data-dtab="ai" role="tab" aria-selected="false"><span class="ki-mb-seg__dot" aria-hidden="true"></span><span>AI Copilot</span></button>' +
      '<button type="button" class="ki-mb-seg__btn" data-dtab="related" role="tab" aria-selected="false">Serupa</button>';

    anchor.parentNode.insertBefore(seg, anchor);

    function setDetailTab(tabName, shouldScroll) {
      document.body.dataset.detailTab = tabName;
      seg.querySelectorAll('.ki-mb-seg__btn').forEach((btn) => {
        const active = btn.dataset.dtab === tabName;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      if (shouldScroll) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }

    seg.addEventListener('click', (e) => {
      const btn = e.target.closest('.ki-mb-seg__btn');
      if (btn) setDetailTab(btn.dataset.dtab, true);
    });

    // 5B. Sticky Bottom Conversion Dock (Bookmark + AI Jump + Lamar Resmi)
    const applyDock = document.createElement('div');
    applyDock.className = 'ki-mb-applydock';
    applyDock.innerHTML =
      '<button type="button" class="ki-mb-applydock__ico" id="kiDockSaveBtn" aria-label="Simpan ke Tracker" title="Simpan ke Tracker">' +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
          '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/>' +
        '</svg>' +
      '</button>' +
      '<button type="button" class="ki-mb-applydock__ai" id="kiDockAiBtn">' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
          '<path d="M12 3l1.8 4.8L19 9.6l-5.2 1.8L12 16.5l-1.8-5.1L5 9.6l5.2-1.8L12 3z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
        '</svg>' +
        '<span>AI Copilot</span>' +
      '</button>' +
      '<a href="#" target="_blank" rel="noopener noreferrer" class="ki-mb-applydock__cta" id="kiDockApplyCta">' +
        '<span id="kiDockApplyTxt">Lamar Resmi</span>' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
          '<path d="M7 17L17 7M9 7h8v8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</svg>' +
      '</a>';

    document.body.appendChild(applyDock);

    const origApply = document.getElementById('kdApplyBtn');
    const origApplyTxt = document.getElementById('kdApplyText');
    const origTracker = document.getElementById('kdTrackerBtn');
    const dockSave = applyDock.querySelector('#kiDockSaveBtn');
    const dockAi = applyDock.querySelector('#kiDockAiBtn');
    const dockCta = applyDock.querySelector('#kiDockApplyCta');
    const dockCtaTxt = applyDock.querySelector('#kiDockApplyTxt');

    function syncDetailDock() {
      if (origApply) {
        dockCta.href = origApply.getAttribute('href') || '#';
      }
      if (origApplyTxt) {
        dockCtaTxt.textContent = (origApplyTxt.textContent || 'Lamar Resmi').trim();
      }
      if (origTracker) {
        const saved = origTracker.classList.contains('is-saved') || /tersimpan/i.test(origTracker.textContent || '');
        dockSave.classList.toggle('is-saved', saved);
        dockSave.setAttribute('aria-pressed', String(saved));
      }
    }

    syncDetailDock();
    if (origApply) {
      new MutationObserver(syncDetailDock).observe(origApply, { attributes: true, childList: true, subtree: true });
    }
    if (origTracker) {
      new MutationObserver(syncDetailDock).observe(origTracker, { attributes: true, childList: true, subtree: true });
    }

    dockSave.addEventListener('click', () => {
      if (origTracker) origTracker.click();
      setTimeout(syncDetailDock, 40);
    });

    dockAi.addEventListener('click', () => {
      const next = document.body.dataset.detailTab === 'ai' ? 'detail' : 'ai';
      setDetailTab(next, true);
    });
  }

  /* ------------------------------------------------------------------------
     6. MENU 3 — LOGIN (login.html): COMPACT EDITORIAL CRIMSON HEADER STRIP
     ------------------------------------------------------------------------ */
  function initLoginMobileUX() {
    const shell = document.querySelector('.auth-modal-shell');
    if (!shell) return;
    const banner = document.createElement('div');
    banner.className = 'ki-mb-auth-banner';
    banner.innerHTML =
      '<div class="ki-mb-auth-banner__left">' +
        '<strong>Latih Karir &middot; 9 Portal Resmi</strong>' +
        '<span>AI CV Review, Wawancara &amp; Tracker Gratis</span>' +
      '</div>' +
      '<span class="ki-mb-auth-banner__pill tnum">+30 Poin</span>';
    shell.insertBefore(banner, shell.firstChild);
  }

  /* ------------------------------------------------------------------------
     7. MENU 4 — CEK CV AI (cv.html): RESULT JUMPS + ATS BUILDER PREVIEW FAB
     ------------------------------------------------------------------------ */
  function initCvMobileUX() {
    // 7A. Quick result jump bar when CV review results are visible
    const scoreWrap = document.getElementById('cvScoreWrap');
    const resultDetails = document.getElementById('cvResultDetails');
    if (scoreWrap && resultDetails) {
      const jumps = document.createElement('div');
      jumps.className = 'ki-mb-cv-jumps';
      jumps.hidden = resultDetails.hidden;
      jumps.innerHTML =
        '<button type="button" class="ki-mb-cv-jump" data-jump="#cvScoreWrap">Ringkasan Skor</button>' +
        '<button type="button" class="ki-mb-cv-jump" data-jump="#cvResultDetails">Profil Terekstrak</button>' +
        '<button type="button" class="ki-mb-cv-jump" data-jump="#cvBeforeText">Saran Kalimat AI</button>' +
        '<button type="button" class="ki-mb-cv-jump" data-jump="#cvMatchedJobsGrid">Loker Cocok</button>';

      scoreWrap.parentNode.insertBefore(jumps, scoreWrap);

      jumps.addEventListener('click', (e) => {
        const btn = e.target.closest('.ki-mb-cv-jump');
        if (!btn) return;
        const target = document.querySelector(btn.dataset.jump);
        if (target) {
          const y = target.getBoundingClientRect().top + window.scrollY - 108;
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        }
      });

      new MutationObserver(() => {
        jumps.hidden = resultDetails.hidden;
      }).observe(resultDetails, { attributes: true, attributeFilter: ['hidden'] });
    }

    // 7B. Compact Mobile Stepper Labels + Auto-hide Stepper in Builder Mode
    const cvRailSteps = Array.from(document.querySelectorAll('.ki-cv-rail__label'));
    const shortStepLabels = ['Upload PDF', 'Profil AI', 'Skor & Loker'];
    const origStepLabels = cvRailSteps.map((el) => el.textContent);
    function syncCvStepLabels() {
      const mob = window.innerWidth <= 767;
      cvRailSteps.forEach((el, i) => {
        if (shortStepLabels[i]) el.textContent = mob ? shortStepLabels[i] : origStepLabels[i];
      });
    }
    if (cvRailSteps.length) {
      syncCvStepLabels();
      window.addEventListener('resize', syncCvStepLabels);
    }

    // 7C. ATS Builder Live Preview Sheet + Floating Obsidian FAB (Supports Canva Artboard & Legacy Preview)
    const builderPanel = document.getElementById('cvPanelBuilder');
    const previewCol = document.getElementById('cvA4Artboard') || document.querySelector('.ki-cv-builder-preview-col');
    if (builderPanel) {
      const syncBuilderMode = () => {
        document.body.classList.toggle('ki-cv-builder-mode', !builderPanel.hidden);
      };
      syncBuilderMode();
      new MutationObserver(syncBuilderMode).observe(builderPanel, { attributes: true, attributeFilter: ['hidden'] });
    }

    if (builderPanel && previewCol) {
      const head = document.createElement('div');
      head.className = 'ki-cv-sheet-head';
      head.innerHTML =
        '<strong>Live Preview CV A4</strong>' +
        '<button type="button" class="ki-cv-sheet-close" id="kiCloseCvPreview">Tutup Preview</button>';
      previewCol.insertBefore(head, previewCol.firstChild);

      const fab = document.createElement('button');
      fab.type = 'button';
      fab.className = 'ki-mb-cv-preview-fab';
      fab.id = 'kiOpenCvPreviewFab';
      fab.hidden = builderPanel.hidden;
      fab.innerHTML =
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
          '<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" stroke="currentColor" stroke-width="2"/>' +
          '<circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/>' +
        '</svg>' +
        '<span>Preview CV A4</span>';
      document.body.appendChild(fab);

      const previewAnchor = document.createComment('ki-cv-preview-anchor');
      let previewRestoreTimer = null;

      fab.addEventListener('click', () => {
        if (previewRestoreTimer) {
          clearTimeout(previewRestoreTimer);
          previewRestoreTimer = null;
        }
        if (previewCol.parentNode !== document.body) {
          previewCol.parentNode.insertBefore(previewAnchor, previewCol);
          document.body.appendChild(previewCol);
        }
        openOverlay(() => {
          previewCol.classList.remove('is-preview-open');
          previewRestoreTimer = setTimeout(() => {
            if (previewAnchor.parentNode && !previewCol.classList.contains('is-preview-open')) {
              previewAnchor.parentNode.insertBefore(previewCol, previewAnchor);
              previewAnchor.remove();
            }
          }, 300);
        });
        requestAnimationFrame(() => requestAnimationFrame(() => previewCol.classList.add('is-preview-open')));
      });

      window.addEventListener('resize', () => {
        if (window.innerWidth > 960 && previewAnchor.parentNode) {
          closeActiveOverlay();
          previewCol.classList.remove('is-preview-open');
          previewAnchor.parentNode.insertBefore(previewCol, previewAnchor);
          previewAnchor.remove();
        }
      });
      head.querySelector('#kiCloseCvPreview').addEventListener('click', closeActiveOverlay);

      new MutationObserver(() => {
        fab.hidden = builderPanel.hidden;
      }).observe(builderPanel, { attributes: true, attributeFilter: ['hidden'] });
    }
  }

  /* ------------------------------------------------------------------------
     7D. WAWANCARA AI STUDIO (wawancara.html): IMMERSIVE LIVE CALL + COLLAPSIBLE LOBBY
     ------------------------------------------------------------------------ */
  function initWawancaraMobileUX() {
    const lobby = document.getElementById('ivLobby');
    const room = document.getElementById('ivRoom');
    const summary = document.getElementById('ivSummary');

    // Stage 1: Collapsible Teaser & Benefits on mobile so Lobby stays focused
    if (lobby) {
      const teaser = lobby.querySelector('.ki-iv-teaser');
      if (teaser) {
        lobby.classList.add('is-mb-collapsed');
        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'ki-mb-iv-more-btn';
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.innerHTML =
          '<span>Lihat Contoh Pertanyaan &amp; Keunggulan</span>' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        toggleBtn.addEventListener('click', () => {
          const collapsed = lobby.classList.toggle('is-mb-collapsed');
          toggleBtn.setAttribute('aria-expanded', String(!collapsed));
        });
        teaser.parentNode.insertBefore(toggleBtn, teaser);
      }
    }

    // Stage 2: Hide Bottom Nav Dock during active live video call + scroll to top
    if (room) {
      const syncLiveState = () => {
        const live = !room.hidden;
        document.body.classList.toggle('ki-iv-live-active', live);
        if (live && window.innerWidth <= 767) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      };
      syncLiveState();
      new MutationObserver(syncLiveState).observe(room, { attributes: true, attributeFilter: ['hidden'] });
    }

    // Stage 3: Auto scroll-to-top when Debrief Scorecard appears
    if (summary) {
      new MutationObserver(() => {
        if (!summary.hidden && window.innerWidth <= 767) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }).observe(summary, { attributes: true, attributeFilter: ['hidden'] });
    }
  }

  /* ------------------------------------------------------------------------
     7E. PROFIL SHORT MOBILE TAB LABELS
     ------------------------------------------------------------------------ */
  function initProfilMobileUX() {
    const btns = Array.from(document.querySelectorAll('.ki-prof-nav-btn'));
    if (!btns.length) return;
    const shortMap = {
      account: 'Akun',
      prefs: 'Preferensi',
      security: 'Keamanan',
      privacy: 'Privasi CV'
    };
    const origMap = new Map();
    btns.forEach((b) => {
      const strong = b.querySelector('strong');
      if (strong) origMap.set(b, strong.textContent);
    });
    function syncLabels() {
      const mob = window.innerWidth <= 767;
      btns.forEach((b) => {
        const strong = b.querySelector('strong');
        if (!strong) return;
        const key = b.dataset.profTab;
        strong.textContent = mob && shortMap[key] ? shortMap[key] : origMap.get(b);
      });
    }
    syncLabels();
    window.addEventListener('resize', syncLabels);
  }

  /* ------------------------------------------------------------------------
     7F. REUSABLE SMART SCROLL-RAIL ENGINE (‹ › ARROWS + EDGE FADE + AUTO-CENTER)
     ------------------------------------------------------------------------ */
  function initScrollRails() {
    const railConfigs = [
      { sel: '.ki-quick-chips', theme: 'dark crimson' },
      { sel: '.ki-mb-cat-strip', theme: 'light', flex: true },
      { sel: '.ki-cat-rail', theme: 'light' },
      { sel: '.ki-dir-tabs', theme: 'light' },
      { sel: '.ki-cv-res-tabs', theme: 'dark' },
      { sel: '.ki-ats-steps', theme: 'dark' },
      { sel: '.ki-tr-stage-tabs', theme: 'canvas', sticky: true },
      { sel: '.ki-checkin-grid', theme: 'dark' },
      { sel: '.ki-wallet-tabs', theme: 'canvas' },
      { sel: '.ki-prof-nav', theme: 'canvas', sticky: true, extra: 'ki-srail--prof' },
      { sel: '.ki-adm-nav', theme: 'light' }
    ];

    railConfigs.forEach((cfg) => {
      document.querySelectorAll(cfg.sel).forEach((el) => {
        if (el.dataset.srailReady) return;
        el.dataset.srailReady = '1';

        const wrap = document.createElement('div');
        wrap.className = 'ki-srail';
        if (cfg.theme && cfg.theme.includes('dark')) wrap.classList.add('ki-srail--dark');
        if (cfg.theme && cfg.theme.includes('crimson')) wrap.classList.add('ki-srail--crimson');
        if (cfg.theme && cfg.theme.includes('canvas')) wrap.classList.add('ki-srail--canvas');
        if (cfg.flex) wrap.classList.add('ki-srail--flex');
        if (cfg.sticky) wrap.classList.add('ki-srail--sticky');
        if (cfg.extra) wrap.classList.add(cfg.extra);

        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'ki-srail__btn ki-srail__btn--prev';
        prevBtn.setAttribute('aria-label', 'Geser tab ke kiri');
        prevBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'ki-srail__btn ki-srail__btn--next';
        nextBtn.setAttribute('aria-label', 'Geser tab ke kanan');
        nextBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

        el.parentNode.insertBefore(wrap, el);
        wrap.appendChild(prevBtn);
        wrap.appendChild(el);
        wrap.appendChild(nextBtn);

        function updateArrows() {
          if (window.innerWidth > 1120) {
            wrap.classList.remove('has-left', 'has-right');
            return;
          }
          const maxScroll = el.scrollWidth - el.clientWidth;
          if (maxScroll <= 10) {
            wrap.classList.remove('has-left', 'has-right');
            return;
          }
          wrap.classList.toggle('has-left', el.scrollLeft > 8);
          wrap.classList.toggle('has-right', el.scrollLeft < maxScroll - 8);
        }

        prevBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          el.scrollBy({ left: -Math.max(140, el.clientWidth * 0.65), behavior: 'smooth' });
        });

        nextBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          el.scrollBy({ left: Math.max(140, el.clientWidth * 0.65), behavior: 'smooth' });
        });

        el.addEventListener('scroll', updateArrows, { passive: true });
        el.addEventListener('click', (e) => {
          const item = e.target.closest('button, a');
          if (item && window.innerWidth <= 1120 && el.scrollWidth > el.clientWidth + 10) {
            setTimeout(() => {
              try {
                item.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
              } catch (err) {}
              setTimeout(updateArrows, 280);
            }, 30);
          }
        });

        if (typeof ResizeObserver !== 'undefined') {
          new ResizeObserver(updateArrows).observe(el);
        }
        new MutationObserver(() => setTimeout(updateArrows, 40)).observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden'] });
        window.addEventListener('resize', updateArrows);
        setTimeout(updateArrows, 80);
        setTimeout(updateArrows, 400);
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. MENU 5 — TRACKER (tracker.html): TACTILE STAGE BOTTOM SHEET
     ------------------------------------------------------------------------ */
  function initTrackerMobileUX() {
    const board = document.getElementById('trKanbanBoard');
    if (!board) return;

    const STAGES = ['Disimpan', 'Dilamar', 'Wawancara', 'Penawaran', 'Ditolak'];
    let stageSheet = null;

    function openStageSheet(selectEl, jobTitle) {
      if (!stageSheet) {
        stageSheet = document.createElement('section');
        stageSheet.className = 'ki-sheet';
        stageSheet.setAttribute('role', 'dialog');
        stageSheet.setAttribute('aria-modal', 'true');
        stageSheet.setAttribute('aria-label', 'Pindah Tahap Lamaran');
        document.body.appendChild(stageSheet);
      }

      const currentVal = selectEl.value;
      const itemsHtml = STAGES.map((st) => {
        const sel = st === currentVal;
        return (
          '<button type="button" class="ki-stage-opt' + (sel ? ' is-selected' : '') + '" data-stage="' + escHtml(st) + '">' +
            '<span class="ki-stage-opt__left">' +
              '<span class="ki-stage-opt__dot" aria-hidden="true"></span>' +
              '<span>' + escHtml(st) + '</span>' +
            '</span>' +
            (sel
              ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
              : '') +
          '</button>'
        );
      }).join('');

      stageSheet.innerHTML =
        '<div class="ki-sheet__handle" aria-hidden="true"></div>' +
        '<div class="ki-sheet__head">' +
          '<div class="ki-sheet__title-wrap">' +
            '<span class="ki-sheet__eyebrow">PINDAH TAHAP LAMARAN</span>' +
            '<h2 class="ki-sheet__title">' + escHtml(jobTitle || 'Pilih Status') + '</h2>' +
          '</div>' +
          '<button type="button" class="ki-sheet__close" data-close-stage aria-label="Tutup">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="ki-sheet__body"><div class="ki-stage-list">' + itemsHtml + '</div></div>';

      stageSheet.querySelector('[data-close-stage]').addEventListener('click', closeActiveOverlay);
      stageSheet.querySelectorAll('.ki-stage-opt').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextStage = btn.dataset.stage;
          if (nextStage && selectEl.value !== nextStage) {
            selectEl.value = nextStage;
            selectEl.dispatchEvent(new Event('change', { bubbles: true }));
          }
          closeActiveOverlay();
          setTimeout(updateDockBadges, 80);
        });
      });

      openOverlay(() => stageSheet.classList.remove('is-open'));
      requestAnimationFrame(() => stageSheet.classList.add('is-open'));
    }

    function enhanceTrackerCards() {
      board.querySelectorAll('.ki-kcard').forEach((card) => {
        if (card.querySelector('.ki-mb-kcard-act')) return;
        const sel = card.querySelector('.ki-kcard__stage');
        if (!sel) return;
        const titleEl = card.querySelector('.ki-kcard__title, h3, a');
        const titleTxt = titleEl ? titleEl.textContent.trim() : 'Lamaran';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ki-mb-kcard-act';
        btn.innerHTML =
          '<span>' + escHtml(sel.value) + '</span>' +
          '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

        btn.addEventListener('click', () => openStageSheet(sel, titleTxt));
        sel.parentNode.insertBefore(btn, sel.nextSibling);
      });
    }

    enhanceTrackerCards();
    new MutationObserver(enhanceTrackerCards).observe(board, { childList: true, subtree: true });
  }

  /* ------------------------------------------------------------------------
     9. COLLAPSIBLE MOBILE FOOTER ACCORDIONS (<= 768px)
     ------------------------------------------------------------------------ */
  function initFooterAccordions() {
    const cols = document.querySelectorAll('.ki-footer__col');
    if (!cols.length) return;

    cols.forEach((col, idx) => {
      const heading = col.querySelector('h5, h4, h3, .ki-footer__col-title');
      if (!heading) return;

      let list = col.querySelector('ul, .ki-footer__links');
      if (!list) {
        const links = Array.from(col.children).filter((el) => el !== heading);
        if (!links.length) return;
        list = document.createElement('div');
        list.className = 'ki-footer__col-links';
        links.forEach((a) => list.appendChild(a));
        col.appendChild(list);
      } else {
        list.classList.add('ki-footer__col-links');
      }

      col.classList.add('is-acc-enabled');
      if (idx === 0) col.classList.add('is-acc-open');

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ki-footer__col-head';
      btn.setAttribute('aria-expanded', idx === 0 ? 'true' : 'false');
      btn.innerHTML =
        '<span>' + escHtml(heading.textContent.trim()) + '</span>' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

      const origDisplay = heading.style.display;

      function applyMode() {
        const isMob = window.innerWidth <= 767;
        if (isMob) {
          heading.style.display = 'none';
          if (!col.contains(btn)) col.insertBefore(btn, list);
        } else {
          heading.style.display = origDisplay;
          if (col.contains(btn)) btn.remove();
        }
      }

      btn.addEventListener('click', () => {
        const open = col.classList.toggle('is-acc-open');
        btn.setAttribute('aria-expanded', String(open));
      });

      applyMode();
      window.addEventListener('resize', applyMode);
    });
  }

  /* ------------------------------------------------------------------------
     10. BOOTSTRAP ALL ENHANCEMENTS
     ------------------------------------------------------------------------ */
  function boot() {
    initBottomDock();
    if (isIndex) initIndexMobileUX();
    if (isDetail) initDetailMobileUX();
    if (isLogin) initLoginMobileUX();
    if (isCv) initCvMobileUX();
    if (isWawancara) initWawancaraMobileUX();
    if (isTracker) initTrackerMobileUX();
    if (path === 'profil.html' || document.body.classList.contains('ki-profil-page')) initProfilMobileUX();
    initFooterAccordions();
    initScrollRails();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
