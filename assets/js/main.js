// =================================================================
// VIABLE PLANET — interactions
// =================================================================

(function () {
  'use strict';

  // ---- Year stamp -----------------------------------------------------------
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Reveal on scroll -----------------------------------------------------
  const reveals = document.querySelectorAll(
    '.section-header, .practice-cell, .case, .about-grid, .recently-card, .divider-motif'
  );
  reveals.forEach(el => el.classList.add('reveal'));

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  );

  reveals.forEach(el => io.observe(el));

  // ---- Hero parallax (desktop only, respects reduced motion) ----------------
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktop   = window.matchMedia('(min-width: 980px)').matches;

  if (!reduceMotion && isDesktop) {
    const heroImg = document.querySelector('.hero-image img');
    const heroSun = document.querySelector('.hero-image .sun');

    if (heroImg || heroSun) {
      let raf = null;
      let targetX = 0, targetY = 0;
      let currentX = 0, currentY = 0;

      window.addEventListener('mousemove', (e) => {
        // Subtle pull toward cursor — the wormhole feels like it's tracking you
        targetX = (e.clientX / window.innerWidth - 0.5) * 16;
        targetY = (e.clientY / window.innerHeight - 0.5) * 10;
        if (!raf) raf = requestAnimationFrame(tick);
      });

      function tick() {
        currentX += (targetX - currentX) * 0.05;
        currentY += (targetY - currentY) * 0.05;

        if (heroImg) {
          // Layer this on top of the CSS breath animation by using a nested
          // transform via a CSS variable — simpler: just compose here.
          // Apply translate, leave the breath animation alone via animation-play-state.
          heroImg.style.setProperty('--mx', currentX + 'px');
          heroImg.style.setProperty('--my', currentY + 'px');
        }
        if (heroSun) {
          heroSun.style.transform = `translate3d(${currentX * -0.6}px, ${currentY * -0.6}px, 0)`;
        }

        if (Math.abs(targetX - currentX) > 0.02 || Math.abs(targetY - currentY) > 0.02) {
          raf = requestAnimationFrame(tick);
        } else {
          raf = null;
        }
      }
    }
  }

  // ---- Smooth scroll for anchor links (with offset for fixed nav) -----------
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || href.length < 2) return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

})();
