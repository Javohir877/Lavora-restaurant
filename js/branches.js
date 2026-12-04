/* ===== Filiallar: shu yerda qo'shing yoki o'zgartiring =====
   region — xaritadagi viloyat ID'si (uzmap-data.js), lat/lon — joylashuv */
const BRANCHES = [
  { id: "tashkent-city", name: "Lavora Tashkent City", region: "toshkent", city: "Toshkent", address: "Tashkent City, Islom Karimov ko'chasi, 49", phone: "+998 90 000 00 01", open: "10:00", close: "00:00", lat: 41.3160, lon: 69.2460, img: "1517248135467-4c7edcad34c4", perks: ["terrace", "parking", "wifi"] },
  { id: "yunusobod", name: "Lavora Yunusobod", region: "toshkent", city: "Toshkent", address: "Amir Temur shoh ko'chasi, 108", phone: "+998 90 000 00 02", open: "10:00", close: "23:00", lat: 41.3640, lon: 69.2870, img: "1414235077428-338989a2e8c0", perks: ["kids", "wifi"] },
  { id: "mirobod", name: "Lavora Mirobod", region: "toshkent", city: "Toshkent", address: "Shota Rustaveli ko'chasi, 22", phone: "+998 90 000 00 03", open: "11:00", close: "01:00", lat: 41.2900, lon: 69.2750, img: "1552566626-52f8b828add9", perks: ["live", "wifi"] },
  { id: "samarqand", name: "Lavora Registon", region: "samarqand", city: "Samarqand", address: "Registon ko'chasi, 12", phone: "+998 90 000 00 04", open: "10:00", close: "23:00", lat: 39.6548, lon: 66.9757, img: "1559339352-11d035aa65de", perks: ["terrace", "view"] },
  { id: "buxoro", name: "Lavora Labi Hovuz", region: "buxoro", city: "Buxoro", address: "Naqshbandiy ko'chasi, 5", phone: "+998 90 000 00 05", open: "10:00", close: "23:00", lat: 39.7747, lon: 64.4286, img: "1555396273-367ea4eb4db5", perks: ["terrace", "parking"] },
  { id: "fargona", name: "Lavora Farg'ona", region: "fargona", city: "Farg'ona", address: "Al-Farg'oniy ko'chasi, 30", phone: "+998 90 000 00 06", open: "10:00", close: "23:00", lat: 40.3864, lon: 71.7864, img: "1544148103-0773bf10d330", perks: ["kids", "parking"] }
];

const B_TEXT = {
  eyebrow: { uz: "Manzillarimiz", ru: "Наши адреса", en: "Our locations" },
  title: { uz: "Lavora O'zbekiston bo'ylab", ru: "Lavora по всему Узбекистану", en: "Lavora across Uzbekistan" },
  lead: { uz: "Xaritadagi nuqtani tanlang: filial ma'lumotlari, ish vaqti va yo'nalish shu yerda.", ru: "Выберите точку на карте: адрес, часы работы и маршрут.", en: "Pick a point on the map to see the address, hours and directions." },
  branches: { uz: "filial", ru: "филиалов", en: "locations" },
  cities: { uz: "shahar", ru: "города", en: "cities" },
  openNow: { uz: "hozir ochiq", ru: "открыто сейчас", en: "open now" },
  all: { uz: "Barchasi", ru: "Все", en: "All" },
  open: { uz: "Ochiq", ru: "Открыто", en: "Open" },
  closed: { uz: "Yopiq", ru: "Закрыто", en: "Closed" },
  count: { uz: "ta filial", ru: "филиал(ов)", en: "location(s)" },
  route: { uz: "Yo'nalish", ru: "Маршрут", en: "Directions" },
  call: { uz: "Qo'ng'iroq", ru: "Позвонить", en: "Call" },
  hint: { uz: "Nuqta ustiga boring yoki bosing", ru: "Наведите или нажмите на точку", en: "Hover or tap a point" },
  close: { uz: "Yopish", ru: "Закрыть", en: "Close" },
  terrace: { uz: "Terassa", ru: "Терраса", en: "Terrace" },
  parking: { uz: "Avtoturargoh", ru: "Парковка", en: "Parking" },
  wifi: { uz: "Wi-Fi", ru: "Wi-Fi", en: "Wi-Fi" },
  kids: { uz: "Bolalar burchagi", ru: "Детский уголок", en: "Kids corner" },
  live: { uz: "Jonli musiqa", ru: "Живая музыка", en: "Live music" },
  view: { uz: "Registon manzarasi", ru: "Вид на Регистан", en: "Registan view" }
};
const bt = (k) => (B_TEXT[k] && (B_TEXT[k][lang] || B_TEXT[k].uz)) || k;

