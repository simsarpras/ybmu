// Supabase Edge Function: admin-users
//
// Mengelola akun pengguna (Auth + profil tabel `users`) atas nama Master
// Admin. Ini WAJIB lewat Edge Function, bukan langsung dari frontend,
// karena butuh service_role key (bisa bypass semua RLS) untuk:
//   - membuat akun Auth baru dengan password
//   - reset password akun lain
//   - menonaktifkan login (ban) di level Auth, bukan cuma flag di tabel
//   - menghapus akun Auth
// service_role key TIDAK PERNAH dikirim ke browser — dia cuma hidup di
// server Edge Function ini (Supabase otomatis menyediakannya lewat env var
// SUPABASE_SERVICE_ROLE_KEY, tidak perlu di-set manual).
//
// Setiap request diverifikasi dulu: pemanggil harus login DAN rolenya
// master_admin di tabel `users`. Kalau bukan, ditolak — siapa pun selain
// master_admin yang mencoba memanggil fungsi ini akan gagal, walau dia
// tahu URL fungsinya.
//
// Deploy:
//   supabase functions deploy admin-users
//
// Dipanggil dari frontend lewat:
//   supabase.functions.invoke('admin-users', { body: { action: 'create', ... } })
// (Authorization header terisi otomatis oleh supabase-js dari sesi yang login)

import { serve } from "https://deno.land/std@0.208.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.112.3";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Sengaja dikunci ke daftar role yang memang ada di roleConfig.js frontend.
// Mencegah orang mengirim role sembarangan (mis. "superadmin_hack") lewat body request.
const VALID_ROLES = [
  "master_admin", "kepala_sekolah", "tata_usaha", "keuangan",
  "pengajar", "kesiswaan", "sarpras", "siswa",
];

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: CORS_HEADERS });
  }

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return jsonBody({ error: "Harus login untuk mengakses fitur ini." });
    }

    // Client biasa (anon + token pemanggil) hanya untuk memverifikasi SIAPA
    // yang memanggil — belum ada hak admin apa pun di titik ini.
    const callerClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_ANON_KEY") ?? "",
      { global: { headers: { Authorization: authHeader } } }
    );
    const { data: { user: caller }, error: callerErr } = await callerClient.auth.getUser();
    if (callerErr || !caller) {
      return jsonBody({ error: "Sesi login tidak valid. Silakan login ulang." });
    }

    // Client dengan service_role — baru dipakai SETELAH identitas pemanggil
    // terverifikasi asli, dan HANYA di dalam server ini.
    const adminClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const { data: callerProfile } = await adminClient
      .from("users")
      .select("role, aktif")
      .eq("uid", caller.id)
      .maybeSingle();

    if (!callerProfile || callerProfile.role !== "master_admin" || callerProfile.aktif === false) {
      return jsonBody({ error: "Hanya Master Admin aktif yang boleh mengelola akun pengguna." });
    }

    const body = await req.json();
    const action = body?.action;

    if (action === "create") return await handleCreate(adminClient, body);
    if (action === "reset_password") return await handleResetPassword(adminClient, body);
    if (action === "set_active") return await handleSetActive(adminClient, body, caller.id);
    if (action === "delete") return await handleDelete(adminClient, body, caller.id);
    if (action === "update_profile") return await handleUpdateProfile(adminClient, body);

    return jsonBody({ error: "Aksi tidak dikenali: " + String(action) });
  } catch (e) {
    return jsonBody({ error: "Terjadi kesalahan server: " + (e as Error).message });
  }
});

// ---------------------------------------------------------------------
async function handleCreate(adminClient: ReturnType<typeof createClient>, body: any) {
  const { nama, email, role, bidang, aktif } = body;
  let { password } = body;

  if (!nama || !email || !role) {
    return jsonBody({ error: "Nama, email, dan peran wajib diisi." });
  }
  if (!VALID_ROLES.includes(role)) {
    return jsonBody({ error: "Peran tidak valid." });
  }
  if (!password) {
    password = generatePassword();
  } else if (password.length < 8) {
    return jsonBody({ error: "Password minimal 8 karakter." });
  }

  const { data: created, error: createErr } = await adminClient.auth.admin.createUser({
    email,
    password,
    email_confirm: true, // langsung terverifikasi, tanpa perlu klik link email
  });

  if (createErr || !created?.user) {
    return jsonBody({ error: "Gagal membuat akun login: " + (createErr?.message || "unknown error") });
  }

  const { error: profileErr } = await adminClient.from("users").insert([
    {
      uid: created.user.id,
      nama,
      email,
      role,
      bidang: bidang || null,
      aktif: aktif !== false,
    },
  ]);

  if (profileErr) {
    // Rollback: jangan sampai ada akun Auth "hantu" tanpa profil.
    await adminClient.auth.admin.deleteUser(created.user.id).catch(() => {});
    return jsonBody({ error: "Gagal menyimpan profil pengguna: " + profileErr.message });
  }

  return jsonBody({
    success: true,
    uid: created.user.id,
    email,
    password, // ditampilkan SEKALI ke Master Admin agar bisa disampaikan ke user; tidak disimpan di mana pun setelah ini
  });
}

