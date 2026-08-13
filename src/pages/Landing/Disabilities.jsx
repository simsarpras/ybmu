import React from "react";
import { DISABILITIES } from "../../data/schoolData";
import { 
  EyeOff, 
  VolumeX, 
  Brain, 
  Accessibility, 
  HeartPulse, 
  Sparkles,
  CheckCircle
} from "lucide-react";

export default function Disabilities() {
  const getIcon = (id) => {
    switch (id) {
      case "tunanetra": return EyeOff;
      case "tunarungu": return VolumeX;
      case "tunagrahita": return Brain;
      case "tunadaksa": return Accessibility;
      case "autis": return HeartPulse;
      default: return Sparkles;
    }
  };

  return (
    <section id="disabilitas" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-black tracking-widest text-emerald-700 uppercase bg-emerald-100 px-3 py-1 rounded-full">
            Layanan Khusus Adaptif
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
            Ragam Kebutuhan Khusus Yang Dilayani
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Setiap kategori disabilitas mendapatkan metode pendampingan, kurikulum modifikasi, dan fasilitator khusus sesuai karakteristik hambatan perkembangan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DISABILITIES.map((item) => {
            const Icon = getIcon(item.id);
            return (
              <div
                key={item.id}
                className="group p-6 bg-slate-50 hover:bg-emerald-50/50 rounded-3xl border border-slate-200 hover:border-emerald-300 transition-all duration-200 shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-emerald-600 shadow-xs group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-900 font-display">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-200/60 mt-6 flex items-center gap-2 text-xs font-semibold text-emerald-700">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>Pendampingan Individual PPI</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
