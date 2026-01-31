// Loader
window.addEventListener('load', () => {
  document.querySelector('.loader').classList.add('hidden');
});

// Reveal on scroll
const reveals = document.querySelectorAll('.reveal-text');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

reveals.forEach(el => revealObserver.observe(el));

// Efecto parallax muy sutil en hero (opcional)
window.addEventListener('scroll', () => {
  const scroll = window.scrollY;
  document.querySelector('.hero-content').style.transform = `translateY(${scroll * 0.25}px)`;
});