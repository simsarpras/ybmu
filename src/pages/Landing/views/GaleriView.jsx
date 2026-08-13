import React, { useState } from "react";
import { GALLERY_ITEMS } from "../../../data/schoolData";
import { Award, Image as ImageIcon, Sparkles, Trophy, CheckCircle2 } from "lucide-react";

export default function GaleriView() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const categories = ["Semua", "Terapi", "Kegiatan", "Vokasi", "Olahraga"];

  const filteredItems = activeCategory === "Semua" 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const achievements = [
    { title: "Juara 1 Lomba Melukis SDLB", event: "FLS2N-SN ABK Tingkat Kab. Bandung 2025" },
    { title: "Juara 2 Olahraga Adaptif Bocce", event: "O2SN-ABK Tingkat Provinsi Jawa Barat" },
    { title: "Juara Harapan Pantomim SMALB", event: "Pentas Seni Inklusi Jawa Barat" },
    { title: "Penghargaan Sekolah Ramah Anak", event: "Dinas Pendidikan Kab. Bandung" }
  ];

  return (
    <div className="space-y-16 py-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-black tracking-widest text-emerald-700 uppercase bg-emerald-100 px-3 py-1 rounded-full">
          Dokumentasi & Prestasi
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-display">
          Galeri Kegiatan & Karya Siswa
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Merekam momen berharga keceriaan, proses terapi, dan pencapaian luar biasa siswa-siswi SLB G YBMU Baleendah.
        </p>
      </div>

      {/* Papan Prestasi Section */}
      <section className="bg-gradient-to-br from-amber-500 via-orange-600 to-amber-700 text-white p-8 sm:p-10 rounded-3xl space-y-6 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/20 text-white flex items-center justify-center font-bold">
            <Trophy className="w-6 h-6 text-amber-200" />
          </div>
          <div>
            <h2 className="text-2xl font-black font-display">Papan Prestasi Siswa & Sekolah</h2>
            <p className="text-xs text-amber-100">Bakat dan Potensi Anak Berkebutuhan Khusus yang Membanggakan</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((ach) => (
            <div key={ach.title} className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 space-y-1.5">
              <div className="text-xs font-bold text-amber-200 flex items-center gap-1">
                <Award className="w-3.5 h-3.5" />
                <span>Pencapaian Juara</span>
              </div>
              <h3 className="text-sm font-bold text-white">{ach.title}</h3>
              <p className="text-[11px] text-amber-100/90">{ach.event}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Category Filter */}
      <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeCategory === cat
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
        {filteredItems.map((item, idx) => (
          <div key={idx} className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden group hover:shadow-md transition-shadow">
            <div className="relative h-64 overflow-hidden">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute top-4 left-4 bg-emerald-600 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md">
                {item.category}
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Dokumentasi pembelajaran terpadu & aktivitas inklusif YBMU.
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
