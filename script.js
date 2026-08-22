// ===== Year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Cursor Glow =====
const cursorGlow = document.getElementById('cursorGlow');
let glowVisible = false;
document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
  if (!glowVisible) { cursorGlow.style.opacity = '1'; glowVisible = true; }
});
document.addEventListener('mouseleave', () => { cursorGlow.style.opacity = '0'; glowVisible = false; });

// ===== Scroll Progress =====
const scrollProgress = document.getElementById('scrollProgress');
const navbar = document.getElementById('navbar');
const scrollTop = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.width = (scrolled / total) * 100 + '%';
  navbar.classList.toggle('scrolled', scrolled > 40);
  scrollTop.classList.toggle('show', scrolled > 500);
});

// ===== Scroll to Top =====
scrollTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== Mobile Menu =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ===== Active Nav Link on Scroll =====
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) current = section.getAttribute('id');
  });
  navLinkEls.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
});

// ===== Reveal on Scroll (Intersection Observer) =====
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Stagger skill pills
      if (entry.target.classList.contains('skill-group')) {
        entry.target.querySelectorAll('.skill-pill').forEach(pill => {
          const delay = parseInt(pill.dataset.stagger || 0) * 100;
          setTimeout(() => pill.classList.add('visible'), delay + 100);
        });
      }
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
revealEls.forEach(el => revealObserver.observe(el));

// ===== Typewriter =====
const phrases = [
  'Computer Science Engineering Student',
  'AI & Cloud Enthusiast',
  'Problem Solver'
];
const typewriterEl = document.getElementById('typewriter');
let phraseIdx = 0, charIdx = 0, deleting = false;
function typeLoop() {
  const current = phrases[phraseIdx];
  if (!deleting) {
    typewriterEl.textContent = current.substring(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
    setTimeout(typeLoop, 55);
  } else {
    typewriterEl.textContent = current.substring(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      setTimeout(typeLoop, 400);
      return;
    }
    setTimeout(typeLoop, 30);
  }
}
typeLoop();

// ===== Counter Animation =====
const counter = document.querySelector('.counter-number');
const counterTarget = parseInt(counter.dataset.target);
let counted = false;
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !counted) {
      counted = true;
      let n = 0;
      const step = Math.ceil(counterTarget / 40);
      const tick = () => {
        n += step;
        if (n >= counterTarget) { counter.textContent = counterTarget; return; }
        counter.textContent = n;
        requestAnimationFrame(tick);
      };
      tick();
    }
  });
}, { threshold: 0.5 });
counterObserver.observe(counter);