/* ============================================================
   [Company Name] Marketing Site — Interactions
   ============================================================ */

(function () {
  'use strict';

  // ---------- NAV: scroll state ----------
  const nav = document.getElementById('nav');
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- NAV: mobile hamburger ----------
  const hamburger  = document.getElementById('hamburger');
  const mobileNav  = document.getElementById('mobileNav');
  const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-cta');

  hamburger.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // ---------- SCROLL ANIMATIONS ----------
  const animateTargets = document.querySelectorAll([
    '.offering-card',
    '.vertical-card',
    '.team-card',
    '.differentiator',
    '.step',
    '.section-header',
    '.hero__badge',
    '.hero__headline',
    '.hero__sub',
    '.hero__actions',
    '.hero__social-proof',
    '.hero__visual',
    '.demo-cta__left',
    '.demo-form',
  ].join(', '));

  animateTargets.forEach(el => el.classList.add('fade-in'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger sibling cards
          const siblings = Array.from(
            entry.target.parentElement?.children || []
          ).filter(c => c.classList.contains(entry.target.classList[0]));
          const idx = siblings.indexOf(entry.target);
          const delay = Math.min(idx * 80, 400);

          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -48px 0px' }
  );

  animateTargets.forEach(el => observer.observe(el));

  // ---------- DEMO FORM ----------
  const form    = document.getElementById('demoForm');
  const success = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Basic validation
      const required = ['firstName', 'phone', 'industry'];
      let valid = true;

      required.forEach(id => {
        const field = document.getElementById(id);
        if (!field) return;
        if (!field.value.trim()) {
          field.style.borderColor = '#E53E3E';
          field.addEventListener('input', () => {
            field.style.borderColor = '';
          }, { once: true });
          valid = false;
        }
      });

      if (!valid) return;

      // Simulate submission — replace with real endpoint
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'Sending...';
      btn.disabled = true;

      setTimeout(() => {
        form.hidden = true;
        success.hidden = false;
        success.classList.add('fade-in', 'visible');
      }, 900);
    });
  }

  // ---------- SMOOTH ANCHOR SCROLL ----------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();

      const offset = parseInt(getComputedStyle(document.documentElement)
        .getPropertyValue('--nav-height')) || 68;

      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - offset - 16,
        behavior: 'smooth',
      });
    });
  });

})();
