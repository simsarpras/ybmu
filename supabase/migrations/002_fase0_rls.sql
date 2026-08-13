-- =====================================================================
-- FASE 0 — KEAMANAN: RLS berbasis role (menggantikan "allow public")
-- Jalankan SETELAH supabase/schema.sql (dan fix_permissions.sql jika perlu).
-- Aman dijalankan berulang.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Kolom tambahan di tabel users (persiapan Fase 1 — akun ortu/siswa)
--    Belum ada FK ke data_siswa karena tabel itu baru dibuat di Fase 1.
-- ---------------------------------------------------------------------
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS siswa_id UUID;

-- ---------------------------------------------------------------------
-- 2. Fungsi bantu: ambil role user yang sedang login, dari tabel users.
--    SECURITY DEFINER supaya bisa dipanggil dari dalam policy tanpa
--    kena RLS tabel users itu sendiri (menghindari referensi melingkar).
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.current_role()
RETURNS TEXT
LANGUAGE sql
SECURITY DEFINER
STABLE
SET search_path = public
AS $$
  SELECT role FROM public.users
  WHERE uid = auth.uid()::text AND aktif = true
  LIMIT 1;
$$;

CREATE OR REPLACE FUNCTION public.current_uid()
RETURNS TEXT
LANGUAGE sql
STABLE
AS $$
  SELECT auth.uid()::text;
$$;

-- =====================================================================
-- 3. TABEL users — hanya Master Admin yang boleh kelola akun.
--    Tiap orang boleh baca profil sendiri. Kepala Sekolah boleh baca
--    semua (monitoring staf), tapi tidak boleh ubah.
-- =====================================================================
DROP POLICY IF EXISTS "Allow public access users" ON public.users;

DROP POLICY IF EXISTS "users_select" ON public.users;
CREATE POLICY "users_select" ON public.users FOR SELECT
  USING (
    uid = public.current_uid()
    OR public.current_role() IN ('master_admin', 'kepala_sekolah')
  );

DROP POLICY IF EXISTS "users_insert" ON public.users;
CREATE POLICY "users_insert" ON public.users FOR INSERT
  WITH CHECK (public.current_role() = 'master_admin');

DROP POLICY IF EXISTS "users_update" ON public.users;
CREATE POLICY "users_update" ON public.users FOR UPDATE
  USING (public.current_role() = 'master_admin')
  WITH CHECK (public.current_role() = 'master_admin');

DROP POLICY IF EXISTS "users_delete" ON public.users;
CREATE POLICY "users_delete" ON public.users FOR DELETE
  USING (public.current_role() = 'master_admin');

-- =====================================================================
-- 4. TABEL SARPRAS (inventaris, peminjaman, maintenance, pengajuan)
--    Baca: master_admin, kepala_sekolah, sarpras.
--    Tulis: master_admin, sarpras.
--    Khusus pengajuan_sarpras: kepala_sekolah boleh UPDATE (approve/tolak).
-- =====================================================================
DROP POLICY IF EXISTS "Allow public access inventaris" ON public.inventaris;
DROP POLICY IF EXISTS "inventaris_select" ON public.inventaris;
CREATE POLICY "inventaris_select" ON public.inventaris FOR SELECT
  USING (public.current_role() IN ('master_admin', 'kepala_sekolah', 'sarpras'));
DROP POLICY IF EXISTS "inventaris_write" ON public.inventaris;
CREATE POLICY "inventaris_write" ON public.inventaris FOR ALL
  USING (public.current_role() IN ('master_admin', 'sarpras'))
  WITH CHECK (public.current_role() IN ('master_admin', 'sarpras'));

DROP POLICY IF EXISTS "Allow public access peminjaman" ON public.peminjaman_sarpras;
DROP POLICY IF EXISTS "peminjaman_select" ON public.peminjaman_sarpras;
CREATE POLICY "peminjaman_select" ON public.peminjaman_sarpras FOR SELECT
  USING (public.current_role() IN ('master_admin', 'kepala_sekolah', 'sarpras'));
DROP POLICY IF EXISTS "peminjaman_write" ON public.peminjaman_sarpras;
CREATE POLICY "peminjaman_write" ON public.peminjaman_sarpras FOR ALL
  USING (public.current_role() IN ('master_admin', 'sarpras'))
  WITH CHECK (public.current_role() IN ('master_admin', 'sarpras'));

