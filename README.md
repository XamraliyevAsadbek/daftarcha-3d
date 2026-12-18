# Daftarcha 3D

Yogʻoch stol ustidagi shaxsiy 3D daftar: klaviaturada yozasiz — matn qoʻlyozma boʻlib qogʻozga tushadi, sahifalar haqiqiy qogʻozdek varaqlanadi.

**Jonli:** https://daftarcha-3d.pages.dev

## Imkoniyatlar
- Ruchka bilan yozilayotgandek animatsiya, bir nechta qoʻlyozma shrifti
- Realistik page-flip, bir nechta daftar
- Mundarija, qidiruv, kalendar, kayfiyat va stikerlar
- Rasm chizish, kelajakdagi oʻzingizga muhrlangan xatlar
- Parol bilan qulf va bir necha qatlamli zaxira
- PWA: telefonga oʻrnatiladi va internetsiz ishlaydi

## Fayllar
| Fayl | Vazifasi |
|---|---|
| `index.html` | Sahifa tuzilishi |
| `style.css` | Dizayn va 3D effektlar |
| `app.js` | Butun ilova mantigʻi |
| `sw.js` | Offline ishlash (service worker) |
| `manifest.webmanifest`, `icon*` | PWA manifest va ikonkalar |

Hech qanday build yoki kutubxona talab qilinmaydi — `index.html` ni oching.

## Yangilash
Cloudflare → Workers & Pages → **daftarcha-3d** → Create deployment → shu papkadagi fayllarni yuklang (`README.md` va `.git` shart emas).
