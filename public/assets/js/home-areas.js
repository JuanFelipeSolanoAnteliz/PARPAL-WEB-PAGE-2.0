// Automatic photo chapters: a soft vertical reveal, with stationary reading time.
(() => {
  const root = document.querySelector('[data-home-areas]');
  if (!root) return;
  const track = root.querySelector('.home-areas-slides');
  const slides = [...track.children];
  if (slides.length < 2) return;
  const stage = document.createElement('div');
  stage.className = 'home-areas-stage'; track.before(stage); stage.append(track);
  const overlay = document.createElement('div'); overlay.className = 'home-areas-overlay';
  const panels = slides.map(slide => slide.querySelector('.home-area-panel'));
  panels.forEach(panel => overlay.append(panel)); stage.append(overlay);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  root.classList.add('is-ready'); track.tabIndex = 0;
  track.setAttribute('aria-roledescription', root.dataset.lang === 'es' ? 'carrusel vertical' : 'vertical carousel');
  track.querySelectorAll('img').forEach(image => { image.loading = 'eager'; });
  const HOLD = 4000, TURN = 650;
  const wrap = value => (value % slides.length + slides.length) % slides.length;
  let current = 0, direction = 1, visible = false, focused = false, interacting = false;
  let timer = null, releaseTimer = null, animation = null, busy = false, wheelActive = false;
  let pointer = null, startY = 0, swiped = false;
  const allowed = () => visible && !focused && !interacting && !document.hidden && !motion.matches;
  function paint() {
    slides.forEach((slide, i) => {
      slide.inert = i !== current;
      slide.setAttribute('aria-hidden', String(i !== current));
      slide.classList.toggle('is-active', i === current);
      panels[i].classList.toggle('is-active', i === current);
      panels[i].inert = i !== current; panels[i].setAttribute('aria-hidden', String(i !== current));
    });
    root.dataset.areaIndex = String(current);
  }
  function schedule() {
    clearTimeout(timer); timer = null;
    root.dataset.autoplay = allowed() ? 'playing' : 'paused';
    if (allowed() && !busy) timer = setTimeout(() => step(direction), HOLD);
  }
  async function step(sign) {
    if (busy) return;
    direction = sign; busy = true; clearTimeout(timer);
    const next = wrap(current + sign);
    const incoming = slides[next]; incoming.classList.add('is-entering');
    try {
      if (!motion.matches && incoming.animate) {
        animation = incoming.animate([{ clipPath: sign > 0 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], {
          duration: TURN, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards',
        });
        await animation.finished.catch(() => {});
      }
      current = next;
      paint(); incoming.classList.toggle('is-entering', false);
      animation?.cancel(); animation = null;
    } finally { busy = false; schedule(); }
  }
  function hold() { interacting = true; clearTimeout(releaseTimer); schedule(); }
  function release() { interacting = false; schedule(); }
  stage.addEventListener('wheel', event => {
    if (!event.deltaY || event.ctrlKey) return;
    event.preventDefault(); hold(); direction = Math.sign(event.deltaY);
    if (!wheelActive) { wheelActive = true; step(direction); }
    releaseTimer = setTimeout(() => { wheelActive = false; release(); }, 200);
  }, { passive: false });
  stage.addEventListener('pointerdown', event => {
    if (event.isPrimary === false) return;
    pointer = event.pointerId; startY = event.clientY; swiped = false; hold();
  });
  stage.addEventListener('pointermove', event => {
    if (pointer !== event.pointerId || swiped || Math.abs(event.clientY - startY) < 28) return;
    swiped = true; stage.setPointerCapture?.(pointer);
    direction = event.clientY < startY ? 1 : -1; step(direction);
  });
  const endPointer = event => {
    if (pointer !== event.pointerId) return;
    pointer = null; release();
  };
  window.addEventListener('pointerup', endPointer);
  stage.addEventListener('pointercancel', endPointer);
  track.addEventListener('keydown', event => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault(); step(event.key === 'ArrowDown' ? 1 : -1);
  });
  root.addEventListener('focusin', event => { focused = event.target.matches(':focus-visible'); schedule(); });
  root.addEventListener('focusout', () => queueMicrotask(() => {
    focused = root.contains(document.activeElement) && document.activeElement.matches(':focus-visible'); schedule();
  }));
  function visibilityChanged() {
    if (document.hidden || motion.matches || !visible) animation?.finish();
    schedule();
  }
  document.addEventListener('visibilitychange', visibilityChanged);
  motion.addEventListener('change', visibilityChanged);
  paint();
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => { visible = entries[0].isIntersecting; visibilityChanged(); }, { threshold: .1 }).observe(stage);
  } else { visible = true; schedule(); }
})();
