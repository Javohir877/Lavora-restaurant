/* ===== Menyu: taomlarni shu yerda qo'shing yoki o'zgartiring =====
   img — Unsplash rasmining ID'si (images.unsplash.com/photo-<ID>) */
const MENU = [
  {
    id: "antipasti",
    title: { uz: "Gazaklar", ru: "Закуски", en: "Starters" },
    items: [
      { id: "bruschetta", name: "Bruschetta classica", price: 48000, tag: "hit", img: "1572695157366-5e585ab2b69f", weight: "220 g", kcal: 340, rating: 4.8,
        desc: { uz: "Qovurilgan qarsildoq non, pishgan pomidor, rayhon va sarimsoq, ustidan extra virgin zaytun moyi.", ru: "Хрустящий поджаренный хлеб, спелые томаты, базилик и чеснок, оливковое масло extra virgin.", en: "Crispy toasted bread, ripe tomatoes, basil and garlic, finished with extra virgin olive oil." } },
      { id: "tartare", name: "Tartare di salmone", price: 98000, tag: "new", img: "1625944525533-473f1a3d54e7", weight: "180 g", kcal: 290, rating: 4.9,
        desc: { uz: "Yangi losos tartari, avokado, qizil ikra va limonli sous. Oshpazning mualliflik taqdimoti.", ru: "Тартар из свежего лосося, авокадо, красная икра и лимонный соус. Авторская подача шефа.", en: "Fresh salmon tartare, avocado, red caviar and lemon dressing. The chef's signature plating." } }
    ]
  },
  {
    id: "pasta",
    title: { uz: "Pasta", ru: "Паста", en: "Pasta" },
    items: [
      { id: "carbonara", name: "Spaghetti carbonara", price: 89000, tag: "hit", img: "1612874742237-6526221588e3", weight: "320 g", kcal: 720, rating: 4.9,
        desc: { uz: "Spagetti, tuxum sarig'i, pecorino romano, qovurilgan mol go'shti bekoni va qora murch.", ru: "Спагетти, желток, пекорино романо, обжаренный говяжий бекон и чёрный перец.", en: "Spaghetti, egg yolk, pecorino romano, crispy beef bacon and black pepper." } },
      { id: "alfredo", name: "Fettuccine Alfredo", price: 85000, img: "1645112411341-6c4fd023714a", weight: "330 g", kcal: 780, rating: 4.7,
        desc: { uz: "Qaymoqli sariyog' sousi, grilda pishgan tovuq va 24 oylik parmezan.", ru: "Сливочно-масляный соус, курица гриль и пармезан 24-месячной выдержки.", en: "Butter cream sauce, grilled chicken and 24-month aged parmesan." } },
      { id: "fusilli", name: "Fusilli al pomodoro", price: 72000, img: "1608897013039-887f21d8c804", weight: "300 g", kcal: 560, rating: 4.6,
        desc: { uz: "Sekin qaynatilgan San Marzano pomidor sousi, rayhon va parmezan.", ru: "Томатный соус Сан-Марцано томлёный, базилик и пармезан.", en: "Slow-cooked San Marzano tomato sauce, basil and parmesan." } },
      { id: "farfalle", name: "Farfalle primavera", price: 76000, tag: "new", img: "1473093295043-cdd812d0e601", weight: "300 g", kcal: 510, rating: 4.7,
        desc: { uz: "Ismaloqli farfalle, mavsumiy sabzavotlar, cherri pomidor va pesto.", ru: "Фарфалле со шпинатом, сезонные овощи, черри и песто.", en: "Spinach farfalle, seasonal vegetables, cherry tomatoes and pesto." } }
    ]
  },
  {
    id: "pizza",
    title: { uz: "Pitsa", ru: "Пицца", en: "Pizza" },
    items: [
      { id: "margherita", name: "Margherita", price: 79000, img: "1574071318508-1cdbab80d002", weight: "30 sm", kcal: 1400, rating: 4.8,
        desc: { uz: "Neapol xamiri, San Marzano pomidori, fior di latte mozzarella va yangi rayhon. Tosh pechda 90 soniya.", ru: "Неаполитанское тесто, томаты Сан-Марцано, моцарелла фьор ди латте и свежий базилик. 90 секунд в каменной печи.", en: "Neapolitan dough, San Marzano tomatoes, fior di latte mozzarella and fresh basil. 90 seconds in a stone oven." } },
      { id: "formaggi", name: "Quattro formaggi", price: 105000, tag: "hit", img: "1513104890138-7c749659a591", weight: "30 sm", kcal: 1720, rating: 4.9,
        desc: { uz: "Mozzarella, gorgonzola, parmezan va pecorino, ustidan tog' asali.", ru: "Моцарелла, горгонзола, пармезан и пекорино, сверху горный мёд.", en: "Mozzarella, gorgonzola, parmesan and pecorino, drizzled with mountain honey." } },
      { id: "signature", name: "Lavora signature", price: 119000, tag: "new", img: "1565299624946-b28f40a0ae38", weight: "30 sm", kcal: 1650, rating: 4.9,
        desc: { uz: "Bresaola, burrata, rukola va quritilgan pomidor. Faqat Lavora'da.", ru: "Брезаола, буррата, руккола и вяленые томаты. Только в Lavora.", en: "Bresaola, burrata, arugula and sun-dried tomatoes. Only at Lavora." } }
    ]
  },
  {
    id: "main",
    title: { uz: "Issiq taomlar", ru: "Горячие блюда", en: "Main courses" },
    items: [
      { id: "bistecca", name: "Bistecca alla griglia", price: 215000, tag: "hit", img: "1546964124-0cce460f38ef", weight: "350 g", kcal: 890, rating: 4.9,
        desc: { uz: "Grilda pishgan mol go'shti steyki, bug'da pishgan sabzavotlar va rozmarinli sariyog'.", ru: "Говяжий стейк на гриле, овощи на пару и масло с розмарином.", en: "Grilled beef steak, steamed vegetables and rosemary butter." } },
      { id: "tagliata", name: "Tagliata con patate", price: 189000, img: "1600891964092-4316c288032e", weight: "380 g", kcal: 1050, rating: 4.8,
        desc: { uz: "Bo'laklangan mol go'shti, qarsildoq kartoshka va chimichurri sousi.", ru: "Нарезанная говядина, хрустящий картофель и соус чимичурри.", en: "Sliced beef, crispy potatoes and chimichurri sauce." } },
      { id: "salmone", name: "Salmone alla griglia", price: 175000, img: "1467003909585-2f8a72700288", weight: "300 g", kcal: 620, rating: 4.8,
        desc: { uz: "Grilda pishgan losos, mavsumiy sabzavotlar va limonli sariyog' sousi.", ru: "Лосось на гриле, сезонные овощи и лимонно-масляный соус.", en: "Grilled salmon, seasonal vegetables and lemon butter sauce." } },
      { id: "risotto", name: "Risotto ai funghi", price: 98000, img: "1476124369491-e7addf5db371", weight: "300 g", kcal: 640, rating: 4.7,
        desc: { uz: "Arborio guruchi, o'rmon qo'ziqorinlari, parmezan va trufel moyi.", ru: "Рис арборио, лесные грибы, пармезан и трюфельное масло.", en: "Arborio rice, wild mushrooms, parmesan and truffle oil." } }
    ]
  },
  {
    id: "dolci",
    title: { uz: "Desertlar", ru: "Десерты", en: "Desserts" },
    items: [
      { id: "tiramisu", name: "Tiramisù", price: 59000, tag: "hit", img: "1571877227200-a0d98ea607e9", weight: "160 g", kcal: 450, rating: 4.9,
        desc: { uz: "Maskarpone kremi, espressoga botirilgan savoyardi va kakao. Uy retsepti.", ru: "Крем маскарпоне, савоярди в эспрессо и какао. Домашний рецепт.", en: "Mascarpone cream, espresso-soaked savoiardi and cocoa. A house recipe." } },
      { id: "pannacotta", name: "Panna cotta alle fragole", price: 49000, img: "1488477181946-6428a0291777", weight: "150 g", kcal: 320, rating: 4.7,
        desc: { uz: "Vanilli qaymoqli panna cotta va yangi qulupnay.", ru: "Ванильная панна-котта со свежей клубникой.", en: "Vanilla panna cotta with fresh strawberries." } }
    ]
  },
  {
    id: "drinks",
    title: { uz: "Ichimliklar", ru: "Напитки", en: "Drinks" },
    items: [
      { id: "espresso", name: "Espresso", price: 22000, img: "1510591509098-f4fdc6d0ff04", weight: "30 ml", kcal: 5, rating: 4.8,
        desc: { uz: "Italiyadan keltirilgan arabika donlaridan.", ru: "Из зёрен арабики, привезённых из Италии.", en: "From arabica beans roasted in Italy." } },
      { id: "cappuccino", name: "Cappuccino", price: 32000, img: "1572442388796-11668a67e53d", weight: "250 ml", kcal: 120, rating: 4.8,
        desc: { uz: "Espresso va baxmal sut ko'pigi.", ru: "Эспрессо и бархатная молочная пена.", en: "Espresso with velvety milk foam." } },
      { id: "limonata", name: "Limonata della casa", price: 39000, tag: "new", img: "1621263764928-df1444c5e859", weight: "400 ml", kcal: 90, rating: 4.7,
        desc: { uz: "Uy limonadi: limon, yalpiz va zanjabil.", ru: "Домашний лимонад: лимон, мята и имбирь.", en: "House lemonade: lemon, mint and ginger." } }
    ]
  }
];

