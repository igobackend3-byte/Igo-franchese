/* =========================================================
   IGO FRANCHISE — shared interactions (loaded on every page)
   ========================================================= */

// ---- Config: placeholders, replace with real values ----
const WHATSAPP_NUMBER = '917397789803'; // IGO Agritech Farms / IGO Group primary contact number (confirm this is correct for WhatsApp before launch)

document.addEventListener('DOMContentLoaded', () => {

  // ---------- Footer year ----------
  document.querySelectorAll('.js-year').forEach(el => { el.textContent = new Date().getFullYear(); });

  // ---------- Mobile nav toggle ----------
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------- Mark active nav link based on current page ----------
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ---------- Resources nav dropdown ----------
  document.querySelectorAll('.nav-dropdown-toggle').forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      const parent = toggle.closest('.nav-dropdown');
      const wasOpen = parent.classList.contains('open');
      document.querySelectorAll('.nav-dropdown.open').forEach(d => d.classList.remove('open'));
      if (!wasOpen) parent.classList.add('open');
    });
  });
  document.addEventListener('click', (e) => {
    document.querySelectorAll('.nav-dropdown.open').forEach(d => {
      if (!d.contains(e.target)) d.classList.remove('open');
    });
  });

  // ---------- Animated stat counters ----------
  const statNumbers = document.querySelectorAll('.stat-number');
  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-target'), 10) || 0;
    const duration = 1500;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(progress * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window && statNumbers.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    statNumbers.forEach(el => observer.observe(el));
  } else {
    statNumbers.forEach(el => { el.textContent = el.getAttribute('data-target'); });
  }

  // ---------- FAQ Accordion ----------
  document.querySelectorAll('.accordion-item').forEach(item => {
    const header = item.querySelector('.accordion-header');
    if (!header) return;
    header.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  // ---------- Testimonial carousel ----------
  const track = document.getElementById('testimonial-track');
  const dotsWrap = document.getElementById('testimonial-dots');
  const prevBtn = document.getElementById('testi-prev');
  const nextBtn = document.getElementById('testi-next');

  if (track && dotsWrap) {
    const slides = track.querySelectorAll('.testimonial-slide');
    let current = 0;
    let autoplayTimer;

    slides.forEach((_, i) => {
      const dot = document.createElement('span');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });
    const dots = dotsWrap.querySelectorAll('span');

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach(d => d.classList.remove('active'));
      dots[current].classList.add('active');
    }
    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }
    function startAutoplay() { autoplayTimer = setInterval(next, 6000); }
    function stopAutoplay() { clearInterval(autoplayTimer); }

    if (nextBtn) nextBtn.addEventListener('click', () => { next(); stopAutoplay(); startAutoplay(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prev(); stopAutoplay(); startAutoplay(); });
    startAutoplay();
  }

  // ---------- Gallery lightbox + filter ----------
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  let currentImgIndex = 0;
  let visibleItems = Array.from(galleryItems);

  function openLightbox(index) {
    currentImgIndex = index;
    const img = visibleItems[index].querySelector('img');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
  }
  function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
  }
  function showRelative(offset) {
    currentImgIndex = (currentImgIndex + offset + visibleItems.length) % visibleItems.length;
    openLightbox(currentImgIndex);
  }
  galleryItems.forEach((item, i) => {
    item.addEventListener('click', () => {
      visibleItems = Array.from(galleryItems).filter(el => el.style.display !== 'none');
      openLightbox(visibleItems.indexOf(item));
    });
  });
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => showRelative(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => showRelative(1));
  if (lightbox) lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showRelative(-1);
    if (e.key === 'ArrowRight') showRelative(1);
  });

  // Gallery category filter buttons
  const filterButtons = document.querySelectorAll('.gallery-filter button');
  if (filterButtons.length) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        galleryItems.forEach(item => {
          const category = item.getAttribute('data-category');
          item.style.display = (filter === 'all' || category === filter) ? '' : 'none';
        });
      });
    });
  }

  // ---------- WhatsApp prefill helpers ----------
  function buildWhatsAppLink(details) {
    const lines = [
      "Hi IGO Franchise, I'd like to know more about becoming a franchise partner.",
      details.name ? `Name: ${details.name}` : null,
      details.phone ? `Phone: ${details.phone}` : null,
      details.email ? `Email: ${details.email}` : null,
      details.city ? `City: ${details.city}` : null,
      details.vertical ? `Business Vertical: ${details.vertical}` : null,
      details.budget ? `Investment Budget: ${details.budget}` : null,
      details.message ? `Message: ${details.message}` : null,
    ].filter(Boolean);
    const text = encodeURIComponent(lines.join('\n'));
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  }
  window.IGO_buildWhatsAppLink = buildWhatsAppLink;

  const genericLink = buildWhatsAppLink({});
  document.querySelectorAll('.js-whatsapp-generic').forEach(el => { el.href = genericLink; });

  // ---------- Generic lead / apply form handling ----------
  document.querySelectorAll('form[data-lead-form]').forEach(form => {
    const statusEl = form.querySelector('.form-status');
    const submitBtn = form.querySelector('button[type="submit"]');
    const whatsappBtn = form.querySelector('.js-whatsapp-form');

    function fieldValue(name) {
      const field = form.querySelector(`[name="${name}"]`);
      return field ? field.value.trim() : '';
    }
    function currentDetails() {
      return {
        name: fieldValue('name'),
        phone: fieldValue('phone'),
        email: fieldValue('email'),
        city: fieldValue('city'),
        vertical: fieldValue('vertical'),
        budget: fieldValue('budget'),
        message: fieldValue('message'),
      };
    }

    if (whatsappBtn) {
      whatsappBtn.href = buildWhatsAppLink(currentDetails());
      form.addEventListener('input', () => { whatsappBtn.href = buildWhatsAppLink(currentDetails()); });
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const action = form.getAttribute('action');
      const details = currentDetails();

      if (!action || action.includes('YOUR_FORM_ID')) {
        if (statusEl) {
          statusEl.textContent = 'Form endpoint not yet configured. Please chat on WhatsApp instead, or add your Formspree ID.';
          statusEl.className = 'form-status error';
        }
        if (whatsappBtn) whatsappBtn.href = buildWhatsAppLink(details);
        return;
      }

      if (submitBtn) { submitBtn.disabled = true; submitBtn.dataset.originalText = submitBtn.textContent; submitBtn.textContent = 'Sending...'; }

      try {
        const response = await fetch(action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (response.ok) {
          if (statusEl) { statusEl.textContent = "Thanks! We've received your details and will reach out within 24 hours."; statusEl.className = 'form-status success'; }
          form.reset();
        } else {
          throw new Error('Form submission failed');
        }
      } catch (err) {
        if (statusEl) { statusEl.textContent = 'Something went wrong sending the form. Please try WhatsApp instead.'; statusEl.className = 'form-status error'; }
      } finally {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = submitBtn.dataset.originalText || 'Submit'; }
        if (whatsappBtn) whatsappBtn.href = buildWhatsAppLink(details);
      }
    });
  });

  // ---------- Newsletter form (no backend — local confirmation only) ----------
  document.querySelectorAll('form[data-newsletter-form]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = form.querySelector('.newsletter-status');
      if (status) status.textContent = "Thanks for subscribing! (Connect this form to your email service to go live.)";
      form.reset();
    });
  });

  // ---------- Header shadow + shrink-on-scroll ----------
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.style.boxShadow = window.scrollY > 10 ? '0 4px 16px rgba(0,0,0,0.1)' : '0 2px 10px rgba(0,0,0,0.06)';
      header.classList.toggle('scrolled', window.scrollY > 60);
    });
  }

  // ---------- Scroll-reveal animations (professional polish pass) ----------
  const revealSelectors = '.feature-card, .vertical-card, .blog-card, .plan-card, .story-card, .resource-card, .news-card, .event-card, .timeline-step, .section-title, .ps-card, .state-chip, .badge-chip';
  const revealEls = document.querySelectorAll(revealSelectors);
  if ('IntersectionObserver' in window && revealEls.length) {
    revealEls.forEach(el => el.classList.add('reveal'));
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => revealObserver.observe(el));
  }

  // ---------- Back-to-top button (professional polish pass) ----------
  const backToTop = document.createElement('button');
  backToTop.className = 'back-to-top';
  backToTop.setAttribute('aria-label', 'Back to top');
  backToTop.innerHTML = '&uarr;';
  document.body.appendChild(backToTop);
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 500);
  });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // ---------- Sticky mobile apply bar (2026 conversion pass) ----------
  // The header Apply button is hidden on phones; this keeps a persistent,
  // DeHaat-style apply CTA within thumb reach on every page except the
  // application page itself.
  const isApplyPage = /apply-now\.html$/i.test(window.location.pathname);
  if (!isApplyPage) {
    const stickyBar = document.createElement('div');
    stickyBar.className = 'sticky-apply-bar';
    stickyBar.innerHTML =
      '<div class="sab-info"><strong>Start your IGO franchise</strong><span>Free application &middot; reply within 24 hrs</span></div>' +
      '<a href="apply-now.html" class="btn btn-primary">Apply Now</a>';
    document.body.appendChild(stickyBar);
    document.body.classList.add('has-sticky-apply');
    window.addEventListener('scroll', () => {
      stickyBar.classList.toggle('visible', window.scrollY > 420);
    });
  }

});
