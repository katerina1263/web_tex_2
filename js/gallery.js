const track = document.querySelector(".gallery-track"); /* получаем ленту */
const cards = document.querySelectorAll(".pet-card"); /* получаем все карточки питомцев */
const prevBtn = document.querySelector(".prev"); /* получаем кнопку "назад" */
const nextBtn = document.querySelector(".next"); /* получаем кнопку "вперед" */

let currentIndex = 0; /* текущий индекс первой видимой карточки */
const gap = 25; /* расстояние между карточками */

/* Функция для получения количества видимых карточек в зависимости от ширины окна */
function getVisibleCards() {
  const cardWidth = cards[0].offsetWidth + gap;
  return Math.max(1, Math.floor((track.clientWidth + gap) / cardWidth));/* рассчитываем количество видимых карточек, учитывая их ширину и отступы */
}

function updateGallery() { 
  const cardWidth = cards[0].offsetWidth + 25; 
  track.style.transform = `translateX(-${currentIndex * cardWidth}px)`; 
}


nextBtn.addEventListener("click", () => {
  const visibleCards = getVisibleCards();
  if (currentIndex < cards.length - visibleCards) {
    currentIndex++;
    updateGallery();
  }
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    updateGallery();
  }
});

window.addEventListener("resize", updateGallery);
updateGallery();

