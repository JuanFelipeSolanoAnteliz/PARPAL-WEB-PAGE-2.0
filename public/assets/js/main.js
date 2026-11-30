const toggle = document.querySelector('[data-menu-toggle]');
const nav = document.querySelector('[data-navigation]');
if (toggle && nav) {
  function closeMenu() {
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  }
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('pointerdown', (event) => {
    if (toggle.getAttribute('aria-expanded') === 'true' &&
        !toggle.contains(event.target) && !nav.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      toggle.focus();
    }
  });
  matchMedia('(min-width: 901px)').addEventListener('change', closeMenu);
}

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
// One active player, including other tabs of this site. Navigating away stops audio.
const mediaChannel = 'BroadcastChannel' in window ? new BroadcastChannel('parpal-media') : null;
const mediaOwner = crypto.randomUUID();
const pauseVideos = except => document.querySelectorAll('video').forEach(video => { if (video !== except) video.pause(); });
document.addEventListener('play', event => {
  if (!(event.target instanceof HTMLVideoElement)) return;
  pauseVideos(event.target);
  mediaChannel?.postMessage(mediaOwner);
}, true);
if (mediaChannel) mediaChannel.onmessage = event => { if (event.data !== mediaOwner) pauseVideos(); };
window.addEventListener('pagehide', () => pauseVideos());

document.querySelectorAll('[data-service-carousel]').forEach(carousel => {
  const track = carousel.querySelector('[data-carousel-track]');
  const previous = carousel.querySelector('[data-carousel-prev]');
  const next = carousel.querySelector('[data-carousel-next]');
  const status = carousel.querySelector('[data-carousel-status]');
  const scrubber = carousel.querySelector('[data-carousel-scrubber]');
  const slides = [...track.children];
  const count = slides.length;
  let step = 0, cycle = 0, position = 0, lastWritten = 0, lastTime = 0;
  let touching = false, scrubbing = false;
  const clone = slide => {
    const copy = slide.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.inert = true;
    copy.dataset.carouselClone = '';
    return copy;
  };
  track.prepend(...slides.map(clone));
  track.append(...slides.map(clone));
  carousel.classList.add('is-looping');
  const paint = () => {
    if (!cycle) return;
    position = cycle + ((position - cycle) % cycle + cycle) % cycle;
    track.scrollTo({left: position, behavior: 'instant'});
    lastWritten = track.scrollLeft;
    const fraction = (position - cycle) / cycle;
    status.textContent = `${Math.floor(fraction * count) + 1} / ${count}`;
    if (!scrubbing) scrubber.value = Math.round(fraction * 1000);
  };
  const measure = () => {
    const fraction = cycle ? (position - cycle) / cycle : 0;
    step = slides[1].offsetLeft - slides[0].offsetLeft;
    cycle = count * step;
    position = cycle + fraction * cycle;
    paint();
  };
  const move = direction => { position += direction * step; paint(); };
  carousel.querySelector('.carousel-controls').hidden = false;
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  // Native touch scrolling owns the track while a finger is down; motion resumes on release.
  track.addEventListener('pointerdown', () => { touching = true; });
  const release = () => { if (touching) { position = track.scrollLeft; touching = false; paint(); } scrubbing = false; };
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  scrubber.addEventListener('pointerdown', () => { scrubbing = true; });
  scrubber.addEventListener('input', () => { position = cycle + Number(scrubber.value) / 1000 * (cycle - 1); paint(); });
  scrubber.addEventListener('change', () => { scrubbing = false; });
  track.addEventListener('keydown', event => {
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Home' || event.key === 'End') { position = cycle + (event.key === 'Home' ? 0 : count - 1) * step; paint(); }
    else move(event.key === 'ArrowRight' ? 1 : -1);
  });
  const tick = time => {
    const elapsed = lastTime ? Math.min(time - lastTime, 50) : 0;
    lastTime = time;
    if (!touching && !scrubbing && cycle && !document.hidden) {
      // Trackpad and native scrollbar changes become the new position, rather than snapping back.
      if (Math.abs(track.scrollLeft - lastWritten) > 2) position = track.scrollLeft;
      position += elapsed * .032;
      paint();
    }
    requestAnimationFrame(tick);
  };
  new ResizeObserver(measure).observe(track);
  measure();
  requestAnimationFrame(tick);
});


document.querySelectorAll('.service-item, .project details').forEach((details) => {
  const summary = details.querySelector(':scope > summary');
  const panel = summary?.nextElementSibling;
  if (!panel?.matches('.service-body, .project-body')) return;

  let desiredOpen = details.open;
  let animation = null;
  details.addEventListener('toggle', () => {
    if (!animation) desiredOpen = details.open;
  });
  summary.addEventListener('click', (event) => {
    if (reducedMotion.matches || !details.animate || event.detail === 0) {
      animation?.cancel();
      animation = null;
      details.style.height = '';
      details.style.overflow = '';
      details.classList.remove('is-collapsing');
      desiredOpen = !details.open;
      return;
    }
    event.preventDefault();

    const opening = !desiredOpen;
    const startHeight = details.getBoundingClientRect().height;
    animation?.cancel();
    desiredOpen = opening;
    details.open = true;
    details.style.height = 'auto';
    const endHeight = opening ? details.scrollHeight : summary.getBoundingClientRect().height;
    details.style.height = `${startHeight}px`;
    details.style.overflow = 'hidden';
    details.classList.toggle('is-collapsing', !opening);

    const current = details.animate([
      { height: `${startHeight}px` },
      { height: `${endHeight}px` },
    ], {
      duration: opening ? 240 : 200,
      easing: 'cubic-bezier(.22, .61, .36, 1)',
    });
    animation = current;
    current.onfinish = () => {
      if (animation !== current) return;
      animation = null;
      details.open = desiredOpen;
      details.style.height = '';
      details.style.overflow = '';
      details.classList.remove('is-collapsing');
    };
  });
});
