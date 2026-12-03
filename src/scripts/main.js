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

// ========== اسلایدر محصولات مشابه ==========
const products = [
  {
    name: "قرص مکمل یونی زینک ابیان دارو بسته ۶۰ عددی",
    category: "دارو گیاهی کبد",
    price: "۳,۰۰۰,۰۰۰",
    img: "/images/related-1.webp",
  },
  {
    name: " قرص ویتامین دی ۱۰۰۰ میلی گرم هلث اید بسته ۳۰ عددی ",
    category: "دارو گیاهی کبد",
    price: "۲,۵۰۰,۰۰۰",
    img: "/images/related-2.webp",
  },
  {
    name: "استیک دئودورانت مردانه کامان فاقد آلومینیوم حجم ۷۵ میلی لیتر ",
    category: "مراقبت پوست",
    price: "۲,۰۰۰,۰۰۰",
    img: "/images/related-3.webp",
  },
  {
    name: " قرص فولیک اسید و ید یولیک جالینوس بسته ۵۰ عددی",
    category: "لوازم پزشکی ارتوپدی",
    price: "۱,۰۰۰,۰۰۰",
    img: "/images/related-4.jpg",
  },
  {
    name: "نوار تست قند خون آوان مدل AGMO۱ مجموعه ۵۰ عددس ",
    category: "دستگاه تست قند خون",
    price: "۴۵,۵۰۰,۰۰۰",
    img: "/images/related-5.webp",
  },
];
// عکس فقط ۵ کالا را نشان می‌دهد، ولی ۵ نقطه یعنی حدود ۹ کالا.
// برای اینکه اسلاید و نقطه‌ها مثل عکس کار کنند، ۴ کالای اول تکرار شده‌اند.
// هر وقت کالاهای واقعی بیشتری داشتید، فقط همین آرایه را عوض کنید.
const allProducts = [...products, ...products.slice(0, 4)];

// عکس فقط تب اول را نشان می‌دهد؛ دو تب دیگر موقتاً همین کالاها با ترتیب متفاوت‌اند
const relatedData = {
  brand: allProducts,
  related: [...allProducts].reverse(),
  similar: [...allProducts.slice(3), ...allProducts.slice(0, 3)],
};

const relatedSwiper = new Swiper("#relatedSwiper", {
  spaceBetween: 16,
  slidesPerView: 1.4,
  rewind: true, // بعد از آخرین کارت، برمی‌گردد اول (فلش‌ها همیشه فعال‌اند)
  navigation: { nextEl: ".rel-next", prevEl: ".rel-prev" },
  pagination: { el: "#relatedSwiper .swiper-pagination", clickable: true },
  breakpoints: {
    576: { slidesPerView: 2.4 },
    768: { slidesPerView: 3 },
    992: { slidesPerView: 4, spaceBetween: 20 },
    1200: { slidesPerView: 5, spaceBetween: 20 },
  },
});

function renderRelated(tab) {
  document.querySelector("#relatedSwiper .swiper-wrapper").innerHTML =
    relatedData[tab]
      .map(
        (p) => `
    <div class="swiper-slide">
      <a href="#" class="pcard">
                <div class="pcard-media">
          <img src="${p.img}" alt="${p.name}">
          <span class="brand-badge"><img src="/images/logo-ghaem.jpg" alt="قائم دارو"></span>
          
        </div>
        <h3 class="pcard-title">${p.name}</h3>
        <div class="pcard-foot">
          <span class="pcard-chip">${p.category}</span>
          <span class="pcard-price"><strong>${p.price}</strong> تومان</span>
        </div>
      </a>
    </div>
  `,
      )
      .join("");

  relatedSwiper.update();
  relatedSwiper.slideTo(0);
}
document.querySelectorAll(".related-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".related-tab.active").classList.remove("active");
    btn.classList.add("active");
    renderRelated(btn.dataset.tab);
  });
});

renderRelated("brand"); // نمایش اولیه: تب «دیگر کالاهای این برند»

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

// ========== دیدگاه‌ها ==========
const reviews = [
  {
    name: "رویا عطاردی",
    date: "۱۱ شهریور ۱۴۰۵",
    stars: 4,
    text: "مدل‌های ۱۳ نفره برای خانواده‌های کوچک کافی است، در حالی که ۱۵ یا ۱۶ نفره برای خانه‌های پرجمعیت‌ها ایده‌آل هستند.",
  },
  {
    name: "محمد اسکندری",
    date: "۱۱ شهریور ۱۴۰۵",
    stars: 4,
    text: "نکات مهم در خرید ماشین ظرفشویی کندی هنگام خرید ظرفیت را بر اساس اندازه خانواده بررسی کنید. مدل‌های ۱۳ نفره برای خانواده‌های کوچک کافی است، در حالی که ۱۵ یا ۱۶ نفره برای خانه‌های پرجمعیت‌ها ایده‌آل هستند.",
  },
];

