/* ════════════════════════════════════════
   PORTFOLIO EDITOR — MAIN.JS
   Interactions, AOS, filter, form, etc.
════════════════════════════════════════ */

// ── 1. Navbar scroll ──────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ── 2. Hamburger / Mobile menu ────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  mobileMenu.style.display = mobileMenu.classList.contains('open') ? 'block' : 'none';
});

// Close mobile menu on link click
document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ── 3. Back to top ────────────────────
const backTop = document.getElementById('back-top');
window.addEventListener('scroll', () => {
  backTop.classList.toggle('visible', window.scrollY > 400);
});
backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── 4. Custom AOS (Animate On Scroll) ─
function initAOS() {
  const items = document.querySelectorAll('[data-aos]');
  const delays = {};
  items.forEach(el => {
    const delay = parseInt(el.getAttribute('data-aos-delay') || 0, 10);
    delays.set ? null : delays[el] = delay;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = parseInt(el.getAttribute('data-aos-delay') || 0, 10);
        setTimeout(() => {
          el.classList.add('aos-animate');
        }, delay);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.12 });

  items.forEach(el => observer.observe(el));
}
initAOS();

// ── 5. Project Filter ─────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const projCards  = document.querySelectorAll('.proj-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active btn
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    projCards.forEach(card => {
      const cats = card.getAttribute('data-category') || '';
      const visible = filter === 'all' || cats.includes(filter);
      card.style.transition = 'opacity .35s, transform .35s';
      if (visible) {
        card.style.opacity = '1';
        card.style.transform = '';
        card.style.pointerEvents = 'auto';
      } else {
        card.style.opacity = '0.15';
        card.style.transform = 'scale(0.95)';
        card.style.pointerEvents = 'none';
      }
    });
  });
});

// ── 6. Smooth hover parallax on proj cards ─
projCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-6px) scale(1.01) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ── 7. Contact form ───────────────────
function handleSubmit(e) {
  e.preventDefault();
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  const btn     = document.getElementById('send-msg-btn');

  // Simple loading state
  btn.textContent = 'Mengirim...';
  btn.style.opacity = '.7';
  btn.disabled = true;

  setTimeout(() => {
    form.style.display = 'none';
    success.classList.add('visible');
  }, 1200);
}

// ── 8. Smooth scroll for nav links ────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── 9. Active nav link highlight ──────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function highlightNav() {
  const scroll = window.scrollY + 120;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const bottom = top + sec.offsetHeight;
    if (scroll >= top && scroll < bottom) {
      const id = sec.getAttribute('id');
      navLinks.forEach(a => {
        a.classList.toggle('active-nav', a.getAttribute('href') === `#${id}`);
      });
    }
  });
}
window.addEventListener('scroll', highlightNav);

// Add active style via JS (since we can't rely on :active pseudo-class here)
const styleEl = document.createElement('style');
styleEl.textContent = `.nav-links a.active-nav { color: var(--text-primary); } .nav-links a.active-nav::after { transform: scaleX(1); }`;
document.head.appendChild(styleEl);

// ── 10. Ticker pause on hover ─────────
const ticker = document.querySelector('.ticker-track');
if (ticker) {
  ticker.addEventListener('mouseenter', () => { ticker.style.animationPlayState = 'paused'; });
  ticker.addEventListener('mouseleave', () => { ticker.style.animationPlayState = 'running'; });
}

// ── 11. Card click (placeholder for future links) ──
projCards.forEach(card => {
  card.addEventListener('click', () => {
    // Future: open project modal or link
    const title = card.querySelector('h3')?.textContent;
    console.log(`[Portfolio] Clicked: ${title} — link akan ditambahkan`);
  });
});

// ── 12. Scroll progress indicator ─────
const progressBar = document.createElement('div');
progressBar.style.cssText = `
  position: fixed; top: 0; left: 0; height: 2.5px; z-index: 200;
  background: linear-gradient(90deg, #8b5cf6, #ec4899, #f97316);
  width: 0; transition: width .1s;
  box-shadow: 0 0 8px rgba(139,92,246,.6);
`;
document.body.prepend(progressBar);

window.addEventListener('scroll', () => {
  const total = document.body.scrollHeight - window.innerHeight;
  const pct   = (window.scrollY / total) * 100;
  progressBar.style.width = pct + '%';
});

// ── 13. Typed text effect in hero ─────
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
  const roles = ['Editor', 'Designer', 'Creator', 'Storyteller'];
  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;
  const typed = heroTitle.querySelector('.typed-role');

  if (typed) {
    function typeEffect() {
      const word = roles[roleIdx];
      if (!deleting) {
        typed.textContent = word.substring(0, charIdx + 1);
        charIdx++;
        if (charIdx === word.length) {
          deleting = true;
          setTimeout(typeEffect, 2200);
          return;
        }
      } else {
        typed.textContent = word.substring(0, charIdx - 1);
        charIdx--;
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
        }
      }
      setTimeout(typeEffect, deleting ? 60 : 100);
    }
    typeEffect();
  }
}

console.log('%c🎬 Portfolio Editor — Loaded', 'color:#8b5cf6;font-size:14px;font-weight:700;');
