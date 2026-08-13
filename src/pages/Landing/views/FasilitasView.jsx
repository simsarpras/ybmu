import React from "react";
import { DETAILED_FACILITIES } from "../../../data/landingData";
import { 
  Building2, 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck, 
  Video, 
  Truck, 
  Accessibility 
} from "lucide-react";

export default function FasilitasView() {
  return (
    <div className="space-y-16 py-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-black tracking-widest text-emerald-700 uppercase bg-emerald-100 px-3 py-1 rounded-full">
          Sarana & Prasarana Moderen
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-display">
          Fasilitas Sekolah & Ruang Terapi
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Seluruh infrastruktur bangunan dan ruang kelas dirancang ramah disabilitas, aman, dan dilengkapi peralatan terapi medis standar pediatrik.
        </p>
      </div>

      {/* Facilities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {DETAILED_FACILITIES.map((fac) => (
          <div key={fac.id} className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden flex flex-col justify-between hover:border-emerald-300 transition-colors">
            <div>
              <div className="relative h-56 overflow-hidden">
                <img src={fac.image} alt={fac.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full">
                  Fasilitas #0{fac.id}
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <h2 className="text-xl font-bold text-slate-900 font-display">
                  {fac.name}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {fac.desc}
                </p>

                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <div className="text-xs font-bold text-slate-900">Spesifikasi & Peralatan Utama:</div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {fac.features.map((ft) => (
                      <div key={ft} className="flex items-center gap-1.5 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{ft}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Security & Access Features */}
      <section className="bg-slate-900 text-white p-8 sm:p-12 rounded-3xl space-y-8 shadow-xl">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-black tracking-widest text-emerald-400 uppercase bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
            Standar Keamanan
          </span>
          <h2 className="text-2xl sm:text-3xl font-black font-display text-white">
            Aksesibilitas & Keamanan Lingkungan
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Kenyamanan orang tua dan keselamatan peserta didik adalah prioritas utama kami.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <Video className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Pengawasan CCTV 24/7</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Kamera pengawas dipasang di seluruh lorong, ruang kelas, dan area terapi untuk menjamin keamanan aktivitas siswa.
            </p>
          </div>

          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold">
              <Accessibility className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Akses Ramp & Handrail</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Seluruh gedung dilengkapi bidang miring (ramp) tanpa anak tangga serta pegangan dinding (handrail) untuk tunanetra & pengguna kursi roda.
            </p>
          </div>

          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
              <Truck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Armada Antar-Jemput</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Layanan mobil jemputan khusus wilayah Baleendah dan sekitarnya lengkap dengan pendamping siswa.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
