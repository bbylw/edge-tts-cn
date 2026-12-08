const root = document.documentElement;

// Theme toggle
const themeToggle = document.querySelector('[data-theme-toggle]');

function syncThemeToggle() {
  if (!themeToggle) return;
  const isLight = root.dataset.theme === 'light';
  themeToggle.setAttribute('aria-label', isLight ? '切换到深色主题' : '切换到浅色主题');
  themeToggle.setAttribute('aria-pressed', String(isLight));
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch (error) {
      /* storage may be unavailable */
    }
    syncThemeToggle();
  });
  syncThemeToggle();
}

// Scroll reveal
const revealItems = document.querySelectorAll('.reveal');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, instance) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      instance.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// Navigation highlight
const sections = Array.from(document.querySelectorAll('main section[id]'));
const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
let ticking = false;

function updateActiveLink() {
  const probe = window.scrollY + 112;
  let currentId = '';

  sections.forEach((section) => {
    const top = section.getBoundingClientRect().top + window.scrollY;
    if (top <= probe) currentId = section.id;
  });

  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });

  ticking = false;
}

function requestActiveUpdate() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(updateActiveLink);
}

window.addEventListener('scroll', requestActiveUpdate, { passive: true });
window.addEventListener('resize', requestActiveUpdate, { passive: true });
updateActiveLink();

// Copy code
const COPY_LABEL = '复制';
const COPIED_LABEL = '已复制';

document.querySelectorAll('[data-copy]').forEach((button) => {
  const label = button.querySelector('span');
  let timer;

  button.addEventListener('click', async () => {
    const code = button.closest('.code-block')?.querySelector('code');
    if (!code) return;

    try {
      await navigator.clipboard.writeText(code.textContent);
    } catch (error) {
      return;
    }

    button.classList.add('is-copied');
    if (label) label.textContent = COPIED_LABEL;
    clearTimeout(timer);
    timer = setTimeout(() => {
      button.classList.remove('is-copied');
      if (label) label.textContent = COPY_LABEL;
    }, 2000);
  });
});
