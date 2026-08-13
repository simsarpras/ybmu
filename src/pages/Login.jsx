import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { SCHOOL_INFO } from "../data/schoolData";
import { 
  HeartHandshake, 
  LogIn, 
  Lock, 
  Mail, 
  ArrowLeft, 
  ShieldCheck, 
  AlertCircle 
} from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login, authError } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (authError) setError(authError);
  }, [authError]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Silakan isi alamat email dan kata sandi.");
      return;
    }
    setError("");
    setIsSubmitting(true);

    const result = await login(email, password);
    setIsSubmitting(false);

    if (result.success) {
      navigate("/dashboard");
    } else {
      let msg = result.error;
      if (msg.includes("Invalid login credentials")) {
        msg = "Email atau kata sandi salah. Belum punya akun? Hubungi Master Admin/Tata Usaha sekolah.";
      }
      setError(msg);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between p-4 sm:p-6 lg:p-8 font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Top Header Navigation */}
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white transition-colors bg-slate-900 px-3.5 py-2 rounded-xl border border-slate-800">
          <ArrowLeft className="w-4 h-4 text-emerald-400" />
          <span>Kembali ke Website Utama</span>
        </Link>

        <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-950/60 px-3 py-1.5 rounded-xl border border-emerald-800">
          <ShieldCheck className="w-4 h-4" />
          <span>Portal Otentikasi Multi-Role</span>
        </div>
      </div>

      {/* Main Login Card */}
      <div className="max-w-4xl mx-auto w-full my-8">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Column: Form Login Supabase Auth */}
          <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white flex items-center justify-center shadow-lg shadow-emerald-900/30">
                <HeartHandshake className="w-7 h-7" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-display">
                Masuk Sistem SLB
              </h1>
              <p className="text-xs sm:text-sm text-slate-400">
                Akses terbatas untuk staf, pengajar, pimpinan, dan wali murid SLB G YBMU Baleendah.
              </p>
            </div>

            {error && (
              <div className="p-4 bg-rose-950/80 border border-rose-800 text-rose-200 text-xs rounded-2xl flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="font-bold block">Gagal Otentikasi:</span>
                  <span>{error}</span>
                </div>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                  Alamat Email Akun
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    required
                    placeholder="nama@slb-ybmu.sch.id"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 placeholder:text-slate-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                  Kata Sandi
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 placeholder:text-slate-600"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <LogIn className="w-4 h-4" />
                    <span>Masuk ke Dashboard</span>
                  </>
                )}
              </button>
            </form>

            <div className="pt-4 border-t border-slate-800/80 text-[11px] text-slate-500 text-center">
              Perlu pendaftaran akun baru? Hubungi <strong className="text-slate-400">Master Admin</strong> atau petugas Tata Usaha sekolah.
            </div>
          </div>

          {/* Right Column: Info akses, bukan jalan pintas login */}
          <div className="lg:col-span-5 bg-slate-950 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-slate-800 space-y-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-800/80">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Akses Berbasis Peran</span>
              </div>

              <h2 className="text-lg font-bold text-white font-display">
                8 Peran, 1 Sistem
              </h2>

              <p className="text-xs text-slate-400 leading-relaxed">
                Master Admin, Kepala Sekolah, Tata Usaha, Keuangan, Pengajar,
                Kesiswaan, Sarana Prasarana, hingga portal Siswa/Orang Tua —
                setiap akun hanya melihat menu dan data sesuai perannya masing-masing.
              </p>

              <p className="text-xs text-slate-400 leading-relaxed">
                Akun staf dibuat oleh Master Admin atau Tata Usaha. Akun orang
                tua/wali dibuat otomatis setelah proses PPDB disetujui.
              </p>
            </div>

            <div className="text-[10px] text-slate-600 pt-3 border-t border-slate-900 text-center">
              SLB G YBMU Baleendah — Sistem Informasi Multi-Role
            </div>
          </div>

        </div>
      </div>

      {/* Footer copyright */}
      <div className="text-center text-xs text-slate-600">
        © {new Date().getFullYear()} {SCHOOL_INFO.fullName}
      </div>

    </div>
  );
}
