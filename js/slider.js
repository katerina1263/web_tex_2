const slides = window.petSlides;
const slideElement = document.getElementById('current-slide');
const slideLink = document.getElementById('slide-link');

let currentIndex = 0;

function updateSlide() {
  slideElement.src = slides[currentIndex].image;
  slideElement.alt = slides[currentIndex].alt;
  slideLink.href = slides[currentIndex].link;
}

setInterval(() => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlide();
}, 1000); // 1 секунда между слайдами
