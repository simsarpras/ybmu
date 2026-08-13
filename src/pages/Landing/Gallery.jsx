import React from "react";
import { GALLERY_ITEMS } from "../../data/schoolData";
import { Image as ImageIcon } from "lucide-react";

export default function Gallery() {
  return (
    <section id="galeri" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-black tracking-widest text-emerald-700 uppercase bg-emerald-100 px-3 py-1 rounded-full">
            Dokumentasi Sekolah
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
            Galeri Kegiatan & Prestasi Siswa
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Momen kebersamaan, keceriaan, latihan kemandirian, dan karya unik putra-putri SLB G YBMU Baleendah.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className="group relative rounded-3xl overflow-hidden shadow-sm border border-slate-200 h-64 bg-slate-100"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent p-5 flex flex-col justify-end text-white space-y-1">
                <span className="text-[10px] font-extrabold uppercase tracking-wider bg-emerald-500/90 text-slate-950 px-2 py-0.5 rounded-md w-fit">
                  {item.category}
                </span>
                <h3 className="text-sm font-bold leading-snug font-display">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
