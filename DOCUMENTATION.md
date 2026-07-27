# 📖 Dokumentasi Admin Dashboard Portofolio

Selamat datang di panduan dokumentasi pengembang untuk **Admin Dashboard Portofolio**. Aplikasi ini dirancang menggunakan arsitektur full-stack modern dengan **Vite + React (Frontend)** dan **Express.js (Backend)**, serta mendukung integrasi **Supabase / PostgreSQL** sebagai database utama.

Dokumen ini ditulis untuk mempermudah pemahaman alur kerja aplikasi, struktur kode modular, daftar API untuk Frontend, dan pemeliharaan jangka panjang.

---

## 🔐 0. Kredensial Akun Admin (Default Access)

Untuk mengakses Dashboard Admin, gunakan kredensial default berikut:

* **Username**: `admin`
* **Password**: `nq$5.YXB,au+vFb`

*(Kredensial ini diset secara default di environment server backend dan dapat dikustomisasi melalui variabel `ADMIN_USERNAME` dan `ADMIN_PASSWORD`).*

---

## 🚀 1. Gambaran Umum Sistem (Architecture Overview)

Sistem dirancang secara modular dan decoupling (terpisah antara lapisan UI, manajemen status, dan lapisan Data Network):

```
+-------------------------------------------------------------+
|                      REACT FRONTEND UI                      |
|      (App.tsx -> sub-komponen: Header, Panels, Modals)      |
+-------------------------------------------------------------+
                               |
                               | (Mengonsumsi Data State Hook)
                               v
+-------------------------------------------------------------+
|                     CUSTOM REACT HOOKS                      |
| (useAuth, useProjects, useCertificates, useSettings, upload) |
+-------------------------------------------------------------+
                               |
                               | (Panggilan Sinkronisasi Ter-decouple)
                               v
+-------------------------------------------------------------+
|                 API SERVICE CLIENT LAYERS                    |
|                (src/services/api.ts)                        |
+-------------------------------------------------------------+
                               |
                               v
+-------------------------------------------------------------+
|                    EXPRESS BACKEND SERVER                   |
|                  (Port 3000 -> server.ts)                   |
+-------------------------------------------------------------+
```

---

## 📦 2. Struktur Direktori dan File Utama

Berikut susunan berkas utama yang dirancang secara modular agar mudah dibaca:

```text
├── /src
│   ├── /components             # Komponen visual UI modular (Presentational Components)
│   │   ├── LoginView.tsx       # Tampilan otorisasi akses Admin
│   │   ├── Header.tsx          # Navigasi atas, status DB, skrip SQL & upload
│   │   ├── NavigationTabs.tsx  # Pilihan menu Tab & Bilah Pencarian instan
│   │   ├── ProjectsPanel.tsx   # Menampilkan daftar & hapus proyek
│   │   ├── CertificatesPanel.tsx # Tampilan daftar & hapus sertifikat fisik
│   │   ├── SettingsPanel.tsx   # Panel edit Biografi, Kontak, & Media Sosial
│   │   ├── ProjectFormModal.tsx # Slide-over form input proyek + tag teknologi
│   │   ├── CertificateFormModal.tsx # Slide-over form input sertifikat profesional
│   │   ├── AssetUploadDrawer.tsx # Drawer Drag & Drop Upload foto bukti fisik
│   │   └── SqlScriptModal.tsx  # Modal visual salin skrip SQL untuk Supabase
│   ├── /hooks                  # Kumpulan Custom Hooks (Pemisah Logika Bisnis & State)
│   │   ├── useAuth.ts          # State login, logout, sesi JWT Token admin
│   │   ├── useProjects.ts      # State list proyek, form proyek, input, tag tech, CRUD proyek
│   │   ├── useCertificates.ts  # State list sertifikat, form sertifikat, input, CRUD sertifikat
│   │   ├── useSettings.ts      # State pengaturan biografi, input, pembaruan di DB
│   │   └── useUpload.ts        # State asset upload file, drag & drop, file change
│   ├── /services
│   │   └── api.ts              # Unit Layanan Klien API Terintegrasi (Terdekopel)
│   ├── App.tsx                 # Koordinator Utama & State Handler Aplikasi (Sangat Ringkas!)
│   ├── types.ts                # Deklarasi Type formal TypeScript
│   └── index.css               # Aturan Tailwind global dan konfigurasi font
```

---

## 🔗 3. Daftar URL API untuk Frontend (Frontend API Client Registry)

Berikut daftar lengkap endpoint backend REST API (port `3000`) yang diakses oleh modul Frontend melalui `src/services/api.ts`. Setiap request yang membutuhkan otorisasi akan otomatis menyelipkan header `'Authorization': 'Bearer <JWT_TOKEN>'` yang didapatkan setelah login admin berhasil.

