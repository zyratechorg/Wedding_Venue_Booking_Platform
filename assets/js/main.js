document.addEventListener('DOMContentLoaded', () => {
  /* =========================================================================
     Back to top — created here rather than repeated in every page's markup,
     since without JS the button would do nothing anyway
     ========================================================================= */
  const toTop = document.createElement('button');
  toTop.type = 'button';
  toTop.className = 'to-top';
  toTop.setAttribute('aria-label', 'Back to top');
  toTop.innerHTML = '<i class="ph ph-arrow-up" aria-hidden="true"></i>';
  document.body.appendChild(toTop);

  const SHOW_AFTER = 600;
  let toTopTicking = false;

  const paintToTop = () => {
    toTop.classList.toggle('is-visible', window.scrollY > SHOW_AFTER);
    toTopTicking = false;
  };

  window.addEventListener('scroll', () => {
    if (!toTopTicking) { requestAnimationFrame(paintToTop); toTopTicking = true; }
  }, { passive: true });

  toTop.addEventListener('click', () => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
    // Send focus back to the top of the document, not just the pixels
    const firstLink = document.querySelector('header a.logo');
    if (firstLink) firstLink.focus({ preventScroll: true });
  });

  paintToTop();


  /* =========================================================================
     Theme Toggle (Dark/Light)
     ========================================================================= */
  const themeToggles = document.querySelectorAll('.theme-toggle');
  
  // Check local storage or system preference
  const getPreferredTheme = () => {
    if (localStorage.getItem('theme')) {
      return localStorage.getItem('theme');
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const setTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    // Update icons if using phospher icons or similar
    themeToggles.forEach(toggle => {
      const icon = toggle.querySelector('i');
      if (icon) {
        if (theme === 'dark') {
          icon.classList.remove('ph-moon');
          icon.classList.add('ph-sun');
        } else {
          icon.classList.remove('ph-sun');
          icon.classList.add('ph-moon');
        }
      }
    });
  };

  // Initialize theme
  setTheme(getPreferredTheme());

  themeToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
  });


  /* =========================================================================
     RTL Toggle
     ========================================================================= */
  const rtlToggles = document.querySelectorAll('.rtl-toggle');
  
  const setRTL = (isRtl) => {
    if (isRtl) {
      document.documentElement.setAttribute('dir', 'rtl');
      localStorage.setItem('rtl', 'true');
    } else {
      document.documentElement.setAttribute('dir', 'ltr');
      localStorage.setItem('rtl', 'false');
    }
  };

  // Initialize RTL from local storage
  const initRtl = localStorage.getItem('rtl') === 'true';
  setRTL(initRtl);

  rtlToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const currentDir = document.documentElement.getAttribute('dir');
      setRTL(currentDir !== 'rtl');
    });
  });


  /* =========================================================================
     Mobile Menu Drawer
     ========================================================================= */
  const hamburger = document.querySelector('.hamburger');
  const navDrawerOverlay = document.querySelector('.nav-drawer-overlay');
  const navDrawerClose = document.querySelector('.nav-drawer-close');

  const openDrawer = () => {
    document.body.classList.add('drawer-open');
  };

  const closeDrawer = () => {
    document.body.classList.remove('drawer-open');
  };

  if (hamburger) hamburger.addEventListener('click', openDrawer);
  if (navDrawerClose) navDrawerClose.addEventListener('click', closeDrawer);
  if (navDrawerOverlay) navDrawerOverlay.addEventListener('click', closeDrawer);


  /* =========================================================================
     Form Validation
     ========================================================================= */
  const forms = document.querySelectorAll('.needs-validation');
  
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      // Validate inputs
      const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
      inputs.forEach(input => {
        if (!input.value.trim()) {
          input.classList.add('is-invalid');
          isValid = false;
        } else {
          input.classList.remove('is-invalid');
          input.classList.add('is-valid');
        }

        // Email regex validation
        if (input.type === 'email' && input.value.trim()) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(input.value)) {
            input.classList.add('is-invalid');
            isValid = false;
          }
        }

        // Password min length
        if (input.type === 'password' && input.value.trim()) {
          if (input.value.length < 8) {
            input.classList.add('is-invalid');
            const errorElement = input.parentElement.querySelector('.form-error');
            if(errorElement) errorElement.textContent = 'Password must be at least 8 characters.';
            isValid = false;
          }
        }
      });

      // Confirm Password Check
      const password = form.querySelector('input[name="password"]');
      const confirmPassword = form.querySelector('input[name="confirm_password"]');
      if (password && confirmPassword) {
        if (password.value !== confirmPassword.value) {
          confirmPassword.classList.add('is-invalid');
          const errorElement = confirmPassword.parentElement.querySelector('.form-error');
          if(errorElement) errorElement.textContent = 'Passwords do not match.';
          isValid = false;
        }
      }

      // Terms Checkbox — flagged inline rather than in a blocking alert
      const terms = form.querySelector('input[name="terms"]');
      if (terms) {
        if (terms.checked) {
          terms.classList.remove('is-invalid');
        } else {
          terms.classList.add('is-invalid');
          isValid = false;
        }
      }

      if (isValid) {
        // Mock successful submit (no reload)
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="ph ph-check"></i> Success';
        submitBtn.style.backgroundColor = '#5CB85C';
        submitBtn.style.color = '#FFF';
        
        setTimeout(() => {
          form.reset();
          inputs.forEach(inp => inp.classList.remove('is-valid'));
          submitBtn.innerHTML = originalText;
          submitBtn.style.backgroundColor = '';
          submitBtn.style.color = '';
        }, 3000);
      }
    });

    // Clear validation on input
    const allInputs = form.querySelectorAll('input, textarea, select');
    allInputs.forEach(input => {
      input.addEventListener('input', () => {
        input.classList.remove('is-invalid');
      });
    });
  });


  /* =========================================================================
     Password reveal
     ========================================================================= */
  document.querySelectorAll('[data-password-toggle]').forEach(toggle => {
    const field = toggle.closest('.password-field');
    const input = field ? field.querySelector('input') : null;
    if (!input) return;

    toggle.addEventListener('click', () => {
      const revealed = input.type === 'text';
      input.type = revealed ? 'password' : 'text';

      toggle.setAttribute('aria-pressed', String(!revealed));
      toggle.setAttribute('aria-label', revealed ? 'Show password' : 'Hide password');

      const icon = toggle.querySelector('i');
      if (icon) icon.className = revealed ? 'ph ph-eye' : 'ph ph-eye-slash';

      // Keep the caret where the user left it
      input.focus();
      const end = input.value.length;
      try { input.setSelectionRange(end, end); } catch (e) {}
    });
  });


  /* =========================================================================
     Navbar — materialises on scroll, sits transparent over a full-bleed hero
     ========================================================================= */
  const navbar = document.querySelector('.navbar');

  if (navbar) {
    const hero = document.querySelector('.hero');
    if (hero) navbar.classList.add('is-over-hero');

    // Switch to the solid treatment just before the hero image leaves the header
    const scrollTrigger = () => {
      if (!hero) return 24;
      return Math.max(24, hero.offsetHeight - navbar.offsetHeight - 40);
    };

    let ticking = false;
    const syncNavbar = () => {
      navbar.classList.toggle('is-scrolled', window.scrollY > scrollTrigger());
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(syncNavbar);
        ticking = true;
      }
    }, { passive: true });

    syncNavbar();
  }


  /* =========================================================================
     Scroll Reveal
     ========================================================================= */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });

    const register = (el, delay) => {
      if (!el || el.classList.contains('reveal')) return;
      // Anything already on screen at load stays as-is — hiding it now would flash
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
      el.classList.add('reveal');
      if (delay) el.style.setProperty('--reveal-delay', delay + 'ms');
      observer.observe(el);
    };

    // Staggered groups: grid tiles and scroll strips animate item by item
    const STAGGERED = '.grid, .mosaic, .scroll-strip, .footer-grid';

    document.querySelectorAll('main > section').forEach(section => {
      // Heroes have their own entrance; the dashboard has hidden panes
      if (section.matches('.hero, .hero-split, .dashboard-pane, .page-centered')) return;
      if (section.querySelector('.dashboard-layout')) return;

      const scope = section.matches('.container')
        ? section
        : (section.querySelector(':scope > .container') || section);

      // A container that is itself the grid staggers its own children
      if (scope.matches(STAGGERED)) {
        Array.from(scope.children).forEach((item, i) => register(item, i * 90));
        return;
      }

      Array.from(scope.children).forEach(child => {
        if (child.matches(STAGGERED)) {
          Array.from(child.children).forEach((item, i) => register(item, i * 90));
        } else {
          register(child, 0);
        }
      });
    });

    document.querySelectorAll('.footer-grid > .footer-col').forEach((col, i) => register(col, i * 90));
    document.querySelectorAll('.auth-card').forEach(card => register(card, 0));
  }


  /* =========================================================================
     Estimator — "Design Your Day"
     ========================================================================= */
  const estimator = document.querySelector('[data-estimator]');

  if (estimator) {
    const venueInputs = estimator.querySelectorAll('input[name="venue"]');
    const addonInputs = estimator.querySelectorAll('input[type="checkbox"][data-label]');
    const guestRange = estimator.querySelector('[data-guest-range]');
    const guestDisplay = estimator.querySelector('[data-guest-display]');
    const totalEl = estimator.querySelector('[data-estimate-total]');
    const subEl = estimator.querySelector('[data-estimate-sub]');
    const noteEl = estimator.querySelector('[data-estimate-note]');
    const noteText = estimator.querySelector('[data-estimate-note-text]');
    const linesEl = estimator.querySelector('[data-estimate-lines]');

    const money = new Intl.NumberFormat('en-US', {
      style: 'currency', currency: 'USD', maximumFractionDigits: 0
    });

    // The high end of the range allows for seasonal and midweek variation
    const RANGE_UPLIFT = 1.18;

    const selectedVenue = () =>
      [...venueInputs].find(input => input.checked) || venueInputs[0];

    // Paint the filled portion of the slider track (WebKit has no ::-*-progress)
    const paintRange = () => {
      const pct = ((guestRange.value - guestRange.min) / (guestRange.max - guestRange.min)) * 100;
      guestRange.style.setProperty('--fill', pct + '%');
    };

    // Count the headline figures up rather than snapping them
    let tweenId = null;
    let shownLow = 0;
    let shownHigh = 0;

    const paintTotal = (low, high) => {
      totalEl.textContent = money.format(Math.round(low)) + ' – ' + money.format(Math.round(high));
    };

    let hasPainted = false;

    const tweenTotal = (low, high) => {
      // The first paint lands on the real figure — nothing to count up from yet
      if (prefersReducedMotion || !hasPainted) {
        shownLow = low;
        shownHigh = high;
        paintTotal(low, high);
        hasPainted = true;
        return;
      }

      const fromLow = shownLow;
      const fromHigh = shownHigh;
      const start = performance.now();
      const DURATION = 450;

      if (tweenId) cancelAnimationFrame(tweenId);

      const step = (now) => {
        const t = Math.min((now - start) / DURATION, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        shownLow = fromLow + (low - fromLow) * eased;
        shownHigh = fromHigh + (high - fromHigh) * eased;
        paintTotal(shownLow, shownHigh);
        if (t < 1) tweenId = requestAnimationFrame(step);
      };

      tweenId = requestAnimationFrame(step);
    };

    const update = () => {
      const venue = selectedVenue();
      const guests = Number(guestRange.value);
      const base = Number(venue.dataset.base);
      const perGuest = Number(venue.dataset.perGuest);
      const min = Number(venue.dataset.min);
      const max = Number(venue.dataset.max);

      guestDisplay.innerHTML = guests + '<span>guests</span>';

      // Rebuild the itemised breakdown
      const lines = [
        { label: venue.dataset.label, value: base },
        { label: 'Catering &amp; service · ' + guests + ' guests', value: perGuest * guests }
      ];

      let addonsTotal = 0;
      addonInputs.forEach(addon => {
        if (!addon.checked) return;
        const cost = addon.dataset.flat
          ? Number(addon.dataset.flat)
          : Number(addon.dataset.perGuest) * guests;
        addonsTotal += cost;
        lines.push({ label: addon.dataset.label, value: cost });
      });

      const subtotal = base + perGuest * guests + addonsTotal;

      linesEl.innerHTML = lines.map(line =>
        '<li><span class="line-label">' + line.label + '</span>' +
        '<span class="line-value">' + money.format(line.value) + '</span></li>'
      ).join('');

      tweenTotal(subtotal, subtotal * RANGE_UPLIFT);
      subEl.innerHTML = venue.dataset.label + ' &middot; ' + guests + ' guests';

      // Capacity guidance — advisory, never blocking
      if (guests > max) {
        noteEl.dataset.state = 'warn';
        noteEl.querySelector('i').className = 'ph ph-warning-circle';
        noteText.innerHTML = venue.dataset.label + ' seats up to ' + max +
          '. For ' + guests + ' guests we would suggest a larger setting — ask your planner.';
      } else if (guests < min) {
        noteEl.dataset.state = 'warn';
        noteEl.querySelector('i').className = 'ph ph-info';
        noteText.innerHTML = venue.dataset.label + ' comes into its own from ' + min +
          ' guests. A more intimate room may suit you better.';
      } else {
        noteEl.dataset.state = 'ok';
        noteEl.querySelector('i').className = 'ph ph-check-circle';
        noteText.textContent = 'This setting suits your guest list beautifully.';
      }

      paintRange();
    };

    venueInputs.forEach(input => input.addEventListener('change', update));
    addonInputs.forEach(input => input.addEventListener('change', update));
    guestRange.addEventListener('input', update);

    update();
  }


  /* =========================================================================
     FAQ accordion
     ========================================================================= */
  document.querySelectorAll('[data-faq]').forEach(faq => {
    const items = [...faq.querySelectorAll('.faq-item')];

    const setOpen = (item, open) => {
      const btn = item.querySelector('.faq-q');
      const icon = item.querySelector('.faq-icon i');
      item.classList.toggle('is-open', open);
      if (btn) btn.setAttribute('aria-expanded', String(open));
      if (icon) icon.className = open ? 'ph ph-minus' : 'ph ph-plus';
    };

    items.forEach(item => {
      const btn = item.querySelector('.faq-q');
      if (!btn) return;

      btn.addEventListener('click', () => {
        const willOpen = !item.classList.contains('is-open');
        // One at a time keeps a short list from jumping around underfoot
        items.forEach(other => setOpen(other, other === item && willOpen));
      });
    });

    // Reflect whatever the markup declared, so it can ship open or closed
    items.forEach(item => {
      const btn = item.querySelector('.faq-q');
      setOpen(item, btn && btn.getAttribute('aria-expanded') === 'true');
    });
  });


  /* =========================================================================
     Carousel — autoplaying, looping, driven by native scroll
     ========================================================================= */
  document.querySelectorAll('[data-carousel]').forEach(carousel => {
    const track = carousel.querySelector('[data-carousel-track]');
    const dotsBox = carousel.querySelector('[data-carousel-dots]');
    const prevBtn = carousel.querySelector('[data-carousel-prev]');
    const nextBtn = carousel.querySelector('[data-carousel-next]');
    if (!track) return;

    const originals = [...track.children];
    const count = originals.length;
    if (!count) return;

    const rtl = () => document.documentElement.getAttribute('dir') === 'rtl';
    const interval = parseInt(getComputedStyle(carousel).getPropertyValue('--slide-ms'), 10) || 4500;

    // A duplicate set makes the wrap invisible: once we pass the originals,
    // we jump back to the identical-looking position in the first set.
    originals.forEach(node => {
      const clone = node.cloneNode(true);
      clone.classList.add('carousel-clone');
      clone.setAttribute('aria-hidden', 'true');
      // A clone of a not-yet-revealed card would be stuck at opacity 0
      clone.classList.remove('reveal', 'is-visible');
      track.appendChild(clone);
    });

    // Measured rather than computed: the track has padding, so snap points
    // are not at i * cardWidth, and this stays correct in RTL too.
    const left = (el) => el.getBoundingClientRect().left;
    const deltaTo = (i) => left(track.children[i]) - left(track);

    const currentIndex = () => {
      let best = 0, bestDist = Infinity;
      for (let i = 0; i < track.children.length; i++) {
        const d = Math.abs(left(track.children[i]) - left(track));
        if (d < bestDist) { bestDist = d; best = i; }
      }
      return best;
    };

    const glide = (i, smooth) => {
      if (!track.children[i]) return;
      track.scrollTo({
        left: track.scrollLeft + deltaTo(i),
        behavior: smooth && !prefersReducedMotion ? 'smooth' : 'auto'
      });
    };

    /* ---- Dots ---- */
    const dots = [];
    if (dotsBox) {
      originals.forEach((node, i) => {
        const label = node.querySelector('h5');
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', label ? label.textContent.trim() : 'Slide ' + (i + 1));
        dot.addEventListener('click', () => { goTo(i); restart(); });
        dotsBox.appendChild(dot);
        dots.push(dot);
      });
    }

    const paint = () => {
      const active = currentIndex() % count;
      dots.forEach((dot, i) => {
        const on = i === active;
        dot.classList.toggle('is-active', on);
        dot.setAttribute('aria-selected', String(on));
      });
    };

    const goTo = (i) => { glide(((i % count) + count) % count, true); paint(); };

    const advance = (delta) => {
      let phys = currentIndex();
      // Stepping back from the very first card: hop to the identical position
      // in the clone set first, so there is somewhere to move back to.
      if (delta < 0 && phys === 0) {
        glide(count, false);
        phys = count;
      }
      glide(phys + delta, true);
      paint();
    };

    /* ---- Seamless wrap, applied only once scrolling has settled ---- */
    let settle;
    track.addEventListener('scroll', () => {
      clearTimeout(settle);
      settle = setTimeout(() => {
        const phys = currentIndex();
        if (phys >= count) glide(phys - count, false);
        paint();
      }, 140);
    }, { passive: true });

    /* ---- Autoplay ---- */
    let timer = null;
    let hovered = false;
    let onScreen = true;

    const canPlay = () => !prefersReducedMotion && !hovered && onScreen;

    const stop = () => {
      clearInterval(timer);
      timer = null;
      carousel.classList.remove('is-playing');
    };

    const start = () => {
      stop();
      if (!canPlay()) return;
      carousel.classList.add('is-playing');
      timer = setInterval(() => advance(1), interval);
    };

    // Retrigger the dot's fill animation from zero
    const restart = () => {
      carousel.classList.remove('is-playing');
      void carousel.offsetWidth;
      start();
    };

    ['mouseenter', 'focusin'].forEach(evt =>
      carousel.addEventListener(evt, () => {
        hovered = true;
        carousel.classList.add('is-paused');
        stop();
      }));

    ['mouseleave', 'focusout'].forEach(evt =>
      carousel.addEventListener(evt, () => {
        if (evt === 'focusout' && carousel.contains(document.activeElement)) return;
        hovered = false;
        carousel.classList.remove('is-paused');
        restart();
      }));

    if (prevBtn) prevBtn.addEventListener('click', () => { advance(-1); restart(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { advance(1); restart(); });

    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); advance(rtl() ? -1 : 1); restart(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); advance(rtl() ? 1 : -1); restart(); }
    });

    // Don't burn frames animating a carousel nobody can see
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        onScreen = entries[0].isIntersecting;
        if (onScreen) start(); else stop();
      }, { threshold: 0.25 }).observe(carousel);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop(); else start();
    });

    // Card widths change with the viewport; re-align to the current card
    let resizeJob;
    window.addEventListener('resize', () => {
      clearTimeout(resizeJob);
      const phys = currentIndex();
      resizeJob = setTimeout(() => glide(phys, false), 150);
    }, { passive: true });

    paint();
    start();
  });


  /* =========================================================================
     Gallery — filtering + lightbox
     ========================================================================= */
  const galleryGrid = document.getElementById('gallery-grid');

  if (galleryGrid) {
    const tiles = [...galleryGrid.querySelectorAll('.gallery-item')];
    const filterBtns = [...document.querySelectorAll('#gallery-filters .filter-btn')];
    const countEl = document.querySelector('[data-gallery-count]');
    const emptyEl = document.querySelector('[data-gallery-empty]');

    // Only the tiles currently on screen are navigable in the lightbox
    let visible = tiles.slice();

    const applyFilter = (filter) => {
      visible = tiles.filter(tile => {
        const match = filter === 'all' || tile.dataset.category.split(' ').includes(filter);
        tile.classList.toggle('hidden', !match);
        return match;
      });

      filterBtns.forEach(btn => {
        const on = btn.dataset.filter === filter;
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-pressed', String(on));
      });

      if (countEl) {
        const label = filterBtns.find(b => b.dataset.filter === filter);
        countEl.textContent = filter === 'all'
          ? 'Showing all ' + visible.length + ' celebrations'
          : 'Showing ' + visible.length + ' ' +
            (visible.length === 1 ? 'celebration' : 'celebrations') +
            (label ? ' · ' + label.textContent : '');
      }

      if (emptyEl) emptyEl.hidden = visible.length > 0;
    };

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
    });

    applyFilter('all');

    /* ---- Lightbox ---- */
    const lightbox = document.querySelector('[data-lightbox]');

    if (lightbox) {
      const lbImage = lightbox.querySelector('[data-lightbox-image]');
      const lbName = lightbox.querySelector('[data-lightbox-name]');
      const lbMeta = lightbox.querySelector('[data-lightbox-meta]');
      const lbCounter = lightbox.querySelector('[data-lightbox-counter]');
      const btnClose = lightbox.querySelector('[data-lightbox-close]');
      const btnPrev = lightbox.querySelector('[data-lightbox-prev]');
      const btnNext = lightbox.querySelector('[data-lightbox-next]');
      const controls = [btnClose, btnPrev, btnNext];

      let current = 0;
      let lastFocused = null;

      const show = (index) => {
        current = (index + visible.length) % visible.length;
        const tile = visible[current];

        lbImage.src = tile.dataset.full;
        lbImage.alt = tile.querySelector('img').alt;
        lbName.textContent = tile.dataset.name;
        lbMeta.textContent = tile.dataset.meta;
        lbCounter.textContent = (current + 1) + ' / ' + visible.length;

        // A single pair hides the arrows entirely
        const many = visible.length > 1;
        btnPrev.hidden = !many;
        btnNext.hidden = !many;
      };

      const open = (tile) => {
        const index = visible.indexOf(tile);
        if (index < 0) return;

        lastFocused = tile;
        lightbox.hidden = false;
        document.body.classList.add('lightbox-open');
        show(index);

        // Next frame, so the opening transition actually runs
        requestAnimationFrame(() => lightbox.classList.add('is-open'));
        btnClose.focus();
      };

      const close = () => {
        lightbox.classList.remove('is-open');
        document.body.classList.remove('lightbox-open');

        const finish = () => {
          lightbox.hidden = true;
          lbImage.src = '';
          if (lastFocused) lastFocused.focus();
        };

        if (prefersReducedMotion) finish();
        else setTimeout(finish, 400);
      };

      tiles.forEach(tile => tile.addEventListener('click', () => open(tile)));

      btnClose.addEventListener('click', close);
      btnPrev.addEventListener('click', () => show(current - 1));
      btnNext.addEventListener('click', () => show(current + 1));

      // Backdrop click closes; clicks on the figure itself do not
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) close();
      });

      document.addEventListener('keydown', (e) => {
        if (lightbox.hidden) return;

        if (e.key === 'Escape') { e.preventDefault(); close(); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
        else if (e.key === 'Tab') {
          // Keep focus inside the dialog
          const focusable = controls.filter(btn => !btn.hidden);
          const i = focusable.indexOf(document.activeElement);
          e.preventDefault();
          const next = e.shiftKey
            ? (i <= 0 ? focusable.length - 1 : i - 1)
            : (i === focusable.length - 1 ? 0 : i + 1);
          focusable[next].focus();
        }
      });
    }
  }


  /* =========================================================================
     Run of the Day — the schedule rewrites itself from the chosen options.
     The default schedule is in the HTML, so it still reads without JS.
     ========================================================================= */
  const runsheet = document.querySelector('[data-runsheet]');

  if (runsheet) {
    const list = runsheet.querySelector('[data-run-list]');
    const spanEl = runsheet.querySelector('[data-run-span]');
    const subEl = runsheet.querySelector('[data-run-sub]');
    const noteEl = runsheet.querySelector('[data-run-note]');
    const noteIcon = runsheet.querySelector('[data-run-note-icon]');
    const noteText = runsheet.querySelector('[data-run-note-text]');

    const CEREMONY = 30;   // the vows themselves, held constant
    const ARRIVAL = 30;    // doors open this far ahead of the ceremony

    // Minutes past midnight → "7:00 pm". Values past 1440 wrap into the small hours.
    const clock = (mins) => {
      const total = ((mins % 1440) + 1440) % 1440;
      const h24 = Math.floor(total / 60);
      const suffix = h24 >= 12 ? 'pm' : 'am';
      const h = h24 % 12 === 0 ? 12 : h24 % 12;
      return h + ':' + String(total % 60).padStart(2, '0') + ' ' + suffix;
    };

    const picked = (name) => runsheet.querySelector('input[name="' + name + '"]:checked');

    const render = () => {
      const start = picked('run-start');
      const drinks = picked('run-drinks');
      const dinner = picked('run-dinner');
      const end = picked('run-end');
      if (!start || !drinks || !dinner || !end) return;

      const startAt = Number(start.value);
      const drinksAt = startAt + CEREMONY;
      const dinnerAt = drinksAt + Number(drinks.value);
      const danceAt = dinnerAt + Number(dinner.value);
      const endAt = Number(end.value);

      const rows = [
        ['Guests Arrive', startAt - ARRIVAL,
          'Parking, the entrance hall, and a drink in hand before anyone is asked to sit down.'],
        ['Ceremony', startAt,
          'Thirty minutes, give or take. We hold the room quiet from ten to the hour.'],
        ['Drinks &amp; Photographs', drinksAt,
          'Canapés on the lawn while we turn the room behind you.'],
        ['Dinner', dinnerAt, dinner.dataset.line],
        ['First Dance', danceAt,
          'The lights drop by about forty percent, and the evening changes gear.'],
        ['Send-off', endAt,
          'Something hot and unpretentious, then sparklers at the door.']
      ];

      list.innerHTML = rows.map(([label, at, copy]) => `
        <li>
          <span class="runsheet-time">${clock(at)}</span>
          <div>
            <h5>${label}</h5>
            <p>${copy}</p>
          </div>
        </li>`).join('');

      spanEl.textContent = clock(startAt - ARRIVAL) + ' – ' + clock(endAt);
      subEl.textContent = dinner.dataset.label.replace(/^./, c => c.toUpperCase()) +
        ' after ' + drinks.dataset.label + ', with ' + end.dataset.label + '.';

      // How much of the night is left for dancing once dinner clears
      const dancing = endAt - danceAt;

      if (dancing < 120) {
        noteEl.setAttribute('data-state', 'warn');
        noteIcon.className = 'ph ph-warning-circle';
        noteText.textContent = 'That leaves under two hours of dancing. A later licence or a shorter ' +
          'reception would give the evening more room.';
      } else if (danceAt < 18 * 60) {
        noteEl.setAttribute('data-state', 'warn');
        noteIcon.className = 'ph ph-info';
        noteText.textContent = 'Dinner clears before six, so the dancing starts in daylight. ' +
          'Most couples add a second course or lengthen the reception.';
      } else {
        noteEl.setAttribute('data-state', 'ok');
        noteIcon.className = 'ph ph-check-circle';
        noteText.textContent = 'A comfortable shape — dinner sits down in good light, with ' +
          Math.floor(dancing / 60) + ' hours on the dance floor.';
      }
    };

    runsheet.querySelectorAll('input[type="radio"]').forEach(input => {
      input.addEventListener('change', render);
    });

    render();
  }


  /* =========================================================================
     Season Explorer
     ========================================================================= */
  const seasons = document.querySelector('[data-seasons]');

  if (seasons) {
    const tabs = [...seasons.querySelectorAll('[role="tab"]')];
    const panels = [...seasons.querySelectorAll('[role="tabpanel"]')];
    const images = [...seasons.querySelectorAll('[data-season-image]')];

    const activate = (tab, moveFocus) => {
      tabs.forEach(t => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
      });

      panels.forEach(panel => {
        panel.hidden = panel.id !== tab.getAttribute('aria-controls');
      });

      images.forEach(img => {
        img.classList.toggle('is-active', img.dataset.seasonImage === tab.dataset.season);
      });

      if (moveFocus) tab.focus();
    };

    tabs.forEach(tab => {
      tab.addEventListener('click', () => activate(tab, false));

      tab.addEventListener('keydown', (e) => {
        const i = tabs.indexOf(tab);
        let next = null;

        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') next = tabs[0];
        else if (e.key === 'End') next = tabs[tabs.length - 1];

        if (next) {
          e.preventDefault();
          activate(next, true);
        }
      });
    });
  }

});
