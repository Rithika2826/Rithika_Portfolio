// ===== TYPEWRITER (home only) =====
const roleEl = document.getElementById('role-text');
if (roleEl) {
  const roles = ['ML Engineer', 'AI Enthusiast', 'Python Developer', 'Web Developer', 'Problem Solver'];
  let roleIndex = 0, charIndex = 0, isDeleting = false;
  function typeWriter() {
    const current = roles[roleIndex];
    roleEl.textContent = isDeleting
      ? current.substring(0, charIndex--)
      : current.substring(0, charIndex++);
    let delay = isDeleting ? 60 : 100;
    if (!isDeleting && charIndex === current.length + 1) { delay = 1800; isDeleting = true; }
    else if (isDeleting && charIndex === -1) {
      isDeleting = false; charIndex = 0;
      roleIndex = (roleIndex + 1) % roles.length; delay = 400;
    }
    setTimeout(typeWriter, delay);
  }
  typeWriter();
}

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    backToTop.classList.add('visible');
  } else {
    navbar.classList.remove('scrolled');
    backToTop.classList.remove('visible');
  }
});

backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// ===== FADE IN ON SCROLL =====
const fadeEls = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 100);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
fadeEls.forEach(el => observer.observe(el));

// ===== SKILL BAR ANIMATION =====
const skillBars = document.querySelectorAll('.skill-bar-fill');
if (skillBars.length) {
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const w = entry.target.getAttribute('data-w') || '0';
        entry.target.style.width = w + '%';
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  skillBars.forEach(bar => barObserver.observe(bar));
}

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const success = document.getElementById('form-success');
    success.style.display = 'block';
    this.reset();
    setTimeout(() => success.style.display = 'none', 4000);
  });
}