// n ستاره پر (از راست) و بقیه خالی
function renderStars(n) {
  return Array.from(
    { length: 5 },
    (_, i) => `<i class="bi ${i < n ? "bi-star-fill" : "bi-star"}"></i>`,
  ).join("");
}

function renderReviews() {
  document.getElementById("reviewList").innerHTML = reviews
    .map(
      (r) => `
    <div class="review-card">
      <div class="review-head">
        <strong class="review-name">${esc(r.name)}</strong>
        <div class="review-meta">
          <span class="review-date">${r.date}</span>
          <div class="stars">${renderStars(r.stars)}</div>
        </div>
      </div>
      <p class="review-text">${esc(r.text)}</p>
    </div>
  `,
    )
    .join("");
}

const reviewForm = document.getElementById("reviewForm");
const reviewName = document.getElementById("reviewName");
const reviewText = document.getElementById("reviewText");

reviewForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = reviewName.value.trim();
  const text = reviewText.value.trim();

  // اعتبارسنجی ساده: هر فیلد خالی، قرمز می‌شود
  reviewName.classList.toggle("invalid", !name);
  reviewText.classList.toggle("invalid", !text);
  document
    .getElementById("reviewError")
    .classList.toggle("d-none", Boolean(name && text));
  if (!name || !text) return;

  // تعداد ستاره = گزینه انتخاب‌شده (۱ تا ۵)
  reviews.unshift({
    name,
    date: today(),
    stars: Number(reviewForm.rate.value),
    text,
  });
  renderReviews();
  reviewForm.reset(); // گزینه «معمولی» دوباره انتخاب می‌شود
});

// ========== پرسش و پاسخ ==========
const questions = [
  {
    text: "لورم ایپسوم متن ساختگی جهت پاسخ به سوال اول شما در مورد محصول شماره",
    date: "۳ شهریور ۱۴۰۵",
    answers: [
      {
        name: "لورم ایپسوم",
        seller: true,
        date: "۳ شهریور ۱۴۰۵",
        text: "لورم ایپسوم متن ساختگی جهت پاسخ به سوال اول شما در مورد محصول شماره",
      },
    ],
  },
];

function renderQA() {
  document.getElementById("qaList").innerHTML = questions
    .map(
      (q, i) => `
    <div class="qa-item">
      <div class="qa-row">
        <img class="avatar" src="/images/avatar.png" alt="">
        <div>
          <div class="qa-q-text">${esc(q.text)}</div>
          <div class="qa-date">${q.date}</div>
        </div>
      </div>

      ${q.answers
        .map(
          (a) => `
        <div class="qa-row qa-answer">
          <img class="avatar" src="/images/avatar.png" alt="">
          <div>
            <div class="qa-a-head">
              <strong>${esc(a.name)}</strong>
              ${a.seller ? '<span class="seller-badge">فروشنده</span>' : ""}
            </div>
            <div class="qa-a-text">${esc(a.text)}</div>
            <div class="qa-date">${a.date}</div>
          </div>
        </div>
      `,
        )
        .join("")}

      <button type="button" class="reply-btn" data-index="${i}">
        <i class="bi bi-pencil-fill"></i> ثبت پاسخ
      </button>
    </div>
  `,
    )
    .join("");
}

// یک مودال برای هر دو کار: ثبت پرسش جدید / ثبت پاسخ
const qaModal = new bootstrap.Modal("#qaModal");
const qaInput = document.getElementById("qaInput");
let qaMode = "question";
let qaTarget = 0;

function openQaModal(mode, index = 0) {
  qaMode = mode;
  qaTarget = index;
  document.getElementById("qaModalTitle").textContent =
    mode === "question" ? "ثبت پرسش" : "ثبت پاسخ";
  qaModal.show();
}

document
  .getElementById("askBtn")
  .addEventListener("click", () => openQaModal("question"));

document.getElementById("qaList").addEventListener("click", (e) => {
  const btn = e.target.closest(".reply-btn");
  if (btn) openQaModal("answer", Number(btn.dataset.index));
});

document.getElementById("qaForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const text = qaInput.value.trim();

  qaInput.classList.toggle("invalid", !text);
  if (!text) return;

  if (qaMode === "question") {
    questions.unshift({ text, date: today(), answers: [] });
  } else {
    questions[qaTarget].answers.push({
      name: "کاربر مهمان",
      seller: false,
      date: today(),
      text,
    });
  }

  renderQA();
  qaInput.value = "";
  qaModal.hide();
});

// نمایش اولیه
renderReviews();
renderQA();
