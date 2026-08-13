import React, { useState, useEffect } from "react";
import { supabase } from "../../../lib/supabase";
import { ROLES } from "../../../data/roleConfig";
import { useAuth } from "../../../context/AuthContext";
import {
  Users,
  UserPlus,
  CheckCircle,
  Trash2,
  Search,
  KeyRound,
  Loader2,
  AlertTriangle,
  Copy,
  X
} from "lucide-react";

export default function MasterAdminUsers() {
  const { currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRole, setFilterRole] = useState("semua");
  const [busyUid, setBusyUid] = useState(null); // uid yang sedang diproses (reset/aktif/hapus)
  const [errorMsg, setErrorMsg] = useState("");

  // Kredensial hasil create/reset ditampilkan SEKALI di sini, lalu hilang
  // begitu ditutup — tidak disimpan di state lain, tidak dikirim ulang ke server.
  const [revealedCred, setRevealedCred] = useState(null); // { email, password, mode: 'create'|'reset' }

  const [form, setForm] = useState({
    nama: "",
    email: "",
    role: "pengajar",
    bidang: "",
    password: "" // kosong = auto-generate di server
  });
  const [creating, setCreating] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Gagal memuat users:", error);
      setErrorMsg("Gagal memuat data pengguna dari Supabase: " + error.message);
      setUsers([]);
    } else {
      setUsers(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
    const channel = supabase
      .channel("users-changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "users" }, fetchUsers)
      .subscribe();
    return () => supabase.removeChannel(channel);
  }, []);

  const callAdminUsers = async (payload) => {
    const { data, error } = await supabase.functions.invoke("admin-users", { body: payload });
    if (error) {
      throw new Error(
        "Gagal menghubungi server admin. Pastikan Edge Function 'admin-users' sudah di-deploy (lihat PANDUAN_SETUP_SUPABASE.md)."
      );
    }
    if (data?.error) {
      throw new Error(data.error);
    }
    return data;
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    if (!form.nama || !form.email) return;

    setCreating(true);
    setErrorMsg("");
    try {
      const roleObj = ROLES[form.role];
      const result = await callAdminUsers({
        action: "create",
        nama: form.nama,
        email: form.email,
        role: form.role,
        bidang: roleObj?.title || "",
        password: form.password || undefined
      });

      setRevealedCred({ email: result.email, password: result.password, mode: "create" });
      setForm({ nama: "", email: "", role: "pengajar", bidang: "", password: "" });
      setShowAddForm(false);
      fetchUsers();
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setCreating(false);
    }
  };

  const handleToggleActive = async (u) => {
    setBusyUid(u.uid);
    setErrorMsg("");
    try {
      await callAdminUsers({ action: "set_active", uid: u.uid, aktif: !(u.aktif !== false) });
      fetchUsers();
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setBusyUid(null);
    }
  };

  const handleResetPassword = async (u) => {
    if (!window.confirm(`Reset password untuk ${u.nama}? Password lama akan langsung tidak berlaku.`)) return;
    setBusyUid(u.uid);
    setErrorMsg("");
    try {
      const result = await callAdminUsers({ action: "reset_password", uid: u.uid });
      setRevealedCred({ email: u.email, password: result.password, mode: "reset" });
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setBusyUid(null);
    }
  };

  const handleDeleteUser = async (u) => {
    if (!window.confirm(`Hapus akun ${u.nama} (${u.email}) secara permanen? Aksi ini tidak bisa dibatalkan.`)) return;
    setBusyUid(u.uid);
    setErrorMsg("");
    try {
      await callAdminUsers({ action: "delete", uid: u.uid });
      fetchUsers();
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setBusyUid(null);
    }
  };

  const filteredUsers = users.filter((u) => {
    const matchRole = filterRole === "semua" || u.role === filterRole;
    const matchSearch =
      (u.nama || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (u.email || "").toLowerCase().includes(searchQuery.toLowerCase());
    return matchRole && matchSearch;
  });

  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-indigo-900/40 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-bold border border-indigo-500/30">
            <Users className="w-4 h-4" />
            <span>Master Admin Control</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black font-display text-white">
            Manajemen Akun Pengguna & Hak Akses
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Buat akun login (email boleh asli atau sementara), aktifkan/nonaktifkan,
            reset password, atau hapus akun — langsung dari sini, tanpa perlu buka Supabase.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer shrink-0"
        >
          <UserPlus className="w-4 h-4" />
          <span>{showAddForm ? "Tutup Form" : "Tambah Akun Pengguna"}</span>
        </button>
      </div>

      {errorMsg && (
        <div className="p-4 bg-rose-950/90 border border-rose-800 text-rose-200 rounded-2xl flex items-start gap-3 text-sm">
          <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Kredensial hasil create/reset — tampil sekali */}
      {revealedCred && (
        <div className="p-5 bg-emerald-950 border border-emerald-700 rounded-2xl space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
              <CheckCircle className="w-5 h-5" />
              <span>{revealedCred.mode === "create" ? "Akun berhasil dibuat" : "Password berhasil direset"}</span>
            </div>
            <button onClick={() => setRevealedCred(null)} className="text-emerald-400 hover:text-white cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-emerald-200">
            Catat/sampaikan kredensial ini ke pemilik akun SEKARANG — password ini
            <strong> tidak akan ditampilkan lagi</strong> setelah kamu tutup kotak ini.
          </p>
          <div className="bg-slate-950 rounded-xl p-4 space-y-2 font-mono text-sm">
            <div className="flex items-center justify-between gap-3">
              <span className="text-slate-400">Email:</span>
              <span className="text-white">{revealedCred.email}</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-slate-400">Password:</span>
              <span className="text-emerald-300 font-bold">{revealedCred.password}</span>
            </div>
          </div>
          <button
            onClick={() => {
              navigator.clipboard?.writeText(`Email: ${revealedCred.email}\nPassword: ${revealedCred.password}`);
            }}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-lg flex items-center gap-1.5 cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Salin ke Clipboard</span>
          </button>
        </div>
      )}

      {/* Form Add User */}
      {showAddForm && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-indigo-600" />
            <span>Formulir Buat Akun Pengguna Baru</span>
          </h3>

          <form onSubmit={handleCreateUser} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Nama Lengkap *</label>
              <input
                type="text"
                required
                placeholder="Contoh: Drs. Ahmad Hidayat, M.Pd"
                value={form.nama}
                onChange={(e) => setForm({ ...form, nama: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Email * <span className="font-normal text-slate-400">(boleh email sementara/fiktif untuk uji coba)</span>
              </label>
              <input
                type="email"
                required
                placeholder="ahmad@slb-ybmu.sch.id"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Peran / Hak Akses *</label>
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-bold text-indigo-900"
              >
                {Object.values(ROLES).map((r) => (
                  <option key={r.id} value={r.id}>{r.label} ({r.title})</option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Password <span className="font-normal text-slate-400">(kosongkan untuk dibuatkan otomatis, min. 8 karakter jika diisi)</span>
              </label>
              <input
                type="text"
                placeholder="Kosongkan = generate otomatis"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-mono"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-3 flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                disabled={creating}
                className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl disabled:opacity-50"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={creating}
                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-2 disabled:opacity-60"
              >
                {creating && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>{creating ? "Membuat akun..." : "Buat Akun Login"}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* User Table */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 font-display">
              Daftar Pengguna Terdaftar ({filteredUsers.length})
            </h3>
            <p className="text-xs text-slate-500">Tabel Supabase `users`</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Cari nama / email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs"
              />
            </div>

            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold"
            >
              <option value="semua">Semua Role</option>
              {Object.values(ROLES).map((r) => (
                <option key={r.id} value={r.id}>{r.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-y border-slate-200 font-bold uppercase tracking-wider text-[10px] text-slate-500">
              <tr>
                <th className="p-3">Nama Lengkap</th>
                <th className="p-3">Email Akun</th>
                <th className="p-3">Role / Jabatan</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan={5} className="p-8 text-center text-slate-400">Memuat data pengguna...</td></tr>
              ) : filteredUsers.length === 0 ? (
                <tr><td colSpan={5} className="p-8 text-center text-slate-400">Belum ada pengguna terdaftar.</td></tr>
              ) : (
                filteredUsers.map((u) => {
                  const roleObj = ROLES[u.role];
                  const isSelf = u.uid === currentUser?.id;
                  const isBusy = busyUid === u.uid;
                  return (
                    <tr key={u.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-3 font-bold text-slate-900">
                        {u.nama} {isSelf && <span className="text-[9px] text-indigo-500 font-bold ml-1">(Akun Anda)</span>}
                      </td>
                      <td className="p-3 text-slate-600 font-mono">{u.email}</td>
                      <td className="p-3">
                        <span
                          className="px-2.5 py-1 rounded-full text-[10px] font-bold text-white"
                          style={{ backgroundColor: roleObj?.color || "#64748b" }}
                        >
                          {roleObj?.label || u.role}
                        </span>
                      </td>
                      <td className="p-3">
                        <button
                          onClick={() => handleToggleActive(u)}
                          disabled={isBusy || isSelf}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                            u.aktif !== false
                              ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                              : "bg-rose-100 text-rose-800 hover:bg-rose-200"
                          }`}
                          title={isSelf ? "Tidak bisa menonaktifkan akun sendiri" : ""}
                        >
                          {u.aktif !== false ? "● Aktif" : "○ Nonaktif"}
                        </button>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleResetPassword(u)}
                            disabled={isBusy}
                            className="p-1.5 bg-amber-50 hover:bg-amber-100 text-amber-700 rounded-lg cursor-pointer disabled:opacity-50"
                            title="Reset Password"
                          >
                            {isBusy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <KeyRound className="w-3.5 h-3.5" />}
                          </button>
                          <button
                            onClick={() => handleDeleteUser(u)}
                            disabled={isBusy || isSelf}
                            className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                            title={isSelf ? "Tidak bisa menghapus akun sendiri" : "Hapus Akun"}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
