/* ============================================================
   JOKI TUGAS.HY — VERSION 2 JAVASCRIPT
   3D Effects | Custom Cursor | Advanced Animations
   ============================================================ */

/* === CUSTOM CURSOR === */
const cursorDot  = document.createElement('div');
const cursorRing = document.createElement('div');
cursorDot.className  = 'cursor-dot';
cursorRing.className = 'cursor-ring';
document.body.appendChild(cursorDot);
document.body.appendChild(cursorRing);

let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left  = mouseX + 'px';
  cursorDot.style.top   = mouseY + 'px';
});

// Smooth ring follow
function animateCursor() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Hover effect on interactive elements
document.querySelectorAll('a, button, .step-card, .feature-card, .service-card-detail, .faq-question, .payment-card, .value-card, .team-card').forEach(el => {
  el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
  el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
});

// Hide on touch devices
if ('ontouchstart' in window) {
  cursorDot.style.display  = 'none';
  cursorRing.style.display = 'none';
}

/* === SCROLL PROGRESS === */
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
document.body.prepend(progressBar);

window.addEventListener('scroll', () => {
  const total   = document.documentElement.scrollHeight - window.innerHeight;
  const current = window.scrollY;
  progressBar.style.width = ((current / total) * 100) + '%';
}, { passive: true });

/* === SCROLL TO TOP === */
const scrollTopBtn = document.createElement('button');
scrollTopBtn.className = 'scroll-to-top';
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.setAttribute('aria-label', 'Kembali ke atas');
document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('active', window.scrollY > 300);
}, { passive: true });
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* === NAVBAR === */
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar?.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

/* === HAMBURGER === */
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');
if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

/* === 3D SCROLL REVEAL (Intersection Observer) === */
const revealClasses = [
  '.reveal-3d', '.reveal-left-3d', '.reveal-right-3d', '.reveal-scale-3d',
  '.scroll-reveal', '.scroll-reveal-left', '.scroll-reveal-right', '.scroll-reveal-scale'
];

const allRevealEls = document.querySelectorAll(revealClasses.join(', '));

const observer3D = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer3D.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

allRevealEls.forEach(el => observer3D.observe(el));

/* === STAGGER GRIDS === */
const staggerGrids = document.querySelectorAll(
  '.steps-grid, .features-grid, .services-grid, .values-grid, .team-grid, .stats-grid, .pricing-grid'
);
staggerGrids.forEach(grid => {
  const children = grid.querySelectorAll(':scope > *');
  children.forEach((child, i) => {
    if (!child.classList.contains('reveal-3d') &&
        !child.classList.contains('scroll-reveal')) {
      child.classList.add('reveal-3d');
      child.style.transitionDelay = `${i * 0.12}s`;
      observer3D.observe(child);
    }
  });
});

