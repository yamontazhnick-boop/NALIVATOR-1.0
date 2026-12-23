// ===== СЛАЙДЕР =====
const track = document.getElementById('sliderTrack');
const slides = track ? track.querySelectorAll('.slide') : [];
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('sliderDots');
const slider = document.getElementById('slider');

let current = 0;
let autoplayTimer = null;
const AUTOPLAY_MS = 4000;

function goTo(index) {
  if (!slides.length) return;
  current = (index + slides.length) % slides.length;
  track.style.transform = `translateX(-${current * 100}%)`;

  dotsContainer.querySelectorAll('button').forEach((dot, i) => {
    dot.classList.toggle('active', i === current);
  });
}

function next() { goTo(current + 1); }
function prev() { goTo(current - 1); }

function startAutoplay() {
  stopAutoplay();
  autoplayTimer = setInterval(next, AUTOPLAY_MS);
}

function stopAutoplay() {
  if (autoplayTimer) clearInterval(autoplayTimer);
  autoplayTimer = null;
}

// Точки
if (slides.length) {
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.addEventListener('click', () => {
      goTo(i);
      startAutoplay();
    });
    dotsContainer.appendChild(dot);
  });

  goTo(0);
  startAutoplay();

  prevBtn.addEventListener('click', () => { prev(); startAutoplay(); });
  nextBtn.addEventListener('click', () => { next(); startAutoplay(); });

  slider.addEventListener('mouseenter', stopAutoplay);
  slider.addEventListener('mouseleave', startAutoplay);

  // Свайп на телефоне
  let startX = 0;
  let isDragging = false;

  slider.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    isDragging = true;
    stopAutoplay();
  }, { passive: true });

  slider.addEventListener('touchend', (e) => {
    if (!isDragging) return;
    isDragging = false;
    const diff = e.changedTouches[0].clientX - startX;
    if (Math.abs(diff) > 40) {
      diff < 0 ? next() : prev();
    }
    startAutoplay();
  });

  // Клавиатура
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { prev(); startAutoplay(); }
    if (e.key === 'ArrowRight') { next(); startAutoplay(); }
  });
}

// ===== МОДАЛЬНОЕ ОКНО (если осталось от старой галереи) =====
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const modalClose = document.getElementById('modalClose');

if (modal && modalImg && modalClose) {
  document.querySelectorAll('.slide img').forEach(img => {
    img.addEventListener('click', () => {
      modalImg.src = img.src;
      modal.classList.add('active');
    });
  });

  modalClose.addEventListener('click', () => modal.classList.remove('active'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') modal.classList.remove('active');
  });
}
