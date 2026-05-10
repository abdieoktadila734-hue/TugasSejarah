// === NAVBAR SCROLL EFFECT ===
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// === MOBILE MENU TOGGLE ===
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    menuToggle.textContent = mobileMenu.classList.contains('open') ? '✕' : '☰';
  });

  // Tutup menu saat klik link
  document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      if (menuToggle) menuToggle.textContent = '☰';
    });
  });

  // Tutup menu saat klik di luar
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.classList.remove('open');
      if (menuToggle) menuToggle.textContent = '☰';
    }
  });
}

// === SMOOTH SCROLL UNTUK SEMUA ANCHOR ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
      
      // Tutup mobile menu jika terbuka
      if (mobileMenu && mobileMenu.classList.contains('open')) {
        mobileMenu.classList.remove('open');
        if (menuToggle) menuToggle.textContent = '☰';
      }
    }
  });
});

// === SCROLL REVEAL ANIMATION ===
const revealItems = document.querySelectorAll(
  '.akulturasi-card, .fakta-card, .makna-card, .timeline-singkat-item, ' +
  '.perbandingan-item, .comparison-row, .kue-cerita p, .penutup-konten p, ' +
  '.quote-box, .hero-quote, .timeline-item, .tl-item'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '0';
      entry.target.style.transform = 'translateY(25px)';
      entry.target.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

revealItems.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(25px)';
  revealObserver.observe(el);
});

// === NASTAR BALLS FLOAT ANIMATION ===
const nastarBalls = document.querySelectorAll('.nastar-bulet');
nastarBalls.forEach((ball, idx) => {
  const duration = 2 + (idx * 0.2);
  const delay = idx * 0.15;
  ball.style.animation = `floatNastar ${duration}s ease-in-out infinite`;
  ball.style.animationDelay = `${delay}s`;
});

// === KASTENGEL STICKS WIGGLE ON HOVER ===
const kastengelSticks = document.querySelectorAll('.kastengel-stik');
kastengelSticks.forEach(stick => {
  stick.addEventListener('mouseenter', () => {
    stick.style.transform = 'translateX(8px)';
    stick.style.transition = 'transform 0.2s ease';
  });
  stick.addEventListener('mouseleave', () => {
    stick.style.transform = 'translateX(0)';
  });
});

// === HIGHLIGHT ACTIVE NAVIGATION ===
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

function highlightActiveNav() {
  let current = '';
  const scrollPos = window.scrollY + 200;
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionBottom = sectionTop + section.offsetHeight;
    if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href').substring(1);
    if (href === current) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

window.addEventListener('scroll', highlightActiveNav);
highlightActiveNav();

// === PARALLAX EFFECT UNTUK STAMP ===
const stamp = document.querySelector('.hero-stamp');
if (stamp) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    stamp.style.transform = `translateY(calc(-50% + ${scrolled * 0.1}px)) rotate(12deg)`;
  });
}

// === COUNTER ANIMATION UNTUK FAKTA NOMOR ===
const factNumbers = document.querySelectorAll('.fakta-nomor');
const numberObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const element = entry.target;
      const text = element.innerText;
      element.style.opacity = '1';
      element.style.transform = 'scale(1)';
      element.style.transition = 'all 0.3s ease';
      numberObserver.unobserve(element);
    }
  });
}, { threshold: 0.5 });

factNumbers.forEach(num => {
  num.style.opacity = '0.7';
  num.style.transform = 'scale(0.95)';
  numberObserver.observe(num);
});

// === TAMBAHKAN KEYFRAMES ANIMASI ===
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes floatNastar {
    0%, 100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-8px);
    }
  }
  
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes pulse {
    0%, 100% {
      opacity: 0.5;
    }
    50% {
      opacity: 1;
    }
  }
`;
document.head.appendChild(styleSheet);

// === LOGO HOVER EFFECT ===
const logo = document.querySelector('.logo');
if (logo) {
  logo.addEventListener('mouseenter', () => {
    logo.style.letterSpacing = '4px';
  });
  logo.addEventListener('mouseleave', () => {
    logo.style.letterSpacing = '2px';
  });
}

// === CTA BUTTON CLICK FEEDBACK ===
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
  ctaButton.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector('#latar');
    if (target) {
      const navHeight = navbar.offsetHeight;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  });
}

// === KASTENGEL GROUP HOVER EFFECT ===
const kastengelGroup = document.querySelector('.kastengel-group');
if (kastengelGroup) {
  kastengelGroup.addEventListener('mouseenter', () => {
    const sticks = document.querySelectorAll('.kastengel-stik');
    sticks.forEach((stick, i) => {
      setTimeout(() => {
        stick.style.transform = 'translateX(6px)';
      }, i * 50);
    });
  });
  kastengelGroup.addEventListener('mouseleave', () => {
    const sticks = document.querySelectorAll('.kastengel-stik');
    sticks.forEach(stick => {
      stick.style.transform = 'translateX(0)';
    });
  });
}

// === NASTAR GROUP HOVER EFFECT ===
const nastarGroup = document.querySelector('.nastar-group');
if (nastarGroup) {
  nastarGroup.addEventListener('mouseenter', () => {
    const balls = document.querySelectorAll('.nastar-bulet');
    balls.forEach((ball, i) => {
      setTimeout(() => {
        ball.style.transform = 'scale(1.1)';
      }, i * 30);
    });
  });
  nastarGroup.addEventListener('mouseleave', () => {
    const balls = document.querySelectorAll('.nastar-bulet');
    balls.forEach(ball => {
      ball.style.transform = 'scale(1)';
    });
  });
}

// === WELCOME CONSOLE MESSAGE ===
console.log('%c✨ Tugas Sejarah — Nastar & Kastengel ✨', 'color: #c6893a; font-size: 16px; font-family: monospace;');
console.log('%cSelamat membaca! Jangan lupa pelajari akulturasi budayanya ya!', 'color: #a08360; font-size: 12px;');