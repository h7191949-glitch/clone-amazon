// ================= CATEGORY DROPDOWN =================

const categoryBtn = document.getElementById("categoryBtn");

const categoryMenu = document.getElementById("categoryMenu");

const selectedCategory = document.getElementById("selectedCategory");

categoryBtn.addEventListener("click", (e) => {

    e.stopPropagation();

    categoryMenu.classList.toggle("show");

    langMenu.classList.remove("show");

    accountMenu.classList.remove("show");

});

const categoryItems = categoryMenu.querySelectorAll("li");

categoryItems.forEach(item => {

    item.addEventListener("click", () => {

        selectedCategory.innerText = item.innerText;

        categoryMenu.classList.remove("show");

    });

});


// ================= LANGUAGE DROPDOWN =================

const langBtn = document.getElementById("langBtn");

const langMenu = document.getElementById("langMenu");

const selectedLang = document.getElementById("selectedLang");

langBtn.addEventListener("click", (e) => {

    e.stopPropagation();

    langMenu.classList.toggle("show");

    categoryMenu.classList.remove("show");

    accountMenu.classList.remove("show");

});

const langItems = langMenu.querySelectorAll("li");

langItems.forEach(item => {

    item.addEventListener("click", () => {

        selectedLang.innerText = item.innerText.slice(0,2);

        langMenu.classList.remove("show");

    });

});


// ================= ACCOUNT DROPDOWN =================

const accountBtn = document.getElementById("accountBtn");

const accountMenu = document.getElementById("accountMenu");

accountBtn.addEventListener("click", (e) => {

    e.stopPropagation();

    accountMenu.classList.toggle("show");

    categoryMenu.classList.remove("show");

    langMenu.classList.remove("show");

});


// ================= OUTSIDE CLICK =================

window.addEventListener("click", () => {

    categoryMenu.classList.remove("show");

    langMenu.classList.remove("show");

    accountMenu.classList.remove("show");

});
// ================= MENU DROPDOWN =================

const menuBtn = document.getElementById("menuBtn");

const menuDropdown = document.getElementById("menuDropdown");

menuBtn.addEventListener("click", (e) => {

    e.stopPropagation();

    menuDropdown.classList.toggle("show");

});


// ================= OUTSIDE CLICK =================

window.addEventListener("click", () => {

    menuDropdown.classList.remove("show");

});
const zxSlider = document.getElementById("zxSliderTrack");

const zxNext = document.querySelector(".zx-next-btn");

const zxPrev = document.querySelector(".zx-prev-btn");

/* NEXT */

zxNext.addEventListener("click", () => {

    zxSlider.scrollLeft += 500;

});

/* PREV */

zxPrev.addEventListener("click", () => {

    zxSlider.scrollLeft -= 500;

});
const spSlider = document.getElementById("spSliderTrack");

const spNext = document.querySelector(".sp-next-btn");

const spPrev = document.querySelector(".sp-prev-btn");

/* NEXT */

spNext.addEventListener("click", () => {

    spSlider.scrollLeft += 500;

});

/* PREV */

spPrev.addEventListener("click", () => {

    spSlider.scrollLeft -= 500;

});
// ================= SLIDER =================

const sliderTrackZ = document.getElementById("sliderTrackZ");

const slideLeftZ = document.getElementById("slideLeftZ");

const slideRightZ = document.getElementById("slideRightZ");


// RIGHT BUTTON

slideRightZ.addEventListener("click", () => {

    sliderTrackZ.scrollLeft += 700;

});


// LEFT BUTTON

slideLeftZ.addEventListener("click", () => {

    sliderTrackZ.scrollLeft -= 700;

});


// ================= SHOW BUTTONS ON HOVER =================

const amazonSliderSecZ = document.querySelector(".amazon-slider-sec-z");

amazonSliderSecZ.addEventListener("mouseenter", () => {

    slideLeftZ.style.opacity = "1";

    slideRightZ.style.opacity = "1";

});


amazonSliderSecZ.addEventListener("mouseleave", () => {

    slideLeftZ.style.opacity = "0";

    slideRightZ.style.opacity = "0";

});
const amazonSliderTrack = document.querySelector(
  ".amazon-home-slider-track"
);

const amazonNextBtn = document.querySelector(
  ".amazon-home-right"
);

const amazonPrevBtn = document.querySelector(
  ".amazon-home-left"
);

amazonNextBtn.addEventListener("click", () => {

  amazonSliderTrack.scrollBy({
    left: 1000,
    behavior: "smooth"
  });

});

amazonPrevBtn.addEventListener("click", () => {

  amazonSliderTrack.scrollBy({
    left: -1000,
    behavior: "smooth"
  });

});
const slider1 = document.getElementById("slider1");

const leftBtn1 = document.getElementById("left1");

// RIGHT BUTTON CREATE
const rightBtn1 = document.createElement("button");

rightBtn1.innerHTML = "❯";

rightBtn1.classList.add("arrow", "right");

document.querySelector(".slider-section").appendChild(rightBtn1);


// RIGHT CLICK

rightBtn1.addEventListener("click", () => {

  slider1.scrollBy({
    left: 800,
    behavior: "smooth"
  });

});


// LEFT CLICK

leftBtn1.addEventListener("click", () => {

  slider1.scrollBy({
    left: -800,
    behavior: "smooth"
  });

});
const slider2 = document.getElementById("slider2");

const leftBtn2 = document.getElementById("left2");


// RIGHT BUTTON CREATE

const rightBtn2 = document.createElement("button");

rightBtn2.innerHTML = "❯";

rightBtn2.classList.add("arrow", "right");

document.querySelectorAll(".slider-section")[1].appendChild(rightBtn2);


// RIGHT CLICK

rightBtn2.addEventListener("click", () => {

  slider2.scrollBy({
    left: 800,
    behavior: "smooth"
  });

});


// LEFT CLICK

leftBtn2.addEventListener("click", () => {

  slider2.scrollBy({
    left: -800,
    behavior: "smooth"
  });

});