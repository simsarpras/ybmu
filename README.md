# Website SLB G YBMU Baleendah

Landing page profesional + portal dashboard multi-role untuk SLB G YBMU Baleendah.
Dibangun dengan **React (Vite) + Tailwind CSS v4 + Supabase** (Auth, Database, Storage, Edge Functions).

> Catatan: versi sebelumnya dari project ini sempat memakai Firebase, lalu
> dimigrasikan ke Supabase. Semua kode & folder sisa Firebase (`functions/`
> lama) sudah dihapus/diganti supaya tidak membingungkan.

## Status integrasi database (per perbaikan ini)

- ✅ Auth (login/logout) — Supabase Auth
- ✅ Modul **Sarpras** (scan inventaris, aset, maintenance, peminjaman, pengajuan) — tersambung penuh ke tabel Supabase
- ✅ Modul **Master Admin Users** — tersambung penuh ke tabel `users`
- ✅ Modul-modul lain (Surat Masuk, Kepegawaian, PPI, Jurnal Terapi, SPP, PPDB, dll) — sekarang tersambung ke tabel `modul_records` (sebelumnya data dummy di memori, hilang saat refresh)
- ✅ Fitur AI Vision scan foto inventaris — sekarang memanggil Supabase Edge Function `analyze-inventory` yang meneruskan ke Claude API (sebelumnya cuma mock/acak, dan sebelum itu malah nyambung ke Firebase Function yang mati)
- ⚠️ RLS masih pakai kebijakan "allow public" (siapa pun yang punya anon key bisa baca/tulis) — cukup untuk demo/pengembangan, **belum aman untuk produksi**. Lihat bagian "Keamanan" di bawah.

## 1. Setup Supabase (WAJIB dilakukan manual — saya tidak punya akses ke project Supabase Anda)

1. Buka [supabase.com](https://supabase.com) → buat project baru (atau pakai project yang sudah ada).
2. Buka **SQL Editor** → New query → copy-paste seluruh isi file [`supabase/schema.sql`](./supabase/schema.sql) → Run.
   Ini akan membuat semua tabel (`users`, `inventaris`, `peminjaman_sarpras`, `maintenance_sarpras`,
   `pengajuan_sarpras`, `modul_records`), mengaktifkan RLS, membuat policy, dan membuat storage bucket `inventaris`.
3. Buka **Authentication → Providers** → pastikan **Email** provider aktif.
4. Buka **Project Settings → API** → salin `Project URL` dan `anon public key`.
5. Buat file `.env` di root project (sudah saya buatkan satu, isinya masih menunjuk ke project demo bawaan
   developer sebelumnya — **ganti dengan project Supabase Anda sendiri**):

   ```bash
   VITE_SUPABASE_URL=https://xxxxxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...anon-key-anda...
   ```

6. Buat minimal satu akun user lewat **Authentication → Users → Add user**, lalu tambahkan baris yang cocok
   di tabel `users` (kolom `uid` harus sama persis dengan User UID dari Authentication) supaya role-nya terbaca.

## 2. Menjalankan di komputer lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## 3. (Opsional) Aktifkan fitur AI Vision scan inventaris

Fitur ini memakai Supabase Edge Function yang memanggil Claude API. Tanpa langkah ini, fitur scan foto
tetap bisa dipakai tapi otomatis jatuh ke mode isi manual (tidak akan error/mengganggu alur kerja).

```bash
supabase login
supabase link --project-ref xxxxxxxx        # project-ref dari URL Supabase Anda
supabase functions deploy analyze-inventory
supabase secrets set ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxx
```

## 4. Build untuk produksi

```bash
npm run build
```

Hasil build ada di folder `dist/`, siap di-deploy ke hosting statis mana pun (Vercel, Netlify, Cloudflare Pages, dll).
Jangan lupa set environment variable `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` di platform hosting.

## Keamanan (baca sebelum dipakai sungguhan di sekolah)

Semua tabel saat ini pakai RLS policy `FOR ALL USING (true)` — artinya siapa pun yang tahu anon key
(termasuk yang tidak login) bisa baca/tulis/hapus semua data lewat API Supabase langsung. Ini cukup untuk
tahap demo/pengembangan, tapi untuk data sekolah sungguhan (data siswa, kepegawaian, keuangan) sebaiknya
diganti dengan policy berbasis `auth.uid()` yang dicocokkan ke kolom `role` di tabel `users`, supaya
misalnya bidang Keuangan tidak bisa mengubah data milik bidang Kepegawaian. Ini belum dikerjakan di
perbaikan ini — beri tahu saya kalau mau saya buatkan.

## Struktur project

```
src/
  context/AuthContext.jsx        # Supabase Auth (login, session, role)
  lib/supabase.js                # Supabase client
  pages/dashboard/
    modules/GenericModule.jsx    # Modul generik → tabel modul_records
    modules/MasterAdminUsers.jsx # CRUD tabel users
    modules/SarprasInventaris.jsx + modules/sarpras/*  # Modul Sarpras lengkap
supabase/
  schema.sql                     # Jalankan ini di Supabase SQL Editor
  functions/analyze-inventory/   # Edge Function AI Vision (opsional)
```