// ---------------------------------------------------------------------
async function handleResetPassword(adminClient: ReturnType<typeof createClient>, body: any) {
  const { uid } = body;
  let { new_password } = body;

  if (!uid) return jsonBody({ error: "uid wajib diisi." });
  if (!new_password) {
    new_password = generatePassword();
  } else if (new_password.length < 8) {
    return jsonBody({ error: "Password minimal 8 karakter." });
  }

  const { error } = await adminClient.auth.admin.updateUserById(uid, { password: new_password });
  if (error) return jsonBody({ error: "Gagal reset password: " + error.message });

  return jsonBody({ success: true, uid, password: new_password });
}

// ---------------------------------------------------------------------
async function handleSetActive(adminClient: ReturnType<typeof createClient>, body: any, callerUid: string) {
  const { uid, aktif } = body;
  if (!uid || typeof aktif !== "boolean") {
    return jsonBody({ error: "uid dan aktif (true/false) wajib diisi." });
  }
  if (uid === callerUid && aktif === false) {
    return jsonBody({ error: "Tidak bisa menonaktifkan akun sendiri yang sedang login." });
  }

  const { error: dbErr } = await adminClient.from("users").update({ aktif }).eq("uid", uid);
  if (dbErr) return jsonBody({ error: "Gagal memperbarui status: " + dbErr.message });

  // Best-effort: kunci juga di level Auth (defense in depth). Kalau gagal
  // (mis. versi API beda), status di tabel `users` tetap jadi penentu utama
  // karena AuthContext.jsx sudah menolak akun aktif=false saat login.
  try {
    await adminClient.auth.admin.updateUserById(uid, {
      ban_duration: aktif ? "none" : "876000h",
    });
  } catch (_e) {
    // diamkan, bukan kegagalan fatal
  }

  return jsonBody({ success: true, uid, aktif });
}

// ---------------------------------------------------------------------
async function handleDelete(adminClient: ReturnType<typeof createClient>, body: any, callerUid: string) {
  const { uid } = body;
  if (!uid) return jsonBody({ error: "uid wajib diisi." });
  if (uid === callerUid) {
    return jsonBody({ error: "Tidak bisa menghapus akun sendiri yang sedang login." });
  }

  await adminClient.from("users").delete().eq("uid", uid);
  const { error } = await adminClient.auth.admin.deleteUser(uid);
  if (error) {
    // Profil sudah kehapus, tapi akun Auth-nya gagal dihapus (mis. sudah
    // tidak ada). Tetap dianggap "cukup selesai" dari sisi aplikasi.
    return jsonBody({ success: true, uid, note: "Profil terhapus. Auth: " + error.message });
  }
  return jsonBody({ success: true, uid });
}

// ---------------------------------------------------------------------
async function handleUpdateProfile(adminClient: ReturnType<typeof createClient>, body: any) {
  const { uid, nama, role, bidang } = body;
  if (!uid) return jsonBody({ error: "uid wajib diisi." });
  if (role && !VALID_ROLES.includes(role)) {
    return jsonBody({ error: "Peran tidak valid." });
  }

  const patch: Record<string, unknown> = {};
  if (nama !== undefined) patch.nama = nama;
  if (role !== undefined) patch.role = role;
  if (bidang !== undefined) patch.bidang = bidang;

  const { error } = await adminClient.from("users").update(patch).eq("uid", uid);
  if (error) return jsonBody({ error: "Gagal memperbarui profil: " + error.message });

  return jsonBody({ success: true, uid });
}

// ---------------------------------------------------------------------
function generatePassword(length = 12): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%";
  const bytes = crypto.getRandomValues(new Uint8Array(length));
  let pass = "";
  for (let i = 0; i < length; i++) pass += chars[bytes[i] % chars.length];
  return pass;
}

// Semua respons sengaja HTTP 200 (kecuali error tak terduga sebelum body
// terbaca) — logika sukses/gagal dibaca lewat field `error`/`success` di
// body JSON. Ini menghindari kerumitan supabase-js membedakan error HTTP
// vs error aplikasi saat dipanggil dari frontend.
function jsonBody(payload: Record<string, unknown>) {
  return new Response(JSON.stringify(payload), {
    headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
  });
}
