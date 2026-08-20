/**
 * NextGen Ifty — Portfolio Interactive Engine
 * Handles animations, dynamic rendering, modals, counters, sliders, and form submission.
 */

document.addEventListener('DOMContentLoaded', () => {
  initCanvasBackground();
  initHeaderAndNav();
  initTypewriter();
  initStatsCounters();
  initServices();
  initPortfolio();
  initTestimonials();
  initContactForm();
  initModals();
  initScrollspy();
  initLiveClock();
});

/* ==========================================================================
   1. CANVAS PARTICLES & GLOWING MESH
   ========================================================================== */
function initCanvasBackground() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  const mouse = { x: null, y: null, radius: 120 };

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  const particleCount = Math.min(Math.floor(window.innerWidth / 22), 55);

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2 + 0.8;
      this.speedX = (Math.random() - 0.5) * 0.45;
      this.speedY = (Math.random() - 0.5) * 0.45;
      this.color = Math.random() > 0.4 ? 'rgba(56, 189, 248, ' : 'rgba(99, 102, 241, ';
      this.opacity = Math.random() * 0.4 + 0.15;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x < 0 || this.x > width) this.speedX *= -1;
      if (this.y < 0 || this.y > height) this.speedY *= -1;

      // Mouse repulsion/attraction subtle reaction
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          this.x -= (dx / distance) * force * 1.5;
          this.y -= (dy / distance) * force * 1.5;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `${this.color}${this.opacity})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Draw connecting lines between nearby particles
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        const dx = particles[a].x - particles[b].x;
        const dy = particles[a].y - particles[b].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          const alpha = (1 - dist / 130) * 0.12;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
          ctx.lineWidth = 0.75;
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
      particles[a].update();
      particles[a].draw();
    }

    requestAnimationFrame(animate);
  }
  animate();
}

/* ==========================================================================
   2. HEADER, MOBILE NAV & SCROLL PROGRESS
   ========================================================================== */
function initHeaderAndNav() {
  const header = document.querySelector('.site-header');
  const scrollProgress = document.getElementById('scroll-progress');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  const backToTop = document.querySelector('.back-to-top-btn');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollY / docHeight) * 100;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    if (scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    if (backToTop) {
      if (scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }
  });

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const icon = mobileToggle.querySelector('i') || mobileToggle;
      const isOpen = navLinks.classList.contains('open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });

    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !mobileToggle.contains(e.target)) {
        navLinks.classList.remove('open');
      }
    });
  }

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ==========================================================================
   3. TYPEWRITER EFFECT
   ========================================================================== */
function initTypewriter() {
  const typewriterElem = document.getElementById('typewriter-text');
  if (!typewriterElem) return;

  const roles = [
    "Senior UI/UX Designer",
    "Digital Growth Strategist",
    "Brand Identity Architect",
    "Creative Director"
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let delay = 120;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typewriterElem.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      delay = 60;
    } else {
      typewriterElem.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      delay = 120;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      delay = 2000; // Pause at end of text
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }

  setTimeout(type, 800);
}

/* ==========================================================================
   4. STATS ANIMATED COUNTERS
   ========================================================================== */
function initStatsCounters() {
  const counters = document.querySelectorAll('.counter-value');
  let hasAnimated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated) {
        hasAnimated = true;
        counters.forEach(counter => {
          const target = parseFloat(counter.getAttribute('data-target'));
          const prefix = counter.getAttribute('data-prefix') || '';
          const suffix = counter.getAttribute('data-suffix') || '';
          const isDecimal = target % 1 !== 0;
          const duration = 2000;
          const start = 0;
          const startTime = performance.now();

          function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentVal = start + (target - start) * easeOut;

            counter.textContent = prefix + (isDecimal ? currentVal.toFixed(1) : Math.floor(currentVal)) + suffix;

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              counter.textContent = prefix + (isDecimal ? target.toFixed(1) : target) + suffix;
            }
          }

          requestAnimationFrame(updateCounter);
        });
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.querySelector('.about-section');
  if (statsSection) {
    observer.observe(statsSection);
  }
}

/* ==========================================================================
   5. SERVICES SECTION RENDER & INQUIRY
   ========================================================================== */
function initServices() {
  const container = document.getElementById('services-grid');
  if (!container || !PORTFOLIO_DATA.services) return;

  const icons = {
    palette: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`,
    layout: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>`,
    'trending-up': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
    code: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`
  };

  const checkIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;

  container.innerHTML = PORTFOLIO_DATA.services.map(s => `
    <div class="service-card" data-service-id="${s.id}">
      <div>
        <div class="service-top">
          <div class="service-icon-box">
            ${icons[s.icon] || icons.palette}
          </div>
          <span class="service-badge">${s.badge}</span>
        </div>
        <h3 class="service-title">${s.title}</h3>
        <p class="service-desc">${s.description}</p>
        <ul class="deliverables-list">
          ${s.deliverables.map(d => `<li>${checkIcon} <span>${d}</span></li>`).join('')}
        </ul>
      </div>
      <div class="service-footer">
        <div class="tools-tags">
          ${s.tools.map(t => `<span class="tool-tag">${t}</span>`).join('')}
        </div>
        <button class="service-cta-btn" onclick="preselectService('${s.title}')">
          Inquire <span>&rarr;</span>
        </button>
      </div>
    </div>
  `).join('');
}