DROP POLICY IF EXISTS "Allow public access maintenance" ON public.maintenance_sarpras;
DROP POLICY IF EXISTS "maintenance_select" ON public.maintenance_sarpras;
CREATE POLICY "maintenance_select" ON public.maintenance_sarpras FOR SELECT
  USING (public.current_role() IN ('master_admin', 'kepala_sekolah', 'sarpras'));
DROP POLICY IF EXISTS "maintenance_write" ON public.maintenance_sarpras;
CREATE POLICY "maintenance_write" ON public.maintenance_sarpras FOR ALL
  USING (public.current_role() IN ('master_admin', 'sarpras'))
  WITH CHECK (public.current_role() IN ('master_admin', 'sarpras'));

DROP POLICY IF EXISTS "Allow public access pengajuan" ON public.pengajuan_sarpras;
DROP POLICY IF EXISTS "pengajuan_select" ON public.pengajuan_sarpras;
CREATE POLICY "pengajuan_select" ON public.pengajuan_sarpras FOR SELECT
  USING (public.current_role() IN ('master_admin', 'kepala_sekolah', 'sarpras'));
DROP POLICY IF EXISTS "pengajuan_insert" ON public.pengajuan_sarpras;
CREATE POLICY "pengajuan_insert" ON public.pengajuan_sarpras FOR INSERT
  WITH CHECK (public.current_role() IN ('master_admin', 'sarpras'));
DROP POLICY IF EXISTS "pengajuan_update" ON public.pengajuan_sarpras;
CREATE POLICY "pengajuan_update" ON public.pengajuan_sarpras FOR UPDATE
  USING (public.current_role() IN ('master_admin', 'sarpras', 'kepala_sekolah'))
  WITH CHECK (public.current_role() IN ('master_admin', 'sarpras', 'kepala_sekolah'));
DROP POLICY IF EXISTS "pengajuan_delete" ON public.pengajuan_sarpras;
CREATE POLICY "pengajuan_delete" ON public.pengajuan_sarpras FOR DELETE
  USING (public.current_role() IN ('master_admin', 'sarpras'));

-- =====================================================================
-- 5. TABEL modul_records — dipakai banyak modul generik (surat, SPP, dll
--    yang belum dipecah ke tabel sendiri di Fase 1+).
--    role_id pada baris HARUS cocok dengan role user yang menulis,
--    kecuali master_admin (akses semua) dan kepala_sekolah (baca semua).
-- =====================================================================
DROP POLICY IF EXISTS "Allow public access modul_records" ON public.modul_records;

DROP POLICY IF EXISTS "modul_records_select" ON public.modul_records;
CREATE POLICY "modul_records_select" ON public.modul_records FOR SELECT
  USING (
    public.current_role() IN ('master_admin', 'kepala_sekolah')
    OR role_id = public.current_role()
  );

DROP POLICY IF EXISTS "modul_records_insert" ON public.modul_records;
CREATE POLICY "modul_records_insert" ON public.modul_records FOR INSERT
  WITH CHECK (
    public.current_role() = 'master_admin'
    OR role_id = public.current_role()
  );

DROP POLICY IF EXISTS "modul_records_update" ON public.modul_records;
CREATE POLICY "modul_records_update" ON public.modul_records FOR UPDATE
  USING (
    public.current_role() = 'master_admin'
    OR role_id = public.current_role()
  )
  WITH CHECK (
    public.current_role() = 'master_admin'
    OR role_id = public.current_role()
  );

DROP POLICY IF EXISTS "modul_records_delete" ON public.modul_records;
CREATE POLICY "modul_records_delete" ON public.modul_records FOR DELETE
  USING (
    public.current_role() = 'master_admin'
    OR role_id = public.current_role()
  );

-- =====================================================================
-- CATATAN:
-- - GRANT ke anon/authenticated dari schema.sql / fix_permissions.sql TETAP
--   diperlukan (Postgres cek GRANT dulu baru RLS). Policy di atas yang
--   membatasi baris mana yang benar-benar bisa diakses.
-- - Kebijakan modul_records di atas masih generik per-role (belum per
--   siswa). Saat Fase 1 (data_siswa) & Fase 7 (portal ortu) dikerjakan,
--   modul yang menyangkut data anak (jurnal terapi, SPP, dst) akan
--   dipecah ke tabel sendiri dengan policy tambahan berbasis siswa_id,
--   supaya satu ortu hanya bisa melihat data anaknya sendiri.
-- =====================================================================
