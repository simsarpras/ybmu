import React from "react";
import { EDUCATION_PROGRAMS } from "../../../data/schoolData";
import { VOKASIONAL_PROGRAMS } from "../../../data/landingData";
import { 
  GraduationCap, 
  Sparkles, 
  CheckCircle2, 
  Briefcase, 
  Award, 
  BookOpen, 
  Palette, 
  Flame, 
  Target
} from "lucide-react";

export default function ProgramView({ onNavigateTab }) {
  return (
    <div className="space-y-16 py-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-black tracking-widest text-emerald-700 uppercase bg-emerald-100 px-3 py-1 rounded-full">
          Kurikulum & Keterampilan
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-display">
          Program Pendidikan & Vokasional
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Struktur jenjang persekolahan dari usia dini hingga persiapan kemandirian wirausaha vokasional SMALB.
        </p>
      </div>

      {/* Jenjang Persekolahan Grid */}
      <section className="space-y-6">
        <h2 className="text-2xl font-black text-slate-900 font-display text-center">
          Jenjang Pendidikan Formal (TKLB — SMALB)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EDUCATION_PROGRAMS.map((prog) => (
            <div key={prog.level} className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-xs hover:border-emerald-300 transition-all space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
                  {prog.badge}
                </span>
                <span className="text-xs font-bold text-slate-500">{prog.age}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">{prog.level}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {prog.desc}
              </p>
              <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Modifikasi Kurikulum Merdeka Adaptif</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Vokasional SMALB Grid */}
      <section className="bg-slate-900 text-white p-8 sm:p-12 rounded-3xl space-y-8 shadow-xl">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-black tracking-widest text-emerald-400 uppercase bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
            Keterampilan Mandiri
          </span>
          <h2 className="text-2xl sm:text-3xl font-black font-display text-white">
            6 Cabang Pelatihan Vokasional SMALB
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Fokus penuh pembelajaran pra-kerja bagi siswa usia remaja untuk mencetak lulusan mandiri yang memiliki karya produk bernilai jual.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {VOKASIONAL_PROGRAMS.map((vok) => (
            <div key={vok.title} className="bg-slate-800/80 rounded-2xl border border-slate-700/80 overflow-hidden flex flex-col justify-between group hover:border-emerald-500 transition-colors">
              <div className="relative h-44 overflow-hidden">
                <img src={vok.image} alt={vok.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                <h3 className="absolute bottom-3 left-3 right-3 text-base font-bold text-white drop-shadow-md">
                  {vok.title}
                </h3>
              </div>
              <div className="p-5 space-y-3">
                <p className="text-xs text-slate-300 leading-relaxed">
                  {vok.desc}
                </p>
                <div className="pt-2 border-t border-slate-700/80 text-[11px] text-emerald-300 font-medium">
                  <strong>Output:</strong> {vok.output}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Ekstrakurikuler Khusus */}
      <section className="bg-emerald-50 border border-emerald-200 p-8 sm:p-10 rounded-3xl space-y-6">
        <div className="max-w-2xl space-y-2">
          <h3 className="text-2xl font-black text-slate-900 font-display">
            Ekstrakurikuler & Pengembangan Bakat
          </h3>
          <p className="text-sm text-slate-600">
            Eksplorasi potensi non-akademik siswa melalui pembinaan rutin seni, budaya, olahraga adaptif, dan kedisiplinan.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-emerald-100 space-y-2">
            <div className="font-bold text-sm text-slate-900">Pramuka Luar Biasa</div>
            <p className="text-xs text-slate-600">Gugus depan inklusif melatih kedisiplinan, kemandirian, dan wawasan lingkungan.</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-emerald-100 space-y-2">
            <div className="font-bold text-sm text-slate-900">Seni Karawitan & Angklung</div>
            <p className="text-xs text-slate-600">Pelatihan irama musik tradisional Sunda untuk melatih fokus dan kerja sama tim.</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-emerald-100 space-y-2">
            <div className="font-bold text-sm text-slate-900">Olahraga Bocce & Atletik</div>
            <p className="text-xs text-slate-600">Cabang olahraga khusus ABK untuk persiapan ajang O2SN-ABK kabupaten/provinsi.</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-emerald-100 space-y-2">
            <div className="font-bold text-sm text-slate-900">Seni Tari & Pantomim</div>
            <p className="text-xs text-slate-600">Wadah ekspresi emosi dan motorik halus yang rutin tampil pada FLS2N-SN.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
