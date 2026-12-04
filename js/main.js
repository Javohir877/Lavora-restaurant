/* ===== Restoran ma'lumotlari: shu yerni o'zgartiring ===== */
const CONFIG = {
  phone: "+998900000000",          // qo'ng'iroq uchun
  phoneLabel: "+998 90 000 00 00", // saytda ko'rinadigan ko'rinish
  whatsapp: "998900000000",        // bron va fikrlar shu raqamga WhatsApp orqali boradi
  instagram: "https://instagram.com/",
  telegram: "https://t.me/",
  youtube: "https://youtube.com/",
  map: "https://maps.google.com/?q=Tashkent",
  openHour: 10,  // ochilish soati
  closeHour: 23  // yopilish soati
};

const I18N = {
  uz: {
    tagline: "Italyan oshxonasi, mualliflik yondashuvi",
    contact: "ALOQA",
    menu: "Menyu", menuDesc: "Taomlar va ichimliklar",
    book: "Stol band qilish", bookDesc: "Bir daqiqada bron qiling",
    feedback: "Fikr va takliflar", feedbackDesc: "Biz uchun muhim",
    call: "Bog'lanish", callDesc: "Qo'ng'iroq qiling",
    location: "Manzillar", locationDesc: "Filiallar va xarita",
    hours: "Ish vaqti", daily: "Har kuni", kitchen: "Oshxona",
    open: "Hozir ochiq", closed: "Hozir yopiq",
    rights: "Barcha huquqlar himoyalangan",
    name: "Ismingiz", phone: "Telefon", date: "Sana", time: "Vaqt", guests: "Mehmonlar soni",
    comment: "Izoh", send: "Yuborish", rating: "Baho",
    bookNote: "So'rov WhatsApp orqali yuboriladi, tez orada tasdiqlaymiz.",
    message: "Xabaringiz", required: "Iltimos, barcha maydonlarni to'ldiring",
    back: "Orqaga",
    msgBook: "Assalomu alaykum! Stol band qilmoqchiman",
    msgFeedback: "Lavora uchun fikr"
  },
  ru: {
    tagline: "Итальянская кухня, авторский подход",
    contact: "КОНТАКТЫ",
    menu: "Меню", menuDesc: "Блюда и напитки",
    book: "Забронировать стол", bookDesc: "Бронь за минуту",
    feedback: "Отзывы и предложения", feedbackDesc: "Нам важно ваше мнение",
    call: "Связаться с нами", callDesc: "Позвоните нам",
    location: "Адреса", locationDesc: "Филиалы и карта",
    hours: "Часы работы", daily: "Ежедневно", kitchen: "Кухня",
    open: "Сейчас открыто", closed: "Сейчас закрыто",
    rights: "Все права защищены",
    name: "Ваше имя", phone: "Телефон", date: "Дата", time: "Время", guests: "Количество гостей",
    comment: "Комментарий", send: "Отправить", rating: "Оценка",
    bookNote: "Заявка отправится в WhatsApp, мы скоро подтвердим.",
    message: "Ваше сообщение", required: "Пожалуйста, заполните все поля",
    back: "Назад",
    msgBook: "Здравствуйте! Хочу забронировать стол",
    msgFeedback: "Отзыв для Lavora"
  },
  en: {
    tagline: "Italian cuisine, signature approach",
    contact: "CONTACT",
    menu: "Menu", menuDesc: "Dishes and drinks",
    book: "Book a table", bookDesc: "Reserve in a minute",
    feedback: "Reviews and ideas", feedbackDesc: "Your opinion matters",
    call: "Contact us", callDesc: "Give us a call",
    location: "Locations", locationDesc: "Branches and map",
    hours: "Opening hours", daily: "Every day", kitchen: "Kitchen",
    open: "Open now", closed: "Closed now",
    rights: "All rights reserved",
    name: "Your name", phone: "Phone", date: "Date", time: "Time", guests: "Guests",
    comment: "Comment", send: "Send", rating: "Rating",
    bookNote: "Your request is sent via WhatsApp, we'll confirm shortly.",
    message: "Your message", required: "Please fill in all fields",
    back: "Back",
    msgBook: "Hello! I'd like to book a table",
    msgFeedback: "Feedback for Lavora"
  }
};

