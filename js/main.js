/* ЛР №10: ініціалізація Swiper.js, Fancybox і Typed.js.
   Код запускається після побудови DOM. Якщо бібліотека з CDN не завантажилась,
   її блок пропускається, а сторінка лишається читабельною. */
document.addEventListener("DOMContentLoaded", () => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  initReviewsSlider(reducedMotion);
  initGallery(reducedMotion);
  initTypedPairs(reducedMotion);
});

function initReviewsSlider(reducedMotion) {
  if (typeof Swiper === "undefined" || !document.querySelector(".reviews-swiper")) return;

  // Об'єкт конфігурації слайдера
  const swiper = new Swiper(".reviews-swiper", {
    loop: true,
    speed: reducedMotion ? 0 : 600, // тривалість переходу, мс
    spaceBetween: 24,
    slidesPerView: 1,
    autoplay: reducedMotion
      ? false
      : {
          delay: 3500, // пауза між слайдами, мс
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        },
    pagination: { el: ".reviews-pagination", clickable: true },
    navigation: { nextEl: ".reviews-next", prevEl: ".reviews-prev" },
    keyboard: { enabled: true, onlyInViewport: true },
    a11y: {
      prevSlideMessage: "Попередній відгук",
      nextSlideMessage: "Наступний відгук",
      paginationBulletMessage: "Перейти до відгуку {{index}}",
      slideLabelMessage: "{{index}} з {{slidesLength}}",
      containerMessage: "Відгуки гостей",
      containerRoleDescriptionMessage: "карусель",
      itemRoleDescriptionMessage: "слайд",
    },
    breakpoints: {
      768: { slidesPerView: 2 }, // планшет
      1024: { slidesPerView: 3 }, // десктоп
    },
  });

  initAutoplayToggle(swiper);
}

/* Кнопка паузи: автопрокрутку має бути можна зупинити (WCAG 2.2.2). */
function initAutoplayToggle(swiper) {
  const button = document.querySelector(".reviews-toggle");
  if (!button || !swiper.params.autoplay.enabled) return;

  const icon = button.querySelector("i");
  button.hidden = false;
  button.addEventListener("click", () => {
    const stop = swiper.autoplay.running;
    if (stop) swiper.autoplay.stop();
    else swiper.autoplay.start();

    button.setAttribute("aria-label", stop ? "Запустити автопрокрутку" : "Зупинити автопрокрутку");
    icon.classList.toggle("fa-pause", !stop);
    icon.classList.toggle("fa-play", stop);
  });
}

function initGallery(reducedMotion) {
  if (typeof Fancybox === "undefined") return;

  Fancybox.bind('[data-fancybox="gurman-gallery"]', {
    animated: !reducedMotion,
    // Модуль Hash пише #назва-альбому в адресу і при ініціалізації закриває вікно,
    // відкрите в перші мілісекунди після завантаження сторінки
    Hash: false,
    // У Fancybox 5.0 параметр називається transition (з малої літери)
    Carousel: { transition: reducedMotion ? false : "fade" },
    Images: { Panzoom: { maxScale: 3 } }, // зум до 3×
    Html: { videoAutoplay: !reducedMotion },
    Thumbs: { type: "classic" },
    Toolbar: {
      display: {
        left: ["infobar"],
        middle: ["zoomIn", "zoomOut"],
        right: ["thumbs", "close"],
      },
    },
    l10n: {
      CLOSE: "Закрити",
      NEXT: "Наступне фото",
      PREV: "Попереднє фото",
      MODAL: "Вікно перегляду. Щоб закрити, натисніть Esc",
      ERROR: "Щось пішло не так, спробуйте пізніше",
      IMAGE_ERROR: "Зображення не знайдено",
      ELEMENT_NOT_FOUND: "Елемент не знайдено",
      ZOOMIN: "Збільшити",
      ZOOMOUT: "Зменшити",
      TOGGLE_ZOOM: "Змінити масштаб",
      TOGGLE_THUMBS: "Показати або сховати мініатюри",
    },
  });
}

function initTypedPairs(reducedMotion) {
  // Без анімації лишається статичний текст із HTML
  if (reducedMotion || typeof Typed === "undefined" || !document.getElementById("typed-pairs")) return;

  new Typed("#typed-pairs", {
    strings: ["Гауда та пінот нуар — горіхові ноти.", "Бринза та рислінг — свіжий акцент."],
    typeSpeed: 30, // мс на символ
    backSpeed: 15,
    backDelay: 900,
    smartBackspace: true,
    loop: false, // один прохід, щоб рух не тривав безкінечно
  });
}
