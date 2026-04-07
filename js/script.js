/* ===========================
   JACKLAW — JavaScript
   - Language switcher (EN/ES)
   - Sticky header
   - Mobile nav
   - Scroll animations
   - Form handler
   =========================== */

(function () {
  'use strict';

  // ===== LANGUAGE SWITCHER =====
  let currentLang = localStorage.getItem('jacklaw-lang') || 'en';

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('jacklaw-lang', lang);

    // Update all data-en / data-es elements
    document.querySelectorAll('[data-en]').forEach(el => {
      const text = el.getAttribute('data-' + lang);
      if (!text) return;

      // Preserve child elements (like SVGs, icons)
      if (el.children.length > 0 && el.tagName !== 'SELECT') {
        // Check if only text nodes need updating — safer to use innerHTML for banners
        if (el.classList.contains('alert-banner') || el.tagName === 'P') {
          el.innerHTML = text;
        } else {
          el.textContent = text;
        }
      } else if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = text;
      } else if (el.tagName === 'OPTION') {
        el.textContent = text;
      } else {
        el.innerHTML = text;
      }
    });

    // Update html lang attribute
    document.documentElement.lang = lang;

    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
  }

  // Init language
  applyLanguage(currentLang);

  // Bind language buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });


  // ===== STICKY HEADER =====
  const header = document.getElementById('header');
  function onScroll() {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });


  // ===== MOBILE NAV =====
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');

  hamburger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
  });

  // Close nav when a link is clicked
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Close nav on outside click
  document.addEventListener('click', (e) => {
    if (!header.contains(e.target)) {
      nav.classList.remove('open');
      hamburger.classList.remove('open');
    }
  });


  // ===== SMOOTH ACTIVE NAV LINKS =====
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (scrollY >= top && scrollY < bottom) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + section.id);
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });


  // ===== SCROLL ANIMATIONS =====
  const animateEls = document.querySelectorAll(
    '.practice-card, .why-card, .step, .highlight, .contact-item, .about-content p'
  );

  // Add animate class
  animateEls.forEach((el, i) => {
    el.classList.add('animate-fade');
    el.style.transitionDelay = (i % 4) * 0.1 + 's';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  animateEls.forEach(el => observer.observe(el));


  // ===== CONTACT FORM =====
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;

      btn.textContent = currentLang === 'es' ? 'Enviando...' : 'Sending...';
      btn.disabled = true;
      btn.style.opacity = '0.7';

      // Simulate submission (replace with real endpoint)
      setTimeout(() => {
        btn.textContent = currentLang === 'es'
          ? '✓ Enviado — Le contactaremos pronto!'
          : '✓ Submitted — We\'ll contact you soon!';
        btn.style.background = '#22c55e';
        btn.style.borderColor = '#22c55e';

        form.reset();

        setTimeout(() => {
          btn.textContent = originalText;
          btn.disabled = false;
          btn.style.opacity = '1';
          btn.style.background = '';
          btn.style.borderColor = '';
        }, 4000);
      }, 1200);
    });
  }


  // ===== COUNTER ANIMATION =====
  const stats = document.querySelectorAll('.stat-num');
  let statsDone = false;

  function animateCounters() {
    if (statsDone) return;
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;
    const rect = heroSection.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      statsDone = true;
      // Simple pulse animation on stats
      stats.forEach(el => {
        el.style.animation = 'none';
        el.style.transition = 'transform 0.3s ease';
        setTimeout(() => {
          el.style.transform = 'scale(1.1)';
          setTimeout(() => { el.style.transform = 'scale(1)'; }, 200);
        }, 600);
      });
    }
  }

  window.addEventListener('scroll', animateCounters, { passive: true });
  animateCounters();

})();
