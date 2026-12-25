<div align="center">

# Vizziocraft

**Studio Digital — Jasa Pembuatan Website, Aplikasi Mobile & Sistem Bisnis**

[![Laravel](https://img.shields.io/badge/Laravel-13.x-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)](https://laravel.com)
[![React](https://img.shields.io/badge/React-19.x-087EA4?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![PHP](https://img.shields.io/badge/PHP-8.3%2B-777BB4?style=for-the-badge&logo=php&logoColor=white)](https://www.php.net)

[![Mode](https://img.shields.io/badge/Theme-Light_%26_Dark-4F6466?style=flat-square)](#-fitur-utama)
[![Language](https://img.shields.io/badge/Language-ID_%2F_EN-4F6466?style=flat-square)](#-fitur-utama)
[![License](https://img.shields.io/badge/License-MIT-emerald?style=flat-square)](LICENSE)

[Beranda](#-halaman--rute) &bull; [Fitur Utama](#-fitur-utama) &bull; [Tech Stack](#-tech-stack) &bull; [Instalasi](#-instalasi--menjalankan-lokal) &bull; [Kontak](#-kontak--sosial-media)

</div>

---

> [!NOTE]
> **Vizziocraft** adalah website company profile & showcase interaktif yang dirancang untuk menampilkan portofolio, layanan digital, teknologi yang digunakan, ulasan klien, serta halaman konsultasi proyek secara cepat dan responsif di desktop maupun mobile.

---

## ✨ Fitur Utama

| Fitur | Deskripsi |
| :--- | :--- |
| **Navigasi SPA Halus** | Perpindahan antar halaman (`/`, `/portofolio`, `/kontak`) menggunakan History API dengan overlay loader solid tanpa kedipan. |
| **Mode Gelap (Liquid Ripple)** | Toggle Dark/Light Mode dengan animasi gelombang *View Transitions API* yang muncul dari tombol tema dan tersimpan di `localStorage`. |
| **Bilingual (`ID` / `EN`)** | Penggantian bahasa Indonesia & Inggris secara instan di seluruh halaman, termasuk chatbot dan form kontak. |
| **Portofolio Interaktif 3D** | Kartu proyek yang turun berputar 1x saat masuk, menggeser ke samping saat kembali ke atas, serta popup detail dengan transisi 3D kontinu. |
| **Layanan Horizontal Scroll** | Section layanan tersemat (*sticky viewport*) yang bergeser mulus ke samping per layanan saat di-scroll. |
| **Tentang Kami (Shared Element)** | Kartu nilai studio dengan transisi ekspansi elemen ke tampilan detail yang bersih. |
| **Tech Stack & Ulasan Marquee** | Baris teknologi dan ulasan klien bergerak *infinite* ke samping dengan jeda otomatis saat *hover*. |
| **Chatbot Asisten Cepat** | Widget chat mengambang di pojok kanan bawah dengan topik cepat (*quick replies*) dan jawaban instan. |

---

## 🗺️ Halaman & Rute

| Rute | Halaman | Keterangan |
| :--- | :--- | :--- |
| `/` | **Beranda** | Hero video, Portofolio Terpilih, Layanan Kami, Tentang Kami, Teknologi, Ulasan Klien, dan Footer. |
| `/portofolio` | **Katalog Portofolio** | Hero dengan efek serap cairan organik saat scroll, filter kategori, grid 3x5, dan paginasi. |
| `/kontak` | **Kontak & Konsultasi** | Informasi kontak resmi (email, telepon, lokasi, jam operasional) serta formulir permintaan proyek interaktif. |

---

## 🛠️ Tech Stack

<table>
  <tr>
    <td align="center"><strong>Backend</strong></td>
    <td>
      <img src="https://img.shields.io/badge/Laravel_13-FF2D20?style=flat-square&logo=laravel&logoColor=white" alt="Laravel 13" />
      <img src="https://img.shields.io/badge/PHP_8.3+-777BB4?style=flat-square&logo=php&logoColor=white" alt="PHP 8.3+" />
    </td>
  </tr>
  <tr>
    <td align="center"><strong>Frontend</strong></td>
    <td>
      <img src="https://img.shields.io/badge/React_19-087EA4?style=flat-square&logo=react&logoColor=white" alt="React 19" />
      <img src="https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
      <img src="https://img.shields.io/badge/Lucide_Icons-F56565?style=flat-square" alt="Lucide Icons" />
    </td>
  </tr>
  <tr>
    <td align="center"><strong>Build &amp; Test</strong></td>
    <td>
      <img src="https://img.shields.io/badge/Vite_8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
      <img src="https://img.shields.io/badge/PHPUnit_12-3C9CD7?style=flat-square" alt="PHPUnit 12" />
      <img src="https://img.shields.io/badge/Laravel_Pint-FF2D20?style=flat-square" alt="Laravel Pint" />
    </td>
  </tr>
</table>

---

## 📂 Struktur Proyek

```text
├── app/                      # Logika backend Laravel
├── resources/
│   ├── css/app.css           # Tema Tailwind v4 (#4F6466) & animasi keyframes
│   ├── views/welcome.blade.php
│   └── js/
│       ├── app.jsx           # Entry point React & SPA router
│       ├── context/          # LanguageContext (bahasa & dark mode)
│       ├── data/             # Konten bilingual, portofolio, layanan, ulasan
│       ├── layouts/          # MainLayout (Navbar, Footer, ChatWidget)
│       ├── pages/            # HomePage, PortfolioPage, ContactPage
│       └── components/       # Sections (Hero, Portfolio, Services, About, Tech, Testimonials) & UI
├── routes/web.php            # Definisi rute /, /portofolio, /kontak
└── tests/Feature/            # Pengujian endpoint halaman
```

---

## 🚀 Instalasi & Menjalankan Lokal

### 1. Clone & Setup Awal

```bash
git clone https://github.com/Adiwijaya11/vizziocraft.git
cd vizziocraft
composer run setup
```

> [!TIP]
> Perintah `composer run setup` otomatis menginstal dependensi PHP & Node.js, menyalin `.env.example` ke `.env`, membuat `APP_KEY`, menjalankan migrasi, serta membangun aset frontend.

### 2. Menjalankan Mode Pengembangan

```bash
# Jalankan server Laravel & Vite secara bersamaan
composer run dev
```

Atau jalankan secara terpisah di dua terminal:

```bash
php artisan serve
npm run dev
```

### 3. Build Produksi & Pengujian

```bash
# Build aset produksi
npm run build

# Jalankan seluruh test PHPUnit
php artisan test --compact
```

---

## 📬 Kontak & Sosial Media

- **Email**: [`vizziocraft@gmail.com`](mailto:vizziocraft@gmail.com)
- **Telepon / WhatsApp**: [`083114592416`](tel:083114592416)
- **Instagram**: [`@vizziocraft`](https://instagram.com/vizziocraft)

---

<div align="center">
  <sub>Dibuat oleh <strong>Vizziocraft</strong> &bull; Warna Brand <code>#4F6466</code></sub>
</div>
