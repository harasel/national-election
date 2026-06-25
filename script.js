/* Minimal UI behavior — no dependencies */
(function () {
  // =========================
  // Finder tabs
  // =========================
  const tabs = document.querySelectorAll('.finder__tabs .chip');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });

      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
    });
  });

  // =========================
  // Constituency map regions (mock data)
  // =========================
  const regionData = {
    north:   { title: 'Northern Region', sub: '132 parliamentary constituencies across 7 states', electors: '241.2 M', stations: '203,540', evms: '348,210', ro: '132' },
    central: { title: 'Central Region',  sub: '118 parliamentary constituencies across 9 states', electors: '214.6 M', stations: '186,420', evms: '312,840', ro: '118' },
    east:    { title: 'Eastern Region',  sub: '96 parliamentary constituencies across 6 states',  electors: '178.4 M', stations: '152,310', evms: '258,640', ro: '96' },
    west:    { title: 'Western Region',  sub: '87 parliamentary constituencies across 5 states',  electors: '162.9 M', stations: '141,720', evms: '236,180', ro: '87' },
    south:   { title: 'Southern Region', sub: '110 parliamentary constituencies across 6 states', electors: '198.3 M', stations: '171,460', evms: '291,520', ro: '110' },
  };

  const regions = document.querySelectorAll('.region');
  const elTitle = document.getElementById('region-title');
  const elSub = document.getElementById('region-sub');
  const elElectors = document.getElementById('region-electors');
  const elStations = document.getElementById('region-stations');
  const elEvms = document.getElementById('region-evms');
  const elRo = document.getElementById('region-ro');

  const hasRegionPanel =
    elTitle && elSub && elElectors && elStations && elEvms && elRo;

  if (regions.length && hasRegionPanel) {
    regions.forEach((r) => {
      r.addEventListener('click', () => {
        regions.forEach((x) => x.setAttribute('aria-pressed', 'false'));
        r.setAttribute('aria-pressed', 'true');

        const data = regionData[r.dataset.region];
        if (!data) return;

        elTitle.textContent = data.title;
        elSub.textContent = data.sub;
        elElectors.textContent = data.electors;
        elStations.textContent = data.stations;
        elEvms.textContent = data.evms;
        elRo.textContent = data.ro;
      });
    });
  }
})();

document.addEventListener('DOMContentLoaded', function () {
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('#mobile-menu');

  if (!menuToggle || !mobileMenu) return;

  function openMenu() {
    menuToggle.classList.add('is-open');
    mobileMenu.classList.add('is-open');
    mobileMenu.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close navigation menu');
    document.body.classList.add('menu-open');
  }

  function closeMenu() {
    menuToggle.classList.remove('is-open');
    mobileMenu.classList.remove('is-open');
    mobileMenu.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    document.body.classList.remove('menu-open');
  }

  function isMenuOpen() {
    return menuToggle.classList.contains('is-open');
  }

  menuToggle.addEventListener('click', function () {
    if (isMenuOpen()) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close when clicking any mobile menu link
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isMenuOpen()) {
      closeMenu();
    }
  });

  // Close when resizing back to desktop
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1100 && isMenuOpen()) {
      closeMenu();
    }
  });
});