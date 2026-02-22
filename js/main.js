/**
 * main.js — Scripts principais da Landing Page Financeira
 * Inclui: Navbar scroll, mobile menu, FAQ accordion,
 *         Intersection Observer para animações, e abertura do checkout
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ============================================================
     NAVBAR — comportamento ao scroll
     ============================================================ */
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });


  /* ============================================================
     MOBILE MENU
     ============================================================ */
  const burger  = document.querySelector('.navbar__burger');
  const mobileNav = document.querySelector('.mobile-nav');

  if (burger && mobileNav) {
    burger.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      burger.setAttribute('aria-expanded', isOpen);

      // Anima as 3 barras do hamburguer → X
      const bars = burger.querySelectorAll('span');
      if (isOpen) {
        bars[0].style.transform = 'translateY(7px) rotate(45deg)';
        bars[1].style.opacity   = '0';
        bars[2].style.transform = 'translateY(-7px) rotate(-45deg)';
      } else {
        bars[0].style.transform = '';
        bars[1].style.opacity   = '';
        bars[2].style.transform = '';
      }
    });

    // Fecha ao clicar em qualquer link do menu mobile
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        const bars = burger.querySelectorAll('span');
        bars[0].style.transform = bars[2].style.transform = '';
        bars[1].style.opacity = '';
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }


  /* ============================================================
     FAQ — Accordion
     ============================================================ */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Fecha todos
      faqItems.forEach(i => i.classList.remove('open'));

      // Abre o clicado (se não estava aberto)
      if (!isOpen) item.classList.add('open');
    });
  });


  /* ============================================================
     INTERSECTION OBSERVER — Animações ao entrar na viewport
     ============================================================ */
  const animatedEls = document.querySelectorAll('.animate-on-scroll');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          observer.unobserve(entry.target); // Anima só uma vez
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    animatedEls.forEach(el => observer.observe(el));
  } else {
    // Fallback para browsers sem suporte
    animatedEls.forEach(el => el.classList.add('animated'));
  }


  /* ============================================================
     SMOOTH SCROLL — links âncora
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = navbar.offsetHeight + 16;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  /* ============================================================
     CONTADOR ANIMADO — números de estatísticas
     ============================================================ */
  function animateCount(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1600;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current).toLocaleString('pt-BR') + (el.dataset.suffix || '');
      if (current >= target) clearInterval(timer);
    }, 16);
  }

  const countEls = document.querySelectorAll('[data-target]');
  if (countEls.length && 'IntersectionObserver' in window) {
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          countObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    countEls.forEach(el => countObserver.observe(el));
  }


  /* ============================================================
     PULSE NO CTA PRINCIPAL
     ============================================================ */
  // Aplica animação de pulso nos botões CTA principais com delay
  setTimeout(() => {
    document.querySelectorAll('.btn-primary.js-pulse').forEach(btn => {
      btn.classList.add('btn-pulse');
    });
  }, 1500);

});
