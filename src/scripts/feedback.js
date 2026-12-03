import * as bootstrap from "bootstrap";
// جلوگیری از اجرای کد HTML واردشده توسط کاربر
const esc = (s) => {
  const d = document.createElement("div");
  d.textContent = s;
  return d.innerHTML;
};

// تاریخ امروز
const today = () =>
  new Date().toLocaleDateString("fa-IR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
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