const TAGS = {
  hit: { uz: "Xit", ru: "Хит", en: "Popular" },
  new: { uz: "Yangi", ru: "Новинка", en: "New" }
};
const CURRENCY = { uz: "so'm", ru: "сум", en: "UZS" };
const M_TEXT = {
  kcal: { uz: "kkal", ru: "ккал", en: "kcal" },
  more: { uz: "Batafsil", ru: "Подробнее", en: "Details" },
  price: { uz: "Narxi", ru: "Цена", en: "Price" }
};
const mt = (k) => M_TEXT[k][lang] || M_TEXT[k].uz;

const photo = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
const fmt = (n) => n.toLocaleString("ru-RU").replace(/\s|,/g, " ");
const money = (n) => `${fmt(n)} ${CURRENCY[lang]}`;
const BY_ID = {};
MENU.forEach((c) => c.items.forEach((d) => (BY_ID[d.id] = d)));

const chipsEl = document.getElementById("chips");
const listEl = document.getElementById("menuList");
const STAR = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>';

function renderMenu() {
  chipsEl.innerHTML = MENU.map((c, i) => `<button class="chip${i ? "" : " active"}" data-target="${c.id}">${c.title[lang]}</button>`).join("");
  listEl.innerHTML = MENU.map((c) => `
    <section class="cat" id="${c.id}">
      <h2 class="cat-title">${c.title[lang]}</h2>
      <div class="dishes">
        ${c.items.map((d, i) => `
          <button class="dish" type="button" data-dish="${d.id}" style="--i:${i}" aria-label="${d.name}: ${mt("more")}">
            <span class="dish-img">
              <img src="${photo(d.img, 400)}" alt="" loading="lazy" onload="this.classList.add('ok')">
              ${d.tag ? `<span class="tag tag--${d.tag}">${TAGS[d.tag][lang]}</span>` : ""}
            </span>
            <span class="dish-body">
              <span class="dish-name">${d.name}</span>
              <span class="dish-meta">${STAR}${d.rating.toFixed(1)} · ${d.weight}</span>
              <span class="dish-desc">${d.desc[lang]}</span>
              <span class="dish-foot">
                <span class="price">${money(d.price)}</span>
                <span class="dish-plus" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
              </span>
            </span>
          </button>`).join("")}
      </div>
    </section>`).join("");

  chipsEl.querySelectorAll(".chip").forEach((ch) =>
    ch.addEventListener("click", () => document.getElementById(ch.dataset.target).scrollIntoView({ behavior: "smooth" }))
  );
  listEl.querySelectorAll("[data-dish]").forEach((b) => b.addEventListener("click", () => openDish(b.dataset.dish, b)));
  observe();
  reveal();
}