const REGION_NAME = Object.fromEntries(UZ_REGIONS.map((r) => [r.id, r.name]));
const mins = (s) => { const [h, m] = s.split(":").map(Number); return h * 60 + (m || 0); };
function isOpen(b, now = new Date()) {
  const t = now.getHours() * 60 + now.getMinutes(), o = mins(b.open), c = mins(b.close);
  if (o === c) return true;
  return c > o ? t >= o && t < c : t >= o || t < c; // yarim tundan keyin yopilsa ham
}
const photo = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;
const SVGNS = "http://www.w3.org/2000/svg";
const ICON = {
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
  nav: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 19-9-9 19-2-8z"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>'
};

/* ---------- Holat ---------- */
let region = "";       // tanlangan viloyat
let focusId = "";      // yonib turadigan filial
let pop = null;        // { key, x, y, items, pinned }
let closeT = 0;

const mapEl = document.getElementById("uzmap");
const stage = mapEl.querySelector(".uzmap__stage");
const svg = mapEl.querySelector("svg");
const wrap = document.getElementById("bwrap");
const side = document.getElementById("bside");
const chipsEl = document.getElementById("bchips");

/* ---------- Statistika (sanab chiqadi) ---------- */
function renderStats() {
  const cities = new Set(BRANCHES.map((b) => b.city)).size;
  const openN = BRANCHES.filter((b) => isOpen(b)).length;
  document.getElementById("bstats").innerHTML = [
    [BRANCHES.length, bt("branches")], [cities, bt("cities")], [openN, bt("openNow")]
  ].map(([n, l], i) => `<div class="stat" style="--i:${i}"><b data-count="${n}">0</b><span>${l}</span></div>`).join("");
  document.querySelectorAll("[data-count]").forEach((el) => {
    const end = +el.dataset.count, t0 = performance.now(), dur = 1100;
    const step = (t) => { const p = Math.min(1, (t - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}

/* ---------- Xarita ---------- */
const counts = {};
BRANCHES.forEach((b) => (counts[b.region] = (counts[b.region] || 0) + 1));
const maxCount = Math.max(1, ...Object.values(counts));

// Yaqin nuqtalarni bitta raqamli belgiga birlashtirish
function clusters(gap = 22) {
  const out = [];
  BRANCHES.forEach((b) => {
    const [x, y] = uzPoint(b.lat, b.lon);
    const c = out.find((k) => Math.hypot(k.x - x, k.y - y) < gap);
    if (c) { c.items.push(b); c.x = (c.x * (c.items.length - 1) + x) / c.items.length; c.y = (c.y * (c.items.length - 1) + y) / c.items.length; }
    else out.push({ x, y, items: [b] });
  });
  return out;
}
const GROUPS = clusters();

function buildMap() {
  svg.setAttribute("viewBox", `0 0 ${UZ_VIEW.w} ${UZ_VIEW.h}`);
  const gReg = document.createElementNS(SVGNS, "g");
  UZ_REGIONS.forEach((r, i) => {
    const p = document.createElementNS(SVGNS, "path");
    const n = counts[r.id] || 0;
    p.setAttribute("d", r.d);
    p.dataset.id = r.id;
    p.classList.add("uzmap__reg");
    p.style.setProperty("--d", i * 45 + "ms");
    if (n) {
      p.classList.add("has");
      p.style.setProperty("--a", (0.28 + 0.62 * (n / maxCount)).toFixed(2));
      p.setAttribute("tabindex", "0");
      p.setAttribute("role", "button");
      p.addEventListener("click", () => pickRegion(region === r.id ? "" : r.id));
      p.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pickRegion(r.id); } });
    }
    const title = document.createElementNS(SVGNS, "title");
    title.textContent = r.name + (n ? ` — ${n}` : "");
    p.appendChild(title);
    gReg.appendChild(p);
  });
  svg.appendChild(gReg);

  GROUPS.forEach((c, i) => {
    const g = document.createElementNS(SVGNS, "g");
    const many = c.items.length > 1, R = many ? 17 : 9;
    g.classList.add("uzmap__pin");
    g.dataset.key = c.items[0].id;
    g.setAttribute("transform", `translate(${c.x.toFixed(1)} ${c.y.toFixed(1)})`);
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
    g.setAttribute("aria-label", c.items.map((b) => b.name).join(", "));
    g.innerHTML = `<g class="uzmap__drop" style="--d:${700 + i * 90}ms"><circle class="uzmap__pulse" r="${R}"/><circle class="uzmap__ring" r="${R}"/><circle class="uzmap__dot" r="${R}"/>${many ? `<text y="5.5" text-anchor="middle">${c.items.length}</text>` : ""}</g>`;
    g.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") hoverPin(c); });
    g.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") later(); });
    g.addEventListener("click", () => clickPin(c));
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); clickPin(c); } });
    svg.appendChild(g);
  });

  // Xarita ekranga kirganda viloyatlar va nuqtalar navbat bilan chiqadi
  new IntersectionObserver((en, io) => {
    if (en[0].isIntersecting) { mapEl.classList.add("in"); io.disconnect(); }
  }, { threshold: 0.25 }).observe(mapEl);
}

