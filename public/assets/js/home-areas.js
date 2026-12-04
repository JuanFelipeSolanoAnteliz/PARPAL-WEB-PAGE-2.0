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
  const HOLD = 4000, TURN = 650;
  const wrap = value => (value % slides.length + slides.length) % slides.length;
  let current = 0, direction = 1, visible = false, focused = false, interacting = false, hovering = false, paused = false;
  let timer = null, animation = null, busy = false;
  let pointer = null, startX = 0, startY = 0, swiped = false;
  const allowed = () => visible && !paused && !hovering && !focused && !interacting && !document.hidden && !motion.matches;

  // Visible controls: previous, next, and a pause that stays paused until the visitor resumes.
  const es = root.dataset.lang === 'es';
  const label = {
    prev: es ? 'Área anterior' : 'Previous area', next: es ? 'Área siguiente' : 'Next area',
    pause: es ? 'Pausar el carrusel' : 'Pause carousel', play: es ? 'Reanudar el carrusel' : 'Resume carousel',
    group: es ? 'Controles del carrusel' : 'Carousel controls',
  };
  const icon = path => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">${path}</svg>`;
  const ICONS = {
    prev: icon('<path d="M20 12H5M11 5l-7 7 7 7"/>'), next: icon('<path d="M4 12h15M13 5l7 7-7 7"/>'),
    pause: icon('<path d="M8 5v14M16 5v14"/>'), play: icon('<path d="M7 5l12 7-12 7z"/>'),
  };
  const controls = document.createElement('div');
  controls.className = 'home-areas-controls'; controls.setAttribute('role', 'group'); controls.setAttribute('aria-label', label.group);
  const makeButton = (kind) => {
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'home-areas-control';
    button.setAttribute('aria-label', label[kind]); button.setAttribute('aria-controls', track.id); button.innerHTML = ICONS[kind];
    controls.append(button); return button;
  };
  const prevButton = makeButton('prev');
  const pauseButton = makeButton('pause');
  const nextButton = makeButton('next');
  root.querySelector('.home-areas-top').append(controls);
  function paintPause() {
    pauseButton.hidden = motion.matches;
    pauseButton.setAttribute('aria-label', paused ? label.play : label.pause);
    pauseButton.innerHTML = paused ? ICONS.play : ICONS.pause;
    // Announce slide changes only when they come from the visitor, not from autoplay.
    overlay.setAttribute('aria-live', allowed() ? 'off' : 'polite');
  }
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
    paintPause();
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
  function hold() { interacting = true; schedule(); }
  function release() { interacting = false; schedule(); }
  prevButton.addEventListener('click', () => step(-1));
  nextButton.addEventListener('click', () => step(1));
  pauseButton.addEventListener('click', () => { paused = !paused; schedule(); });
  // The mouse wheel always scrolls the page; hovering only holds the current area.
  stage.addEventListener('mouseenter', () => { hovering = true; schedule(); });
  stage.addEventListener('mouseleave', () => { hovering = false; schedule(); });
  // Horizontal swipe changes area. Vertical swipes belong to the page (touch-action: pan-y).
  stage.addEventListener('pointerdown', event => {
    if (event.isPrimary === false || event.pointerType === 'mouse') return;
    pointer = event.pointerId; startX = event.clientX; startY = event.clientY; swiped = false; hold();
  });
  stage.addEventListener('pointermove', event => {
    if (pointer !== event.pointerId || swiped) return;
    const dx = event.clientX - startX, dy = event.clientY - startY;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    swiped = true; step(dx < 0 ? 1 : -1);
  });
  const endPointer = event => {
    if (pointer !== event.pointerId) return;
    pointer = null; release();
  };
  window.addEventListener('pointerup', endPointer);
  window.addEventListener('pointercancel', endPointer);
  track.addEventListener('keydown', event => {
    const forward = event.key === 'ArrowDown' || event.key === 'ArrowRight';
    const back = event.key === 'ArrowUp' || event.key === 'ArrowLeft';
    if (!forward && !back) return;
    event.preventDefault(); step(forward ? 1 : -1);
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
