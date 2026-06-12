/* ============================================================
   GARAGE MARTIN AUTO — MAIN JS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- HEADER SCROLL ---------- */
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 30);
    }, { passive: true });
  }

  /* ---------- MOBILE MENU ---------- */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', mobileNav.classList.contains('open'));
    });
    // close on link click
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
      });
    });
    // close on outside click
    document.addEventListener('click', e => {
      if (!header.contains(e.target) && !mobileNav.contains(e.target)) {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
      }
    });
  }

  /* ---------- ACTIVE NAV LINK ---------- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ---------- ANIMATED COUNTERS ---------- */
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const start = performance.now();
    const animate = (ts) => {
      const elapsed = ts - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(eased * target);
      el.textContent = value.toLocaleString('fr-FR') + suffix;
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }

  const counters = document.querySelectorAll('[data-target]');
  if (counters.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
          entry.target.dataset.animated = '1';
          animateCounter(entry.target);
        }
      });
    }, { threshold: 0.3 });
    counters.forEach(c => observer.observe(c));
  }

  /* ---------- FAQ ACCORDION ---------- */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      // close all
      document.querySelectorAll('.faq-item.open').forEach(o => o.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
      btn.setAttribute('aria-expanded', !isOpen);
    });
  });

  /* ---------- TESTIMONIALS CAROUSEL (auto-rotate) ---------- */
  const carousel = document.querySelector('.carousel');
  if (carousel) {
    const items = carousel.querySelectorAll('.carousel-item');
    const dots = carousel.querySelectorAll('.carousel-dot');
    let current = 0;
    let timer;

    function goTo(i) {
      items[current].classList.remove('active');
      dots[current]?.classList.remove('active');
      current = (i + items.length) % items.length;
      items[current].classList.add('active');
      dots[current]?.classList.add('active');
    }

    function start() { timer = setInterval(() => goTo(current + 1), 5000); }
    function stop()  { clearInterval(timer); }

    if (items.length) {
      items[0].classList.add('active');
      dots[0]?.classList.add('active');
      start();

      carousel.querySelector('.carousel-prev')?.addEventListener('click', () => { stop(); goTo(current - 1); start(); });
      carousel.querySelector('.carousel-next')?.addEventListener('click', () => { stop(); goTo(current + 1); start(); });
      dots.forEach((d, i) => d.addEventListener('click', () => { stop(); goTo(i); start(); }));
    }
  }

  /* ---------- COOKIE BANNER ---------- */
  const cookieBanner = document.getElementById('cookie-banner');
  if (cookieBanner && !localStorage.getItem('cookie-consent')) {
    cookieBanner.style.display = 'block';
    cookieBanner.querySelector('#btn-accept-all')?.addEventListener('click', () => {
      localStorage.setItem('cookie-consent', 'all');
      cookieBanner.style.display = 'none';
    });
    cookieBanner.querySelector('#btn-accept-necessary')?.addEventListener('click', () => {
      localStorage.setItem('cookie-consent', 'necessary');
      cookieBanner.style.display = 'none';
    });
    cookieBanner.querySelector('#btn-refuse')?.addEventListener('click', () => {
      localStorage.setItem('cookie-consent', 'refused');
      cookieBanner.style.display = 'none';
    });
  }

  /* ---------- FORM VALIDATION & SUBMISSION ---------- */
  document.querySelectorAll('form[data-validate]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('[required]').forEach(field => {
        const isCheck = field.type === 'checkbox';
        const empty = isCheck ? !field.checked : !field.value.trim();
        field.classList.toggle('is-invalid', empty);
        if (empty) valid = false;
        else field.classList.remove('is-invalid');
      });
      if (!valid) return;
      // Simulate success
      const successMsg = form.querySelector('.form-success');
      if (successMsg) {
        form.style.display = 'none';
        successMsg.style.display = 'block';
      } else {
        showToast('Votre message a bien été envoyé ! Nous vous répondons sous 24h.', 'success');
      }
    });
  });

  /* ---------- TOAST ---------- */
  function showToast(msg, type = 'success') {
    const toast = document.createElement('div');
    toast.className = 'toast toast--' + type;
    toast.textContent = msg;
    toast.style.cssText = `
      position:fixed;bottom:32px;left:50%;transform:translateX(-50%) translateY(20px);
      background:${type==='success'?'#10b981':'#ef4444'};color:#fff;
      padding:14px 24px;border-radius:8px;font-family:'Montserrat',sans-serif;
      font-weight:700;font-size:.9rem;z-index:9999;
      box-shadow:0 8px 24px rgba(0,0,0,.2);opacity:0;
      transition:.3s ease;max-width:90vw;text-align:center;
    `;
    document.body.appendChild(toast);
    requestAnimationFrame(() => { toast.style.opacity = '1'; toast.style.transform = 'translateX(-50%) translateY(0)'; });
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  /* ---------- OIL CHANGE SIMULATOR ---------- */
  const simForm = document.getElementById('simulator-form');
  if (simForm) {
    simForm.addEventListener('submit', e => {
      e.preventDefault();
      const brand   = document.getElementById('sim-brand').value;
      const engine  = document.getElementById('sim-engine').value;
      const oilType = document.getElementById('sim-oil').value;
      const result  = document.getElementById('sim-result');
      const priceEl = document.getElementById('sim-price');
      const oilEl   = document.getElementById('sim-oil-reco');
      const noteEl  = document.getElementById('sim-note');

      if (!brand || !engine || !oilType) { showToast('Veuillez remplir tous les champs.', 'error'); return; }

      const prices = { synthetique: { diesel: '89–109', essence: '79–99', hybride: '89–109', electrique: '0' }, semi: { diesel: '69–89', essence: '59–79', hybride: '69–89' }, minerale: { diesel: '49–65', essence: '44–60', hybride: '49–65' } };
      const oilRecos = { synthetique: '5W-30 ou 5W-40 Full Synthetic', semi: '10W-40 Semi-Synthétique', minerale: '15W-40 Minérale' };
      const notes = { synthetique: 'Recommandée par les constructeurs récents. Intervalle vidange : 15 000–25 000 km.', semi: 'Bon rapport qualité/prix. Intervalle vidange : 10 000–15 000 km.', minerale: 'Pour les véhicules anciens. Intervalle vidange : 7 000–10 000 km.' };

      if (engine === 'electrique') {
        priceEl.innerHTML = 'N/A';
        oilEl.textContent = 'Non applicable';
        noteEl.textContent = 'Les véhicules 100% électriques n\'ont pas besoin de vidange moteur. Consultez-nous pour l\'entretien des systèmes de refroidissement et freins.';
        result.classList.add('visible');
        return;
      }

      const priceRange = prices[oilType]?.[engine] || '59–99';
      priceEl.innerHTML = priceRange + ' € <span>TTC (indicatif)</span>';
      oilEl.textContent = oilRecos[oilType] || '';
      noteEl.textContent = notes[oilType] || '';
      result.classList.add('visible');
      result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  /* ---------- SCROLL REVEAL ---------- */
  if ('IntersectionObserver' in window) {
    const style = document.createElement('style');
    style.textContent = `.reveal{opacity:0;transform:translateY(30px);transition:.6s cubic-bezier(.22,1,.36,1)}.reveal.visible{opacity:1;transform:none}`;
    document.head.appendChild(style);

    document.querySelectorAll('.service-card, .review-card, .blog-card, .team-card, .stat-item, .process-step, .engagement-item, .certif-badge').forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = (i % 4) * 0.08 + 's';
    });

    const revealObs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); } });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));
  }

  /* ---------- SMOOTH SCROLL FOR ANCHORS ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

});
