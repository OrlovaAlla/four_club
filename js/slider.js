"use strict";

document.addEventListener("DOMContentLoaded", function () {
  // Слайдер 1
  function initSlider1() {
    let prevButton = document.getElementById("s1-btn-prev");
    let nextButton = document.getElementById("s1-btn-next");
    let itemsWrapper = document.querySelector(".slider-1__items");
    let items = document.querySelectorAll(".slider-1__item");
    let navContainer = document.querySelector(".slider-1__nav");

    if (
      !prevButton ||
      !nextButton ||
      !itemsWrapper ||
      !navContainer ||
      items.length === 0
    ) {
      console.error(
        "Ошибка: Не найдены необходимые элементы DOM для слайдера.",
      );
      return;
    }

    let currentIndex = 0;
    let totalItems = items.length;
    let itemWidth =
      items[0].offsetWidth +
      (parseFloat(getComputedStyle(items[0]).marginRight) || 0); // Ширина карточки + margin-right

    // Создание точек пагинации
    navContainer.innerHTML = "";
    for (let i = 0; i < totalItems; i++) {
      let dot = document.createElement("button");
      dot.type = "button";
      dot.className = "slider-1__nav-dot";
      if (i === 0) dot.className += " nav-active";
      navContainer.appendChild(dot);
    }
    let navDots = document.querySelectorAll(".slider-1__nav-dot");

    function updateSlider() {
      itemsWrapper.scrollLeft = currentIndex * itemWidth;

      // Обновление активной точки пагинации
      let activePage = Math.floor(currentIndex / 1);
      for (let i = 0; i < navDots.length; i++) {
        navDots[i].className = navDots[i].className.replace(" nav-active", "");
        if (i === activePage) navDots[i].className += " nav-active";
      }
      prevButton.disabled = currentIndex === 0;
      nextButton.disabled = currentIndex >= totalItems - 1;
    }

    // Обработчик для кнопки "вперед"
    nextButton.addEventListener("click", function () {
      if (currentIndex < totalItems - 1) {
        currentIndex += 1;
        updateSlider();
      }
    });

    // Обработчик для кнопки "назад"
    prevButton.addEventListener("click", function () {
      if (currentIndex > 0) {
        currentIndex -= 1;
        updateSlider();
      }
    });

    // Обработчик для точек пагинации
    for (let i = 0; i < navDots.length; i++) {
      navDots[i].addEventListener(
        "click",
        (function (index) {
          return function () {
            currentIndex = index * 1;
            updateSlider();
          };
        })(i),
      );
    }

    updateSlider();
  }

  // Слайдер 2
  function initSlider2() {
    let prevBtn = document.querySelector("#s2-btn-prev");
    let nextBtn = document.querySelector("#s2-btn-next");
    let cardsWrapper = document.querySelector(".slider-2__items");
    let cards = document.querySelectorAll(".slider-2__item");
    let counter = document.querySelector(".slider-2__nav");

    // Проверка наличия необходимых элементов
    if (
      !prevBtn ||
      !nextBtn ||
      !cardsWrapper ||
      !counter ||
      cards.length === 0
    ) {
      console.error(
        "Ошибка: Не найдены необходимые элементы DOM для слайдера.",
      );
      return;
    }

    // Настройки
    let currentIndex = 0;
    let visibleCards = 3;
    let widthSlide = cardsWrapper.offsetWidth;
    let cardWidth = cards[0].offsetWidth;
    const totalCards = cards.length;
    const interval = 4000;
    let autoSlideTimer;
    let maxCard = getSlidesView();

    if (currentIndex >= totalCards) {
    }
    // обновление отображения номера карточки
    function updateCounter() {
      counter.innerHTML = `<span class="slider-2__nav-num nav-active-color">${currentIndex + maxCard}</span> / <span class="slider-2__nav-num">${totalCards}</span>`;
    }

    function getSlidesView() {
      if (widthSlide <= 768) {
        return (visibleCards = 1);
      } else if (widthSlide <= 1222) {
        return (visibleCards = 2);
      } else {
        return (visibleCards = 3);
      }
    }

    // расчёт ширины карточки
    function getCardWidth() {
      return cards[0].offsetWidth;
    }

    function nextSlide() {
      currentIndex += visibleCards;

      if (currentIndex >= totalCards) {
        currentIndex = 0;
      }

      cardsWrapper.style.transform = `translateX(-${currentIndex * getCardWidth()}px)`;

      updateCounter();
    }
    function startAutoSlide() {
      autoSlideTimer = setInterval(nextSlide, interval);
    }

    function prevSlide() {
      currentIndex--;

      if (currentIndex < 0) {
        currentIndex = totalCards - 1;
      }

      cardsWrapper.style.transform = `translateX(-${currentIndex * getCardWidth()}px)`;

      startAutoSlide();
      updateCounter();
    }

    // Инициализируем слайдер
    function initSlider() {
      getCardWidth();
      cardsWrapper.style.transform = "translateX(0)";

      updateCounter();
      startAutoSlide();

      prevBtn.addEventListener("click", () => {
        prevSlide();
        startAutoSlide();
      });

      nextBtn.addEventListener("click", () => {
        nextSlide();
        startAutoSlide();
      });
    }

    window.addEventListener("load", initSlider);

    window.addEventListener("resize", () => {
      getCardWidth();
      cardsWrapper.style.transform = `translateX(-${currentIndex * getCardWidth()}px)`;
    });

    getSlidesView();
  }

  initSlider1();
  initSlider2();
});
