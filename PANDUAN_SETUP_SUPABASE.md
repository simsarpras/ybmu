# Panduan Setup Supabase — Fase 0

Ikuti urutan ini persis. Jangan lompat langkah, karena RLS (Fase 0) baru
akan bekerja benar kalau urutannya tepat.

## 1. Buat project Supabase baru
1. Buka https://supabase.com → Sign in → **New project**.
2. Catat **Project URL** dan **anon public key** nanti di langkah 5
   (Project Settings → API). **Jangan pakai project bekas developer
   sebelumnya** — kredensial lama sudah dicabut dari kode ini.

## 2. Jalankan schema dasar
1. Buka **SQL Editor** → New query.
2. Copy seluruh isi `supabase/schema.sql` → paste → **Run**.
   Ini membuat tabel `users`, `inventaris`, `peminjaman_sarpras`,
   `maintenance_sarpras`, `pengajuan_sarpras`, `modul_records`, RLS awal
   (masih longgar), dan storage bucket `inventaris`.
3. Kalau muncul error `permission denied for table ...`, jalankan juga
   `supabase/fix_permissions.sql`.

## 3. Jalankan migration keamanan Fase 0 (WAJIB)
1. New query lagi → copy seluruh isi `supabase/migrations/002_fase0_rls.sql`
   → **Run**.
2. Ini mengganti semua policy "allow public" dengan aturan berbasis role:
   siapa boleh baca/tulis tabel apa, ditentukan dari kolom `role` di
   tabel `users`, dicocokkan ke akun yang sedang login.
3. Tanpa langkah ini, aplikasi masih bisa jalan tapi **siapa pun yang
   tahu anon key bisa baca/tulis semua data** — jangan skip.

## 4. Aktifkan provider Email, matikan self sign-up publik
1. **Authentication → Providers** → pastikan **Email** aktif.
2. **Authentication → Settings** → matikan **"Allow new users to sign
   up"** (atau setara, tergantung versi dashboard). Alasan: di sistem
   ini semua akun staf dibuat manual oleh Master Admin/Tata Usaha, dan
   akun ortu/siswa dibuat otomatis lewat alur PPDB (Fase 1) — bukan
   lewat form pendaftaran publik. Kalau opsi ini menyala, siapa pun bisa
   bikin akun auth sendiri (dan sejak perbaikan Fase 0, akun begini
   memang akan ditolak masuk dashboard — tapi lebih aman dimatikan dari
   sumbernya).

## 5. Ambil kredensial & isi `.env`
1. **Project Settings → API** → salin **Project URL** dan **anon public**
   key (bukan `service_role` — itu jangan pernah dipakai di frontend).
2. Buka file `.env` di root project, isi:
   ```
   VITE_SUPABASE_URL=https://xxxxxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...
   ```

## 6. Buat akun Master Admin pertama (manual, sekali saja)
Karena tidak ada self sign-up, akun pertama harus dibuat manual lewat
dashboard:
1. **Authentication → Users → Add user** → isi email & password → buat.
2. Salin **User UID** yang muncul.
3. **Table Editor → users → Insert row**:
   - `uid` = User UID tadi (harus sama persis)
   - `nama` = nama kamu
   - `email` = email yang sama
   - `role` = `master_admin`
   - `aktif` = `true`
4. Sekarang kamu bisa login di `/login` dengan email & password itu, dan
   akan masuk sebagai Master Admin.

Untuk akun staf lain (kepala sekolah, TU, keuangan, guru, kesiswaan,
sarpras) — setelah Fase Master Admin Users selesai dikerjakan, kamu bisa
membuatnya langsung dari menu **Manajemen Akun User** di dashboard,
tanpa harus bolak-balik ke Supabase dashboard.

## 6b. Deploy Edge Function `admin-users` (WAJIB — biar bisa kelola akun dari dashboard admin)
Fitur "Tambah/Aktifkan/Nonaktifkan/Reset Password akun" di menu Master Admin
butuh Edge Function ini jalan dulu. Tanpa ini, tombol-tombolnya akan
error "Gagal menghubungi server admin".

```bash
supabase login
supabase link --project-ref xxxxxxxx   # project-ref dari URL dashboard-mu
supabase functions deploy admin-users
```
Tidak perlu `supabase secrets set` apa pun untuk fungsi ini — kunci yang
dibutuhkan (`SUPABASE_SERVICE_ROLE_KEY`) sudah otomatis tersedia untuk
semua Edge Function di project ini.

## 7. Jalankan lokal
```bash
npm install
npm run dev
```
Buka `http://localhost:3000`.

## 8. (Opsional) Fitur AI Vision scan inventaris
```bash
supabase login
supabase link --project-ref xxxxxxxx
supabase functions deploy analyze-inventory
supabase secrets set ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxx
```
Tanpa ini, fitur scan foto tetap jalan tapi otomatis jatuh ke mode isi
manual.

---

## Yang BELUM selesai di Fase 0 (menyusul di fase berikutnya)
- Tabel `data_siswa` proper + alur PPDB → auto-provisioning akun ortu (Fase 1)
- Tabel spesifik per modul (SPP, PPI, surat, dll — saat ini masih di
  `modul_records` generik) (Fase 1 dst.)
- RLS granular per-siswa untuk portal ortu (Fase 7)

## Sudah selesai di luar rencana awal
- **Kelola akun dari dashboard Master Admin** (bukan cuma manual lewat
  Supabase): buat akun (email boleh fiktif untuk uji coba), aktifkan/
  nonaktifkan, reset password, hapus akun — semua lewat menu
  "Manajemen Akun User", didukung Edge Function `admin-users` (langkah 6b).

Jangan pakai untuk data siswa/keuangan sungguhan sebelum fase-fase itu
selesai — Fase 0 baru menutup celah "siapa saja bisa jadi master admin"
dan "siapa saja bisa baca semua data", belum menata modul per-role secara
lengkap.
