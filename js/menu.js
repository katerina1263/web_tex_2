const burger = document.querySelector(".burger");/*получаем элемент бургера по классу*/
const nav = document.querySelector(".nav");/*получаем элемент навигации по классу*/

burger.addEventListener("click", () => {/*добавляем обработчик события клика на бургер*/
  nav.classList.toggle("active");/*переключаем класс active у навигации при каждом клике на бургер*/
});