window.preselectService = function (serviceTitle) {
  const contactSection = document.getElementById('contact');
  const serviceSelect = document.getElementById('project-type');
  if (serviceSelect) {
    for (let opt of serviceSelect.options) {
      if (opt.text.toLowerCase().includes(serviceTitle.toLowerCase().split(' ')[0])) {
        serviceSelect.value = opt.value;
        break;
      }
    }
  }
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' });
  }
};

/* ==========================================================================
   6. PORTFOLIO & FILTERABLE GALLERY
   ========================================================================== */
function initPortfolio() {
  const grid = document.getElementById('projects-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (!grid || !PORTFOLIO_DATA.projects) return;

  function renderProjects(filter = 'all') {
    const filtered = filter === 'all'
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter(p => p.category === filter);

    grid.innerHTML = filtered.map(p => `
      <div class="project-card" data-id="${p.id}" onclick="openCaseStudyModal('${p.id}')">
        <div class="project-preview">
          <span class="project-category-badge">${p.categoryLabel}</span>
          <span class="project-client-badge">${p.client}</span>
          
          <div class="mockup-canvas-wrapper">
            ${generateMockupSVG(p.imageType, p.title)}
          </div>

          <div class="project-overlay">
            <button class="btn btn-primary btn-sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              View Case Study
            </button>
          </div>
        </div>

        <div class="project-body">
          <div>
            <h3 class="project-title">${p.title}</h3>
            <p class="project-summary">${p.summary}</p>
            <div class="project-metrics-row">
              <span class="metric-pill">${p.metrics.metric1}</span>
              <span class="metric-pill">${p.metrics.metric2}</span>
              <span class="metric-pill">${p.metrics.metric3}</span>
            </div>
          </div>
          <div>
            <div class="project-tags">
              ${p.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
            </div>
            <div class="project-action-link">
              Read In-Depth Case Study
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }

  renderProjects('all');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filterValue = btn.getAttribute('data-filter');
      renderProjects(filterValue);
    });
  });
}

/**
 * Generate rich responsive SVG artwork for project card previews
 */
function generateMockupSVG(type, title) {
  if (type === 'fintech') {
    return `
      <svg width="100%" height="100%" viewBox="0 0 380 240" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="380" height="240" fill="#0B132B"/>
        <!-- Phone Device Frame -->
        <g transform="translate(100, 20)">
          <rect width="180" height="220" rx="20" fill="#0F172A" stroke="#38BDF8" stroke-width="1.5" stroke-opacity="0.5"/>
          <rect x="50" y="8" width="80" height="10" rx="5" fill="#1E293B"/>
          <!-- Card Widget -->
          <rect x="15" y="32" width="150" height="85" rx="12" fill="url(#fintech-grad)"/>
          <text x="25" y="55" fill="#FFFFFF" font-size="10" font-weight="bold" font-family="sans-serif">ApexPay Black</text>
          <text x="25" y="95" fill="#E2E8F0" font-size="14" font-weight="bold" font-family="monospace">$84,329.50</text>
          <!-- Sparkline Chart -->
          <path d="M20 160 Q 50 130, 90 145 T 160 120" stroke="#10B981" stroke-width="2.5" fill="none"/>
          <circle cx="160" cy="120" r="4" fill="#10B981"/>
          <!-- Action Buttons -->
          <rect x="20" y="175" width="40" height="28" rx="8" fill="#1E293B"/>
          <rect x="70" y="175" width="40" height="28" rx="8" fill="#1E293B"/>
          <rect x="120" y="175" width="40" height="28" rx="8" fill="#38BDF8"/>
        </g>
        <defs>
          <linearGradient id="fintech-grad" x1="0" y1="0" x2="150" y2="85" gradientUnits="userSpaceOnUse">
            <stop stop-color="#2563EB"/>
            <stop offset="1" stop-color="#06B6D4"/>
          </linearGradient>
        </defs>
      </svg>
    `;
  } else if (type === 'branding') {
    return `
      <svg width="100%" height="100%" viewBox="0 0 380 240" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="380" height="240" fill="#181311"/>
        <g transform="translate(60, 30)">
          <!-- Luxury Cosmetic Bottle / Box -->
          <rect x="40" y="20" width="80" height="150" rx="8" fill="#2E201B" stroke="#D97706" stroke-width="1.2"/>
          <text x="80" y="65" fill="#FDE68A" font-size="10" letter-spacing="2" font-family="serif" text-anchor="middle">AURORA</text>
          <text x="80" y="80" fill="#D97706" font-size="7" letter-spacing="1" font-family="sans-serif" text-anchor="middle">ORGANIC BOTANICALS</text>
          <line x1="60" y1="95" x2="100" y2="95" stroke="#D97706" stroke-width="0.8"/>
          <circle cx="80" cy="120" r="14" stroke="#FDE68A" stroke-width="1" stroke-dasharray="2 2"/>
          
          <!-- Secondary Jar -->
          <rect x="140" y="80" width="85" height="90" rx="10" fill="#3D2922" stroke="#F59E0B" stroke-width="1.2"/>
          <rect x="150" y="65" width="65" height="15" rx="4" fill="#D97706"/>
          <text x="182" y="125" fill="#FDE68A" font-size="9" letter-spacing="2" font-family="serif" text-anchor="middle">CREAM NO. 4</text>
        </g>
      </svg>
    `;
  } else if (type === 'marketing') {
    return `
      <svg width="100%" height="100%" viewBox="0 0 380 240" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="380" height="240" fill="#0C101F"/>
        <g transform="translate(50, 25)">
          <!-- Ad Creative Multi-Cards Stack -->
          <rect x="40" y="10" width="200" height="170" rx="12" fill="#1E1B4B" stroke="#818CF8" stroke-width="1.5"/>
          <rect x="55" y="25" width="170" height="85" rx="8" fill="#312E81"/>
          <!-- Bar Graph Surge -->
          <rect x="70" y="80" width="16" height="20" rx="3" fill="#6366F1"/>
          <rect x="95" y="65" width="16" height="35" rx="3" fill="#818CF8"/>
          <rect x="120" y="50" width="16" height="50" rx="3" fill="#A78BFA"/>
          <rect x="145" y="35" width="16" height="65" rx="3" fill="#38BDF8"/>
          <rect x="170" y="25" width="16" height="75" rx="3" fill="#10B981"/>
          
          <text x="55" y="130" fill="#FFFFFF" font-size="12" font-weight="bold" font-family="sans-serif">ScaleFlow Campaign</text>
          <text x="55" y="146" fill="#A5B4FC" font-size="9" font-family="sans-serif">ROAS +380% • CPA -42%</text>
          <rect x="175" y="145" width="50" height="22" rx="11" fill="#38BDF8"/>
          <text x="200" y="160" fill="#0F172A" font-size="8" font-weight="bold" font-family="sans-serif" text-anchor="middle">Book Demo</text>
        </g>
      </svg>
    `;
  } else if (type === 'dashboard') {
    return `
      <svg width="100%" height="100%" viewBox="0 0 380 240" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="380" height="240" fill="#0A0F1D"/>
        <g transform="translate(30, 20)">
          <!-- Browser / Dashboard Canvas -->
          <rect width="320" height="200" rx="10" fill="#111827" stroke="#374151" stroke-width="1.2"/>
          <rect x="0" y="0" width="320" height="24" rx="10" fill="#1F2937"/>
          <circle cx="15" cy="12" r="3.5" fill="#EF4444"/>
          <circle cx="28" cy="12" r="3.5" fill="#F59E0B"/>
          <circle cx="41" cy="12" r="3.5" fill="#10B981"/>
          
          <!-- Mini Sidebar & Content -->
          <rect x="8" y="32" width="45" height="155" rx="6" fill="#1F2937"/>
          <rect x="62" y="32" width="120" height="70" rx="6" fill="#1E293B"/>
          <rect x="190" y="32" width="120" height="70" rx="6" fill="#1E293B"/>
          <!-- Telemetry Wave -->
          <path d="M70 85 C 90 55, 120 90, 140 60 S 170 70, 175 50" stroke="#38BDF8" stroke-width="2" fill="none"/>
          <rect x="62" y="110" width="248" height="78" rx="6" fill="#1E293B"/>
          <line x1="75" y1="140" x2="295" y2="140" stroke="#334155" stroke-width="1"/>
          <line x1="75" y1="165" x2="295" y2="165" stroke="#334155" stroke-width="1"/>
        </g>
      </svg>
    `;
  } else {
    return `
      <svg width="100%" height="100%" viewBox="0 0 380 240" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="380" height="240" fill="#0B1120"/>
        <circle cx="190" cy="120" r="70" fill="url(#default-grad)" opacity="0.3"/>
        <text x="190" y="125" fill="#38BDF8" font-size="14" font-weight="bold" font-family="sans-serif" text-anchor="middle">Project Showcase</text>
        <defs>
          <radialGradient id="default-grad" cx="50%" cy="50%" r="50%">
            <stop stop-color="#38BDF8"/>
            <stop offset="100%" stop-color="#0B1120" stop-opacity="0"/>
          </radialGradient>
        </defs>
      </svg>
    `;
  }
}

/* ==========================================================================
   7. TESTIMONIALS SLIDER & MARQUEE
   ========================================================================== */
function initTestimonials() {
  const track = document.querySelector('.testimonial-track');
  const dotsContainer = document.querySelector('.slider-dots');
  const prevBtn = document.querySelector('.slider-btn.prev');
  const nextBtn = document.querySelector('.slider-btn.next');
  const marqueeTrack = document.querySelector('.marquee-track');

  if (!track || !PORTFOLIO_DATA.testimonials) return;

  // Render Testimonials
  track.innerHTML = PORTFOLIO_DATA.testimonials.map(t => `
    <div class="testimonial-slide">
      <div class="testimonial-card">
        <span class="quote-icon">&ldquo;</span>
        <div class="stars-row">
          ${'★'.repeat(t.rating)}
        </div>
        <p class="testimonial-quote">"${t.quote}"</p>
        <div class="testimonial-author-row">
          <div class="author-avatar">${t.avatarInitials}</div>
          <div class="author-info">
            <span class="author-name">
              ${t.name} <span class="author-flag" title="${t.country}">${t.flag}</span>
            </span>
            <span class="author-role">${t.role}</span>
            <span class="author-company">${t.company}</span>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  // Render Dots
  if (dotsContainer) {
    dotsContainer.innerHTML = PORTFOLIO_DATA.testimonials.map((_, i) => `
      <button class="slider-dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="Go to slide ${i + 1}"></button>
    `).join('');
  }

  // Slider State
  let currentIndex = 0;
  const totalSlides = PORTFOLIO_DATA.testimonials.length;
  let autoPlayTimer;

  function updateSlider() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    if (dotsContainer) {
      const dots = dotsContainer.querySelectorAll('.slider-dot');
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentIndex);
      });
    }
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateSlider();
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlider();
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoPlayTimer = setInterval(nextSlide, 6500);
  }

  function stopAutoPlay() {
    if (autoPlayTimer) clearInterval(autoPlayTimer);
  }

  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startAutoPlay(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startAutoPlay(); });

  if (dotsContainer) {
    dotsContainer.querySelectorAll('.slider-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        currentIndex = parseInt(dot.getAttribute('data-index'), 10);
        updateSlider();
        startAutoPlay();
      });
    });
  }

  track.addEventListener('mouseenter', stopAutoPlay);
  track.addEventListener('mouseleave', startAutoPlay);
  startAutoPlay();

  // Render Logo Marquee
  if (marqueeTrack && PORTFOLIO_DATA.clientLogos) {
    const logos = [...PORTFOLIO_DATA.clientLogos, ...PORTFOLIO_DATA.clientLogos]; // Duplicate for seamless infinite loop
    marqueeTrack.innerHTML = logos.map(l => `
      <div class="marquee-item">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
        <div>
          <div class="marquee-brand">${l.name}</div>
          <div class="marquee-sub">${l.subtitle}</div>
        </div>
      </div>
    `).join('');
  }
}

