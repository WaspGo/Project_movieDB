"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const movieDB = {
    movies: [
      "Логан",
      "Ліга справедливості",
      "Ла-ла ленд",
      "Одержимість",
      "Скотт Пілігрим проти світу",
    ],
  };

  const sortArray = (arr) => {
    arr.sort();
  };
  sortArray(movieDB.movies);

  const promoAdv = document.querySelectorAll(".promo__adv img"),
    promoBg = document.querySelector(".promo__bg"),
    promoGenre = promoBg.querySelector(".promo__genre"),
    promoInteractiveList = document.querySelector(".promo__interactive-list"),
    promoForm = document.querySelector("form.add"),
    promoInput = promoForm.querySelector(".adding__input"),
    promoBtn = promoForm.querySelector("button"),
    promoCheckbox = promoForm.querySelector("[type='checkbox']");

  function addElements(films, parent) {
    parent.innerHTML = "";
    films.forEach((item, key) => {
      let title;
      if (item.length >= 21) {
        title = `${item.slice(0, 21)}...`;
      } else {
        title = item;
      }
      parent.innerHTML += `
  <li class="promo__interactive-item">
               ${key + 1}. ${title}
                <div class="delete"></div>
              </li>
  `;
    });
  }

  const deleteAdv = (arr) => {
    arr.forEach((item) => {
      item.remove();
    });
  };
  deleteAdv(promoAdv);

  const makeChanges = () => {
    promoGenre.textContent = "Драма";

    promoBg.style.backgroundImage = "url('../img/bg.jpg')";
  };
  makeChanges();

  promoBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (promoInput.value.length === 0) {
      console.log("Введіть як мінімум одну літеру!");
      promoCheckbox.checked = false;
    } else {
      movieDB.movies.push(promoInput.value);
      promoInteractiveList.innerHTML = "";
      sortArray(movieDB.movies);
      addElements(movieDB.movies, promoInteractiveList);
      promoInput.value = "";
      if (promoCheckbox.checked) {
        console.log("Додаємо улюблений фільм");
        promoCheckbox.checked = false;
      }
    }
  });

  promoInteractiveList.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete")) {
      const item = e.target.parentElement;

      const index = Array.from(promoInteractiveList.children).indexOf(item);

      movieDB.movies.splice(index, 1);

      promoInteractiveList.innerHTML = "";
      addElements(movieDB.movies, promoInteractiveList);
    }
  });
  addElements(movieDB.movies, promoInteractiveList);
});
