# Personal Portfolio — Zihan Aulia Rahman

Website portfolio pribadi untuk **Zihan Aulia Rahman** (Software Engineering / Rekayasa Perangkat Lunak Student) yang dibuat menggunakan **HTML5**, **CSS3**, dan **JavaScript Vanilla** tanpa framework tambahan.

## Struktur Folder

```text
.
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── profile.jpeg
│   │   ├── project-pemesanan-makanan.jpg
│   │   ├── project-sistem-laundry.png
│   │   └── project-reservasi-padel.jpg
│   └── icons/
│       ├── email.svg
│       ├── external-link.svg
│       ├── favicon.svg
│       ├── github.svg
│       └── instagram.svg
└── README.md
```

## Cara Menjalankan di Visual Studio Code

1. Buka folder project ini di **Visual Studio Code** (`File` -> `Open Folder...`).
2. Pastikan ekstensi **Live Server** (oleh Ritwick Dey) sudah terpasang di VS Code.
3. Buka file `index.html`, lalu klik tombol **Go Live** di pojok kanan bawah status bar VS Code (atau klik kanan pada `index.html` -> pilih **Open with Live Server**).
4. Browser akan terbuka secara otomatis dan menampilkan website portfolio secara lokal.

## Cara Mengedit Konten Website

### 1. Mengganti Foto Profil
1. Siapkan foto profil (misalnya `profile.jpg` atau `profile.png`) lalu masukkan ke folder `assets/images/`.
2. Buka `index.html`, cari bagian **Home / Hero Section**, lalu ubah atribut `src` pada gambar profil:
   ```html
   <img src="assets/images/profile.jpg" alt="Zihan Aulia Rahman profile photo" class="profile-image" />
   ```

### 2. Mengedit atau Menambah Project
1. Simpan gambar thumbnail project ke folder `assets/images/`.
2. Buka `index.html`, cari bagian **My Projects Section** (`#projects`).
3. Setiap project berada di dalam elemen `<article class="project-card">`. Anda bisa langsung mengganti:
   - Gambar thumbnail (`<img src="assets/images/...">`)
   - Judul project (`<h3 class="project-title">...</h3>`)
   - Deskripsi singkat (`<p class="project-desc">...</p>`)
   - Daftar teknologi (`<ul class="project-tech">...</ul>`)
   - Link **GitHub Repository** dan **Live Demo** (`<a href="...">`)

### 3. Mengganti Link Kontak
Buka `index.html`, cari bagian **Contact Section** (`#contact`), lalu ubah `href` sesuai alamat email, GitHub, dan Instagram Anda:
- Email: `mailto:emailkamu@example.com`
- GitHub: `https://github.com/username`
- Instagram: `https://instagram.com/username`

### 4. Mengubah Warna atau Tampilan
Buka `css/style.css` dan ubah variabel warna di bagian `:root` pada baris paling atas:
- `--bg-tinted`: `#eaf4fc`
- `--border-soft`: `#c9e3f6`
- `--accent-soft`: `#83bce5`
- `--accent-primary`: `#315b7d`
