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
     Venue Availability (Calendar Mock)
     ========================================================================= */
  /*
   * INTEGRATION PLACEHOLDER: Calendar API
   * Replace the static mock below with a real API call (e.g., FullCalendar + venue booking API)
   * Example: fetch('/api/venues/availability').then(...)
   */
  const calendarContainer = document.getElementById('calendar-mock');
  if (calendarContainer) {
    // Just a visual placeholder setup
    const today = new Date();
    calendarContainer.innerHTML = `<p class="subtext">Calendar placeholder for ${today.toLocaleString('default', { month: 'long', year: 'numeric' })}. Integration pending.</p>`;
  }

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
