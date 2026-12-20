# RksPlay — Nintendo Switch Game Store Dashboard

**RksPlay** adalah aplikasi web Game Store Dashboard E-commerce bertema **dark neumorphism** yang menampilkan katalog 8 game AAA **Nintendo Switch**. Dibangun menggunakan **React.js (Vite)**, **Bootstrap 5**, **Bootstrap Icons**, dan **Swiper.js** dengan desain responsif penuh untuk desktop, tablet, dan mobile.

## Fitur Utama

- **Layout Dark Neumorphism & Sidebar Collapsible**: Sidebar kiri dapat diperkecil (mode ikon) pada desktop dan otomatis menjadi slide-in drawer dengan overlay pada layar tablet/mobile.
- **Navigasi Section Dinamis (`useRef` & `useState`)**: Perpindahan halus antar halaman **Home**, **Categories**, **My Library**, dan **My Bag**, tersinkron dengan tautan *View More Games*, ikon Heart, dan ikon Bag di header.
- **Carousel Swiper Coverflow**: Slider interaktif dengan autoplay, tombol navigasi prev/next, tombol **Order Now** (langsung tambah ke keranjang & pindah ke *My Bag*), serta panel **Trailer Preview** (mendukung embed YouTube jika URL diisi pada `gameData.json`).
- **Katalog & Filter Gabungan (`Categories`)**: Filter genre (`All`, `Adventure`, `RPG`, `Racing`, `Fighting`, `Action`) yang bekerja bersamaan dengan pencarian judul game secara real-time (case-insensitive).
- **Global State (`AppContext` + `localStorage`)**: Menyimpan daftar game favorit (**My Library**) dan isi keranjang (**My Bag**) dengan pencegahan duplikat berbasis `_id`, toast notifikasi, persistensi di `localStorage`, dan sinkronisasi otomatis terhadap `gameData.json` terbaru.
- **Badge Header Real-time**: Menampilkan jumlah item di **My Library** dan **My Bag** secara langsung.
- **Keranjang Belanja & Checkout Demo (`My Bag`)**: Tabel responsif dengan perhitungan diskon, harga akhir, total item, total pembayaran otomatis, hapus item, dan modal konfirmasi checkout.

## Tech Stack

- **React 18** + **Vite**
- **Bootstrap 5** & **Bootstrap Icons**
- **Swiper.js** (`EffectCoverflow`, `Navigation`, `Autoplay`)
- **Google Fonts**: `Orbitron`, `Rajdhani`, dan `Roboto`

## Cara Menjalankan di Lokal

1. Pastikan **Node.js** sudah terpasang.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Jalankan server development:
   ```bash
   npm run dev
   ```
4. Build untuk produksi (siap deploy ke **Vercel** atau **Netlify**):
   ```bash
   npm run build
   ```
   Untuk pratinjau hasil build lokal:
   ```bash
   npm run preview
   ```

## Mengganti Aset Cover & Trailer (Opsional)

Secara default, katalog menggunakan ilustrasi SVG lokal tajam di folder `public/assets/`:

- `super-mario-odyssey.svg` — Super Mario Odyssey
- `zelda-totk.svg` — The Legend of Zelda: Tears of the Kingdom
- `mario-wonder.svg` — Super Mario Bros. Wonder
- `mario-kart-8.svg` — Mario Kart 8 Deluxe
- `smash-bros-ultimate.svg` — Super Smash Bros. Ultimate
- `splatoon-3.svg` — Splatoon 3
- `pokemon-scarlet.svg` — Pokémon Scarlet
- `metroid-dread.svg` — Metroid Dread
- `user-avatar.svg` — Avatar profil pengguna

Untuk menggunakan gambar cover resmi (`.jpg`/`.png`/`.webp`) atau URL embed YouTube trailer, simpan file gambar ke `public/assets/` lalu sesuaikan properti `img` dan `trailer` pada `public/api/gameData.json`.

> **Catatan:** Harga yang tercantum merupakan harga demo USD untuk keperluan simulasi fitur toko dan diskon.
