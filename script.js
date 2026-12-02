/* ==========================================================================
   Royal Gulf Hospitality - Interactive UI, Custom Cursor & Google Ads Tracking
   ========================================================================== */

(function () {
  'use strict';

  const PHONE_NUMBER = '90000000';

  // ------------------------------------------------------------------------
  // 1. Google Ads & Google Tag Manager Call Conversion Tracking
  // ------------------------------------------------------------------------
  window.dataLayer = window.dataLayer || [];

  window.trackPhoneCall = function (sourceLocation, event) {
    // Push structured event to GTM dataLayer
    window.dataLayer.push({
      event: 'phone_call_click',
      call_number: PHONE_NUMBER,
      call_location: sourceLocation || 'general_cta'
    });

    // Fire Google Ads / GA4 gtag conversion if loaded
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', {
        send_to: 'AW-XXXXXXXXXX/YYYYYYYYYYY',
        value: 1.0,
        currency: 'USD'
      });

      window.gtag('event', 'phone_call_click', {
        event_category: 'engagement',
        event_label: sourceLocation || 'general_cta'
      });
    }

    // Call standard gtag_report_conversion if defined
    if (typeof window.gtag_report_conversion === 'function') {
      window.gtag_report_conversion('tel:' + PHONE_NUMBER, event);
    }
  };

  // Attach automatic tracking to all tel: links with data-call-source
  document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const source = link.getAttribute('data-call-source') || 'direct_tel_link';
      window.trackPhoneCall(source, e);
    });
  });

  // ------------------------------------------------------------------------
  // 2. Luxury Custom Cursor (Pointer-Fine Desktop Devices)
  // ------------------------------------------------------------------------
  const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (supportsFinePointer && !prefersReducedMotion) {
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    const label = document.getElementById('cursor-label');

    if (dot && ring && label) {
      document.body.classList.add('custom-cursor-active');

      let mouseX = -100;
      let mouseY = -100;
      let ringX = -100;
      let ringY = -100;
      let rafId = null;

      function animateCursor() {
        ringX += (mouseX - ringX) * 0.18;
        ringY += (mouseY - ringY) * 0.18;

        dot.style.left = mouseX + 'px';
        dot.style.top = mouseY + 'px';
        ring.style.left = ringX + 'px';
        ring.style.top = ringY + 'px';
        label.style.left = ringX + 'px';
        label.style.top = ringY + 'px';

        rafId = requestAnimationFrame(animateCursor);
      }

      document.addEventListener('mousemove', function (e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!document.body.classList.contains('cursor-visible')) {
          ringX = mouseX;
          ringY = mouseY;
          document.body.classList.add('cursor-visible');
        }
        if (!rafId) {
          rafId = requestAnimationFrame(animateCursor);
        }
      });

      document.addEventListener('mouseleave', function () {
        document.body.classList.remove('cursor-visible', 'cursor-hover', 'cursor-cta', 'cursor-has-label');
      });

      document.addEventListener('mousedown', function () {
        document.body.classList.add('cursor-pressed');
      });

      document.addEventListener('mouseup', function () {
        document.body.classList.remove('cursor-pressed');
      });

      // Interactive hover states
      const interactiveSelector = 'a, button, [role="button"], .gallery-item, .choice-chip, .faq-question';
      document.addEventListener('mouseover', function (e) {
        const target = e.target.closest(interactiveSelector);
        if (!target) return;

        document.body.classList.add('cursor-hover');

        const customTag = target.getAttribute('data-cursor-label');
        if (target.matches('a[href^="tel:"]') || target.classList.contains('btn-call')) {
          document.body.classList.add('cursor-cta', 'cursor-has-label');
          label.textContent = customTag || 'اتصل الآن';
        } else if (customTag) {
          document.body.classList.add('cursor-has-label');
          label.textContent = customTag;
        }
      });

      document.addEventListener('mouseout', function (e) {
        const target = e.target.closest(interactiveSelector);
        if (!target) return;
        document.body.classList.remove('cursor-hover', 'cursor-cta', 'cursor-has-label');
      });
    }
  }

  // ------------------------------------------------------------------------
  // 3. Sticky Header & Mobile Navigation Menu
  // ------------------------------------------------------------------------
  const header = document.getElementById('site-header');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mainNav = document.getElementById('main-nav');

  window.addEventListener('scroll', function () {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 30);
    }
  }, { passive: true });

  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', function () {
      const isOpen = mainNav.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach(function (navLink) {
      navLink.addEventListener('click', function () {
        mainNav.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ------------------------------------------------------------------------
  // 4. Hero Showcase Video Controls
  // ------------------------------------------------------------------------
  const heroVideo = document.getElementById('hero-video');
  const togglePlayBtn = document.getElementById('toggle-video-play');
  const toggleMuteBtn = document.getElementById('toggle-video-mute');

  if (heroVideo && togglePlayBtn && toggleMuteBtn) {
    togglePlayBtn.addEventListener('click', function () {
      if (heroVideo.paused) {
        heroVideo.play();
        togglePlayBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
        togglePlayBtn.setAttribute('aria-label', 'إيقاف الفيديو');
      } else {
        heroVideo.pause();
        togglePlayBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>';
        togglePlayBtn.setAttribute('aria-label', 'تشغيل الفيديو');
      }
    });

    toggleMuteBtn.addEventListener('click', function () {
      heroVideo.muted = !heroVideo.muted;
      toggleMuteBtn.innerHTML = heroVideo.muted
        ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>'
        : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
      toggleMuteBtn.setAttribute('aria-label', heroVideo.muted ? 'تشغيل الصوت' : 'كتم الصوت');
    });
  }

  // ------------------------------------------------------------------------
  // 5. Interactive Event Hospitality Configurator ("صمّم ضيافة مناسبتك")
  // ------------------------------------------------------------------------
  const eventTypeChips = document.querySelectorAll('[data-event-type]');
  const serviceToggleChips = document.querySelectorAll('[data-service-toggle]');
  const summaryEventEl = document.getElementById('summary-event-label');
  const summaryListEl = document.getElementById('summary-services-list');
  const copySummaryBtn = document.getElementById('copy-summary-btn');

  let selectedEvent = 'حفل زفاف واستقبال';
  const selectedServices = new Set(['خدمة ضيافة رجالي', 'خدمة فاليه باركينج']);

  function renderBuilderSummary() {
    if (!summaryEventEl || !summaryListEl) return;

    summaryEventEl.textContent = 'المناسبة المختارة: ' + selectedEvent;
    summaryListEl.innerHTML = '';

    if (selectedServices.size === 0) {
      const emptyLi = document.createElement('li');
      emptyLi.textContent = 'اختر خدمة واحدة على الأقل أو اتصل بنا للمساعدة في التنسيق';
      summaryListEl.appendChild(emptyLi);
      return;
    }

    selectedServices.forEach(function (srv) {
      const li = document.createElement('li');
      li.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>' + srv + '</span>';
      summaryListEl.appendChild(li);
    });
  }

  eventTypeChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      eventTypeChips.forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');
      selectedEvent = chip.getAttribute('data-event-type');
      renderBuilderSummary();
    });
  });

  serviceToggleChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      const serviceName = chip.getAttribute('data-service-toggle');
      if (selectedServices.has(serviceName)) {
        selectedServices.delete(serviceName);
        chip.classList.remove('active');
      } else {
        selectedServices.add(serviceName);
        chip.classList.add('active');
      }
      renderBuilderSummary();
    });
  });

  if (copySummaryBtn) {
    copySummaryBtn.addEventListener('click', function () {
      const listText = Array.from(selectedServices).join(' + ') || 'استشارة ضيافة شاملة';
      const summaryText = 'طلب تنسيق ضيافة (' + selectedEvent + '): ' + listText + ' - هاتف: ' + PHONE_NUMBER;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(summaryText).then(function () {
          const orig = copySummaryBtn.textContent;
          copySummaryBtn.textContent = 'تم نسخ تفاصيل طلبك بنجاح ✓';
          setTimeout(function () {
            copySummaryBtn.textContent = orig;
          }, 2200);
        });
      }
    });
  }

  renderBuilderSummary();

  // ------------------------------------------------------------------------
  // 6. Filterable Gallery & Luxury Lightbox
  // ------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      galleryItems.forEach(function (item) {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          item.classList.remove('hidden-item');
        } else {
          item.classList.add('hidden-item');
        }
      });
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCat = document.getElementById('lightbox-category');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let activeLightboxIndex = 0;

  function getVisibleItems() {
    return galleryItems.filter(function (el) {
      return !el.classList.contains('hidden-item');
    });
  }

  function showLightboxAt(index) {
    const visible = getVisibleItems();
    if (!visible.length || !lightbox) return;
    activeLightboxIndex = (index + visible.length) % visible.length;
    const item = visible[activeLightboxIndex];
    const img = item.querySelector('img');
    const title = item.querySelector('h4');
    const cat = item.querySelector('span');

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxTitle.textContent = title ? title.textContent : '';
    lightboxCat.textContent = cat ? cat.textContent : '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  galleryItems.forEach(function (item) {
    item.addEventListener('click', function () {
      const visible = getVisibleItems();
      const idx = visible.indexOf(item);
      showLightboxAt(idx >= 0 ? idx : 0);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', function () { showLightboxAt(activeLightboxIndex - 1); });
  if (lightboxNext) lightboxNext.addEventListener('click', function () { showLightboxAt(activeLightboxIndex + 1); });

  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showLightboxAt(activeLightboxIndex - 1);
    if (e.key === 'ArrowLeft') showLightboxAt(activeLightboxIndex + 1);
  });

  // ------------------------------------------------------------------------
  // 7. FAQ Accordion
  // ------------------------------------------------------------------------
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', function () {
      const isOpen = item.classList.contains('open');

      faqItems.forEach(function (other) {
        other.classList.remove('open');
        const otherAns = other.querySelector('.faq-answer');
        const otherBtn = other.querySelector('.faq-question');
        if (otherAns) otherAns.style.maxHeight = null;
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ------------------------------------------------------------------------
  // 8. Scroll Reveal Animation
  // ------------------------------------------------------------------------
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }
})();
