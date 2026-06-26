/* ===== Gallery Data ===== */
const galleryData = [
  {
    src: 'images/celebration.jpg',
    alt: 'Dimple in traditional celebration attire',
    caption: 'Your smile shines brighter than any celebration. Happy Birthday, my queen! 👑💖'
  },
  {
    src: 'images/cafe-selfie.jpg',
    alt: 'Saurav and Dimple selfie at a cafe',
    caption: 'Every moment with you feels magical ✨'
  },
  {
    src: 'images/gentry-roasters.png',
    alt: 'Romantic moment at The Gentry Roasters',
    caption: 'You are my forever love ❤️'
  },
  {
    src: 'images/park-walk.png',
    alt: 'Walking hand in hand in the park',
    caption: 'Walking through life with you is my greatest adventure 🌸'
  },
  {
    src: 'images/cafe-moment.png',
    alt: 'Cozy cafe moment together',
    caption: 'You are my happiness and peace 🌸'
  }
];

/* ===== Floating Hearts ===== */
function createHeart() {
  const container = document.getElementById('hearts-container');
  const heart = document.createElement('span');
  heart.className = 'heart';
  heart.textContent = ['❤️', '💕', '💖', '💗', '🌸', '✨'][Math.floor(Math.random() * 6)];
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = (Math.random() * 1.2 + 0.8) + 'rem';
  heart.style.animationDuration = (Math.random() * 8 + 8) + 's';
  heart.style.animationDelay = Math.random() * 2 + 's';
  container.appendChild(heart);
  heart.addEventListener('animationend', () => heart.remove());
}

setInterval(createHeart, 800);

/* ===== Gallery Load Animation ===== */
function animateOnScroll() {
  const cards = document.querySelectorAll('.gallery-card, .note-card');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, i * 120);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );
  cards.forEach((card) => observer.observe(card));
}

/* ===== Modal ===== */
let currentIndex = 0;
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const modalCaption = document.getElementById('modal-caption');
const modalClose = document.getElementById('modal-close');
const modalPrev = document.getElementById('modal-prev');
const modalNext = document.getElementById('modal-next');

function openModal(index) {
  currentIndex = index;
  updateModalContent();
  modal.hidden = false;
  requestAnimationFrame(() => modal.classList.add('open'));
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(() => { modal.hidden = true; }, 400);
}

function updateModalContent() {
  const item = galleryData[currentIndex];
  modalImg.src = item.src;
  modalImg.alt = item.alt;
  modalCaption.textContent = item.caption;
}

function showPrev() {
  currentIndex = (currentIndex - 1 + galleryData.length) % galleryData.length;
  updateModalContent();
}

function showNext() {
  currentIndex = (currentIndex + 1) % galleryData.length;
  updateModalContent();
}

document.querySelectorAll('.gallery-card').forEach((card) => {
  card.addEventListener('click', () => {
    openModal(parseInt(card.dataset.index, 10));
  });
});

modalClose.addEventListener('click', closeModal);
modal.querySelector('.modal-backdrop').addEventListener('click', closeModal);
modalPrev.addEventListener('click', (e) => { e.stopPropagation(); showPrev(); });
modalNext.addEventListener('click', (e) => { e.stopPropagation(); showNext(); });

document.addEventListener('keydown', (e) => {
  if (!modal.classList.contains('open')) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowLeft') showPrev();
  if (e.key === 'ArrowRight') showNext();
});

/* ===== Slideshow ===== */
let slideIndex = 0;
let slideTimer = null;
const slideshowImg = document.getElementById('slideshow-img');
const slideshowCaption = document.getElementById('slideshow-caption');
const slideshowDots = document.getElementById('slideshow-dots');

function buildDots() {
  galleryData.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'slideshow-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    slideshowDots.appendChild(dot);
  });
}

function updateSlide(index) {
  slideIndex = index;
  slideshowImg.classList.add('fade-out');
  setTimeout(() => {
    slideshowImg.src = galleryData[index].src;
    slideshowImg.alt = galleryData[index].alt;
    slideshowCaption.textContent = galleryData[index].caption;
    slideshowImg.classList.remove('fade-out');
  }, 300);

  slideshowDots.querySelectorAll('.slideshow-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}

function goToSlide(index) {
  updateSlide(index);
  resetSlideTimer();
}

function nextSlide() {
  goToSlide((slideIndex + 1) % galleryData.length);
}

function prevSlide() {
  goToSlide((slideIndex - 1 + galleryData.length) % galleryData.length);
}

function resetSlideTimer() {
  clearInterval(slideTimer);
  slideTimer = setInterval(nextSlide, 5000);
}

document.getElementById('slideshow-prev').addEventListener('click', prevSlide);
document.getElementById('slideshow-next').addEventListener('click', nextSlide);

/* ===== Background Music (Optional) ===== */
const musicToggle = document.getElementById('music-toggle');
let audioCtx = null;
let isPlaying = false;
let oscillatorNodes = [];

function createRomanticTone() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }

  const notes = [261.63, 329.63, 392.0, 523.25, 392.0, 329.63];
  let time = audioCtx.currentTime;

  notes.forEach((freq) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.06, time + 0.3);
    gain.gain.linearRampToValueAtTime(0, time + 1.2);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(time);
    osc.stop(time + 1.2);
    oscillatorNodes.push(osc);
    time += 0.8;
  });

  setTimeout(() => {
    if (isPlaying) createRomanticTone();
  }, notes.length * 800);
}

musicToggle.addEventListener('click', () => {
  isPlaying = !isPlaying;
  if (isPlaying) {
    createRomanticTone();
    musicToggle.classList.add('playing');
    musicToggle.querySelector('.music-text').textContent = 'Pause Music';
    musicToggle.querySelector('.music-icon').textContent = '⏸️';
  } else {
    oscillatorNodes.forEach((osc) => {
      try { osc.stop(); } catch (_) { /* already stopped */ }
    });
    oscillatorNodes = [];
    musicToggle.classList.remove('playing');
    musicToggle.querySelector('.music-text').textContent = 'Play Our Song';
    musicToggle.querySelector('.music-icon').textContent = '🎵';
  }
});

/* ===== Init ===== */
document.addEventListener('DOMContentLoaded', () => {
  animateOnScroll();
  buildDots();
  resetSlideTimer();
});