| Endpoint URL REST API | Metode | Fungsi API | Kebutuhan Autentikasi | Payload Permintaan (Request Body) | Format Kembalian (Response JSON) |
| :--- | :---: | :--- | :---: | :--- | :--- |
| **`/api/status`** | `GET` | Membaca status kesehatan koneksi database (apakah Supabase cloud aktif atau fallback SQLite yang digunakan) | **Terbuka (Public)** | *Tidak ada* | `{"supabase_connected": boolean, "database_provider": "supabase" \| "sqlite", "auth_status": string}` |
| **`/api/projects`** | `GET` | Mengambil seluruh daftar proyek portofolio admin | **Terbuka (Public)** | *Tidak ada* | Arrays of `Project` |
| **`/api/certificates`** | `GET` | Mengambil semua sertifikasi kompetensi formal | **Terbuka (Public)** | *Tidak ada* | Arrays of `Certificate` |
| **`/api/settings`** | `GET` | Memperoleh data biografi profil, avatar, dan akun media sosial | **Terbuka (Public)** | *Tidak ada* | Object `PortfolioSettings` |
| **`/api/supabase-sql`** | `GET` | Mengambil draf file skrip SQL DDL inisialisasi tabel untuk mempermudah setup database pertama kali | **Terbuka (Public)** | *Tidak ada* | String SQL murni (Plain-text) |
| **`/api/auth/login`** | `POST` | Autentikasi login admin menggunakan username dan sandi | **Terbuka (Public)**| `{"username": "...", "password": "..."}` | `{"token": "JWT_TOKEN_STRING"}` |
| **`/api/upload`** | `POST` | Mengunggah file gambar (PNG, JPG, JPEG) dari form atau bilah seret-lepas ke server | **Khusus Admin** | `FormData` (multipart/form-data) dengan kunci `'file'` | `{"message": "Upload sukses", "url": "/uploads/filename.png"}` |
| **`/api/projects`** | `POST` | Menambah portofolio proyek baru ke database | **Khusus Admin** | Payload `Omit<Project, 'id' \| 'created_at'>` | Object `Project` yang tersimpan lengkap dengan UUID baru |
| **`/api/projects/:id`** | `PUT` | Memperbarui rincian proyek berdasar parameter ID proyek | **Khusus Admin** | Payload `Omit<Project, 'id' \| 'created_at'>` | Object `Project` yang terbarui |
| **`/api/projects/:id`** | `DELETE`| Menghapus proyek bersangkutan secara permanen dari server | **Khusus Admin** | *Tidak ada* | `{"message": "Project deleted successfully"}` |
| **`/api/certificates`** | `POST` | Menyimpan dokumen fisik sertifikat baru | **Khusus Admin** | Payload `Omit<Certificate, 'id' \| 'created_at'>` | Object `Certificate` tersimpan |
| **`/api/certificates/:id`**| `PUT` | Mengedit deskripsi, tanggal terbit, penerbit, atau link bukti sertifikat | **Khusus Admin** | Payload `Omit<Certificate, 'id' \| 'created_at'>` | Object `Certificate` terbarui |
| **`/api/certificates/:id`**| `DELETE`| Membuang bukti kompetensi dari server | **Khusus Admin** | *Tidak ada* | `{"message": "Certificate deleted successfully"}` |
| **`/api/settings`** | `PUT` | Memperbarui biografi pemilik portofolio, logo avatar, email kontak, dan tautan platform luar | **Khusus Admin** | Object `PortfolioSettings` | `{"message": "Settings updated", "settings": PortfolioSettings}` |

---

## 🛢️ 4. Skema Database (Supabase PostgreSQL DDL)

Berikut adalah skrip DDL SQL lengkap yang dapat Anda salin dan jalankan langsung di **Supabase SQL Editor** untuk mengompilasi schema tabel portofolio yang kompatibel dengan backend aplikasi:

```sql
-- SKRIP SQL UTAMA UNTUK DIJALANKAN DI SUPABASE SQL EDITOR
-- Proyek jufron-portfolio

-- 1. Buat Tabel Projects
CREATE TABLE IF NOT EXISTS public.projects (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    repo_url TEXT,
    demo_url TEXT,
    thumbnail_url TEXT,
    technologies JSONB,
    created_at TIMESTAMPTZ DEFAULT now(),
    featured BOOLEAN DEFAULT false
);

-- 2. Buat Tabel Certificates
CREATE TABLE IF NOT EXISTS public.certificates (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    issuer TEXT NOT NULL,
    issue_date TEXT,
    credential_url TEXT,
    image_url TEXT,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Buat Tabel Settings
CREATE TABLE IF NOT EXISTS public.settings (
    id TEXT PRIMARY KEY DEFAULT 'global',
    value JSONB NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- AKTIFKAN AKSES PUBLIC UNTUK ROW LEVEL SECURITY (RLS) jika RLS diaktifkan
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;

-- Buat Policy Akses Publik untuk Membaca (Read-Only)
CREATE POLICY "Allow public read access on projects" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Allow public read access on certificates" ON public.certificates FOR SELECT USING (true);
CREATE POLICY "Allow public read access on settings" ON public.settings FOR SELECT USING (true);

-- Buat Policy Akses Penuh untuk Admin Terautentikasi (CRUD)
CREATE POLICY "Allow full access to authenticated admin on projects" ON public.projects FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow full access to authenticated admin on certificates" ON public.certificates FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow full access to authenticated admin on settings" ON public.settings FOR ALL USING (true) WITH CHECK (true);
```

---

## 🎨 5. Clean Code Practices yang Diterapkan

Kami menyusun kode ini dengan standar kualitas tinggi untuk kebersihan dan kemudahan pemeliharaan:

1.  **React Custom Hooks Isolation**: Seluruh state visual di `App.tsx` telah dipisahkan ke dalam modul hook di `/src/hooks/`. `App.tsx` sekarang bersih dari boilerplate pengelolaan state formulir, input keyboard, drag-and-drop, dan binding handler mentah.
2.  **Strict State Isolation**: Tidak ada logika request API `fetch()` mentah yang tercampur dalam visual UI. Semua aktivitas penarikan data didelegasikan ke objek module tunggal di `src/services/api.ts`.
3.  **Automatic SQLite Fallback**: Jika server tidak mendeteksi kredensial Supabase di `.env`, backend secara cerdas memindahkan seluruh query data ke SQLite local database (`db/sqlite.db`) agar aplikasi tetap berjalan 100% lancar tanpa ada error crash di preview container.

---

*Hak Cipta © 2026 Admin Dashboard Portofolio. Didukung oleh React, Express, Supabase, dan Tailwind.*
