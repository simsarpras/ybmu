import React from "react";
import { EDUCATION_PROGRAMS } from "../../data/schoolData";
import { GraduationCap, ArrowRight } from "lucide-react";

export default function Programs() {
  return (
    <section id="program" className="py-20 bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-black tracking-widest text-emerald-400 uppercase bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
            Jenjang Pendidikan
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight font-display">
            Program Sekolah & Kurikulum Terpadu
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Pendidikan berjenjang berkelanjutan dari tingkat anak usia dini hingga persiapan kemandirian kerja di tingkat menengah atas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {EDUCATION_PROGRAMS.map((prog, idx) => (
            <div
              key={prog.level}
              className="bg-slate-800/90 border border-slate-700/80 p-6 rounded-3xl space-y-4 hover:border-emerald-500/50 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-extrabold text-sm border border-emerald-500/30">
                    0{idx + 1}
                  </span>
                  <span className="text-[11px] font-bold px-2.5 py-1 bg-slate-900 text-emerald-400 rounded-full border border-slate-700">
                    {prog.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white font-display leading-snug">
                  {prog.level}
                </h3>

                <span className="inline-block text-xs font-semibold text-slate-400">
                  {prog.age}
                </span>

                <p className="text-xs text-slate-300 leading-relaxed pt-1">
                  {prog.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-700/60 flex items-center justify-between text-xs font-bold text-emerald-400">
                <span>Kurikulum Merdeka ABK</span>
                <GraduationCap className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
