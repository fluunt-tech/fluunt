const video = document.querySelector('.water video');
const toggle = document.querySelector('.water .motion');
const playText = toggle.textContent;
const playLabel = toggle.getAttribute('aria-label');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let enabled = !reducedMotion.matches;
let visible = false;

function updateButton() {
  toggle.textContent = video.paused ? playText : 'Pause';
  toggle.setAttribute('aria-label', video.paused ? playLabel : toggle.dataset.pause);
}

function syncPlayback() {
  if (visible && enabled) video.play().catch(updateButton);
  else video.pause();
}

toggle.addEventListener('click', () => {
  enabled = video.paused;
  syncPlayback();
});
video.addEventListener('play', updateButton);
video.addEventListener('pause', updateButton);
reducedMotion.addEventListener('change', () => {
  enabled = !reducedMotion.matches;
  syncPlayback();
});
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  syncPlayback();
}).observe(video);
updateButton();
toggle.hidden = false;