/* Kategoriya ekranga kirganda chip yonadi */
let observer;
function observe() {
  if (observer) observer.disconnect();
  observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      chipsEl.querySelectorAll(".chip").forEach((ch) => {
        const on = ch.dataset.target === e.target.id;
        ch.classList.toggle("active", on);
        if (on) ch.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
      });
    });
  }, { rootMargin: "-140px 0px -60% 0px" });
  listEl.querySelectorAll(".cat").forEach((s) => observer.observe(s));
}

/* Kartochkalar ekranga kirganda navbat bilan paydo bo'ladi */
let revealer;
function reveal() {
  if (revealer) revealer.disconnect();
  revealer = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); revealer.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  listEl.querySelectorAll(".dish, .cat-title").forEach((el) => revealer.observe(el));
}

/* ===== Taom oynachasi (markazda) ===== */
const dm = document.getElementById("dishModal");
const dmBox = dm.querySelector(".dm");
let current = null, opener = null;

function paintDish() {
  const d = current;
  dmBox.innerHTML = `
    <button class="close dm-close" type="button" aria-label="Yopish"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
    <div class="dm-img">
      <img src="${photo(d.img, 900)}" alt="${d.name}">
      ${d.tag ? `<span class="tag tag--${d.tag}">${TAGS[d.tag][lang]}</span>` : ""}
    </div>
    <div class="dm-body">
      <h3 class="dm-title" id="dmTitle">${d.name}</h3>
      <div class="dm-meta">
        <span class="dm-chip dm-chip--gold">${STAR}${d.rating.toFixed(1)}</span>
        <span class="dm-chip">${d.weight}</span>
        <span class="dm-chip">${d.kcal} ${mt("kcal")}</span>
      </div>
      <p class="dm-desc">${d.desc[lang]}</p>
      <div class="dm-price-row">
        <span class="dm-label">${mt("price")}</span>
        <span class="dm-price">${money(d.price)}</span>
      </div>
    </div>`;
  dmBox.querySelector(".dm-close").addEventListener("click", closeDish);
}

function openDish(id, from) {
  current = BY_ID[id];
  if (!current) return;
  opener = from || null;
  paintDish();
  dm.classList.add("open");
  document.body.style.overflow = "hidden";
  history.replaceState(null, "", "#" + id);
  setTimeout(() => dmBox.querySelector(".dm-close").focus({ preventScroll: true }), 50);
}
function closeDish() {
  if (!dm.classList.contains("open")) return;
  dm.classList.remove("open");
  document.body.style.overflow = "";
  history.replaceState(null, "", location.pathname);
  if (opener) opener.focus({ preventScroll: true });
}
dm.addEventListener("click", (e) => { if (e.target === dm) closeDish(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDish(); });

document.addEventListener("langchange", () => { renderMenu(); if (dm.classList.contains("open")) paintDish(); });
renderMenu();

// Havola orqali to'g'ridan-to'g'ri taomni ochish: menu.html#tiramisu
if (location.hash && BY_ID[location.hash.slice(1)]) openDish(location.hash.slice(1));
