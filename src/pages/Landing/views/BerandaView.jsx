import React from "react";
import { SCHOOL_INFO } from "../../../data/schoolData";
import { SCHOOL_STATS, ANNOUNCEMENTS, TESTIMONIALS } from "../../../data/landingData";
import { 
  HeartHandshake, 
  Sparkles, 
  CheckCircle2, 
  PhoneCall, 
  Award, 
  Users, 
  Brain, 
  ArrowRight,
  Calendar,
  MessageSquare,
  ShieldCheck,
  Building2,
  BookOpenCheck
} from "lucide-react";

export default function BerandaView({ onNavigateTab }) {
  return (
    <div className="space-y-16 py-6 animate-in fade-in duration-300">
      
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-teal-950 to-emerald-900 text-white shadow-2xl p-8 sm:p-12 lg:p-16">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs sm:text-sm font-bold px-4 py-2 rounded-full backdrop-blur-md">
            <Award className="w-4 h-4 text-emerald-400" />
            <span>Terakreditasi A (Sangat Baik) — NPSN: {SCHOOL_INFO.npsn}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight font-display">
            Pendidikan Khusus & Layanan Terapi Terpadu <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">Baleendah</span>
          </h1>

          <p className="text-base sm:text-xl text-slate-300 leading-relaxed max-w-3xl font-normal">
            Selamat datang di <strong className="text-white">{SCHOOL_INFO.fullName}</strong>. Mendedikasikan pendampingan hangat, kurikulum individual, dan terapi medis terpadu sejak 1998 untuk kemandirian penuh anak berkebutuhan khusus.
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <button
              onClick={() => onNavigateTab("ppdb")}
              className="flex items-center gap-2 px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm sm:text-base rounded-2xl shadow-lg shadow-emerald-500/25 transition-all hover:scale-105 cursor-pointer"
            >
              <PhoneCall className="w-5 h-5" />
              <span>Pendaftaran PPDB 2026/2027</span>
            </button>

            <button
              onClick={() => onNavigateTab("disabilitas")}
              className="flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-sm sm:text-base rounded-2xl backdrop-blur-md transition-all cursor-pointer"
            >
              <Brain className="w-5 h-5 text-emerald-400" />
              <span>Lihat Layanan Disabilitas</span>
            </button>
          </div>
        </div>
      </section>

      {/* Stats Counter Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {SCHOOL_STATS.map((st) => (
          <div key={st.label} className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-2 hover:shadow-md transition-shadow">
            <div className={`text-3xl sm:text-4xl font-black tracking-tight bg-gradient-to-r ${st.color} bg-clip-text text-transparent`}>
              {st.value}
            </div>
            <div className="text-sm font-bold text-slate-900">{st.label}</div>
            <div className="text-xs text-slate-500">{st.desc}</div>
          </div>
        ))}
      </section>

      {/* Keunggulan Utama Grid */}
      <section className="bg-slate-50 p-8 sm:p-12 rounded-3xl border border-slate-200/80 space-y-8">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-black tracking-widest text-emerald-700 uppercase bg-emerald-100 px-3 py-1 rounded-full">
            Keunggulan YBMU
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-display">
            Mengapa Memilih SLB G YBMU Baleendah?
          </h2>
          <p className="text-sm text-slate-600">
            Pendekatan holistik yang mengintegrasikan akademik adaptif, bina diri mandiri, terapi fisik, dan pembekalan vokasional siap kerja.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <Brain className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Program PPI Individual</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Setiap peserta didik memiliki Program Pembelajaran Individual yang dirancang khusus berdasarkan hasil asesmen diagnostik tim terapis.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Klinik Terapi Terpadu</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Fasilitas Terapi Sensori Integrasi, Fisioterapi, Terapi Wicara, dan Snoezelen Calming Room langsung di area sekolah.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
              <BookOpenCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Vokasi & Kemandirian</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Pembekalan keterampilan Tata Boga, Kriya, Ecoprint, Sablon, dan Hidroponik agar lulusan mampu berwirausaha mandiri.
            </p>
          </div>
        </div>
      </section>

      {/* Pengumuman & Berita Terbaru */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight font-display">
              Berita & Informasi Terbaru
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Kabar kegiatan, pengumuman PPDB, dan perkembangan di SLB G YBMU Baleendah.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ANNOUNCEMENTS.map((item) => (
            <div key={item.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-emerald-300 transition-colors flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                    {item.category}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {item.date}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 leading-snug hover:text-emerald-700 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <button
                onClick={() => onNavigateTab("ppdb")}
                className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 transition-colors pt-2 border-t border-slate-100"
              >
                <span>Baca Selengkapnya</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Testimoni Orang Tua */}
      <section className="bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-900 text-white p-8 sm:p-12 rounded-3xl space-y-8 shadow-xl">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-black tracking-widest text-emerald-300 uppercase bg-emerald-800/60 px-3 py-1 rounded-full">
            Testimoni & Pengalaman
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight font-display">
            Apa Kata Orang Tua Murid?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Kepercayaan dan kebahagiaan keluarga adalah bukti nyata pengabdian kami.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 space-y-4">
              <p className="text-xs sm:text-sm text-slate-200 italic leading-relaxed">
                "{t.comment}"
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover border border-emerald-400" />
                <div>
                  <div className="text-xs sm:text-sm font-bold text-white">{t.name}</div>
                  <div className="text-[11px] text-emerald-300">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Card */}
      <section className="bg-emerald-50 border border-emerald-200 p-8 sm:p-10 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
        <div className="space-y-2 text-center md:text-left">
          <h3 className="text-2xl font-black text-slate-900 font-display">
            Siap Memberikan Pendidikan Terbaik Bagi Buah Hati?
          </h3>
          <p className="text-sm text-slate-600">
            Dapatkan sesi asesmen diagnostik awal gratis dan konsultasi langsung dengan tim psikolog & terapis YBMU.
          </p>
        </div>
        <button
          onClick={() => onNavigateTab("ppdb")}
          className="shrink-0 px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-2xl shadow-md transition-all hover:scale-105 cursor-pointer flex items-center gap-2"
        >
          <PhoneCall className="w-4 h-4" />
          <span>Daftar / Konsultasi PPDB</span>
        </button>
      </section>

    </div>
  );
}
