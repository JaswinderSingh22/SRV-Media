export function initHeroSlider() {
  const heroVisuals = document.querySelector('.hero__visuals');
  const toggleBtn = document.getElementById('slider-toggle');

  if (!heroVisuals) return;

  let isManualPaused = false;

  if (toggleBtn) {
    toggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      isManualPaused = !isManualPaused;

      if (isManualPaused) {
        heroVisuals.classList.add('is-paused');
        toggleBtn.innerHTML = '<span aria-hidden="true">▶</span>';
        toggleBtn.setAttribute('aria-label', 'Play gallery');
        toggleBtn.setAttribute('aria-pressed', 'true');
      } else {
        heroVisuals.classList.remove('is-paused');
        toggleBtn.innerHTML = '<span aria-hidden="true">II</span>';
        toggleBtn.setAttribute('aria-label', 'Pause gallery');
        toggleBtn.setAttribute('aria-pressed', 'false');
      }
    });

    heroVisuals.addEventListener('mouseenter', (e) => {
      if (e.target !== toggleBtn) {
        heroVisuals.classList.add('is-paused');
      }
    });

    heroVisuals.addEventListener('mouseleave', () => {
      if (!isManualPaused) {
        heroVisuals.classList.remove('is-paused');
      }
    });

    toggleBtn.addEventListener('mouseleave', () => {
      if (!isManualPaused) {
        heroVisuals.classList.remove('is-paused');
      }
    });
  }

  if (window.matchMedia('(max-width: 768px)').matches) {
    initMobileAutoplay(heroVisuals);
  }
}

function initMobileAutoplay(heroVisuals) {
  let autoplay = null;
  const delay = 3500;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  function startAutoplay() {
    if (autoplay) return;
    autoplay = setInterval(() => {
      heroVisuals.scrollBy({ left: heroVisuals.clientWidth * 0.6, behavior: 'smooth' });

      if (heroVisuals.scrollLeft + heroVisuals.clientWidth >= heroVisuals.scrollWidth - 10) {
        heroVisuals.scrollTo({ left: 0, behavior: 'smooth' });
      }
    }, delay);
  }

  function stopAutoplay() {
    clearInterval(autoplay);
    autoplay = null;
  }

  heroVisuals.addEventListener('touchstart', stopAutoplay, { passive: true });
  heroVisuals.addEventListener('touchend', startAutoplay, { passive: true });

  startAutoplay();
}
