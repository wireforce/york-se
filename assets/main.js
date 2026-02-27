// Theme toggle: persist choice, respect system preference
const toggle = document.getElementById('theme-toggle');

if (toggle) {
  toggle.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('york-theme', isDark ? 'dark' : 'light');
  });
}

// System preference changes are intentionally ignored; light is the site default.

// Scroll-triggered animations via IntersectionObserver
// Skipped entirely if user prefers reduced motion
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const animateEls = document.querySelectorAll('[data-animate]');

if (reduceMotion) {
  animateEls.forEach(el => {
    el.style.opacity = '1';
    el.style.transform = 'none';
    el.style.transition = 'none';
  });
} else {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const delay = entry.target.dataset.delay ?? '0';
        entry.target.style.transitionDelay = `${delay}ms`;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  animateEls.forEach(el => observer.observe(el));
}
