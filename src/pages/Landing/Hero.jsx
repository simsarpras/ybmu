import React from "react";
import { Link } from "react-router-dom";
import { SCHOOL_INFO } from "../../data/schoolData";
import { 
  HeartHandshake, 
  ArrowRight, 
  ShieldCheck, 
  Award, 
  Users, 
  Sparkles,
  PhoneCall
} from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-emerald-950 text-white overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Text */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-bold tracking-wide">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Sekolah Luar Biasa & Klinik Terapi Terpadu</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight font-display text-white">
              Pendidikan Inklusif & Mandiri Untuk Anak Berkebutuhan Khusus
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Selamat datang di <strong className="text-white">{SCHOOL_INFO.fullName}</strong>. Kami berkomitmen memberikan layanan pendidikan adaptif, bimbingan bina diri, dan terapi wicara/motorik terpadu bagi putra-putri istimewa Anda.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                to="/login"
                className="flex items-center gap-2 px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm rounded-xl shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02]"
              >
                <ShieldCheck className="w-5 h-5" />
                <span>Masuk Portal Multi-Role</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={`https://wa.me/${SCHOOL_INFO.whatsapp.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-6 py-3.5 bg-slate-800/80 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold text-sm rounded-xl transition-all"
              >
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                <span>Konsultasi PPDB</span>
              </a>
            </div>

            {/* Badges */}
            <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" />
                <span>Terakreditasi {SCHOOL_INFO.akreditasi}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>NPSN: {SCHOOL_INFO.npsn}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-400" />
                <span>Berdiri Sejak Tahun {SCHOOL_INFO.tahunBerdiri}</span>
              </div>
            </div>
          </div>

          {/* Right Column Image & Stats Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl blur-md opacity-30"></div>
              
              <div className="relative bg-slate-800 border border-slate-700 p-6 rounded-3xl shadow-2xl space-y-6">
                <img
                  src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80"
                  alt="Siswa SLB G YBMU Baleendah"
                  className="w-full h-64 object-cover rounded-2xl shadow-md"
                />

                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-3.5 bg-slate-900/80 rounded-2xl border border-slate-700/60">
                    <span className="block text-2xl font-black text-emerald-400 font-display">250+</span>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Siswa Terlayani</span>
                  </div>
                  <div className="p-3.5 bg-slate-900/80 rounded-2xl border border-slate-700/60">
                    <span className="block text-2xl font-black text-emerald-400 font-display">35+</span>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Guru & Terapis</span>
                  </div>
                  <div className="p-3.5 bg-slate-900/80 rounded-2xl border border-slate-700/60">
                    <span className="block text-2xl font-black text-emerald-400 font-display">6</span>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Kategori Khusus</span>
                  </div>
                  <div className="p-3.5 bg-slate-900/80 rounded-2xl border border-slate-700/60">
                    <span className="block text-2xl font-black text-emerald-400 font-display">100%</span>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Layanan Terapi</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
