-- =====================================================================
-- FIX: "permission denied for table ..."
-- Jalankan ini di Supabase Dashboard > SQL Editor > New Query
--
-- Kenapa error ini muncul: RLS policy ("Allow public access ...") hanya
-- dicek SETELAH Postgres memastikan role anon/authenticated punya hak
-- GRANT ke tabel tsb. Tabel yang dibuat lewat SQL Editor kadang tidak
-- otomatis dapat GRANT ini, beda dengan tabel yang dibuat lewat Table
-- Editor UI Supabase.
-- =====================================================================

GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;

GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL ROUTINES IN SCHEMA public TO anon, authenticated, service_role;

-- Supaya tabel yang dibuat NANTI juga otomatis kena GRANT yang sama
-- (tanpa ini, tiap kali bikin tabel baru lewat SQL Editor harus GRANT manual lagi)
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT ALL ON TABLES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT ALL ON SEQUENCES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT ALL ON ROUTINES TO anon, authenticated, service_role;
