const currentPage = window.location.pathname.split("/").pop();/*получаем имя текущей страницы из URL*/
const menuLinks = document.querySelectorAll(".nav-list a");/*находим все ссылки в навигационном меню*/

menuLinks.forEach((link) => {
  const href = link.getAttribute("href");/*получаем значение атрибута href каждой ссылки*/

  if (href === currentPage) {
    link.classList.add("active");/*если href совпадает с именем текущей страницы, добавляем класс active*/
  }
});
