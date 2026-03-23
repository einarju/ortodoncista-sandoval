/* ============================================================
   ORTODONCISTA DRA. YENIRÉÉ SANDOVAL — script.js
   ============================================================ */

(function () {
  'use strict';

  /* ── NAVBAR SCROLL STATE ── */
  const navbar = document.getElementById('navbar');

  function updateNavbar() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();

  /* ── MOBILE MENU ── */
  const burger        = document.getElementById('burger');
  const mobileNav     = document.getElementById('mobileNav');
  const navOverlay    = document.getElementById('navOverlay');
  const mobileNavClose = document.getElementById('mobileNavClose');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link, .mobile-nav-cta');

  function openMenu() {
    burger.classList.add('active');
    burger.setAttribute('aria-expanded', 'true');
    mobileNav.classList.add('open');
    mobileNav.setAttribute('aria-hidden', 'false');
    navOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    burger.classList.remove('active');
    burger.setAttribute('aria-expanded', 'false');
    mobileNav.classList.remove('open');
    mobileNav.setAttribute('aria-hidden', 'true');
    navOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  burger.addEventListener('click', function () {
    if (mobileNav.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  mobileNavClose.addEventListener('click', closeMenu);
  navOverlay.addEventListener('click', closeMenu);

  mobileNavLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
      closeMenu();
    }
  });

  /* ── FADE-IN SCROLL ANIMATIONS ── */
  const fadeEls = document.querySelectorAll(
    '.tratamiento-card, .step, .razon-card, .review-item, ' +
    '.doctora-grid, .section-header, .info-block, .contacto-map'
  );

  fadeEls.forEach(function (el) {
    el.classList.add('fade-in');
  });

  // Stagger cards in grids
  document.querySelectorAll('.tratamiento-card').forEach(function (el, i) {
    el.style.transitionDelay = (i * 0.08) + 's';
  });
  document.querySelectorAll('.razon-card').forEach(function (el, i) {
    el.style.transitionDelay = (i * 0.1) + 's';
  });
  document.querySelectorAll('.review-item').forEach(function (el, i) {
    el.style.transitionDelay = (i * 0.1) + 's';
  });
  document.querySelectorAll('.step').forEach(function (el, i) {
    el.style.transitionDelay = (i * 0.12) + 's';
  });
  document.querySelectorAll('.info-block').forEach(function (el, i) {
    el.style.transitionDelay = (i * 0.08) + 's';
  });

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  fadeEls.forEach(function (el) {
    observer.observe(el);
  });

  /* ── SMOOTH SCROLL FOR ANCHOR LINKS ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = navbar.offsetHeight + 16;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ── ACTIVE NAV LINK ON SCROLL ── */
  const sections = document.querySelectorAll('section[id]');
  const desktopNavLinks = document.querySelectorAll('.desktop-nav a[href^="#"]');

  function setActiveLink() {
    let currentId = '';
    const scrollPos = window.scrollY + navbar.offsetHeight + 80;

    sections.forEach(function (section) {
      if (section.offsetTop <= scrollPos) {
        currentId = '#' + section.id;
      }
    });

    desktopNavLinks.forEach(function (link) {
      link.style.color = (link.getAttribute('href') === currentId)
        ? 'rgba(255,255,255,1)'
        : 'rgba(255,255,255,0.82)';
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });

})();