let lang = localStorage.getItem("lavora-lang") || "uz";
const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.uz[k] || k;

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  document.querySelectorAll(".lang button").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
  updateStatus();
  document.dispatchEvent(new CustomEvent("langchange"));
}

document.querySelectorAll(".lang button").forEach((b) =>
  b.addEventListener("click", () => {
    lang = b.dataset.lang;
    localStorage.setItem("lavora-lang", lang);
    applyLang();
  })
);

/* Config -> links */
document.querySelectorAll("[data-link]").forEach((el) => {
  const k = el.dataset.link;
  if (k === "phone") el.href = "tel:" + CONFIG.phone;
  else if (CONFIG[k]) el.href = CONFIG[k];
});
document.querySelectorAll("[data-phone-label]").forEach((el) => (el.textContent = CONFIG.phoneLabel));
const pad = (n) => String(n).padStart(2, "0");
document.querySelectorAll("[data-hours]").forEach((el) => (el.textContent = `${pad(CONFIG.openHour)}:00 – ${pad(CONFIG.closeHour)}:00`));
document.querySelectorAll("[data-kitchen]").forEach((el) => (el.textContent = `${pad(CONFIG.openHour)}:00 – ${pad(CONFIG.closeHour - 1)}:00`));
document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

function updateStatus() {
  const el = document.getElementById("status");
  if (!el) return;
  const h = new Date().getHours();
  const isOpen = h >= CONFIG.openHour && h < CONFIG.closeHour;
  el.className = "status " + (isOpen ? "open" : "closed");
  el.textContent = t(isOpen ? "open" : "closed");
}

/* Modals */
function openModal(id) {
  const m = document.getElementById(id);
  if (!m) return;
  m.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeModal(m) {
  m.classList.remove("open");
  document.body.style.overflow = "";
}
document.querySelectorAll("[data-open]").forEach((b) => b.addEventListener("click", () => openModal(b.dataset.open)));
document.querySelectorAll(".modal").forEach((m) => {
  m.addEventListener("click", (e) => { if (e.target === m || e.target.closest(".close")) closeModal(m); });
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") document.querySelectorAll(".modal.open").forEach(closeModal);
});

function sendWhatsApp(text) {
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
}

function validate(form) {
  const err = form.querySelector(".error");
  const bad = [...form.querySelectorAll("[required]")].find((i) => !i.value.trim());
  err.textContent = bad ? t("required") : "";
  if (bad) bad.focus();
  return !bad;
}
document.querySelectorAll("form input, form textarea").forEach((i) =>
  i.addEventListener("input", () => { const e = i.form.querySelector(".error"); if (e) e.textContent = ""; })
);

/* Booking */
const bookForm = document.getElementById("bookForm");
if (bookForm) {
  const d = bookForm.elements.date;
  d.min = new Date().toISOString().slice(0, 10);
  d.value = d.min;
  bookForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate(bookForm)) return;
    const f = bookForm.elements;
    sendWhatsApp(
      `${t("msgBook")}\n\n${t("name")}: ${f.name.value}\n${t("phone")}: ${f.phone.value}\n` +
      `${t("date")}: ${f.date.value}\n${t("time")}: ${f.time.value}\n${t("guests")}: ${f.guests.value}` +
      (f.comment.value.trim() ? `\n${t("comment")}: ${f.comment.value}` : "")
    );
    closeModal(document.getElementById("bookModal"));
  });
}

/* Feedback */
const fbForm = document.getElementById("feedbackForm");
if (fbForm) {
  let rating = 5;
  const stars = fbForm.querySelectorAll(".stars button");
  const paint = () => stars.forEach((s, i) => s.classList.toggle("on", i < rating));
  stars.forEach((s, i) => s.addEventListener("click", () => { rating = i + 1; paint(); }));
  paint();
  fbForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate(fbForm)) return;
    const f = fbForm.elements;
    sendWhatsApp(`${t("msgFeedback")}\n\n${t("rating")}: ${"★".repeat(rating)}${"☆".repeat(5 - rating)}\n${t("name")}: ${f.name.value}\n${t("message")}: ${f.message.value}`);
    closeModal(document.getElementById("feedbackModal"));
  });
}

applyLang();