/* === 3D CARD TILT ON MOUSEMOVE === */
document.querySelectorAll('.step-card, .feature-card, .service-card-detail, .pricing-card, .value-card, .team-card, .stat-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width  / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -8;
    const rotY = ((x - cx) / cx) * 8;
    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px) scale(1.02)`;
    card.style.transition = 'transform 0.1s ease, box-shadow 0.3s ease, border-color 0.3s';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all 0.5s cubic-bezier(0.22,1,0.36,1)';
  });
});

/* === PARALLAX HERO === */
const hero = document.querySelector('.hero');
const heroGrid = document.querySelector('.hero-grid-overlay');
if (hero && heroGrid) {
  window.addEventListener('scroll', () => {
    if (window.scrollY < hero.offsetHeight * 1.3) {
      heroGrid.style.transform = `translateY(${window.scrollY * 0.25}px)`;
    }
  }, { passive: true });
}

/* === TYPEWRITER EFFECT for hero subtitle === */
const heroSubtitle = document.querySelector('.hero-subtitle');
if (heroSubtitle) {
  const text = heroSubtitle.textContent;
  heroSubtitle.textContent = '';
  heroSubtitle.style.opacity = '1';
  let i = 0;
  const typeTimer = setTimeout(() => {
    const typingInterval = setInterval(() => {
      heroSubtitle.textContent += text[i];
      i++;
      if (i >= text.length) clearInterval(typingInterval);
    }, 18);
  }, 1100);
}

/* === FAQ ACCORDION === */
document.querySelectorAll('.faq-question').forEach(q => {
  q.addEventListener('click', () => {
    const item   = q.parentElement;
    const isOpen = item.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach(f => f.classList.remove('active'));
    if (!isOpen) item.classList.add('active');
  });
});

/* === STATS COUNTER === */
function animateCounter(el) {
  const text   = el.textContent;
  const suffix = text.replace(/[0-9,.]/g, '');
  const target = parseInt(text.replace(/[^0-9]/g, ''));
  const dur    = 2000;
  const start  = performance.now();
  const tick = now => {
    const p  = Math.min((now - start) / dur, 1);
    const ep = 1 - Math.pow(1 - p, 4);
    el.textContent = Math.round(ep * target).toLocaleString('id-ID') + suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target);
      e.target.style.textShadow = '0 0 30px rgba(0,212,255,0.8)';
    }
  });
}, { threshold: 0.5 }).forEach
?? document.querySelectorAll('.stat-number').forEach(el => {
  new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        // Force observe, then unobserve
        e.target.__counted = true;
      }
    });
  }, { threshold: 0.5 }).observe(el);
});

/* === CONTACT FORM === */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn  = contactForm.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
    btn.disabled  = true;
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-check"></i> Terkirim!';
      btn.style.borderColor = '#00d4ff';
      btn.style.color = '#00d4ff';
      setTimeout(() => {
        btn.innerHTML = orig;
        btn.disabled  = false;
        btn.style = '';
        contactForm.reset();
      }, 2500);
    }, 1500);
  });
}

/* === GLITCH effect on click for nav logo === */
const logo = document.querySelector('.logo h1');
if (logo) {
  logo.addEventListener('click', () => {
    logo.style.animation = 'none';
    logo.style.textShadow = '-3px 0 #ff006e, 3px 0 #00d4ff';
    setTimeout(() => {
      logo.style.textShadow = '';
      logo.style.animation = '';
    }, 200);
  });
}

/* === PAYMENT FORM === */
const packageSelect   = document.getElementById('packageSelect');
const periodRadios    = document.querySelectorAll('input[name="period"]');
const packageNameEl   = document.getElementById('packageName');
const monthlyPriceEl  = document.getElementById('monthlyPrice');
const periodTextEl    = document.getElementById('periodText');
const discountEl      = document.getElementById('discount');
const totalPriceEl    = document.getElementById('totalPrice');

const packageNames = {
  '2500000':  'SD-SMP',
  '5000000':  'SMA-Perguruan Tinggi',
  '10000000': 'Office Work'
};

function updateOrderSummary() {
  if (!packageSelect) return;
  const base   = parseInt(packageSelect.value);
  const period = parseInt(document.querySelector('input[name="period"]:checked')?.value || 1);
  if (packageNameEl)  packageNameEl.textContent  = packageNames[packageSelect.value];
  if (monthlyPriceEl) monthlyPriceEl.textContent = 'Rp ' + base.toLocaleString('id-ID');
  let discount = period === 12 ? base * period * 0.2 : 0;
  if (periodTextEl) periodTextEl.textContent = period === 1 ? '1 Bulan' : '12 Bulan (Tahunan)';
  if (discountEl) {
    discountEl.textContent = discount > 0 ? '- Rp ' + discount.toLocaleString('id-ID') : 'Rp 0';
    discountEl.style.color = discount > 0 ? '#00d4ff' : '#3d4f6e';
  }
  const total = (base * period) - discount;
  if (totalPriceEl) totalPriceEl.textContent = 'Rp ' + total.toLocaleString('id-ID');
}

if (packageSelect) {
  packageSelect.addEventListener('change', updateOrderSummary);
  updateOrderSummary();
}
periodRadios.forEach(r => r.addEventListener('change', updateOrderSummary));

const paymentForm  = document.getElementById('paymentForm');
const paymentModal = document.getElementById('paymentModal');
const modalBody    = document.getElementById('modalBody');
const modalClose   = document.querySelector('.modal-close');

if (paymentForm) {
  paymentForm.addEventListener('submit', e => {
    e.preventDefault();
    const custName  = document.getElementById('custName')?.value || '';
    const selected  = document.querySelector('input[name="payment"]:checked');
    if (!selected) { alert('Silakan pilih metode pembayaran'); return; }
    const method    = selected.value;
    const pkgName   = packageNameEl?.textContent || '-';
    const totalAmt  = totalPriceEl?.textContent  || '-';
    const labels    = { dana:'DANA', gopay:'GoPay', shopeepay:'ShopeePay', bca:'Transfer BCA' };
    const lbl       = labels[method] || method;

    modalBody.innerHTML = `
      <div style="text-align:center;color:var(--text);">
        <div style="width:80px;height:80px;border:2px solid var(--cyan);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 1.5rem;box-shadow:0 0 30px var(--cyan-glow);font-size:2rem;">
          <i class="fas fa-check" style="color:var(--cyan);text-shadow:0 0 15px var(--cyan-glow);"></i>
        </div>
        <h2 style="font-family:Rajdhani,sans-serif;letter-spacing:3px;text-transform:uppercase;color:var(--cyan);text-shadow:0 0 20px var(--cyan-glow);margin-bottom:0.5rem;">ORDER CONFIRMED</h2>
        <p style="color:var(--text-dim);margin-bottom:1.5rem;">Pembayaran via <strong style="color:var(--cyan)">${lbl}</strong></p>
        <div style="background:var(--bg-2);border:1px solid var(--border);border-radius:10px;padding:1.25rem;margin-bottom:1.5rem;text-align:left;">
          <p style="margin-bottom:6px;color:var(--text-dim);font-size:.875rem;">PAKET: <strong style="color:var(--text)">${pkgName}</strong></p>
          <p style="margin-bottom:6px;color:var(--text-dim);font-size:.875rem;">TOTAL: <strong style="color:var(--cyan);text-shadow:0 0 8px var(--cyan-glow);">${totalAmt}</strong></p>
          <p style="color:var(--text-dim);font-size:.875rem;">PELANGGAN: <strong style="color:var(--text)">${custName}</strong></p>
        </div>
        <p style="color:var(--text-dim);font-size:.875rem;margin-bottom:1.5rem;">Kirim bukti pembayaran via WhatsApp untuk konfirmasi cepat.</p>
        <a href="https://wa.me/6289620682600?text=Halo,%20saya%20${encodeURIComponent(custName)}%20order%20${encodeURIComponent(pkgName)}%20via%20${lbl}%20sebesar%20${encodeURIComponent(totalAmt)}"
           target="_blank"
           style="display:inline-flex;align-items:center;gap:8px;padding:.75rem 2rem;background:transparent;color:#25d366;border:2px solid #25d366;border-radius:4px;text-decoration:none;font-family:Rajdhani,sans-serif;font-weight:700;letter-spacing:2px;text-transform:uppercase;transition:all .3s;font-size:.9rem;">
          <i class="fab fa-whatsapp"></i> KONFIRMASI SEKARANG
        </a>
      </div>`;
    paymentModal.style.display = 'block';
  });
}

if (modalClose) modalClose.addEventListener('click', () => { paymentModal.style.display = 'none'; });
window.addEventListener('click', e => { if (e.target === paymentModal) paymentModal.style.display = 'none'; });

const promoBtn = document.querySelector('.btn-promo');
if (promoBtn) {
  promoBtn.addEventListener('click', () => {
    const val = document.getElementById('promoInput')?.value.trim().toUpperCase();
    const promos = { 'JOKI10':'10%', 'JOKI20':'20%', 'WELCOME':'15%' };
    if (promos[val]) alert(`✅ Kode promo valid! Diskon ${promos[val]}`);
    else if (!val)    alert('Masukkan kode promo terlebih dahulu');
    else              alert('❌ Kode promo tidak valid');
  });
}

/* === SCAN LINE EFFECT on page load === */
const pageScanLine = document.createElement('div');
pageScanLine.style.cssText = `
  position:fixed;top:0;left:0;right:0;height:2px;
  background:linear-gradient(90deg,transparent,#00d4ff,transparent);
  z-index:99998;pointer-events:none;
  animation:scanOnce 1.2s ease-out forwards;
`;
document.head.insertAdjacentHTML('beforeend', `
  <style>
    @keyframes scanOnce {
      0%   { top:-5px; opacity:1; }
      100% { top:100vh; opacity:0; }
    }
  </style>
`);
document.body.appendChild(pageScanLine);
setTimeout(() => pageScanLine.remove(), 1400);

/* === ACTIVE NAV === */
const current = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-menu a').forEach(link => {
  if (link.getAttribute('href') === current) link.classList.add('active');
});
