-- =====================================================================
-- SLB G YBMU BALEENDAH — SUPABASE DATABASE SCHEMA
-- Jalankan seluruh file ini di: Supabase Dashboard > SQL Editor > New Query
-- Aman dijalankan berulang kali (pakai IF NOT EXISTS).
-- =====================================================================

-- 1. Users Table (profil user, terhubung ke auth.users via kolom uid)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  uid TEXT UNIQUE,
  nama TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT DEFAULT 'pengajar',
  bidang TEXT,
  aktif BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Inventaris Table
CREATE TABLE IF NOT EXISTS public.inventaris (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nama_barang TEXT NOT NULL,
  kode_barang TEXT UNIQUE NOT NULL,
  kategori TEXT DEFAULT 'alat_terapi',
  merk_tipe TEXT,
  spesifikasi TEXT,
  lokasi TEXT,
  jumlah INT DEFAULT 1,
  satuan TEXT DEFAULT 'unit',
  kondisi TEXT DEFAULT 'baik',
  harga_estimasi NUMERIC DEFAULT 0,
  foto_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Peminjaman Sarpras Table
CREATE TABLE IF NOT EXISTS public.peminjaman_sarpras (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  barang_id TEXT,
  nama_barang TEXT NOT NULL,
  kode_barang TEXT,
  jenis_peminjam TEXT DEFAULT 'internal', -- 'internal' (warga sekolah) | 'eksternal' (pihak luar sekolah)
  peminjam TEXT NOT NULL,
  role_peminjam TEXT,
  instansi_asal TEXT,   -- khusus peminjam eksternal
  no_identitas TEXT,    -- khusus peminjam eksternal (no. KTP dsb)
  no_telp TEXT,         -- khusus peminjam eksternal
  alamat TEXT,          -- khusus peminjam eksternal
  jumlah INT DEFAULT 1,
  tgl_pinjam TEXT,
  tgl_kembali_rencana TEXT,
  tgl_kembali_aktual TEXT,
  tujuan_penggunaan TEXT,
  catatan TEXT,
  status TEXT DEFAULT 'dipinjam',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Maintenance Sarpras Table
CREATE TABLE IF NOT EXISTS public.maintenance_sarpras (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  barang_id TEXT,
  nama_barang TEXT NOT NULL,
  kode_barang TEXT,
  lokasi TEXT,
  jenis_perbaikan TEXT,
  prioritas TEXT DEFAULT 'sedang',
  biaya_estimasi NUMERIC DEFAULT 0,
  teknisi_vendor TEXT,
  catatan TEXT,
  status TEXT DEFAULT 'perlu_perbaikan',
  tgl_pengajuan TEXT,
  tgl_selesai TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. Pengajuan Sarpras Table
CREATE TABLE IF NOT EXISTS public.pengajuan_sarpras (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nama_barang TEXT NOT NULL,
  kategori TEXT DEFAULT 'alat_terapi',
  jumlah INT DEFAULT 1,
  estimasi_harga NUMERIC DEFAULT 0,
  alasan_kebutuhan TEXT,
  urgensi TEXT DEFAULT 'sedang',
  pemohon TEXT,
  catatan_kepsek TEXT,
  status TEXT DEFAULT 'menunggu',
  tgl_pengajuan TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. Modul Records Table (BARU)
--    Menampung data untuk SEMUA menu dashboard di luar Sarpras/Master Admin
--    (surat masuk/keluar, kepegawaian, PPI, jurnal terapi, SPP, PPDB, dll)
--    yang sebelumnya memakai data dummy di GenericModule.jsx.
--    modul_id = "<role_id>:<menu_id>", contoh "tata_usaha:surat_masuk"
CREATE TABLE IF NOT EXISTS public.modul_records (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  modul_id TEXT NOT NULL,
  role_id TEXT,
  menu_label TEXT,
  judul TEXT NOT NULL,
  keterangan TEXT,
  petugas TEXT,
  status TEXT DEFAULT 'Diproses',
  tanggal TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_modul_records_modul_id ON public.modul_records (modul_id);

-- =====================================================================
-- Row Level Security
-- Catatan keamanan: kebijakan di bawah ini "Allow public access" (semua
-- orang yang tahu anon key bisa baca/tulis semua baris). Ini konsisten
-- dengan desain awal aplikasi (belum ada mapping role->akses granular).
-- Untuk produksi sekolah nyata, sebaiknya diperketat memakai
-- auth.uid() dan tabel `users.role`. Beri tahu saya jika mau saya
-- buatkan kebijakan RLS yang lebih ketat per-role.
-- =====================================================================
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventaris ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.peminjaman_sarpras ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.maintenance_sarpras ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pengajuan_sarpras ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.modul_records ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public access users" ON public.users;
DROP POLICY IF EXISTS "Allow public access inventaris" ON public.inventaris;
DROP POLICY IF EXISTS "Allow public access peminjaman" ON public.peminjaman_sarpras;
DROP POLICY IF EXISTS "Allow public access maintenance" ON public.maintenance_sarpras;
DROP POLICY IF EXISTS "Allow public access pengajuan" ON public.pengajuan_sarpras;
DROP POLICY IF EXISTS "Allow public access modul_records" ON public.modul_records;

CREATE POLICY "Allow public access users" ON public.users FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public access inventaris" ON public.inventaris FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public access peminjaman" ON public.peminjaman_sarpras FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public access maintenance" ON public.maintenance_sarpras FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public access pengajuan" ON public.pengajuan_sarpras FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public access modul_records" ON public.modul_records FOR ALL USING (true) WITH CHECK (true);

-- =====================================================================
-- GRANT akses tabel ke role anon/authenticated
-- PENTING: tanpa ini, RLS policy di atas tidak pernah dicek — Postgres
-- akan langsung menolak dengan "permission denied for table ..." untuk
-- role yang belum punya GRANT sama sekali ke tabel tsb.
-- =====================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL ROUTINES IN SCHEMA public TO anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT ALL ON TABLES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT ALL ON SEQUENCES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT ALL ON ROUTINES TO anon, authenticated, service_role;

-- =====================================================================
-- Storage bucket untuk foto inventaris (jalankan sekali)
-- Kalau perintah ini error "already exists", abaikan saja — artinya
-- bucket sudah ada.
-- =====================================================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('inventaris', 'inventaris', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read inventaris bucket" ON storage.objects;
DROP POLICY IF EXISTS "Public upload inventaris bucket" ON storage.objects;

CREATE POLICY "Public read inventaris bucket" ON storage.objects
  FOR SELECT USING (bucket_id = 'inventaris');
CREATE POLICY "Public upload inventaris bucket" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'inventaris');
