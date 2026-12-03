import * as bootstrap from "bootstrap";
import Swiper from "swiper/bundle";
// ========== گالری ==========
const gallery = new Swiper("#gallerySwiper", {
  pagination: { el: "#gallerySwiper .swiper-pagination", clickable: true },
});

const thumbs = document.querySelectorAll(".thumb");

// کلیک روی تصویر کوچک، اسلاید را عوض می‌کند
thumbs.forEach((thumb, i) => {
  thumb.addEventListener("click", () => gallery.slideTo(i));
});

// با عوض شدن اسلاید (کشیدن یا نقطه‌ها)، تصویر کوچک فعال هم عوض شود
gallery.on("slideChange", () => {
  document.querySelector(".thumb.active").classList.remove("active");
  thumbs[gallery.activeIndex].classList.add("active");
});

// ========== دکمه‌های کنار گالری ==========
const zoomModal = new bootstrap.Modal("#zoomModal");
const slideImages = document.querySelectorAll(
  "#gallerySwiper .swiper-slide img",
);

document.getElementById("zoomBtn").addEventListener("click", () => {
  document.getElementById("zoomImage").src =
    slideImages[gallery.activeIndex].src;
  zoomModal.show();
});

const shareIcon = document.querySelector("#shareBtn i");

document.getElementById("shareBtn").addEventListener("click", () => {
  navigator.clipboard.writeText(location.href);
  shareIcon.className = "bi bi-check2"; // نشان «کپی شد»
  setTimeout(() => (shareIcon.className = "bi bi-share"), 1500);
});

const bellIcon = document.querySelector("#bellBtn i");

document.getElementById("bellBtn").addEventListener("click", () => {
  bellIcon.classList.toggle("bi-bell");
  bellIcon.classList.toggle("bi-bell-fill");
});

// ========== انتخاب رنگ ==========
const colorName = document.getElementById("colorName");

document.querySelectorAll(".color-dot").forEach((dot) => {
  dot.addEventListener("click", () => {
    colorName.textContent = dot.dataset.name;
    document.querySelector(".color-dot.active").classList.remove("active");
    dot.classList.add("active");
  });
});

// ========== نمایش بیشتر ویژگی‌ها ==========
const featuresBtn = document.getElementById("featuresBtn");
const extraFeatures = document.querySelectorAll("#features .extra");

featuresBtn.addEventListener("click", () => {
  extraFeatures.forEach((el) => el.classList.toggle("d-none"));
  const isOpen = !extraFeatures[0].classList.contains("d-none");
  featuresBtn.querySelector("span").textContent = isOpen
    ? "نمایش کمتر"
    : "نمایش بیشتر";
});

// ========== افزودن به سبد خرید ==========
const cartCount = document.getElementById("cartCount");
const stockCount = document.getElementById("stockCount");
const addButtons = document.querySelectorAll(".add-to-cart");
let count = 0;
let stock = Number(stockCount.textContent); // موجودی اولیه از HTML

addButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    count++;
    stock--;
    cartCount.textContent = count;
    stockCount.textContent = stock;

    // وقتی موجودی تمام شد، دکمه غیرفعال می‌شود
    if (stock === 0) {
      addButtons.forEach((b) => {
        b.disabled = true;
        b.textContent = "ناموجود";
      });
    }
  });
});

// ========== نمایش بیشتر توضیحات تخصصی ==========
const detailsBtn = document.getElementById("detailsBtn");
const detailsText = document.getElementById("detailsText");

detailsBtn.addEventListener("click", () => {
  const isOpen = detailsText.classList.toggle("open");
  detailsBtn.textContent = isOpen ? "نمایش کمتر −" : "نمایش بیشتر +";
});

// ========== تب فعال هنگام اسکرول ==========
const pageSections = document.querySelectorAll(".page-body section[id]");

window.addEventListener("scroll", () => {
  let current = pageSections[0].id;

  // آخرین بخشی که بالایش از زیر نوار تب‌ها گذشته، بخش فعلی است
  pageSections.forEach((section) => {
    if (section.getBoundingClientRect().top <= 140) current = section.id;
  });

  document.querySelector(".page-tab.active").classList.remove("active");
  document
    .querySelector(`.page-tab[href="#${current}"]`)
    .classList.add("active");
});

// ========== شمارنده فروش ویژه ==========
// پایان فروش: ۵۶ روز و ۱۵ ساعت و ۴ دقیقه و ۴۸ ثانیه بعد از باز شدن صفحه (مثل عکس)
const saleEnd = Date.now() + ((56 * 24 + 15) * 3600 + 4 * 60 + 48) * 1000;

function updateCountdown() {
  const left = Math.max(0, Math.floor((saleEnd - Date.now()) / 1000));

  document.getElementById("cdDays").textContent = Math.floor(left / 86400);
  document.getElementById("cdHours").textContent = Math.floor(
    (left % 86400) / 3600,
  );
  document.getElementById("cdMinutes").textContent = Math.floor(
    (left % 3600) / 60,
  );
  document.getElementById("cdSeconds").textContent = left % 60;
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ========== اسلایدر بروشورها ==========
const brochures = [
  { title: "عکاسی مقدماتی", img: "/images/brochure-1.png" },
  { title: "بنر محصولات", img: "/images/brochure-2.png" },
  { title: "مکمل های ضدافسردگی", img: "/images/brochure-3.png" },
  { title: "مکمل های سلامت گوارش", img: "/images/brochure-4.png" },
  { title: "مکمل های دیابت", img: "/images/brochure-5.png" },
];

// عکس ۵ نقطه دارد یعنی حدود ۹ بروشور، ولی فقط ۵ تا دیده می‌شود.
// برای اینکه نقطه‌ها و اسلاید مثل عکس باشند، ۴ بروشور اول تکرار شده‌اند.
// هر وقت بروشورهای واقعی بیشتری داشتید، فقط همین آرایه را عوض کنید.
const allBrochures = [...brochures, ...brochures.slice(0, 4)];

document.querySelector("#brochureSwiper .swiper-wrapper").innerHTML =
  allBrochures
    .map(
      (b) => `
  <div class="swiper-slide">
    <a href="#" class="brochure-card">
      <img src="${b.img}" alt="${b.title}">
    </a>
  </div>
`,
    )
    .join("");

new Swiper("#brochureSwiper", {
  spaceBetween: 16,
  slidesPerView: 1.6,
  navigation: { nextEl: ".brochure-next", prevEl: ".brochure-prev" },
  pagination: { el: "#brochureSwiper .swiper-pagination", clickable: true },
  breakpoints: {
    576: { slidesPerView: 2.6 },
    768: { slidesPerView: 3 },
    992: { slidesPerView: 4, spaceBetween: 20 },
    1200: { slidesPerView: 5, spaceBetween: 20 },
    1400: { slidesPerView: 5, spaceBetween: 27 },
  },
});

// ========== ابزارهای مشترک ==========
// esc: جلوگیری از اجرای کد HTML که کاربر تایپ می‌کند
const esc = (s) => {
  const d = document.createElement("div");
  d.textContent = s;
  return d.innerHTML;
};
const today = () =>
  new Date().toLocaleDateString("fa-IR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
