"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const run1 = document.querySelector("#run-string-1");
  const run2 = document.querySelector("#run-string-2");

  const bl01Text = document.querySelector(".text769");
  const textBl01 = String(bl01Text.textContent);

  // Разрыв текста

  function breakText() {
    let textBl01New = String(bl01Text.textContent);
    let bl01Img = document.querySelector(".bl01__img");

    if (textBl01New.includes("посетите")) {
      let pos = textBl01New.indexOf("посетите");
      let posOrange = textBl01New.indexOf("«Плодотворная");

      let oldText = textBl01New.slice(0, pos);
      let newText = textBl01New.slice(pos, posOrange);
      let orangeText = textBl01New.slice(posOrange);

      // шаблон для текста 1
      let createH301 = function (newText) {
        return `<h3 class="bl01__text title-h3 merriweather bl01__text-new">
       ${newText}</h3>`;
      };

      // шаблон для текста 2
      let createH302 = function (newText, orangeText) {
        return `<h3 class="bl01__text title-h3 merriweather bl01__text-new">
       ${newText} <span class="accent-color"> ${orangeText}</span>
    </h3>`;
      };

      const newH301 = createH301(oldText);
      const newH302 = createH302(newText, orangeText);
      bl01Img.insertAdjacentHTML("beforebegin", newH301);
      bl01Img.insertAdjacentHTML("afterend", newH302);

      bl01Text.style.display = "none";
    } else {
      console.log(-1);
    }
  }

  function cancelBreakText() {
    let newTexts = document.querySelectorAll(".bl01__text-new");

    if (newTexts) {
      for (let newText of newTexts) {
        newText.remove();
        console.log("удален .bl01__text-new" + newText);
      }
      bl01Text.style.display = "block";
    }
  }

  // медиа‑запрос
  const media768 = window.matchMedia("(max-width: 768px)");

  // Для проверки и вызова breakText
  function checkBreakpoint(e) {
    if (e.matches) {
      breakText();
    } else {
      cancelBreakText();
    }
  }

  // Проверяем условие сразу при загрузке страницы
  checkBreakpoint(media768);

  // Подписываемся на изменения ширины экрана
  media768.addEventListener("change", checkBreakpoint);

  // Анимация бегущей строки
  function animationRunLine() {
    if (!run1 || !run2) return;

    let speed = 60;
    let position = 0;
    let runTemplate = `<div class="run-string__text merriweather">
				<span>Дело помощи утопающим&nbsp;&mdash; дело рук самих утопающих!</span>
				<span>&bull;</span>
				<span>Шахматы двигают вперед не&nbsp;только культуру, но&nbsp;и&nbsp;экономику!</span>
				<span>&bull;</span>
				<span>Лед тронулся, господа присяжные заседатели!</span>
				<span>&bull;</span>
			</div>`;

    // ширины
    let templContent = runTemplate;

    let templWidth;
    let screenWidth = run1.offsetWidth;

    // положить темпл во 2 строку
    run1.innerHTML = runTemplate;
    run2.innerHTML = runTemplate;
    templWidth = run2.firstElementChild.offsetWidth;

    function checkWidth() {
      if (Math.floor(templWidth / screenWidth) < 2) {
        run1.firstElementChild.innerHTML += run1.firstElementChild.innerHTML;
        run2.firstElementChild.innerHTML += run2.firstElementChild.innerHTML;

        console.log();
      } else {
        console.log("Текста больше. чем ширины экрана");
      }
    }

    function animate() {
      position -= speed / 30;
      if (Math.abs(position) > screenWidth) {
        position = 0;
      }

      run1.firstElementChild.style.transform = `translateX(${position}px)`;
      run2.firstElementChild.style.transform = `translateX(${position}px)`;
      requestAnimationFrame(animate);
    }

    checkWidth();
    animate();

    let resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        checkWidth();
      }, 250);
    });
  }

  animationRunLine();
});
