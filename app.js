/**
 * GITHUB PAGES PORTFOLIO — app.js
 * Web Dev Internship Task 5
 */

'use strict';

/* ── 1. STICKY HEADER ────────────────────────────────── */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

/* ── 2. MOBILE NAV ───────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  });
});

/* ── 3. TYPING ROLE ANIMATION ───────────────────────── */
const roleEl = document.getElementById('roleWords');
const roles  = ['web apps', 'REST APIs', 'databases', 'clean code', 'great UX'];
let   ri = 0, ci = 0, deleting = false;

const typeRole = () => {
  const current = roles[ri];
  roleEl.textContent = deleting
    ? current.slice(0, ci--)
    : current.slice(0, ci++);

  let delay = deleting ? 60 : 110;

  if (!deleting && ci > current.length) {
    delay = 1800; // pause at end
    deleting = true;
  } else if (deleting && ci < 0) {
    deleting = false;
    ci = 0;
    ri = (ri + 1) % roles.length;
    delay = 400;
  }

  setTimeout(typeRole, delay);
};
setTimeout(typeRole, 1200);

/* ── 4. SKILL BAR ANIMATION (Intersection Observer) ─── */
const bars = document.querySelectorAll('.bar-fill');

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = entry.target;
      const width  = target.dataset.w + '%';
      target.style.width = width;
      barObserver.unobserve(target); // animate only once
    }
  });
}, { threshold: 0.3 });

bars.forEach(bar => barObserver.observe(bar));

/* ── 5. ACTIVE NAV LINK (scroll spy) ───────────────── */
const sections = document.querySelectorAll('section[id]');
const allLinks = document.querySelectorAll('.nav-link');

const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      allLinks.forEach(link => {
        link.classList.toggle(
          'nav-link--active',
          link.getAttribute('href') === `#${id}`
        );
        if (link.classList.contains('nav-link--active')) {
          link.style.color = 'var(--text)';
        } else {
          link.style.color = '';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => spyObserver.observe(s));

/* ── 6. CONTACT FORM ────────────────────────────────── */
const form      = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  submitBtn.textContent = 'Sending…';
  submitBtn.disabled    = true;

  // Simulate async send (replace with real API if needed)
  setTimeout(() => {
    submitBtn.textContent = '✅ Message Sent!';
    form.reset();
    setTimeout(() => {
      submitBtn.textContent = 'Send Message ✉️';
      submitBtn.disabled    = false;
    }, 3000);
  }, 1200);
});

/* ── 7. SMOOTH REVEAL ON SCROLL ─────────────────────── */
const revealEls = document.querySelectorAll(
  '.project-card, .skill-block, .contact-item, .tech-badge'
);

// Add initial hidden state via JS (no flash of unstyled content)
revealEls.forEach((el, i) => {
  el.style.opacity   = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = `opacity .5s ease ${(i % 4) * 0.08}s,
                          transform .5s ease ${(i % 4) * 0.08}s`;
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity   = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));
