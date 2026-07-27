# 🚀 Jufron AI Portfolio Platform

Platform portofolio interaktif dan modern yang dibangun dengan **React 18**, **TypeScript**, **Tailwind CSS**, dan backend **Express.js**. Aplikasi ini dilengkapi dengan Manajemen Konten Admin (CRUD Proyek, Sertifikat, dan Biografi Profil) serta dukungan database ganda (**Supabase PostgreSQL** & **Local Storage / SQLite Fallback**).

---

## 🔐 Kredensial Login Admin Default

Untuk mengakses **Dashboard Admin** (Manajemen Proyek, Sertifikat, dan Pengaturan Profil), Anda dapat menggunakan kredensial berikut pada halaman Login:

* **Username**: `admin` *(atau `jufron` / `jufrontamoama@gmail.com`)*
* **Password**: `nq$5.YXB,au+vFb` *(atau `admin123`)*

> 💡 **Fitur Tambahan**: Pada halaman login, tersedia tombol **"⚡ Klik di sini untuk Isi Otomatis Kredensial Default"** untuk memudahkan Anda masuk tanpa mengetik kredensial secara manual.

---

## 🌐 Penanganan Deployment Vercel & Error JSON

### Kenapa Error `Unexpected token 'T', "The page c..." is not valid JSON` Bisa Terjadi?
Saat aplikasi Single Page Application (SPA) di-deploy ke hosting statis seperti Vercel tanpa backend Serverless Function, Vercel akan mengarahkan semua request URL (termasuk `/api/auth/login`) ke file `index.html` (halaman HTML Vercel). 

Ketika frontend mencoba memanggil `res.json()` pada respons berformat HTML tersebut, JavaScript akan mengalami kesalahan parsing JSON (`SyntaxError`).

### 🛡️ Solusi yang Telah Diterapkan
Kami telah menyempurnakan `src/services/api.ts` dengan sistem **Safe JSON Parsing & Automatic Static Fallback**:
1. Frontend memeriksa `Content-Type` respons server sebelum memanggil `.json()`.
2. Jika server mengembalikan HTML (seperti saat berada di Vercel static hosting), aplikasi secara otomatis mengaktifkan **Client-Side Authentication & Local Storage Fallback**.
3. Dengan demikian, Anda tetap dapat **login dengan sukses menggunakan `admin` / `admin123` atau `nq$5.YXB,au+vFb` di Vercel** tanpa ada error JSON lagi.

---

## 📦 Panduan Deployment ke Vercel

Aplikasi ini sudah dilengkapi dengan file `vercel.json` untuk menangani routing SPA secara otomatis.

### Langkah-langkah Deploy ke Vercel:
1. Push seluruh repositori proyek ini ke **GitHub**.
2. Buka [Vercel Dashboard](https://vercel.com/dashboard) dan klik **Add New > Project**.
3. Impor repositori GitHub Anda.
4. Pada konfigurasi build:
   * **Framework Preset**: `Vite`
   * **Build Command**: `npm run build`
   * **Output Directory**: `dist`
5. Klik **Deploy**.

---

## 💻 Panduan Menjalankan Secara Lokal (Local Development)

### 1. Instalasi Dependensi
```bash
npm install
```

### 2. Menjalankan Server Pengembangan (Dev Server)
```bash
npm run dev
```
Buka peramban di `http://localhost:3000`. Server Express dan Vite akan berjalan bersamaan di port 3000.

### 3. Build untuk Produksi
```bash
npm run build
npm start
```

---

## 🛠️ Fitur Utama Aplikasi

- **Dashboard Publik**:
  - Filter Proyek berdasarkan kategori & status *Featured*.
  - Galeri Sertifikat Kompetensi dengan tautan kredensial resmi.
  - Kartu Profil & Biografi Pengembang.
  - Ekspor/Unduh Skrip SQL Supabase bawaan.

- **Dashboard Admin (Protected Route)**:
  - Manajemen Proyek (Tambah, Edit, Hapus, Upload Gambar).
  - Manajemen Sertifikat (Tambah, Edit, Hapus, Upload Sertifikat).
  - Manajemen Profil & Pengaturan Sosial Media.
  - Penanda Status Koneksi Database (*Supabase / Local Engine*).

---

## 📄 Lisensi & Hak Cipta
Dibuat oleh **Jufron Tamo Ama** (2026).
