/* =====================================================================
   Roushan Kumar Gupta — Multi-Page Portfolio Interactive Script
   Zero dependencies · Fast · Accessible · Mobile-First
   ===================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Footer Year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Scroll Progress, Sticky Header & Back-to-Top ---------- */
  var progressBar = document.getElementById('scrollProgress');
  var header = document.getElementById('siteHeader');
  var toTop = document.getElementById('toTop');

  function handleScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle('is-stuck', y > 10);
    if (toTop) toTop.classList.toggle('is-visible', y > 480);
    if (progressBar) {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0;
      progressBar.style.width = pct.toFixed(1) + '%';
    }
  }
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Mobile Navigation ---------- */
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');

  function closeNav() {
    if (!navLinks || !navToggle) return;
    navLinks.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) closeNav();
    });
  }

  /* ---------- Toast Feedback Helper ---------- */
  var toastEl = null;
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-shown');
    }, 2400);
  }

  /* ---------- Scroll Reveal ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var parent = el.parentElement;
        var idx = parent ? Array.prototype.indexOf.call(parent.children, el) : 0;
        el.style.transitionDelay = Math.min(Math.max(idx, 0), 6) * 55 + 'ms';
        el.classList.add('is-in');
        revealObs.unobserve(el);
      });
    }, { rootMargin: '0px 0px -20px 0px', threshold: 0 });
    revealEls.forEach(function (el) { revealObs.observe(el); });
  }

  /* ---------- Animated Metric Counters ---------- */
  var countEls = Array.prototype.slice.call(document.querySelectorAll('.count-up[data-target]'));
  if (!reduceMotion && 'IntersectionObserver' in window && countEls.length) {
    var countObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        countObs.unobserve(el);
        var target = parseFloat(el.getAttribute('data-target'));
        var decimals = (String(target).split('.')[1] || '').length;
        var duration = 1100;
        var start = null;

        function tick(ts) {
          if (start === null) start = ts;
          var p = Math.min((ts - start) / duration, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = (target * eased).toFixed(decimals);
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = target % 1 === 0 ? String(target) : target.toFixed(decimals);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.3 });
    countEls.forEach(function (el) { countObs.observe(el); });
  }

  /* ---------- Interactive Curriculum Vitae (CV) Preview Modal ---------- */
  var cvModal = null;
  var lastFocused = null;
  var cvZoomed = false;

  function ensureCvModal() {
    if (cvModal) return cvModal;
    cvModal = document.createElement('div');
    cvModal.className = 'modal-backdrop';
    cvModal.id = 'cvModal';
    cvModal.setAttribute('role', 'dialog');
    cvModal.setAttribute('aria-modal', 'true');
    cvModal.setAttribute('aria-labelledby', 'cvModalTitle');
    cvModal.innerHTML =
      '<div class="modal-dialog">' +
        '<div class="modal-head">' +
          '<div>' +
            '<h3 id="cvModalTitle" style="font-size:1.05rem;">Curriculum Vitae — Roushan Kumar Gupta</h3>' +
            '<p style="font-size:0.78rem;color:var(--muted);">Roushan_Kumar_Gupta_CV.pdf · 2 Pages · Updated 2026</p>' +
          '</div>' +
          '<div class="modal-head-actions">' +
            '<div class="cv-mode-tabs" role="tablist" aria-label="CV view mode">' +
              '<button type="button" class="cv-mode-btn is-active" data-cv-mode="pages">Page View</button>' +
              '<button type="button" class="cv-mode-btn" data-cv-mode="pdf">PDF Viewer</button>' +
            '</div>' +
            '<button type="button" class="btn btn-sm btn-outline" id="cvZoomBtn">Zoom +</button>' +
            '<a class="btn btn-sm btn-outline" href="Roushan_Kumar_Gupta_CV.pdf" target="_blank" rel="noopener">Open Tab</a>' +
            '<a class="btn btn-sm btn-accent" href="Roushan_Kumar_Gupta_CV.pdf" download="Roushan_Kumar_Gupta_CV.pdf">Download PDF</a>' +
            '<button type="button" class="modal-close" id="cvModalClose" aria-label="Close Curriculum Vitae preview">&times;</button>' +
          '</div>' +
        '</div>' +
        '<div class="modal-body">' +
          '<div id="cvPagesPane" class="cv-pages-stack">' +
            '<div class="cv-page-sheet"><img src="assets/img/cv-page-1.webp" alt="Roushan Kumar Gupta Curriculum Vitae Page 1" width="1489" height="2105" loading="eager"></div>' +
            '<div class="cv-page-sheet"><img src="assets/img/cv-page-2.webp" alt="Roushan Kumar Gupta Curriculum Vitae Page 2" width="1489" height="2105" loading="eager"></div>' +
          '</div>' +
          '<div id="cvPdfPane" style="display:none;">' +
            '<iframe class="cv-pdf-frame" title="Roushan Kumar Gupta Curriculum Vitae PDF"></iframe>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(cvModal);

    var closeBtn = cvModal.querySelector('#cvModalClose');
    var zoomBtn = cvModal.querySelector('#cvZoomBtn');
    var pagesPane = cvModal.querySelector('#cvPagesPane');
    var pdfPane = cvModal.querySelector('#cvPdfPane');
    var pdfFrame = cvModal.querySelector('.cv-pdf-frame');
    var modeBtns = Array.prototype.slice.call(cvModal.querySelectorAll('[data-cv-mode]'));

    closeBtn.addEventListener('click', closeCvModal);
    cvModal.addEventListener('click', function (e) {
      if (e.target === cvModal) closeCvModal();
    });

    zoomBtn.addEventListener('click', function () {
      cvZoomed = !cvZoomed;
      Array.prototype.forEach.call(pagesPane.querySelectorAll('.cv-page-sheet'), function (s) {
        s.classList.toggle('zoom-lg', cvZoomed);
      });
      zoomBtn.textContent = cvZoomed ? 'Fit Width' : 'Zoom +';
    });

    modeBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mode = btn.getAttribute('data-cv-mode');
        modeBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        if (mode === 'pdf') {
          if (!pdfFrame.getAttribute('src')) {
            pdfFrame.setAttribute('src', 'Roushan_Kumar_Gupta_CV.pdf#view=FitH');
          }
          pagesPane.style.display = 'none';
          pdfPane.style.display = 'block';
          zoomBtn.style.display = 'none';
        } else {
          pdfPane.style.display = 'none';
          pagesPane.style.display = 'grid';
          zoomBtn.style.display = '';
        }
      });
    });

    return cvModal;
  }

  function openCvModal() {
    lastFocused = document.activeElement;
    var m = ensureCvModal();
    m.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    var closeBtn = m.querySelector('#cvModalClose');
    if (closeBtn) closeBtn.focus();
  }

  function closeCvModal() {
    if (!cvModal) return;
    cvModal.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-open-cv]');
    if (trigger) {
      e.preventDefault();
      openCvModal();
    }
  });

  /* ---------- Featured Projects Interactive Slider / Carousel ---------- */
  var sliderShell = document.querySelector('.slider-shell');
  if (sliderShell) {
    var track = sliderShell.querySelector('.slider-track');
    var slides = Array.prototype.slice.call(sliderShell.querySelectorAll('.slide-item'));
    var prevBtn = sliderShell.querySelector('[data-slide-prev]');
    var nextBtn = sliderShell.querySelector('[data-slide-next]');
    var dotsWrap = sliderShell.querySelector('.slider-dots');
    var curIdx = 0;

    function perView() {
      if (window.innerWidth <= 680) return 1;
      if (window.innerWidth <= 1024) return 2;
      return 3;
    }

    function maxIdx() {
      return Math.max(0, slides.length - perView());
    }

    function buildDots() {
      if (!dotsWrap) return;
      var totalSteps = maxIdx() + 1;
      dotsWrap.innerHTML = '';
      for (var i = 0; i < totalSteps; i++) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'slider-dot' + (i === curIdx ? ' is-active' : '');
        dot.setAttribute('aria-label', 'Slide ' + (i + 1));
        (function (idx) {
          dot.addEventListener('click', function () { goTo(idx); });
        })(i);
        dotsWrap.appendChild(dot);
      }
    }

    function goTo(idx) {
      var max = maxIdx();
      curIdx = Math.max(0, Math.min(idx, max));
      if (slides.length) {
        var gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 20;
        var slideW = slides[0].getBoundingClientRect().width + gap;
        track.style.transform = 'translateX(-' + (curIdx * slideW) + 'px)';
      }
      if (dotsWrap) {
        Array.prototype.forEach.call(dotsWrap.children, function (d, i) {
          d.classList.toggle('is-active', i === curIdx);
        });
      }
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { goTo(curIdx <= 0 ? maxIdx() : curIdx - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goTo(curIdx >= maxIdx() ? 0 : curIdx + 1); });

    // Touch swipe support
    var touchStartX = 0;
    track.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    track.addEventListener('touchend', function (e) {
      var diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 40) {
        goTo(diff > 0 ? Math.min(maxIdx(), curIdx + 1) : Math.max(0, curIdx - 1));
      }
    }, { passive: true });

    buildDots();
    window.addEventListener('resize', function () {
      curIdx = Math.min(curIdx, maxIdx());
      buildDots();
      goTo(curIdx);
    });
  }

  /* ---------- Interactive Turnkey Lifecycle Tabs ---------- */
  var tabBtns = Array.prototype.slice.call(document.querySelectorAll('[data-process-tab]'));
  var tabPanels = Array.prototype.slice.call(document.querySelectorAll('[data-process-panel]'));
  if (tabBtns.length && tabPanels.length) {
    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-process-tab');
        tabBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        tabPanels.forEach(function (p) {
          p.classList.toggle('is-active', p.getAttribute('data-process-panel') === target);
        });
      });
    });
  }

  /* ---------- Projects Filter + Live Search (projects.html) ---------- */
  var projGrid = document.getElementById('projectGrid');
  if (projGrid) {
    var filterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-proj-filter]'));
    var projCards = Array.prototype.slice.call(projGrid.querySelectorAll('.proj-card'));
    var searchBox = document.getElementById('projectSearch');
    var emptyNotice = document.getElementById('projectEmpty');
    var activeCat = 'all';

    function applyProjectFilter() {
      var q = searchBox ? searchBox.value.trim().toLowerCase() : '';
      var visible = 0;
      projCards.forEach(function (card) {
        var cat = card.getAttribute('data-cat') || '';
        var text = (card.textContent || '').toLowerCase();
        var show = (activeCat === 'all' || cat === activeCat) && (!q || text.indexOf(q) !== -1);
        card.classList.toggle('is-hidden', !show);
        if (show) visible++;
      });
      if (emptyNotice) emptyNotice.style.display = visible === 0 ? 'block' : 'none';
    }

    filterBtns.forEach(function (btn) {
      var cat = btn.getAttribute('data-proj-filter');
      var badge = btn.querySelector('.filter-count');
      if (badge) {
        badge.textContent = String(
          cat === 'all'
            ? projCards.length
            : projCards.filter(function (c) { return c.getAttribute('data-cat') === cat; }).length
        );
      }
      btn.addEventListener('click', function () {
        activeCat = cat;
        filterBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        applyProjectFilter();
      });
    });

    if (searchBox) {
      searchBox.addEventListener('input', applyProjectFilter);
    }
  }

  /* ---------- Skills Category Tabs (skills.html) ---------- */
  var skillTabs = Array.prototype.slice.call(document.querySelectorAll('[data-skill-filter]'));
  var skillCards = Array.prototype.slice.call(document.querySelectorAll('[data-skill-group]'));
  if (skillTabs.length && skillCards.length) {
    skillTabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var g = btn.getAttribute('data-skill-filter');
        skillTabs.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        skillCards.forEach(function (c) {
          c.style.display = (g === 'all' || c.getAttribute('data-skill-group') === g) ? '' : 'none';
        });
      });
    });
  }

  /* ---------- Certificate Lightbox (certifications.html) ---------- */
  var certModal = null;
  function openCertLightbox(src, title, meta) {
    lastFocused = document.activeElement;
    if (!certModal) {
      certModal = document.createElement('div');
      certModal.className = 'modal-backdrop';
      certModal.setAttribute('role', 'dialog');
      certModal.setAttribute('aria-modal', 'true');
      certModal.innerHTML =
        '<div class="modal-dialog" style="max-width:860px;">' +
          '<div class="modal-head">' +
            '<div>' +
              '<h3 id="certLbTitle" style="font-size:1.05rem;"></h3>' +
              '<p id="certLbMeta" style="font-size:0.8rem;color:var(--muted);"></p>' +
            '</div>' +
            '<button type="button" class="modal-close" id="certLbClose" aria-label="Close certificate">&times;</button>' +
          '</div>' +
          '<div class="modal-body" style="display:grid;place-items:center;">' +
            '<img id="certLbImg" src="" alt="" style="max-height:76vh;width:auto;border-radius:10px;border:1px solid var(--border-strong);box-shadow:var(--shadow-md);">' +
          '</div>' +
        '</div>';
      document.body.appendChild(certModal);
      certModal.querySelector('#certLbClose').addEventListener('click', closeCertLightbox);
      certModal.addEventListener('click', function (e) {
        if (e.target === certModal) closeCertLightbox();
      });
    }
    certModal.querySelector('#certLbImg').setAttribute('src', src);
    certModal.querySelector('#certLbImg').setAttribute('alt', title);
    certModal.querySelector('#certLbTitle').textContent = title;
    certModal.querySelector('#certLbMeta').textContent = meta || '';
    certModal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    certModal.querySelector('#certLbClose').focus();
  }

  function closeCertLightbox() {
    if (!certModal) return;
    certModal.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-cert-src]');
    if (btn) {
      e.preventDefault();
      openCertLightbox(
        btn.getAttribute('data-cert-src'),
        btn.getAttribute('data-cert-title') || 'Certificate',
        btn.getAttribute('data-cert-meta') || ''
      );
    }
  });

  /* ---------- Copy-to-Clipboard Buttons ---------- */
  document.addEventListener('click', function (e) {
    var copyBtn = e.target.closest('[data-copy]');
    if (!copyBtn) return;
    var val = copyBtn.getAttribute('data-copy');
    if (navigator.clipboard && val) {
      navigator.clipboard.writeText(val).then(function () {
        showToast('Copied: ' + val);
      }).catch(function () {
        showToast('Copy value: ' + val);
      });
    }
  });

  /* ---------- Static Contact Composer (contact.html) ---------- */
  var contactForm = document.getElementById('contactComposer');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('cfName').value || '').trim();
      var org = (document.getElementById('cfOrg').value || '').trim();
      var topic = (document.getElementById('cfTopic').value || '').trim();
      var msg = (document.getElementById('cfMsg').value || '').trim();

      var subject = encodeURIComponent('[' + (topic || 'Portfolio Inquiry') + '] ' + (name ? 'From ' + name : 'Connect with Roushan Gupta'));
      var body = encodeURIComponent(
        'Hello Roushan,\n\n' +
        (msg || 'I reviewed your portfolio and would like to connect regarding an opportunity.') +
        '\n\n---\nName: ' + (name || 'Not specified') +
        (org ? '\nOrganisation: ' + org : '')
      );
      window.location.href = 'mailto:roushangupta.work@gmail.com?subject=' + subject + '&body=' + body;
      showToast('Opening your email client to roushangupta.work@gmail.com');
    });
  }

  /* ---------- Global Escape Key Handler ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    closeNav();
    closeCvModal();
    closeCertLightbox();
  });
})();
