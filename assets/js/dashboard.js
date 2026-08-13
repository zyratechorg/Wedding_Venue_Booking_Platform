document.addEventListener('DOMContentLoaded', () => {
  /* =========================================================================
     Dashboard Tab Switching
     ========================================================================= */
  const tabLinks = document.querySelectorAll('.dashboard-nav a');
  const tabPanes = document.querySelectorAll('.dashboard-pane');

  tabLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Remove active from all
      tabLinks.forEach(l => l.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      // Add active to current
      link.classList.add('active');
      const targetId = link.getAttribute('href').substring(1);
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });

  /* Shortcuts inside a pane (the welcome banner's buttons) drive the sidebar
     link so the nav highlight stays in step with the visible pane */
  document.querySelectorAll('[data-dash-goto]').forEach(shortcut => {
    shortcut.addEventListener('click', (e) => {
      e.preventDefault();
      const navLink = document.querySelector(
        '.dashboard-nav a[href="#' + shortcut.getAttribute('data-dash-goto') + '"]'
      );
      if (navLink) navLink.click();
    });
  });

  /* =========================================================================
     Sidebar — persistent from 1024 up, hamburger drawer below
     ========================================================================= */
  const layout = document.querySelector('.dashboard-layout');

  if (layout) {
    const toggles = document.querySelectorAll('[data-dash-toggle]');
    const backdrop = document.querySelector('[data-dash-backdrop]');
    const sidebar = document.getElementById('dash-sidebar');
    const desktop = window.matchMedia('(min-width: 1024px)');

    const sync = () => {
      // "Expanded" means collapse-state on desktop, open-state on the drawer
      const expanded = desktop.matches
        ? !layout.classList.contains('is-collapsed')
        : layout.classList.contains('is-open');

      toggles.forEach(btn => {
        btn.setAttribute('aria-expanded', String(expanded));
        if (btn.classList.contains('sidebar-toggle')) {
          btn.setAttribute('aria-label', expanded ? 'Collapse menu' : 'Expand menu');
        }
      });

      document.body.classList.toggle('dash-open',
        layout.classList.contains('is-open') && !desktop.matches);
    };

    const closeDrawer = () => {
      layout.classList.remove('is-open');
      sync();
    };

    toggles.forEach(btn => {
      btn.addEventListener('click', () => {
        if (desktop.matches) layout.classList.toggle('is-collapsed');
        else layout.classList.toggle('is-open');
        sync();
      });
    });

    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && layout.classList.contains('is-open')) closeDrawer();
    });

    // Choosing a section should dismiss the drawer it was chosen from
    if (sidebar) {
      sidebar.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          if (!desktop.matches) closeDrawer();
        });
      });
    }

    // Crossing the breakpoint must not leave a stale open drawer behind
    desktop.addEventListener('change', () => {
      layout.classList.remove('is-open');
      layout.classList.remove('is-collapsed');
      sync();
    });

    sync();
  }


  /* =========================================================================
     Venue Availability — month calendar
     -------------------------------------------------------------------------
     Dates only: which days exist, which have passed, which one is picked.
     Nothing here claims a date is free or booked — that needs real data.

     INTEGRATION PLACEHOLDER: once an availability endpoint exists, fetch the
     visible month in render() and add a state class per day button.
     Example: fetch(`/api/venues/availability?month=${year}-${month + 1}`)
     ========================================================================= */
  const calendarRoot = document.getElementById('venue-calendar');

  if (calendarRoot) {
    const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // First of the month currently on screen, and the day the user picked
    let view = new Date(today.getFullYear(), today.getMonth(), 1);
    let selected = null;

    const key = (d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    const isSame = (a, b) => Boolean(a && b) && key(a) === key(b);
    const monthLabel = (d) => d.toLocaleString(undefined, { month: 'long', year: 'numeric' });
    const longDate = (d) => d.toLocaleString(undefined, {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });

    /* Renders the month in `view`. Pass a date to move focus onto that day
       afterwards — keyboard navigation across a month boundary needs it. */
    function render(focusDate) {
      const year = view.getFullYear();
      const month = view.getMonth();
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const leading = new Date(year, month, 1).getDay();

      // The past is not bookable, so browsing back past this month is pointless
      const atFirstMonth = year === today.getFullYear() && month === today.getMonth();

      // One tab stop for the whole grid: the selected day, else today, else the 1st
      let roving = 1;
      if (selected && selected.getFullYear() === year && selected.getMonth() === month) {
        roving = selected.getDate();
      } else if (atFirstMonth) {
        roving = today.getDate();
      }

      let cells = '';
      for (let i = 0; i < leading; i += 1) {
        cells += '<span class="cal-cell cal-blank" aria-hidden="true"></span>';
      }
      for (let day = 1; day <= daysInMonth; day += 1) {
        const date = new Date(year, month, day);
        const past = date < today;
        const isToday = isSame(date, today);
        const isPicked = isSame(date, selected);

        cells += `<button type="button" class="cal-cell cal-day` +
          `${isToday ? ' is-today' : ''}${isPicked ? ' is-selected' : ''}"` +
          ` data-day="${day}"` +
          ` tabindex="${day === roving && !past ? '0' : '-1'}"` +
          ` aria-pressed="${isPicked}"` +
          `${isToday ? ' aria-current="date"' : ''}` +
          `${past ? ' disabled' : ''}` +
          ` aria-label="${longDate(date)}">${day}</button>`;
      }

      calendarRoot.innerHTML = `
        <div class="cal-head">
          <h4 class="cal-title" data-cal-title>${monthLabel(view)}</h4>
          <div class="cal-nav">
            <button type="button" class="cal-btn cal-today-btn" data-cal-step="today">Today</button>
            <button type="button" class="cal-btn" data-cal-step="-1" aria-label="Previous month"
              ${atFirstMonth ? 'disabled' : ''}><i class="ph ph-caret-left"></i></button>
            <button type="button" class="cal-btn" data-cal-step="1" aria-label="Next month">
              <i class="ph ph-caret-right"></i></button>
          </div>
        </div>
        <div class="cal-grid" role="group" aria-label="${monthLabel(view)}">
          ${WEEKDAYS.map(d => `<span class="cal-wd" aria-hidden="true">${d}</span>`).join('')}
          ${cells}
        </div>
        <p class="cal-readout" aria-live="polite">${
          selected ? `Selected <strong>${longDate(selected)}</strong>` : 'Select a date to continue.'
        }</p>`;

      if (focusDate) {
        const target = calendarRoot.querySelector(`.cal-day[data-day="${focusDate.getDate()}"]`);
        if (target && !target.disabled) {
          target.setAttribute('tabindex', '0');
          target.focus();
        }
      }
    }

    // Steps the visible month; keeps `selected` untouched
    function step(months) {
      view = new Date(view.getFullYear(), view.getMonth() + months, 1);
      render();
    }

    calendarRoot.addEventListener('click', (e) => {
      const nav = e.target.closest('[data-cal-step]');
      if (nav) {
        const step_ = nav.getAttribute('data-cal-step');
        if (step_ === 'today') {
          view = new Date(today.getFullYear(), today.getMonth(), 1);
          render();
        } else {
          step(Number(step_));
        }
        return;
      }

      const day = e.target.closest('.cal-day');
      if (day && !day.disabled) {
        const picked = new Date(view.getFullYear(), view.getMonth(), Number(day.dataset.day));
        selected = isSame(picked, selected) ? null : picked;
        render(picked);
      }
    });

    calendarRoot.addEventListener('keydown', (e) => {
      const day = e.target.closest('.cal-day');
      if (!day) return;

      // In RTL the left arrow moves forward through the week
      const rtl = document.documentElement.getAttribute('dir') === 'rtl';
      const steps = {
        ArrowLeft: rtl ? 1 : -1,
        ArrowRight: rtl ? -1 : 1,
        ArrowUp: -7,
        ArrowDown: 7
      };

      const current = new Date(view.getFullYear(), view.getMonth(), Number(day.dataset.day));
      let target = null;

      if (steps[e.key] !== undefined) {
        target = new Date(current.getFullYear(), current.getMonth(), current.getDate() + steps[e.key]);
      } else if (e.key === 'Home') {
        target = new Date(current.getFullYear(), current.getMonth(), 1);
      } else if (e.key === 'End') {
        target = new Date(current.getFullYear(), current.getMonth() + 1, 0);
      } else if (e.key === 'PageUp' || e.key === 'PageDown') {
        // Clamp to the shorter month rather than overflowing (Jan 31 -> Mar 3)
        const shift = e.key === 'PageUp' ? -1 : 1;
        const month = new Date(current.getFullYear(), current.getMonth() + shift, 1);
        const last = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
        target = new Date(month.getFullYear(), month.getMonth(), Math.min(current.getDate(), last));
      } else {
        return;
      }

      e.preventDefault();
      if (target < today) target = new Date(today); // stop at the first bookable day

      view = new Date(target.getFullYear(), target.getMonth(), 1);
      render(target);
    });

    render();
  }

  /* =========================================================================
     Profile header — photo preview, and identity mirrors the form fields
     ========================================================================= */
  const profilePhoto = document.querySelector('[data-profile-photo]');
  const profilePhotoInput = document.querySelector('[data-profile-photo-input]');

  if (profilePhoto && profilePhotoInput) {
    profilePhotoInput.addEventListener('change', () => {
      const file = profilePhotoInput.files && profilePhotoInput.files[0];
      if (!file || !file.type.startsWith('image/')) return;

      // Released once the browser has read it, so the object URL is not leaked
      const preview = URL.createObjectURL(file);
      profilePhoto.addEventListener('load', () => URL.revokeObjectURL(preview), { once: true });
      profilePhoto.src = preview;
    });
  }

  /* Typing in the Names / Email fields updates the header as you go */
  [
    ['prof_names', '[data-profile-name]'],
    ['prof_email', '[data-profile-email]']
  ].forEach(([inputId, targetSelector]) => {
    const input = document.getElementById(inputId);
    const target = document.querySelector(targetSelector);
    if (!input || !target) return;

    input.addEventListener('input', () => {
      const value = input.value.trim();
      if (value) target.textContent = value;
      if (inputId === 'prof_names' && profilePhoto && value) profilePhoto.alt = value;
    });
  });

  /* =========================================================================
     Add-ons Calculator
     ========================================================================= */
  const addonCheckboxes = document.querySelectorAll('.addon-checkbox');
  const addonTotalDisplay = document.getElementById('addon-total');

  if (addonCheckboxes.length > 0 && addonTotalDisplay) {
    let total = 0;
    
    addonCheckboxes.forEach(cb => {
      cb.addEventListener('change', () => {
        const price = parseInt(cb.getAttribute('data-price') || '0', 10);
        if (cb.checked) {
          total += price;
        } else {
          total -= price;
        }
        addonTotalDisplay.textContent = `$${total.toLocaleString()}`;
      });
    });
  }
});
