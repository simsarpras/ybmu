import React from "react";
import { FACILITIES } from "../../data/schoolData";
import { Sparkles } from "lucide-react";

export default function Facilities() {
  return (
    <section id="fasilitas" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-black tracking-widest text-emerald-700 uppercase bg-emerald-100 px-3 py-1 rounded-full">
            Sarana & Prasarana
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
            Fasilitas Pembelajaran & Ruang Terapi
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Sarana dirancang khusus memenuhi standar keamanan dan aksesibilitas anak berkebutuhan khusus untuk mengoptimalkan potensi belajar dan tumbuh kembang.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FACILITIES.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden hover:shadow-md transition-shadow group"
            >
              <div className="relative h-48 overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-xs text-white p-2 rounded-xl">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                </div>
              </div>

              <div className="p-6 space-y-2">
                <h3 className="text-lg font-bold text-slate-900 font-display">
                  {item.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
