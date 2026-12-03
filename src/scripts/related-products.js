import Swiper from "swiper/bundle";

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
