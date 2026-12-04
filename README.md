# Lavora Restaurant

Italyan restoran uchun portfolio sayti: bordo va oltin ranglarda, uch tilda (UZ / RU / EN).

**Sayt:** https://javohir877.github.io/Lavora-restaurant/

## Sahifalar

- **Bosh sahifa** (`index.html`): logo, ijtimoiy tarmoqlar, stol band qilish va fikr bildirish oynalari, ish vaqti ("Hozir ochiq / yopiq").
- **Menyu** (`menu.html`): kategoriyalar paneli, rasmli taom kartochkalari. Taom bosilganda markazda oynacha ochiladi. `menu.html#tiramisu` kabi havola taomni to'g'ridan-to'g'ri ochadi.
- **Manzillar** (`manzillar.html`): O'zbekiston xaritasi, nuqtadan chiqadigan oyna, yon tomondan sirpanib kiradigan filiallar paneli va kirish animatsiyalari.

## Ma'lumotlarni o'zgartirish

| Nima | Fayl |
|---|---|
| Telefon, ijtimoiy tarmoqlar, ish soatlari | `js/main.js` (yuqoridagi `CONFIG`) |
| Taomlar, narxlar, rasmlar | `js/menu.js` (`MENU`) |
| Filiallar va manzillar | `js/branches.js` (`BRANCHES`) |
| Ranglar | `css/style.css` (`:root`) |

Oddiy HTML, CSS va JavaScript, build kerak emas. Lokal ochish: `python -m http.server`.

Taom va interyer rasmlari Unsplash'dan. Xarita chegaralari: © OpenStreetMap hissadorlari, geoBoundaries (ODbL). Telefon raqamlari va manzillar namuna uchun.
