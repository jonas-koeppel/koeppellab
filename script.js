const header = document.querySelector('.site-header');
const menuButton = document.getElementById('menuButton');
const nav = document.getElementById('siteNav');
const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

function updateNavigation() {
  header?.classList.toggle('is-scrolled', window.scrollY > 12);
  const offset = window.innerHeight * 0.3;
  let current = null;

  for (const section of sections) {
    if (section.getBoundingClientRect().top <= offset) current = section;
  }

  // The last section can be too short to reach the activation line.
  if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    current = sections[sections.length - 1];
  }

  navLinks.forEach((link) => {
    const isCurrent = current && link.getAttribute('href') === `#${current.id}`;
    link.classList.toggle('active', Boolean(isCurrent));
    if (isCurrent) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

if (menuButton && nav) {
  function closeMenu() {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = 'Menu';
  }

  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.textContent = isOpen ? 'Close' : 'Menu';
  });

  navLinks.forEach((link) => link.addEventListener('click', () => {
    closeMenu();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  }));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      closeMenu();
      menuButton.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });

  window.matchMedia('(max-width: 1040px)').addEventListener('change', closeMenu);
  document.documentElement.classList.add('nav-ready');
}

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !motionPreference.matches) {
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('is-pending');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });

  reveals.forEach((element) => {
    element.classList.add('is-pending');
    revealObserver.observe(element);
  });

  motionPreference.addEventListener('change', () => {
    revealObserver.disconnect();
    reveals.forEach((element) => element.classList.remove('is-pending'));
  });
}

let navigationUpdatePending = false;
window.addEventListener('scroll', () => {
  if (navigationUpdatePending) return;
  navigationUpdatePending = true;
  window.requestAnimationFrame(() => {
    updateNavigation();
    navigationUpdatePending = false;
  });
}, { passive: true });
window.addEventListener('resize', updateNavigation);
window.addEventListener('load', updateNavigation);
updateNavigation();
