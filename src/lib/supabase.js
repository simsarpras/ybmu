import { createClient } from "@supabase/supabase-js";

// WAJIB diisi lewat file .env milikmu sendiri (lihat .env.example).
// Sengaja TIDAK ada nilai fallback ke project Supabase siapa pun — kalau
// env var ini kosong, aplikasi harus berhenti dengan jelas, bukan diam-diam
// nyambung ke database orang lain.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY belum diisi di file .env. " +
    "Salin dari .env.example lalu isi dengan kredensial project Supabase Anda sendiri."
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

