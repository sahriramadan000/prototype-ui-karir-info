(function () {
  const AUTH_KEY = 'karirinfo_auth_v1';

  function computeInitials(name, email) {
    const src = (name || email || 'KI').trim();
    const parts = src.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return src.replace(/[^A-Za-z0-9]/g, '').slice(0, 2).toUpperCase() || 'KI';
  }

  function getAuth() {
    try {
      const raw = localStorage.getItem(AUTH_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.email) return null;
      return {
        name: parsed.name || parsed.email.split('@')[0],
        email: parsed.email,
        initials: parsed.initials || computeInitials(parsed.name, parsed.email),
        points: typeof parsed.points === 'number' ? parsed.points : 30
      };
    } catch (e) {
      return null;
    }
  }

  function setAuth(user) {
    const cleanName = (user.name || '').trim() || (user.email ? user.email.split('@')[0] : 'Pengguna');
    const cleanEmail = (user.email || '').trim() || 'pengguna@latihkarir.id';
    const next = {
      name: cleanName,
      email: cleanEmail,
      initials: computeInitials(cleanName, cleanEmail),
      points: typeof user.points === 'number' ? user.points : 30
    };
    try {
      localStorage.setItem(AUTH_KEY, JSON.stringify(next));
    } catch (e) {}
    updateHeaderAuth();
    return next;
  }

  function clearAuth() {
    try {
      localStorage.removeItem(AUTH_KEY);
    } catch (e) {}
    updateHeaderAuth();
  }

  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function updateHeaderAuth() {
    const user = getAuth();
    // Hide Tracker link in main nav when guest to prevent confusion with Tersimpan
    document.querySelectorAll('.dl-links a[href="tracker.html"]').forEach(link => {
      link.hidden = !user;
    });

    const navRight = document.querySelector('.dl-nav__right');
    if (navRight) {
      const savedBtn = navRight.querySelector('.dl-nav-saved');
      const sepRight = navRight.querySelector('.dl-nav__sep--right');
      const ctaBtn = navRight.querySelector('.dl-nav-cta');
      const existingAuth = navRight.querySelector('.dl-nav-auth');
      if (existingAuth) existingAuth.remove();

      if (user) {
        if (savedBtn) savedBtn.style.display = 'none';
        if (sepRight) sepRight.style.display = 'none';
        if (ctaBtn) ctaBtn.style.display = 'none';

        const authWrap = document.createElement('div');
        authWrap.className = 'dl-nav-auth';
        authWrap.innerHTML =
          '<a href="poin.html" class="dl-nav-points" title="Buka Dompet Poin &amp; Check-In Harian">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
              '<path d="M12 2l2.2 5.4L20 9.6l-5.8 2.2L12 17.5l-2.2-5.7L4 9.6l5.8-2.2L12 2z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
            '</svg>' +
            '<span class="tnum" id="dlNavPointsVal">' + escHtml(user.points) + ' Poin</span>' +
          '</a>' +
          '<div class="dl-user-menu" id="dlUserMenu">' +
            '<button type="button" class="dl-nav-profile" id="dlUserMenuBtn" aria-expanded="false" aria-haspopup="menu" title="Menu Akun (' + escHtml(user.email) + ')">' +
              '<span class="dl-nav-avatar">' + escHtml(user.initials) + '</span>' +
              '<span class="dl-nav-uname">' + escHtml(user.name) + '</span>' +
              '<svg class="dl-nav-chevron" width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
                '<path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
              '</svg>' +
            '</button>' +
            '<div class="dl-user-dropdown" id="dlUserDropdown" role="menu" hidden>' +
              '<div class="dl-user-dropdown__head">' +
                '<strong>' + escHtml(user.name) + '</strong>' +
                '<small>' + escHtml(user.email) + '</small>' +
              '</div>' +
              '<a href="profil.html" class="dl-user-dropdown__item" role="menuitem">Profil &amp; Preferensi</a>' +
              '<a href="tracker.html" class="dl-user-dropdown__item" role="menuitem">Pelacak Lamaran (Tracker)</a>' +
              '<a href="wawancara.html" class="dl-user-dropdown__item" role="menuitem">Latihan Wawancara AI</a>' +
              '<a href="poin.html" class="dl-user-dropdown__item" role="menuitem">Dompet Poin &amp; Check-In</a>' +
              '<a href="admin.html" class="dl-user-dropdown__item" role="menuitem">Admin Control Center</a>' +
              '<hr class="dl-user-dropdown__sep" />' +
              '<button type="button" class="dl-user-dropdown__logout" id="dlLogoutBtn" role="menuitem">' +
                '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
                  '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>' +
                '</svg>' +
                '<span>Keluar dari Akun</span>' +
              '</button>' +
            '</div>' +
          '</div>';

        const mobileToggleBtn = navRight.querySelector('.dl-mobile-toggle');
        if (mobileToggleBtn) {
          navRight.insertBefore(authWrap, mobileToggleBtn);
        } else {
          navRight.appendChild(authWrap);
        }

        const menuBtn = authWrap.querySelector('#dlUserMenuBtn');
        const menuDrop = authWrap.querySelector('#dlUserDropdown');
        if (menuBtn && menuDrop) {
          menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const willOpen = menuDrop.hidden;
            menuDrop.hidden = !willOpen;
            menuBtn.setAttribute('aria-expanded', String(willOpen));
          });
        }

        const logoutBtn = authWrap.querySelector('#dlLogoutBtn');
        if (logoutBtn) {
          logoutBtn.addEventListener('click', () => {
            clearAuth();
            if (/(?:cv|tracker|poin|profil|admin)\.html(?:[?#]|$)/i.test(window.location.pathname) || document.body.classList.contains('ki-cv-page') || document.body.classList.contains('ki-tracker-page') || document.body.classList.contains('ki-poin-page') || document.body.classList.contains('ki-profil-page') || document.body.classList.contains('ki-admin-page')) {
              window.location.href = 'index.html';
            }
          });
        }
      } else {
        if (savedBtn) savedBtn.style.display = '';
        if (sepRight) sepRight.style.display = '';
        if (ctaBtn) ctaBtn.style.display = '';
      }
    }

    const mobileCtaRow = document.querySelector('#mobileMenuDrawer .mobile-cta-row');
    if (mobileCtaRow) {
      if (user) {
        mobileCtaRow.innerHTML =
          '<div class="ki-mobile-user">' +
            '<span><a href="profil.html" style="font-weight:800;text-decoration:underline;text-underline-offset:2px;">' + escHtml(user.name) + '</a> &middot; <a href="poin.html" class="tnum" style="color:#C50000;font-weight:800;">' + escHtml(user.points) + ' Poin</a> &middot; <a href="admin.html" style="font-weight:800;color:#141414;">Admin</a></span>' +
            '<button type="button" class="ki-mobile-logout" id="dlMobileLogoutBtn">Keluar</button>' +
          '</div>';
        const mLogout = mobileCtaRow.querySelector('#dlMobileLogoutBtn');
        if (mLogout) {
          mLogout.addEventListener('click', () => {
            clearAuth();
            if (/(?:cv|tracker|poin|profil|admin)\.html(?:[?#]|$)/i.test(window.location.pathname) || document.body.classList.contains('ki-cv-page') || document.body.classList.contains('ki-tracker-page') || document.body.classList.contains('ki-poin-page') || document.body.classList.contains('ki-profil-page') || document.body.classList.contains('ki-admin-page')) {
              window.location.href = 'index.html';
            }
          });
        }
      } else {
        mobileCtaRow.innerHTML =
          '<a href="login.html" class="btn btn-lime" style="flex:1;justify-content:center;">Mulai Sekarang dengan Google</a>';
      }
    }
  }

  window.KarirAuth = { getAuth, setAuth, clearAuth, updateHeaderAuth };

  // Header scroll shadow state
  const landingNav = document.getElementById('landingNav');
  if (landingNav) {
    const updateScrollState = () => {
      landingNav.classList.toggle('is-scrolled', window.scrollY > 18);
    };
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
  }

  // Mega-dropdown interactions (if present)
  const dropdowns = document.querySelectorAll('[data-dropdown]');
  function closeAllDropdowns(except) {
    dropdowns.forEach(dd => {
      if (dd !== except) {
        dd.classList.remove('is-open');
        const trigger = dd.querySelector('.nav-dock-trigger');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  dropdowns.forEach(dd => {
    const trigger = dd.querySelector('.nav-dock-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !dd.classList.contains('is-open');
      closeAllDropdowns(dd);
      dd.classList.toggle('is-open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });
  });

  document.querySelectorAll('[data-close-dropdown]').forEach(link => {
    link.addEventListener('click', () => closeAllDropdowns(null));
  });

  // Mobile drawer interactions
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileDrawer = document.getElementById('mobileMenuDrawer');

  function setMobileOpen(open) {
    if (!mobileDrawer || !mobileToggle) return;
    mobileDrawer.hidden = !open;
    mobileToggle.setAttribute('aria-expanded', String(open));
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = mobileDrawer.hidden;
      closeAllDropdowns(null);
      setMobileOpen(willOpen);
    });
  }

  document.querySelectorAll('[data-close-mobile]').forEach(link => {
    link.addEventListener('click', () => setMobileOpen(false));
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-dropdown]')) {
      closeAllDropdowns(null);
    }
    if (!e.target.closest('#dlUserMenu')) {
      const dd = document.getElementById('dlUserDropdown');
      const btn = document.getElementById('dlUserMenuBtn');
      if (dd) dd.hidden = true;
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }

    // Auth gate for Cek CV AI, Tracker, Poin, Profil, and Admin links when user is not signed in
    const cvLink = e.target.closest('a[href]');
    if (cvLink) {
      const href = cvLink.getAttribute('href') || '';
      if (!getAuth()) {
        if (/^cv\.html(?:[?#]|$)/i.test(href)) {
          e.preventDefault();
          window.location.href = 'login.html?next=cv.html';
        } else if (/^tracker\.html(?:[?#]|$)/i.test(href)) {
          e.preventDefault();
          window.location.href = 'login.html?next=tracker.html';
        } else if (/^poin\.html(?:[?#]|$)/i.test(href)) {
          e.preventDefault();
          window.location.href = 'login.html?next=poin.html';
        } else if (/^profil\.html(?:[?#]|$)/i.test(href)) {
          e.preventDefault();
          window.location.href = 'login.html?next=profil.html';
        } else if (/^admin\.html(?:[?#]|$)/i.test(href)) {
          e.preventDefault();
          window.location.href = 'login.html?next=admin.html';
        }
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDropdowns(null);
      setMobileOpen(false);
      const dd = document.getElementById('dlUserDropdown');
      const btn = document.getElementById('dlUserMenuBtn');
      if (dd) dd.hidden = true;
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1120) {
      setMobileOpen(false);
    }
  });

  // Footer Crimson Notch Back-to-Top button
  const footerTopBtn = document.getElementById('dlFooterTopBtn');
  if (footerTopBtn) {
    footerTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Keep header saved counter synced across sub-pages
  const headerSavedCount = document.getElementById('dlHeaderSavedCount');
  if (headerSavedCount && !document.getElementById('dlJobsTop')) {
    try {
      const saved = JSON.parse(localStorage.getItem('karirinfo_saved_ids_v1') || '[]');
      headerSavedCount.textContent = String(Array.isArray(saved) ? saved.length : 0);
    } catch (e) {}
  }

  updateHeaderAuth();
})();
