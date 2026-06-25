/* Задания на урок:

1) Удалить все рекламные блоки со страницы (правая часть сайта)

2) Изменить жанр фильма, поменять "комедия" на "драма"

3) Изменить задний фон постера с фильмом на изображение "bg.jpg". Оно лежит в папке img.
Реализовать только при помощи JS

4) Список фильмов на странице сформировать на основании данных из этого JS файла.
Отсортировать их по алфавиту 

5) Добавить нумерацию выведенных фильмов */

"use strict";

const movieDB = {
  movies: [
    "Логан",
    "Ліга справедливості",
    "Ла-ла ленд",
    "Одержимість",
    "Скотт Пілігрим проти...",
  ],
};
movieDB.movies.sort();
console.log(movieDB);
const promoAdv = document.querySelector(".promo__adv"),
  promoGenre = document.querySelector(".promo__genre"),
  promoBg = document.querySelector(".promo__bg"),
  promoInteractiveList = document.querySelector(".promo__interactive-list"),
  promoInteractiveItem = promoInteractiveList.querySelectorAll(
    ".promo__interactive-item",
  );
promoAdv.remove();
promoGenre.innerHTML = "Драма";

promoBg.style.cssText =
  "background: url('../img/bg.jpg') center / cover no-repeat;";

promoInteractiveItem.forEach((item, key) => {
  item.textContent = `${key + 1}. ${movieDB.movies[key]}`;
});
