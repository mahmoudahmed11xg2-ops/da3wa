// # تعديل هنا: الموعد والدقائق للعد التنازلي
const TARGET_DATE_STRING = '2027-01-15T19:30:00';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Envelope opening logic
  const envelope = document.getElementById('einvite-envelope');
  if (envelope) {
    document.body.classList.add('env-locked');
    envelope.addEventListener('click', openEnvelope);
    envelope.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openEnvelope();
      }
    });

    function openEnvelope() {
      if (envelope.classList.contains('open')) return;
      envelope.classList.add('open');
      setTimeout(() => {
        document.body.classList.remove('env-locked');
      }, 1100);
      setTimeout(() => {
        envelope.classList.add('gone');
      }, 1900);
    }
  }

  // 2. Custom Cursor
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer) {
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    let mx = -100, my = -100, rx = -100, ry = -100;

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
    });

    function renderCursor() {
      if (dot && ring) {
        dot.style.left = `${mx}px`;
        dot.style.top = `${my}px`;
        rx += (mx - rx) * 0.12;
        ry += (my - ry) * 0.12;
        ring.style.left = `${rx}px`;
        ring.style.top = `${ry}px`;
      }
      requestAnimationFrame(renderCursor);
    }
    requestAnimationFrame(renderCursor);
  }

  // 3. Falling Petals Canvas
  const canvas = document.getElementById('petals');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    if (ctx) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      });

      const PETAL_COUNT = 28;
      const petalColors = ['#842435', '#511d29', '#B06B6B', '#EDE8D0', '#A68B52'];

      function createPetal(startY) {
        return {
          x: Math.random() * canvas.width,
          y: startY !== undefined ? startY : -20,
          size: Math.random() * 9 + 5,
          speed: Math.random() * 0.7 + 0.3,
          drift: (Math.random() - 0.5) * 0.6,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.04,
          color: petalColors[Math.floor(Math.random() * petalColors.length)],
          opacity: Math.random() * 0.5 + 0.2,
          sway: Math.random() * Math.PI * 2,
          swaySpeed: Math.random() * 0.015 + 0.005,
        };
      }

      const petals = [];
      for (let i = 0; i < PETAL_COUNT; i++) {
        petals.push(createPetal(i * (window.innerHeight / PETAL_COUNT)));
      }

      function drawPetal(p) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.8, -p.size * 0.8, p.size, p.size * 0.3, 0, p.size);
        ctx.bezierCurveTo(-p.size, p.size * 0.3, -p.size * 0.8, -p.size * 0.8, 0, -p.size);
        ctx.fill();
        ctx.restore();
      }

      function animatePetals() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        petals.forEach((p) => {
          p.y += p.speed;
          p.x += p.drift + Math.sin(p.sway) * 0.4;
          p.rot += p.rotSpeed;
          p.sway += p.swaySpeed;

          if (p.y > canvas.height + 20) {
            Object.assign(p, createPetal(-20));
          }
          drawPetal(p);
        });
        requestAnimationFrame(animatePetals);
      }
      requestAnimationFrame(animatePetals);
    }
  }

  // 4. Navbar Scroll
  const nav = document.querySelector('.einvite-nav');
  window.addEventListener('scroll', () => {
    if (nav) {
      if (window.scrollY > 60) {
        nav.classList.add('scrolled', 'bg-[#581c23]/90', 'backdrop-blur-md', 'py-3', 'shadow-lg');
        nav.classList.remove('bg-transparent', 'py-5');
      } else {
        nav.classList.remove('scrolled', 'bg-[#581c23]/90', 'backdrop-blur-md', 'py-3', 'shadow-lg');
        nav.classList.add('bg-transparent', 'py-5');
      }
    }
  });

  // Language Switcher
  const langBtns = document.querySelectorAll('.lang-btn');
  langBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      langBtns.forEach((b) => {
        b.classList.remove('bg-[var(--gold)]', 'text-[#581c23]', 'font-medium');
        b.classList.add('text-white', 'hover:bg-white/10');
      });
      const target = e.currentTarget;
      target.classList.add('bg-[var(--gold)]', 'text-[#581c23]', 'font-medium');
      target.classList.remove('text-white', 'hover:bg-white/10');
    });
  });

  // 5. Countdown Timer
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMinutes = document.getElementById('cd-minutes');
  const cdSeconds = document.getElementById('cd-seconds');

  if (cdDays && cdHours && cdMinutes && cdSeconds) {
    const targetDate = new Date(TARGET_DATE_STRING).getTime();

    function updateCountdown() {
      const diff = targetDate - Date.now();
      if (diff <= 0) {
        cdDays.textContent = '00';
        cdHours.textContent = '00';
        cdMinutes.textContent = '00';
        cdSeconds.textContent = '00';
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      cdDays.textContent = String(days).padStart(2, '0');
      cdHours.textContent = String(hours).padStart(2, '0');
      cdMinutes.textContent = String(minutes).padStart(2, '0');
      cdSeconds.textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // 6. FAQ Accordion
  const faqButtons = document.querySelectorAll('.faq-btn');
  faqButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const icon = btn.querySelector('.faq-icon');
      const isExpanded = item.classList.contains('active');

      document.querySelectorAll('.faq-item').forEach((i) => {
        i.classList.remove('active');
        const a = i.querySelector('.faq-answer');
        if (a) a.classList.add('hidden');
        const ic = i.querySelector('.faq-icon');
        if (ic) ic.classList.remove('rotate-180');
      });

      if (!isExpanded) {
        item.classList.add('active');
        if (answer) answer.classList.remove('hidden');
        if (icon) icon.classList.add('rotate-180');
      }
    });
  });

  // 7. RSVP Form
  const rsvpForm = document.getElementById('rsvp-form');
  const attendingYesBtn = document.getElementById('attending-yes');
  const attendingNoBtn = document.getElementById('attending-no');
  const partyGroup = document.getElementById('party-group');
  const rsvpSuccessYes = document.getElementById('rsvp-success-yes');
  const rsvpSuccessNo = document.getElementById('rsvp-success-no');
  let attendingChoice = 'yes';

  if (attendingYesBtn && attendingNoBtn) {
    attendingYesBtn.addEventListener('click', () => {
      attendingChoice = 'yes';
      attendingYesBtn.className = 'p-4 rounded-xl border text-sm font-medium transition-all cursor-pointer bg-[var(--gold)] text-[#581c23] border-[var(--gold)] font-semibold shadow-md';
      attendingNoBtn.className = 'p-4 rounded-xl border text-sm font-medium transition-all cursor-pointer border-white/20 text-white hover:bg-white/10';
      if (partyGroup) partyGroup.classList.remove('hidden');
    });

    attendingNoBtn.addEventListener('click', () => {
      attendingChoice = 'no';
      attendingNoBtn.className = 'p-4 rounded-xl border text-sm font-medium transition-all cursor-pointer bg-[var(--gold)] text-[#581c23] border-[var(--gold)] font-semibold shadow-md';
      attendingYesBtn.className = 'p-4 rounded-xl border text-sm font-medium transition-all cursor-pointer border-white/20 text-white hover:bg-white/10';
      if (partyGroup) partyGroup.classList.add('hidden');
    });
  }

  if (rsvpForm) {
    rsvpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = rsvpForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.textContent = 'جاري الإرسال…';
        submitBtn.disabled = true;
      }
      setTimeout(() => {
        rsvpForm.classList.add('hidden');
        if (attendingChoice === 'yes') {
          if (rsvpSuccessYes) rsvpSuccessYes.classList.remove('hidden');
        } else {
          if (rsvpSuccessNo) rsvpSuccessNo.classList.remove('hidden');
        }
      }, 800);
    });
  }

  // 8. Quick Nav
  const quickNavBtn = document.getElementById('quick-nav-toggle');
  const quickNavMenu = document.getElementById('quick-nav-menu');
  const quickNavIconClose = document.getElementById('qn-icon-close');
  const quickNavIconGrid = document.getElementById('qn-icon-grid');

  if (quickNavBtn && quickNavMenu) {
    quickNavBtn.addEventListener('click', () => {
      const isHidden = quickNavMenu.classList.contains('hidden');
      if (isHidden) {
        quickNavMenu.classList.remove('hidden');
        if (quickNavIconClose) quickNavIconClose.classList.remove('hidden');
        if (quickNavIconGrid) quickNavIconGrid.classList.add('hidden');
      } else {
        quickNavMenu.classList.add('hidden');
        if (quickNavIconClose) quickNavIconClose.classList.add('hidden');
        if (quickNavIconGrid) quickNavIconGrid.classList.remove('hidden');
      }
    });

    const menuItems = quickNavMenu.querySelectorAll('button[data-target]');
    menuItems.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetSection = btn.getAttribute('data-target');
        const el = document.querySelector(`[data-einvite-section="${targetSection}"]`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        quickNavMenu.classList.add('hidden');
        if (quickNavIconClose) quickNavIconClose.classList.add('hidden');
        if (quickNavIconGrid) quickNavIconGrid.classList.remove('hidden');
      });
    });
  }
});

// Scroll to next helper function
function scrollToNextSection(targetName) {
  const nextEl = document.querySelector(`[data-einvite-section="${targetName}"]`);
  if (nextEl) {
    nextEl.scrollIntoView({ behavior: 'smooth' });
  }
}