function paintMap() {
  mapEl.classList.toggle("has-pick", !!region);
  svg.querySelectorAll(".uzmap__reg").forEach((p) => {
    p.classList.toggle("is-on", p.dataset.id === region);
    p.setAttribute("aria-label", `${REGION_NAME[p.dataset.id]}: ${counts[p.dataset.id] || 0} ${bt("count")}`);
  });
  // tanlangan viloyat chegarasi qo'shnilari ostida qolmasin
  const on = svg.querySelector(".uzmap__reg.is-on");
  if (on) on.parentNode.appendChild(on);
  svg.querySelectorAll(".uzmap__pin").forEach((g) => {
    const c = GROUPS.find((k) => k.items[0].id === g.dataset.key);
    g.classList.toggle("is-dim", !!region && !c.items.some((b) => b.region === region));
    g.classList.toggle("is-on", !!pop && pop.key === g.dataset.key);
  });
}

/* ---------- "Pap" etib chiqadigan oyna ---------- */
const keep = () => clearTimeout(closeT);
const later = () => { keep(); closeT = setTimeout(() => { if (pop && !pop.pinned) setPop(null); }, 260); };
function showPop(c, pinned) { keep(); setPop({ key: c.items[0].id, x: c.x, y: c.y, items: c.items, pinned }); }
function hoverPin(c) { if (!pop || pop.key !== c.items[0].id) showPop(c, false); else keep(); }
function clickPin(c) {
  if (pop && pop.key === c.items[0].id && pop.pinned) { setPop(null); return; }
  showPop(c, true);
}

function setPop(p) {
  const old = stage.querySelector(".uzmap__pop");
  if (old) old.remove();
  pop = p;
  paintMap();
  if (!p) return;
  const px = p.x / UZ_VIEW.w, py = p.y / UZ_VIEW.h;
  const tall = p.items.length > 2;
  const cls = tall ? (px > 0.5 ? " is-side-l" : " is-side-r") : (px < 0.18 ? " is-left" : px > 0.82 ? " is-right" : "") + (py < 0.3 ? " is-below" : "");
  const el = document.createElement("div");
  el.className = "uzmap__pop" + cls;
  el.setAttribute("role", "dialog");
  el.style.left = px * 100 + "%";
  el.style.top = py * 100 + "%";
  el.innerHTML = (p.items.length > 1 ? `<small class="uzmap__pop-head">${REGION_NAME[p.items[0].region]} · ${p.items.length} ${bt("count")}</small>` : "") +
    p.items.map((b) => {
      const o = isOpen(b);
      return `<button type="button" class="uzmap__pop-row" data-id="${b.id}">
        <b>${b.name}</b>
        ${p.items.length === 1 ? `<span class="uzmap__pop-addr">${b.address}</span>` : ""}
        <span class="uzmap__pop-st${o ? " is-open" : ""}">${bt(o ? "open" : "closed")} · ${b.open}–${b.close}</span>
      </button>`;
    }).join("");
  el.addEventListener("pointerenter", keep);
  el.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") later(); });
  el.querySelectorAll("[data-id]").forEach((btn) => btn.addEventListener("click", () => openBranch(btn.dataset.id)));
  stage.appendChild(el);
}
document.addEventListener("pointerdown", (e) => { if (pop && !e.target.closest(".uzmap__pin, .uzmap__pop")) setPop(null); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { if (pop) setPop(null); else if (wrap.classList.contains("is-open")) closeSide(); } });

