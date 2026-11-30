# personal-website-deniz

Deniz Öztürk'ün kişisel portfolyo sitesi: tanıtım, projeler, profil, yetenekler. İki dilli (İngilizce / Türkçe), açık/koyu tema. (`README.md` Vite şablonunun varsayılanı.)

## Stack

React 19 + Vite 6, düz JavaScript (JSX). Stil: **Tailwind CSS v3** (`tailwind.config.js`, `darkMode: "class"`, Inter fontu). Veri: `@tanstack/react-query` + `axios`. İkonlar: `react-icons`. Lint: ESLint 9.

## Yapı

- `src/App.jsx` — sayfa iskeleti. Tema (`darkMode`) ve dil (`language`, varsayılan `en`) `useLocalStorage` hook'u ile saklanır.
- **İçerik `public/content.json`'dan gelir** (`axios.get("/content.json")`). Yapısı `{ en: {...}, tr: {...} }`; her dilde `header`, `landing`, `projects`, `profile`, `footer` bölümleri var.
- `src/components/` — `Header`, `Landing`, `Projects`, `Profile`, `Skills`, `Footer`, `Container`.
- `src/data/content.js` — eski/ek içerik dosyası; asıl kaynak `public/content.json`. Hangisinin kullanıldığını değiştirmeden önce kontrol et.
- `src/assets/` — teknoloji ikonları ve profil fotoğrafları. `public/cv.pdf`, `public/images/`, `public/screenshots/`.

## Kurallar

- Metin değişikliği gerekiyorsa bileşene sabit yazma; `public/content.json`'da **hem `en` hem `tr`** altına ekle.
- Koyu tema için Tailwind `dark:` varyantlarını kullan.
- **`public/metis-archive/` başka bir projenin (`~/Metis Archive/metis-archive`) build çıktısıdır.** Elle düzenleme; güncellemek için o projede `npm run build` alınıp `dist/` içeriği buraya kopyalanır.
- `public/cv.pdf` kişisel belge; içeriğini değiştirme.

## Komutlar

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## Çalışma tercihleri

Benimle Türkçe konuş. Değişiklikten sonra `npm run lint` çalıştır.
