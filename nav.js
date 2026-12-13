(function () {
  // Header scroll shadow state
  const landingNav = document.getElementById('landingNav');
  if (landingNav) {
    const updateScrollState = () => {
      landingNav.classList.toggle('is-scrolled', window.scrollY > 18);
    };
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
  }

  // Mega-dropdown interactions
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
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDropdowns(null);
      setMobileOpen(false);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1120) {
      setMobileOpen(false);
    }
  });

  // Footer weekly digest subscription form
  document.querySelectorAll('[data-footer-subscribe]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const msg = form.parentElement && form.parentElement.querySelector('.footer-sub-msg');
      if (!input || !input.value.trim()) return;
      if (msg) {
        msg.textContent = 'Terdaftar (' + input.value.trim() + ')! Info loker pilihan dikirim tiap Senin.';
        msg.hidden = false;
      }
      input.value = '';
    });
  });
})();