/* ==========================================================================
   8. CONTACT FORM SUBMISSION & FEEDBACK
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('portfolio-contact-form');
  const copyEmailBtn = document.getElementById('copy-email-btn');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('user-name').value.trim();
      const email = document.getElementById('user-email').value.trim();
      const projectType = document.getElementById('project-type').value;
      const budget = document.getElementById('project-budget').value;
      const message = document.getElementById('user-message').value.trim();
      const submitBtn = form.querySelector('button[type="submit"]');

      if (!name || !email || !message) {
        showToast('Please fill out all required fields.', 'error');
        return;
      }

      // Show loading state
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = `
        <svg class="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10" stroke-opacity="0.25"/>
          <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"/>
        </svg> Sending Proposal...
      `;
      submitBtn.disabled = true;

      // Simulate API transmission
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        form.reset();
        showToast(`Thank you, ${name}! Your inquiry has been sent. NextGen Ifty will reply within 12 hours.`, 'success');
      }, 1200);
    });
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const emailText = PORTFOLIO_DATA.profile.email;
      navigator.clipboard.writeText(emailText).then(() => {
        copyEmailBtn.textContent = 'Copied!';
        showToast('Email address copied to clipboard!', 'success');
        setTimeout(() => {
          copyEmailBtn.textContent = 'Copy';
        }, 2500);
      });
    });
  }
}

/* ==========================================================================
   9. MODALS (CASE STUDY & CV VIEWER)
   ========================================================================== */
