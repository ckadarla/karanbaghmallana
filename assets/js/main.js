/* ============================================================================
   Sri Karanbagh Mallanna Swamy Devasthanam — Shared Interactivity
   ============================================================================ */

(function () {
  'use strict';

  /* ---------- 1. Sticky Navigation & Spacer ---------- */
  const navbar = document.querySelector('.navbar-wrap');
  const navSpacer = document.querySelector('.nav-spacer');
  const backToTop = document.querySelector('.back-to-top');

  function handleScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    if (navbar) {
      const stickyThreshold = 155;
      if (scrollY > stickyThreshold) {
        if (!navbar.classList.contains('is-sticky')) {
          if (navSpacer) {
            navSpacer.style.height = navbar.offsetHeight + 'px';
            navSpacer.classList.add('active');
          }
          navbar.classList.add('is-sticky');
        }
      } else {
        navbar.classList.remove('is-sticky');
        if (navSpacer) navSpacer.classList.remove('active');
      }
    }

    if (backToTop) {
      backToTop.classList.toggle('visible', scrollY > 180);
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 2. Mobile Menu & Dropdown Toggle ---------- */
  const toggleBtn = document.querySelector('.nav-toggle-btn');
  const navMenu = document.querySelector('.nav-menu');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      const expanded = navMenu.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(expanded));
    });
  }

  document.querySelectorAll('.nav-item.has-dropdown > .nav-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 1120) {
        e.preventDefault();
        const item = link.parentElement;
        document.querySelectorAll('.nav-item.has-dropdown').forEach((other) => {
          if (other !== item) other.classList.remove('open');
        });
        item.classList.toggle('open');
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar-wrap')) {
      document.querySelectorAll('.nav-item.has-dropdown').forEach((item) => {
        item.classList.remove('open');
      });
    }
  });

  /* ---------- 3. Working Accessibility Font-Size Controller ---------- */
  const fontWidget = document.querySelector('.font-widget');
  const fontToggle = document.querySelector('.font-widget-toggle');
  const savedScale = parseFloat(localStorage.getItem('kb_font_scale') || '1');

  function applyScale(scale) {
    const clamped = Math.min(1.2, Math.max(0.85, scale));
    document.documentElement.style.setProperty('--base-scale', String(clamped));
    localStorage.setItem('kb_font_scale', String(clamped));
  }

  applyScale(isNaN(savedScale) ? 1 : savedScale);

  if (fontToggle && fontWidget) {
    fontToggle.addEventListener('click', () => {
      fontWidget.classList.toggle('open');
    });

    fontWidget.querySelectorAll('[data-font-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const current = parseFloat(localStorage.getItem('kb_font_scale') || '1');
        const action = btn.getAttribute('data-font-action');
        if (action === 'dec') applyScale(current - 0.08);
        else if (action === 'inc') applyScale(current + 0.08);
        else applyScale(1);
      });
    });
  }

  /* ---------- 4. Full Bilingual EN / Telugu Switcher ---------- */
  function setLanguage(lang) {
    const safeLang = lang === 'te' ? 'te' : 'en';
    if (window.KBI18n && typeof window.KBI18n.apply === 'function') {
      window.KBI18n.apply(safeLang);
    } else {
      localStorage.setItem('kb_lang', safeLang);
      document.querySelectorAll('.lang-btn').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-lang') === safeLang);
      });
    }
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang')));
  });
  setLanguage(localStorage.getItem('kb_lang') || 'en');

  /* ---------- 5. Hero Carousel ---------- */
  const carousel = document.querySelector('.carousel');
  if (carousel) {
    const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
    const dots = Array.from(carousel.querySelectorAll('.carousel-dot'));
    const prevBtn = carousel.querySelector('.carousel-btn.prev');
    const nextBtn = carousel.querySelector('.carousel-btn.next');
    let current = 0;
    let timer = null;

    function showSlide(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('active', i === current));
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    function startAuto() {
      stopAuto();
      timer = setInterval(() => showSlide(current + 1), 5500);
    }

    function stopAuto() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    if (prevBtn) prevBtn.addEventListener('click', () => { showSlide(current - 1); startAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { showSlide(current + 1); startAuto(); });
    dots.forEach((dot, i) => dot.addEventListener('click', () => { showSlide(i); startAuto(); }));

    carousel.addEventListener('mouseenter', stopAuto);
    carousel.addEventListener('mouseleave', startAuto);

    let touchStartX = 0;
    carousel.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    carousel.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 45) {
        showSlide(diff > 0 ? current - 1 : current + 1);
        startAuto();
      }
    }, { passive: true });

    showSlide(0);
    startAuto();
  }

  /* ---------- 6. Category Filters (Sevas, Gallery, Notifications) ---------- */
  document.querySelectorAll('[data-filter-group]').forEach((bar) => {
    const group = bar.getAttribute('data-filter-group');
    const targets = document.querySelectorAll(`[data-filter-item="${group}"]`);
    bar.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const value = btn.getAttribute('data-filter');
        bar.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        targets.forEach((item) => {
          const cat = item.getAttribute('data-category') || '';
          const match = value === 'all' || cat.split(' ').includes(value);
          item.style.display = match ? '' : 'none';
        });
      });
    });
  });

  /* ---------- 7. Gallery Lightbox ---------- */
  const lightbox = document.querySelector('#lightbox');
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  if (lightbox && galleryItems.length) {
    const lbImg = lightbox.querySelector('img');
    const lbCap = lightbox.querySelector('.lightbox-caption');
    const lbClose = lightbox.querySelector('.lightbox-close');
    const lbPrev = lightbox.querySelector('.lightbox-nav.prev');
    const lbNext = lightbox.querySelector('.lightbox-nav.next');
    let lbIndex = 0;

    function openLb(index) {
      lbIndex = (index + galleryItems.length) % galleryItems.length;
      const item = galleryItems[lbIndex];
      const img = item.querySelector('img');
      const cap = item.querySelector('.gallery-caption');
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = cap ? cap.textContent : img.alt;
      lightbox.classList.add('open');
    }

    galleryItems.forEach((item, i) => {
      item.addEventListener('click', () => openLb(i));
    });
    lbClose.addEventListener('click', () => lightbox.classList.remove('open'));
    lbPrev.addEventListener('click', () => openLb(lbIndex - 1));
    lbNext.addEventListener('click', () => openLb(lbIndex + 1));
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.classList.remove('open');
    });
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') lightbox.classList.remove('open');
      if (e.key === 'ArrowLeft') openLb(lbIndex - 1);
      if (e.key === 'ArrowRight') openLb(lbIndex + 1);
    });
  }

  /* ---------- 8. Online Seva Booking Form & Receipt Lookup ---------- */
  const bookingForm = document.querySelector('#sevaBookingForm');
  const receiptOutput = document.querySelector('#bookingReceiptOutput');
  const lookupForm = document.querySelector('#receiptLookupForm');
  const lookupOutput = document.querySelector('#lookupReceiptOutput');

  function getBookings() {
    try {
      return JSON.parse(localStorage.getItem('kb_bookings') || '[]');
    } catch {
      return [];
    }
  }

  function renderBookingReceipt(targetEl, rec) {
    if (!targetEl) return;
    const isTe = (window.KBI18n && window.KBI18n.getLang() === 'te') || localStorage.getItem('kb_lang') === 'te';
    const waText = encodeURIComponent(
      isTe
        ? `నమస్కారం! సేవా అభ్యర్థన నంబర్: ${rec.refId}\nసేవ: ${rec.seva}\nతేదీ: ${rec.date} (${rec.slot})\nభక్తుని పేరు: ${rec.name}\nగోత్రం: ${rec.gotram || '—'}\nఫోన్: ${rec.phone}\nభక్తుల సంఖ్య: ${rec.persons}`
        : `Namaskaram! Seva Request Ref: ${rec.refId}\nSeva: ${rec.seva}\nDate: ${rec.date} (${rec.slot})\nDevotee: ${rec.name}\nGotram: ${rec.gotram || 'N/A'}\nPhone: ${rec.phone}\nPersons: ${rec.persons}`
    );
    targetEl.innerHTML = isTe
      ? `
      <div class="receipt-box">
        <div class="receipt-header">
          <h3 style="margin:4px 0;">శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం</h3>
          <div style="font-size:0.84rem;color:#6e5f54;">సేవా అభ్యర్థన రసీదు (నమూనా స్లిప్)</div>
        </div>
        <div class="receipt-rows">
          <div><strong>రిఫరెన్స్ ఐడీ:</strong> ${rec.refId}</div>
          <div><strong>స్థితి:</strong> అభ్యర్థన నమోదైంది (కౌంటర్ / వాట్సాప్‌లో నిర్ధారించండి)</div>
          <div><strong>సేవ / పూజ:</strong> ${rec.seva}</div>
          <div><strong>కోరుకున్న తేదీ:</strong> ${rec.date}</div>
          <div><strong>సమయం స్లాట్:</strong> ${rec.slot}</div>
          <div><strong>భక్తుని పేరు:</strong> ${rec.name}</div>
          <div><strong>గోత్రం / నక్షత్రం:</strong> ${rec.gotram || '—'} / ${rec.nakshatra || '—'}</div>
          <div><strong>మొబైల్ నంబర్:</strong> ${rec.phone}</div>
          <div><strong>భక్తుల సంఖ్య:</strong> ${rec.persons}</div>
          <div><strong>సమర్పించిన సమయం:</strong> ${rec.createdAt}</div>
        </div>
        <div class="no-print" style="margin-top:18px;display:flex;flex-wrap:wrap;gap:10px;justify-content:center;">
          <button type="button" class="btn btn-purple" onclick="window.print()">ప్రింట్ / PDF సేవ్ చేయండి</button>
          <a class="btn btn-gold" target="_blank" rel="noopener" href="https://wa.me/919652775341?text=${waText}">వాట్సాప్‌లో నిర్ధారించండి</a>
        </div>
      </div>
    `
      : `
      <div class="receipt-box">
        <div class="receipt-header">
          <div style="font-size:0.8rem;color:#c82d64;font-weight:700;">శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం</div>
          <h3 style="margin:4px 0;">Sri Karanbagh Mallanna Swamy Devasthanam</h3>
          <div style="font-size:0.82rem;color:#6e5f54;">Seva Reservation Acknowledgement (Demo Slip)</div>
        </div>
        <div class="receipt-rows">
          <div><strong>Reference ID:</strong> ${rec.refId}</div>
          <div><strong>Status:</strong> Request Logged (Confirm at Counter / WhatsApp)</div>
          <div><strong>Seva / Pooja:</strong> ${rec.seva}</div>
          <div><strong>Preferred Date:</strong> ${rec.date}</div>
          <div><strong>Slot / Timing:</strong> ${rec.slot}</div>
          <div><strong>Devotee Name:</strong> ${rec.name}</div>
          <div><strong>Gotram / Nakshatra:</strong> ${rec.gotram || '—'} / ${rec.nakshatra || '—'}</div>
          <div><strong>Mobile Number:</strong> ${rec.phone}</div>
          <div><strong>No. of Devotees:</strong> ${rec.persons}</div>
          <div><strong>Submitted On:</strong> ${rec.createdAt}</div>
        </div>
        <div class="no-print" style="margin-top:18px;display:flex;flex-wrap:wrap;gap:10px;justify-content:center;">
          <button type="button" class="btn btn-purple" onclick="window.print()">Print / Save PDF</button>
          <a class="btn btn-gold" target="_blank" rel="noopener" href="https://wa.me/919652775341?text=${waText}">Confirm via WhatsApp</a>
        </div>
      </div>
    `;
    targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  // Preselect seva from query param (?seva=...)
  if (bookingForm) {
    const params = new URLSearchParams(window.location.search);
    const sevaParam = params.get('seva');
    const sevaSelect = bookingForm.querySelector('#sevaType');
    if (sevaParam && sevaSelect) {
      Array.from(sevaSelect.options).forEach((opt) => {
        if (opt.value.toLowerCase().includes(sevaParam.toLowerCase()) || opt.textContent.toLowerCase().includes(sevaParam.toLowerCase())) {
          opt.selected = true;
        }
      });
    }

    const dateInput = bookingForm.querySelector('#sevaDate');
    if (dateInput && !dateInput.value) {
      const tomorrow = new Date(Date.now() + 86400000);
      dateInput.value = tomorrow.toISOString().split('T')[0];
      dateInput.min = new Date().toISOString().split('T')[0];
    }

    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const rec = {
        refId: 'KBM-' + Math.floor(100000 + Math.random() * 900000),
        seva: bookingForm.querySelector('#sevaType').value,
        date: bookingForm.querySelector('#sevaDate').value,
        slot: bookingForm.querySelector('#sevaSlot').value,
        name: bookingForm.querySelector('#devoteeName').value.trim(),
        gotram: bookingForm.querySelector('#devoteeGotram').value.trim(),
        nakshatra: bookingForm.querySelector('#devoteeNakshatra').value.trim(),
        phone: bookingForm.querySelector('#devoteePhone').value.trim(),
        persons: bookingForm.querySelector('#devoteeCount').value,
        createdAt: new Date().toLocaleString('en-IN'),
      };
      const all = getBookings();
      all.unshift(rec);
      localStorage.setItem('kb_bookings', JSON.stringify(all.slice(0, 20)));
      renderBookingReceipt(receiptOutput, rec);
    });
  }

  if (lookupForm && lookupOutput) {
    lookupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = lookupForm.querySelector('#lookupRef').value.trim().toUpperCase();
      const found = getBookings().find((r) => r.refId.toUpperCase() === query || r.phone === query);
      if (found) {
        renderBookingReceipt(lookupOutput, found);
      } else {
        const isTe = (window.KBI18n && window.KBI18n.getLang() === 'te') || localStorage.getItem('kb_lang') === 'te';
        lookupOutput.innerHTML = isTe
          ? `<div class="notice-banner" style="margin-top:16px;"><strong>${query}</strong> కోసం నమోదు చేసిన రసీదు కనుగొనబడలేదు. దయచేసి కొత్త అభ్యర్థన సమర్పించండి లేదా ఆలయ కార్యాలయాన్ని <strong>+91 9652775341</strong> నంబర్‌లో సంప్రదించండి.</div>`
          : `<div class="notice-banner" style="margin-top:16px;">No local reservation found for <strong>${query}</strong>. Please submit a new request or contact the temple office at <strong>+91 9652775341</strong>.</div>`;
      }
    });
  }

  /* ---------- 9. E-Hundi Donation Chips & Pledge Receipt ---------- */
  const donationForm = document.querySelector('#donationForm');
  if (donationForm) {
    const params = new URLSearchParams(window.location.search);
    const fundParam = params.get('fund');
    const fundSelect = donationForm.querySelector('#donationFund');
    if (fundParam && fundSelect) {
      Array.from(fundSelect.options).forEach((opt) => {
        if (opt.value.toLowerCase().includes(fundParam.toLowerCase())) {
          opt.selected = true;
        }
      });
    }

    const amtInput = donationForm.querySelector('#donationAmount');
    const chips = donationForm.querySelectorAll('.amount-chip');
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        if (amtInput) amtInput.value = chip.getAttribute('data-amount');
      });
    });

    donationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = donationForm.querySelector('#donorName').value.trim();
      const phone = donationForm.querySelector('#donorPhone').value.trim();
      const fund = donationForm.querySelector('#donationFund').value;
      const amount = donationForm.querySelector('#donationAmount').value;
      const refId = 'EHD-' + Math.floor(100000 + Math.random() * 900000);
      const waText = encodeURIComponent(
        `Namaskaram! E-Hundi / Donation Pledge Ref: ${refId}\nFund: ${fund}\nAmount: Rs. ${amount}\nDonor: ${name}\nPhone: ${phone}`
      );
      const out = document.querySelector('#donationReceiptOutput');
      if (out) {
        const isTe = (window.KBI18n && window.KBI18n.getLang() === 'te') || localStorage.getItem('kb_lang') === 'te';
        out.innerHTML = isTe
          ? `
          <div class="receipt-box">
            <div class="receipt-header">
              <h3 style="margin:4px 0;">శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం</h3>
              <div style="font-size:0.84rem;color:#6e5f54;">ఈ-హుండీ / విరాళ వాగ్దాన రసీదు</div>
              <div style="font-size:0.8rem;color:#6e5f54;">దయచేసి దేవాలయ కార్యాలయంలో లేదా ధృవీకరించబడిన బ్యాంకు/UPI ద్వారా విరాళం పూర్తి చేయండి</div>
            </div>
            <div class="receipt-rows">
              <div><strong>వాగ్దాన రిఫరెన్స్:</strong> ${refId}</div>
              <div><strong>విరాళ విభాగం:</strong> ${fund}</div>
              <div><strong>దాత పేరు:</strong> ${name}</div>
              <div><strong>మొత్తం:</strong> ₹ ${Number(amount).toLocaleString('en-IN')}</div>
              <div><strong>ఫోన్:</strong> ${phone}</div>
              <div><strong>తేదీ:</strong> ${new Date().toLocaleDateString('en-IN')}</div>
            </div>
            <div class="no-print" style="margin-top:18px;display:flex;flex-wrap:wrap;gap:10px;justify-content:center;">
              <button type="button" class="btn btn-purple" onclick="window.print()">రసీదు ప్రింట్ చేయండి</button>
              <a class="btn btn-gold" target="_blank" rel="noopener" href="https://wa.me/919652775341?text=${waText}">వాట్సాప్‌లో షేర్ చేయండి</a>
            </div>
          </div>
        `
          : `
          <div class="receipt-box">
            <div class="receipt-header">
              <div style="font-size:0.8rem;color:#c82d64;font-weight:700;">శ్రీ కారన్‌బాగ్ మల్లన్న స్వామి దేవస్థానం</div>
              <h3 style="margin:4px 0;">E-Hundi / Donation Pledge Slip</h3>
              <div style="font-size:0.8rem;color:#6e5f54;">Please complete offering at Temple Office or via verified official bank/UPI details</div>
            </div>
            <div class="receipt-rows">
              <div><strong>Pledge Ref:</strong> ${refId}</div>
              <div><strong>Offering Category:</strong> ${fund}</div>
              <div><strong>Donor Name:</strong> ${name}</div>
              <div><strong>Amount:</strong> ₹ ${Number(amount).toLocaleString('en-IN')}</div>
              <div><strong>Phone:</strong> ${phone}</div>
              <div><strong>Date:</strong> ${new Date().toLocaleDateString('en-IN')}</div>
            </div>
            <div class="no-print" style="margin-top:18px;display:flex;flex-wrap:wrap;gap:10px;justify-content:center;">
              <button type="button" class="btn btn-purple" onclick="window.print()">Print Pledge Slip</button>
              <a class="btn btn-gold" target="_blank" rel="noopener" href="https://wa.me/919652775341?text=${waText}">Share on WhatsApp</a>
            </div>
          </div>
        `;
        out.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  /* ---------- 10. Contact Form WhatsApp Handoff ---------- */
  const contactForm = document.querySelector('#contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.querySelector('#cName').value.trim();
      const phone = contactForm.querySelector('#cPhone').value.trim();
      const subject = contactForm.querySelector('#cSubject').value;
      const msg = contactForm.querySelector('#cMessage').value.trim();
      const waText = encodeURIComponent(
        `Namaskaram Temple Office,\nName: ${name}\nPhone: ${phone}\nTopic: ${subject}\nMessage: ${msg}`
      );
      const out = document.querySelector('#contactStatus');
      if (out) {
        const isTe = (window.KBI18n && window.KBI18n.getLang() === 'te') || localStorage.getItem('kb_lang') === 'te';
        out.innerHTML = isTe
          ? `
          <div class="notice-banner" style="border-left-color:#2e7d32;background:#eff9ef;color:#1b4d1e;">
            ధన్యవాదాలు, <strong>${name}</strong>! మీ సందేశం దేవాలయ కార్యాలయానికి పంపడానికి సిద్ధంగా ఉంది.
            <div style="margin-top:10px;">
              <a class="btn btn-gold" target="_blank" rel="noopener" href="https://wa.me/919652775341?text=${waText}">వాట్సాప్ ద్వారా పంపండి (+91 9652775341)</a>
            </div>
          </div>
        `
          : `
          <div class="notice-banner" style="border-left-color:#2e7d32;background:#eff9ef;color:#1b4d1e;">
            Thank you, <strong>${name}</strong>! Your inquiry is ready to send to the Temple Office.
            <div style="margin-top:10px;">
              <a class="btn btn-gold" target="_blank" rel="noopener" href="https://wa.me/919652775341?text=${waText}">Send via WhatsApp (+91 9652775341)</a>
            </div>
          </div>
        `;
      }
    });
  }

  /* ---------- 11. Click-to-Play YouTube Video Cards ---------- */
  function loadYouTubePlayer(embedEl) {
    if (!embedEl || embedEl.dataset.ytLoaded === '1') return;
    const id = embedEl.getAttribute('data-yt-id');
    const title = embedEl.getAttribute('data-yt-title') || 'YouTube Video';
    if (!id) return;
    embedEl.dataset.ytLoaded = '1';
    embedEl.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="${title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  }

  document.querySelectorAll('.video-embed[data-yt-id]').forEach((embed) => {
    embed.addEventListener('click', () => loadYouTubePlayer(embed));
  });

  document.querySelectorAll('.yt-inline-play').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.video-card');
      const embed = card ? card.querySelector('.video-embed[data-yt-id]') : null;
      loadYouTubePlayer(embed);
    });
  });

  /* ---------- 12. Graceful Image Fallback ---------- */
  document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => {
      img.classList.add('img-fallback');
    });
  });
})();
