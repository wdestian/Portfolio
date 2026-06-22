# Wahyu Destian — Portfolio

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka http://localhost:5173

## Build untuk production

```bash
npm run build
```

Output ada di folder `dist/` — siap di-deploy ke Vercel, Netlify, atau hosting statis lain.

## Yang perlu kamu lengkapi

Buka `src/data/content.js` — cari semua teks `[PLACEHOLDER]` dan nilai `TBD` di bagian `caseStudies`. Itu adalah bagian studi kasus (Agro App, Harvest Platform, Design System) yang perlu diisi dengan data asli dari project kamu:

- **problem** — masalah/konteks bisnis sebelum project dimulai
- **process** — 4 langkah proses kerja kamu (research, define, design, dst)
- **outcome** — hasil terukur (persentase, angka, kutipan stakeholder)
- **metrics** — 3 angka kunci yang ditampilkan di atas tiap studi kasus
- **reflection** — satu insight jujur dari project itu

Setelah `isPlaceholder: true` dihapus dari sebuah studi kasus, badge "Draft" otomatis hilang dari tampilan.

## Struktur file

```
src/
  data/content.js       <- semua teks/konten, edit di sini
  components/
    Hero.jsx             <- bagian atas
    SideNav.jsx           <- navigasi sticky kiri
    GrowthLine.jsx         <- garis progress scroll (signature element)
    CaseStudyCard.jsx       <- kartu studi kasus
    Leadership.jsx           <- section leadership/achievement
    About.jsx                 <- bio, timeline kerja, skills
    Contact.jsx                <- footer/kontak
  App.jsx                       <- penyatuan semua section
  index.css                      <- design tokens (warna, font)
```

## Deploy cepat (gratis)

**Vercel:**
```bash
npm install -g vercel
vercel
```

**Netlify:** drag-and-drop folder `dist/` ke https://app.netlify.com/drop setelah `npm run build`
