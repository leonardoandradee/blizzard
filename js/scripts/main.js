// Slide - Section Hero
var slide_logos = new Swiper(".slide-logos", {
  slidesPerView: 5,
  direction: "vertical",
  spaceBetween: 20,
  watchSlidesProgress: true,
  breakpoints: {
    320: {
      direction: "horizontal",
    },
    1150: {
      direction: "vertical",
    },
  },
});

const progressSlide = document.querySelector(".js-progress");

var slide_principal = new Swiper(".slide-principal", {
  effect: "fade",
  thumbs: {
    swiper: slide_logos,
  },
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
  on: {
    init: function () {
      progressSlide.classList.remove("animate");
      progressSlide.classList.remove("active");
      progressSlide.classList.add("animate");
      progressSlide.classList.add("active");
    },
    slideChangeTransitionStart: function () {
      progressSlide.classList.remove("animate");
      progressSlide.classList.remove("active");
      progressSlide.classList.add("active");
    },
    slideChangeTransitionEnd: function () {
      progressSlide.classList.add("animate");
    },
  },
});

// Tab - Section Games
const allFilters = document.querySelectorAll(".js-nav-games li a");
const tabPane = document.querySelectorAll(".tab-pane-games");

allFilters.forEach((filter, index) => {
  filter.addEventListener("click", (event) => {
    event.preventDefault();
    allFilters.forEach((item) => {
      item.classList.remove("active");
    });
    tabPane.forEach((tab) => {
      tab.classList.remove("active");
    });
    tabPane[index].classList.add("active");
    filter.classList.add("active");
  });
});

// Abertura - Modal
const btnOpenModal = document.querySelector(".js-open-modal");
const btnCloseModal = document.querySelector(".js-close-modal");
const overlayCloseModal = document.querySelector(".js-overlay");

function btnModal() {
  document.documentElement.classList.toggle("show-modal");
}

btnOpenModal.addEventListener("click", btnModal);
btnCloseModal.addEventListener("click", btnModal);
overlayCloseModal.addEventListener("click", btnModal);

/* btnOpenModal.addEventListener('click', (event) => {
    event.preventDefault();
    let tagHtml = document.documentElement;
    tagHtml.classList.add('show-modal');
})

btnCloseModal.addEventListener('click', () => {
    let tagHtml = document.documentElement;
    tagHtml.classList.remove('show-modal');
})

overlayCloseModal.addEventListener('click', (event) => {
    let tagHtml = document.documentElement;
    tagHtml.classList.remove('show-modal');
}) */

// Menu Dropdown
const btnDropdown = document.querySelectorAll(".js-btn-dropdown");
const menuDropdown = document.querySelectorAll(".js-menu-dropdown");

btnDropdown.forEach((btn, index) => {
  btn.addEventListener("click", (event) => {
    event.preventDefault();
    menuDropdown.forEach((itemMenu) => {
      itemMenu.classList.remove("active");
      itemMenu.addEventListener("mouseleave", () => {
        itemMenu.classList.remove("active");
        btnDropdown.forEach((itemBtn) => {
          itemBtn.classList.remove("active");
        });
      });
    });
    btnDropdown.forEach((itemBtn) => {
      itemBtn.classList.remove("active");
    });
    btn.classList.add("active");
    menuDropdown[index].classList.toggle("active");
  });
});

// Menu Dropdown Mobile
const btnDropdownMobile = document.querySelectorAll(".js-btn-dropdown-mobile");
const menuDropdownMobile = document.querySelectorAll(
  ".js-menu-dropdown-mobile"
);

btnDropdownMobile.forEach((dropdown, index) => {
  dropdown.addEventListener("click", (event) => {
    event.preventDefault();
    menuDropdownMobile.forEach((itemMenuDropdown) => {
      document.documentElement.classList.toggle("active");
    });
    btnDropdownMobile.forEach((itemBtnDropdown) => {
      document.documentElement.classList.toggle("active");
    });
    dropdown.classList.toggle("active");
    menuDropdownMobile[index].classList.toggle("active");
  });
});

// Menu Fixo
const header = document.getElementById("js-header");

function fixedMenu() {
  if (window.pageYOffset > 80) {
    header.classList.add("fixed-menu");
  } else {
    header.classList.remove("fixed-menu");
  }
}

document.addEventListener("scroll", fixedMenu);

// Menu Mobile
const btnMenu = document.getElementById("js-btn-menu-mobile");
const overlayMenu = document.querySelector(".js-overlay-mobile");

function openMenuMobile() {
  document.documentElement.classList.toggle("menu-opened");
}

btnMenu.addEventListener("click", openMenuMobile);
overlayMenu.addEventListener("click", openMenuMobile);

// Abertura - Modal Mobile
const btnOpenModalMobile = document.querySelector(".js-open-modal-mobile");
const btnCloseModalMobile = document.querySelector(".js-close-modal-mobile");
const overlayCloseModalMobile = document.querySelector(".js-overlay-mobile");

function btnModalMobile() {
  document.documentElement.classList.toggle("show-modal");
}

btnOpenModalMobile.addEventListener("click", btnModalMobile);
btnCloseModalMobile.addEventListener("click", btnModalMobile);
overlayCloseModalMobile.addEventListener("click", btnModalMobile);