/* ---------- Yon panel ---------- */
function pickRegion(id) {
  region = id;
  focusId = "";
  if (pop && region && !pop.items.some((b) => b.region === region)) setPop(null);
  render();
  if (region) openSide();
  else closeSide();
}
function openBranch(id) {
  const b = BRANCHES.find((x) => x.id === id);
  setPop(null);
  region = b.region;
  focusId = id;
  render();
  openSide();
  setTimeout(() => {
    const el = document.getElementById("branch-" + id);
    if (!el) return;
    if (matchMedia("(max-width: 1024px)").matches) el.scrollIntoView({ behavior: "smooth", block: "center" });
    else el.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, 420);
}
function openSide() {
  const go = () => { wrap.classList.add("is-open"); renderSide(); };
  // xarita chapga silliq suriladi (brauzer qo'llasa)
  if (!wrap.classList.contains("is-open") && document.startViewTransition) document.startViewTransition(go);
  else go();
}
function closeSide() {
  region = ""; focusId = "";
  const go = () => { wrap.classList.remove("is-open"); side.innerHTML = ""; render(); };
  if (document.startViewTransition) document.startViewTransition(go); else go();
}

function renderSide() {
  if (!wrap.classList.contains("is-open")) return;
  const list = BRANCHES.filter((b) => !region || b.region === region);
  side.innerHTML = `
    <div class="bside__head">
      <div><h3>${region ? REGION_NAME[region] : bt("all")}</h3><small>${list.length} ${bt("count")}</small></div>
      <button class="close" type="button" aria-label="${bt("close")}">${ICON.x}</button>
    </div>
    <div class="bside__list">
      ${list.map((b, i) => {
        const o = isOpen(b);
        return `
        <article class="bcard${b.id === focusId ? " is-focus" : ""}" id="branch-${b.id}" style="--i:${i}">
          <div class="bcard__img"><img src="${photo(b.img, 600)}" alt="${b.name}" loading="lazy"><span class="bcard__st${o ? " is-open" : ""}">${bt(o ? "open" : "closed")}</span></div>
          <div class="bcard__body">
            <h4>${b.name}</h4>
            <p>${ICON.pin}<span>${b.city}, ${b.address}</span></p>
            <p>${ICON.clock}<span>${b.open} – ${b.close}</span></p>
            <div class="bcard__perks">${b.perks.map((k) => `<span>${bt(k)}</span>`).join("")}</div>
            <div class="bcard__acts">
              <a class="bbtn" href="tel:${b.phone.replace(/\s/g, "")}">${ICON.phone}${bt("call")}</a>
              <a class="bbtn bbtn--gold" href="https://yandex.uz/maps/?text=${encodeURIComponent(b.city + ", " + b.address)}" target="_blank" rel="noopener">${ICON.nav}${bt("route")}</a>
            </div>
          </div>
        </article>`;
      }).join("")}
    </div>`;
  side.querySelector(".close").addEventListener("click", closeSide);
}

function renderChips() {
  const regs = [...new Set(BRANCHES.map((b) => b.region))];
  chipsEl.innerHTML = [["", bt("all"), BRANCHES.length], ...regs.map((r) => [r, REGION_NAME[r], counts[r]])]
    .map(([id, name, n]) => `<button class="chip${region === id && (id || wrap.classList.contains("is-open")) ? " active" : ""}" data-r="${id}">${name} <small>${n}</small></button>`).join("");
  chipsEl.querySelectorAll("[data-r]").forEach((b) => b.addEventListener("click", () => {
    if (b.dataset.r) pickRegion(b.dataset.r);
    else { region = ""; focusId = ""; render(); openSide(); }
  }));
}

function renderText() {
  document.querySelectorAll("[data-bt]").forEach((el) => (el.textContent = bt(el.dataset.bt)));
  // sarlavha so'zlari birin-ketin "ko'tariladi"
  const h = document.getElementById("btitle");
  h.innerHTML = bt("title").split(" ").map((w, i) => `<span class="w"><span style="--i:${i}">${w}</span></span>`).join(" ");
}

function render() { renderChips(); paintMap(); renderSide(); }

document.addEventListener("langchange", () => { renderText(); renderStats(); render(); if (pop) setPop(pop); });
buildMap();
renderText();
renderStats();
render();
