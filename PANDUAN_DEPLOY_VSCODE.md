# Panduan Deploy lewat VSCode — Sampai Online

Urutan ini penting: **Supabase harus siap dulu** sebelum deploy hosting,
karena kredensialnya perlu dimasukkan ke pengaturan hosting.

## 0. Yang harus sudah terpasang di komputer
- **Node.js** (versi 18 ke atas) — cek: `node -v` di terminal
- **VSCode**
- **Git** — cek: `git -v`
- Akun **GitHub** (gratis) — untuk simpan kode & hubungkan ke hosting
- Akun **Vercel** (gratis, daftar pakai akun GitHub) — direkomendasikan
  karena paling simpel untuk project Vite/React seperti ini

## 1. Buka project di VSCode
1. Ekstrak file zip yang aku kirim.
2. VSCode → **File → Open Folder** → pilih folder `ybmu`.
3. Buka terminal bawaan VSCode: **Terminal → New Terminal**.

## 2. Setup Supabase dulu (jangan dilompat)
Ikuti `PANDUAN_SETUP_SUPABASE.md` (sudah ada di project) langkah 1–6
sampai kamu punya:
- Project URL
- anon public key
- akun Master Admin pertama sudah bisa login

## 3. Coba jalan di lokal dulu
Di terminal VSCode:
```bash
npm install
```
Buka file `.env` di VSCode, isi dengan kredensial dari langkah 2:
```
VITE_SUPABASE_URL=https://xxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```
Lalu:
```bash
npm run dev
```
Buka `http://localhost:3000`, pastikan bisa login sebagai Master Admin.
**Jangan lanjut ke deploy sebelum ini berhasil** — kalau error di lokal,
pasti error juga setelah online, cuma lebih susah di-debug.

## 4. Push kode ke GitHub
Project ini sudah dilengkapi `.gitignore` (mengecualikan `.env` dan
`node_modules`), jadi aman di-push — kredensial Supabase-mu **tidak**
akan ikut ter-upload ke GitHub.

Di terminal VSCode:
```bash
git init
git add .
git commit -m "Initial commit - SLB G YBMU"
```
Buat repository baru (kosong, jangan centang "Add README") di
https://github.com/new, lalu:
```bash
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git branch -M main
git push -u origin main
```

## 5. Deploy ke Vercel
### Cara A — lewat website Vercel (paling gampang)
1. Buka https://vercel.com → **Add New → Project**.
2. Import repository GitHub yang barusan kamu push.
3. Vercel akan otomatis mendeteksi Vite. Pastikan:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. **Sebelum klik Deploy**, buka bagian **Environment Variables**, isi:
   - `VITE_SUPABASE_URL` = URL project Supabase kamu
   - `VITE_SUPABASE_ANON_KEY` = anon key kamu
   
   Ini WAJIB. `.env` di komputermu tidak ikut ter-upload (memang sengaja,
   demi keamanan), jadi Vercel butuh diberi tahu manual lewat kolom ini.
5. Klik **Deploy**. Tunggu 1-2 menit → dapat URL `https://nama-project.vercel.app`.

### Cara B — lewat terminal VSCode (tanpa buka browser)
```bash
npm install -g vercel
vercel login
vercel --prod
```
Saat ditanya environment variables, isi sama seperti Cara A. Vercel CLI
akan tanya folder mana yang dideploy — pilih root project ini.

## 6. Setelah online — satu pengaturan Supabase yang sering kelewat
Buka **Supabase Dashboard → Authentication → URL Configuration**:
- **Site URL** → ganti dari `localhost` ke URL Vercel kamu
  (`https://nama-project.vercel.app`)

Kalau ini gak diganti, link di email (reset password, dll) akan
mengarah ke localhost dan gak berfungsi setelah online.

## 7. Update kode di kemudian hari
Setiap kali ada perubahan kode:
```bash
git add .
git commit -m "deskripsi perubahan"
git push
```
Kalau repo sudah terhubung ke Vercel (Cara A), Vercel **otomatis**
build & deploy ulang tiap kali kamu push ke branch `main` — gak perlu
buka Vercel lagi.

## Catatan
- Fitur AI Vision scan inventaris (Edge Function) **tidak ikut** ter-deploy
  otomatis lewat langkah di atas — itu perlu `supabase functions deploy`
  terpisah, lihat bagian 8 di `PANDUAN_SETUP_SUPABASE.md`.
- Alternatif Vercel: Netlify atau Cloudflare Pages — caranya mirip
  (build command `npm run build`, output `dist`, isi env var yang sama).