function initModals() {
  const caseModal = document.getElementById('case-study-modal');
  const cvModal = document.getElementById('cv-modal');

  // Close modals on background click or close button
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal);
      }
    });

    const closeBtn = modal.querySelector('.modal-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => closeModal(modal));
    }
  });

  // ESC key closes active modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach(m => closeModal(m));
    }
  });

  // CV Trigger
  const cvBtns = document.querySelectorAll('.trigger-cv-modal');
  cvBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openCVModal();
    });
  });
}

function openModal(modal) {
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

window.openCaseStudyModal = function (projectId) {
  const project = PORTFOLIO_DATA.projects.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById('case-study-modal');
  const titleElem = document.getElementById('case-modal-title');
  const categoryElem = document.getElementById('case-modal-category');
  const bodyElem = document.getElementById('case-modal-body');

  titleElem.textContent = project.title;
  categoryElem.textContent = `${project.categoryLabel} • ${project.client} (${project.year})`;

  bodyElem.innerHTML = `
    <div class="case-metrics-grid">
      <div class="case-metric-box">
        <span class="val">${project.metrics.metric1}</span>
        <span class="lbl">Primary Impact</span>
      </div>
      <div class="case-metric-box">
        <span class="val">${project.metrics.metric2}</span>
        <span class="lbl">Benchmark</span>
      </div>
      <div class="case-metric-box">
        <span class="val">${project.metrics.metric3}</span>
        <span class="lbl">Efficiency</span>
      </div>
    </div>

    <div>
      <h4 class="case-section-title">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        Executive Overview
      </h4>
      <p class="case-text">${project.caseStudy.overview}</p>
    </div>

    <div>
      <h4 class="case-section-title">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
        The Core Challenge
      </h4>
      <p class="case-text">${project.caseStudy.problem}</p>
    </div>

    <div>
      <h4 class="case-section-title">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
        The Solution & Design Execution
      </h4>
      <p class="case-text">${project.caseStudy.solution}</p>
    </div>

    <div>
      <h4 class="case-section-title">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>
        Key Deliverables
      </h4>
      <ul class="deliverables-list">
        ${project.caseStudy.deliverables.map(d => `
          <li>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
            <span>${d}</span>
          </li>
        `).join('')}
      </ul>
    </div>

    <div class="case-testimonial-callout">
      <p>"${project.caseStudy.testimonialQuote}"</p>
      <div style="margin-top: 0.5rem; font-size: 0.85rem; font-weight: 700; color: var(--accent-cyan);">
        — ${project.caseStudy.testimonialAuthor}
      </div>
    </div>
  `;

  openModal(modal);
};

function openCVModal() {
  const modal = document.getElementById('cv-modal');
  openModal(modal);
}

window.downloadSimulatedCV = function () {
  showToast('Downloading NextGen_Ifty_Senior_Designer_CV.pdf...', 'success');
  setTimeout(() => {
    window.print();
  }, 600);
};

/* ==========================================================================
   10. SCROLLSPY
   ========================================================================== */
function initScrollspy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   11. TOAST NOTIFICATION UTILITY
   ========================================================================== */
function showToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;

  const icon = type === 'success'
    ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`
    : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;

  toast.innerHTML = `
    ${icon}
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-30px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

/* ==========================================================================
   12. LIVE TIMEZONE CLOCK
   ========================================================================== */
function initLiveClock() {
  const clockElem = document.getElementById('live-time');
  if (!clockElem) return;

  function updateTime() {
    const now = new Date();
    // Format UTC+6 (Bangladesh Standard Time / Local)
    const options = { timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };
    const timeStr = now.toLocaleTimeString('en-US', options);
    clockElem.textContent = `${timeStr} (UTC+6 / Rajbari)`;
  }

  updateTime();
  setInterval(updateTime, 1000);
}
