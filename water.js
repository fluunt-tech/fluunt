const video = document.querySelector('.water video');
const toggle = document.querySelector('.water .motion');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let enabled = !reducedMotion.matches;
let visible = false;

function updateButton() {
  toggle.classList.toggle('paused', video.paused);
  toggle.setAttribute('aria-label', video.paused ? 'Video abspielen' : 'Video pausieren');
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
