-- Migrasi: dukungan Peminjaman Pihak Luar Sekolah
-- Jalankan di Supabase Dashboard -> SQL Editor jika tabel peminjaman_sarpras
-- SUDAH ADA sebelumnya (tidak perlu drop/re-create tabel).

ALTER TABLE public.peminjaman_sarpras
  ADD COLUMN IF NOT EXISTS jenis_peminjam TEXT DEFAULT 'internal',
  ADD COLUMN IF NOT EXISTS instansi_asal TEXT,
  ADD COLUMN IF NOT EXISTS no_identitas TEXT,
  ADD COLUMN IF NOT EXISTS no_telp TEXT,
  ADD COLUMN IF NOT EXISTS alamat TEXT;

-- Tandai data lama (sebelum migrasi ini) sebagai peminjam internal secara default
UPDATE public.peminjaman_sarpras SET jenis_peminjam = 'internal' WHERE jenis_peminjam IS NULL;
