import React from "react";
import { SCHOOL_INFO } from "../../data/schoolData";
import { 
  Heart, 
  Target, 
  CheckCircle2, 
  School, 
  Sparkles, 
  Shield 
} from "lucide-react";

export default function About() {
  const values = [
    {
      title: "Kasih Sayang & Penerimaan",
      desc: "Setiap anak unik dan berharga. Kami menyambut siswa dengan hangat tanpa diskriminasi.",
      icon: Heart,
      color: "text-pink-600 bg-pink-50"
    },
    {
      title: "Kemandirian Fungsional",
      desc: "Fokus utama pelatihan Bina Diri agar siswa mampu mengurus kebutuhan sehari-hari secara mandiri.",
      icon: Target,
      color: "text-emerald-600 bg-emerald-50"
    },
    {
      title: "Terapi Lintas Disiplin",
      desc: "Sinergi antara guru ABK, fisioterapis, terapis wicara, dan psikolog anak.",
      icon: Sparkles,
      color: "text-purple-600 bg-purple-50"
    },
    {
      title: "Kemitraan Orang Tua",
      desc: "Komunikasi transparan dan berkala perkembangan anak antara sekolah dan orang tua murid.",
      icon: Shield,
      color: "text-blue-600 bg-blue-50"
    }
  ];

  return (
    <section id="tentang" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-black tracking-widest text-emerald-700 uppercase bg-emerald-100 px-3 py-1 rounded-full">
            Profil Sekolah
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
            Mengenal {SCHOOL_INFO.name}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Berdiri sejak tahun {SCHOOL_INFO.tahunBerdiri} di bawah naungan Yayasan Bina Mandiri Utama Baleendah Kabupaten Bandung, khusus didedikasikan melayani pendidikan Anak Berkebutuhan Khusus (ABK).
          </p>
        </div>

        {/* Visi Misi Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card Visi */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold">
              <School className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 font-display">Visi Sekolah</h3>
            <p className="text-sm text-slate-700 leading-relaxed italic bg-emerald-50/80 p-4 rounded-2xl border border-emerald-100">
              "Terwujudnya Lembaga Pendidikan Khusus yang Unggul dalam Membentuk Peserta Didik Berkebutuhan Khusus yang Berkarakter, Mandiri, Berprestasi, dan Siap Beradaptasi di Masyarakat."
            </p>
          </div>

          {/* Card Misi */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center font-bold">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 font-display">Misi Utama</h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Menyelenggarakan pembelajaran individual (PPI) berbasis potensi unik peserta didik.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Memberikan layanan terapi fisik, sensori, wicara, dan okupasi terpadu.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Membekali keterampilan vokasional dan kewirausahaan mandiri bagi jenjang SMALB.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Membangun sinergi harmonis antara sekolah, keluarga, dan lingkungan masyarakat.</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Nilai Utama Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <div key={v.title} className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${v.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-slate-900">{v.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{v.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
