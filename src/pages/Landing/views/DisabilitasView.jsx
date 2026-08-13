import React, { useState } from "react";
import { DETAILED_DISABILITIES } from "../../../data/landingData";
import { 
  Brain, 
  CheckCircle2, 
  Sparkles, 
  EyeOff, 
  VolumeX, 
  Accessibility, 
  HeartPulse, 
  Wrench, 
  BookOpen, 
  ChevronRight,
  ShieldAlert
} from "lucide-react";

export default function DisabilitasView({ onNavigateTab }) {
  const [selectedDisability, setSelectedDisability] = useState(DETAILED_DISABILITIES[0].id);

  const currentItem = DETAILED_DISABILITIES.find((d) => d.id === selectedDisability) || DETAILED_DISABILITIES[0];

  return (
    <div className="space-y-16 py-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-black tracking-widest text-emerald-700 uppercase bg-emerald-100 px-3 py-1 rounded-full">
          Spesialisasi & Intervensi
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-display">
          Layanan Ragam Disabilitas
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Setiap jenis hambatan membutuhkan penanganan terpadu, alat bantu adaptif, dan metode pengajaran yang disesuaikan secara khusus.
        </p>
      </div>

      {/* Disability Selector Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-slate-200">
        {DETAILED_DISABILITIES.map((dis) => {
          const isActive = dis.id === selectedDisability;
          return (
            <button
              key={dis.id}
              onClick={() => setSelectedDisability(dis.id)}
              className={`shrink-0 px-4 py-3 rounded-2xl font-bold text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer ${
                isActive
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <span>{dis.title.split(" ")[0]}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full ${isActive ? "bg-emerald-700 text-white" : "bg-slate-200 text-slate-600"}`}>
                {dis.badge.split(" ")[0]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Disability Detailed View */}
      <section className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        
        {/* Left Column Summary */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-teal-950 text-white p-8 sm:p-10 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="inline-block text-[11px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-3 py-1 rounded-full">
              {currentItem.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black font-display text-white">
              {currentItem.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {currentItem.desc}
            </p>
          </div>

          <div className="space-y-3 pt-6 border-t border-white/10">
            <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
              <Wrench className="w-4 h-4" />
              <span>Alat Bantu & Media Pembelajaran Khusus:</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {currentItem.equipment.map((eq) => (
                <span key={eq} className="text-[11px] font-semibold bg-white/10 text-slate-200 px-2.5 py-1 rounded-lg border border-white/10">
                  {eq}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column Content */}
        <div className="lg:col-span-7 p-8 sm:p-10 space-y-8">
          
          {/* Characteristics */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-600" />
              <span>Karakteristik & Indikator Perkembangan</span>
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
              {currentItem.characteristics.map((c, i) => (
                <li key={i} className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Methods */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Metode Penanganan & Terapi Khusus</span>
            </h3>
            <div className="grid grid-cols-1 gap-2.5">
              {currentItem.methods.map((m, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-100/80 text-xs sm:text-sm text-slate-800 font-medium flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{m}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </section>

      {/* Program Pembelajaran Individual (PPI) Section */}
      <section className="bg-slate-50 p-8 sm:p-12 rounded-3xl border border-slate-200 space-y-8">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-black tracking-widest text-emerald-700 uppercase bg-emerald-100 px-3 py-1 rounded-full">
            Standar Pendidikan Khusus
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
            Sistem Program Pembelajaran Individual (PPI)
          </h2>
          <p className="text-sm text-slate-600">
            Setiap anak di SLB G YBMU mendapatkan perencanaan kurikulum khusus 1-on-1 yang diperbarui setiap semester.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white font-bold text-xs flex items-center justify-center">01</div>
            <h3 className="text-base font-bold text-slate-900">Asesmen Awal</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Pemeriksaan komprehensif kemampuan fisik, kognitif, emosi, dan artikulasi oleh tim psikolog & terapis.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="w-8 h-8 rounded-lg bg-teal-600 text-white font-bold text-xs flex items-center justify-center">02</div>
            <h3 className="text-base font-bold text-slate-900">Penyusunan Rencana</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Perumusan indikator target belajar bulanan dan jenis terapi khusus yang disepakati bersama orang tua.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">03</div>
            <h3 className="text-base font-bold text-slate-900">Pelaksanaan Terpadu</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Proses belajar mengajar kelas khusus dikombinasikan dengan sesi terapi individu secara teratur.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2">
            <div className="w-8 h-8 rounded-lg bg-purple-600 text-white font-bold text-xs flex items-center justify-center">04</div>
            <h3 className="text-base font-bold text-slate-900">Evaluasi & Raport PPI</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Laporan berkala perkembangan fisik, wicara, dan perilaku siswa yang disampaikan transparan kepada orang tua.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
