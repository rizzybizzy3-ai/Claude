// Crave N Go — shared interactions

// Sticky header tint on scroll
const header = document.getElementById('siteHeader');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Mobile nav
const toggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (toggle && navLinks) {
  toggle.addEventListener('click', () => document.body.classList.toggle('nav-open'));
  navLinks.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => document.body.classList.remove('nav-open'))
  );
}

// Scroll-reveal animations
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('in'));
}

// Menu category pills — highlight the section in view
const pills = document.querySelectorAll('.menu-nav .pill');
if (pills.length) {
  const sections = [...pills].map((p) => document.querySelector(p.getAttribute('href')));
  const setActive = () => {
    let current = 0;
    sections.forEach((sec, i) => {
      if (sec && sec.getBoundingClientRect().top < window.innerHeight * 0.4) current = i;
    });
    pills.forEach((p, i) => p.classList.toggle('active', i === current));
  };
  setActive();
  window.addEventListener('scroll', setActive, { passive: true });
}
