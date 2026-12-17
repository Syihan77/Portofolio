# Portofolio Ahmad Syihan Arijuddin

Situs portofolio satu halaman untuk Ahmad Syihan Arijuddin

## Stack

| Bagian | Pilihan |
| --- | --- |
| Build | Vite 8 + React 19 + TypeScript |
| Styling | Tailwind CSS v4 lewat PostCSS |
| Animasi | GSAP + ScrollTrigger (hero, zoom-scroll konten) + canvas particles background + CSS marquee |
| Background | `public/background.jpg` 338 kB + `background-large.jpg` 519 kB (2560px, layar besar) + mobile 88 kB, `srcSet` responsif |
| Smooth scroll | Lenis (satu-satunya engine) |
| Ikon | lucide-react + brand mark GitHub lokal |
| Font | Plus Jakarta Sans Variable + JetBrains Mono Variable (self-host, Fontsource) |

Catatan: plugin `@tailwindcss/vite` belum kompatibel dengan bundler Rolldown di
Vite 8 (`Cannot assign to read only property 'name'`), jadi Tailwind dipasang
lewat `postcss.config.mjs` + `@tailwindcss/postcss`. Fungsinya identik.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc -b && vite build
npm run lint     # oxlint
npm run preview
```

## Struktur

```
src/
├─ data/portfolio.ts        # seluruh konten: profil, proyek, skills, timeline
├─ components/
│  ├─ Nav.tsx  Hero.tsx  About.tsx  Projects.tsx  ProjectDialog.tsx
│  ├─ Background.tsx  StackMarquee.tsx
│  ├─ Skills.tsx  Journey.tsx  Contact.tsx  Footer.tsx
│  └─ Section.tsx  SectionHeader.tsx  SplitText.tsx  GithubMark.tsx
├─ lib/
│  ├─ smoothScroll.ts       # Lenis + anchor scroll + lockScroll + sync ScrollTrigger
│  ├─ useZoomScroll.ts      # zoom-in reveal untuk [data-zoom]
│  └─ useActiveSection.ts   # penanda section aktif di navigasi
├─ index.css                # token desain (@theme) + base styles
└─ App.tsx
```



## Aset dan kejujuran konten

- Foto profil memakai foto asli pemilik (cutout transparan). Tidak ada testimoni, logo klien, atau metrik karangan.
- Angka yang muncul (TPR 100% pada lab IDS/IPS, 93 resep MPASI) berasal dari catatan proyek.
- Proyek tanpa repo publik diberi catatan eksplisit, bukan tautan kosong.

## Aksesibilitas dan performa

- Skip link, focus ring terlihat, target sentuh minimal 44px pada aksi utama.
- Heading yang dipecah per kata tetap menyediakan teks utuh untuk screen reader.
- `prefers-reduced-motion: reduce` mematikan Lenis, sequence hero, zoom-scroll
  konten, drift background, dan partikel; konten tampil penuh.
- Tanpa JavaScript, tidak ada yang bisa dirender karena ini SPA React. Yang dijaga: tidak ada `opacity: 0` di CSS dan animasi hero memakai `from()`, jadi konten tetap terlihat kalau animasi gagal berjalan.

