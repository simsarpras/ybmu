import React from "react";
import { SCHOOL_INFO } from "../../../data/schoolData";
import { STAFF_TEAM } from "../../../data/landingData";
import { 
  School, 
  Target, 
  CheckCircle2, 
  ShieldCheck, 
  Award, 
  Users, 
  Building2, 
  History,
  FileText,
  BadgeCheck,
  Heart
} from "lucide-react";

export default function ProfilView() {
  return (
    <div className="space-y-16 py-6 animate-in fade-in duration-300">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-black tracking-widest text-emerald-700 uppercase bg-emerald-100 px-3 py-1 rounded-full">
          Tentang & Kelembagaan
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-display">
          Profil {SCHOOL_INFO.name}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Dedikasi tanpa batas dalam melayani pendidikan dan tumbuh kembang Anak Berkebutuhan Khusus di Kabupaten Bandung sejak tahun {SCHOOL_INFO.tahunBerdiri}.
        </p>
      </div>

      {/* Sejarah & Latar Belakang */}
      <section className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
            <History className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 font-display">Sejarah Singkat Pendirian</h2>
            <p className="text-xs text-slate-500">Dua Dekade Lebih Mengabdi untuk Anak Berkebutuhan Khusus</p>
          </div>
        </div>

        <div className="prose prose-slate max-w-none text-sm text-slate-700 leading-relaxed space-y-4">
          <p>
            <strong>Sekolah Luar Biasa (SLB) G Yayasan Bina Mandiri Utama (YBMU) Baleendah</strong> didirikan pada tahun <strong>{SCHOOL_INFO.tahunBerdiri}</strong> di Kabupaten Bandung oleh para tokoh pendidikan khusus dan terapis medis yang prihatin atas terbatasnya akses pendidikan inklusif berkualitas bagi Anak Berkebutuhan Khusus (ABK).
          </p>
          <p>
            Nama "G" melambangkan komitmen khusus lembaga ini dalam melayani peserta didik dengan hambatan majemuk (Tunaganda) serta beragam spektrum kebutuhan khusus lainnya seperti Tunanetra, Tunarungu, Tunagrahita, Tunadaksa, dan Autisme.
          </p>
          <p>
            Berawal dari beberapa ruang terapi sederhana, kini SLB G YBMU telah berkembang pesat menjadi pusat pendidikan dan terapi terpadu terkemuka dengan meraih predikat <strong>Akreditasi A (Sangat Baik)</strong> dari Badan Akreditasi Nasional.
          </p>
        </div>

        {/* Legalitas Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-100">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center space-y-1">
            <div className="text-xs text-slate-500 font-bold">NPSN Resmi</div>
            <div className="text-lg font-black text-slate-900">{SCHOOL_INFO.npsn}</div>
          </div>
          <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200 text-center space-y-1">
            <div className="text-xs text-emerald-700 font-bold">Status Akreditasi</div>
            <div className="text-lg font-black text-emerald-900">{SCHOOL_INFO.akreditasi}</div>
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center space-y-1">
            <div className="text-xs text-slate-500 font-bold">Izin Operasional</div>
            <div className="text-sm font-bold text-slate-800">Disdik Prov. Jabar</div>
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center space-y-1">
            <div className="text-xs text-slate-500 font-bold">Naungan</div>
            <div className="text-sm font-bold text-slate-800">YBMU Baleendah</div>
          </div>
        </div>
      </section>

      {/* Visi, Misi & Nilai Utama */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold">
            <School className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 font-display">Visi Sekolah</h3>
          <p className="text-sm text-slate-800 leading-relaxed italic bg-emerald-50/80 p-5 rounded-2xl border border-emerald-100 font-medium">
            "Terwujudnya Lembaga Pendidikan Khusus yang Unggul dalam Membentuk Peserta Didik Berkebutuhan Khusus yang Berkarakter, Mandiri, Berprestasi, dan Siap Beradaptasi di Masyarakat."
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center font-bold">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 font-display">Misi Strategis</h3>
          <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Menyelenggarakan pembelajaran individual (PPI) berbasis potensi unik peserta didik.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Memberikan layanan terapi fisik, sensori, wicara, dan okupasi terpadu secara rutin.</span>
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
      </section>

      {/* Tim Tenaga Pendidik & Terapis */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-black tracking-widest text-emerald-700 uppercase bg-emerald-100 px-3 py-1 rounded-full">
            Sumber Daya Manusia
          </span>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight font-display">
            Tim Tenaga Pendidik & Terapis
          </h2>
          <p className="text-sm text-slate-600">
            Didukung oleh pendidik berlatar belakang Pendidikan Luar Biasa (PLB), terapis medis, dan psikolog profesional bersertifikat.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {STAFF_TEAM.map((st) => (
            <div key={st.name} className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex items-center gap-4 hover:border-emerald-300 transition-colors">
              <img src={st.image} alt={st.name} className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-slate-200" />
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-slate-900 leading-snug">{st.name}</h3>
                <div className="text-xs font-bold text-emerald-700">{st.role}</div>
                <div className="text-[11px] text-slate-500">{st.spec}</div>
                <div className="inline-block text-[10px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md mt-1">
                  {st.exp}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Legalitas & Sertifikasi */}
      <section className="bg-slate-900 text-white p-8 sm:p-12 rounded-3xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-800 pb-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-black font-display">Komitmen Mutu & Akreditasi</h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
              SLB G YBMU Baleendah terdaftar resmi di Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi RI dengan izin operasional yang diperbarui secara berkala.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-4 py-2 rounded-2xl text-xs font-bold">
            <BadgeCheck className="w-5 h-5 text-emerald-400" />
            <span>Dokumen Terverifikasi Disdik Jabar</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="space-y-1">
            <div className="text-xs text-slate-400">SK Pendirian Sekolah</div>
            <div className="text-sm font-bold text-white">421.2/1089-Disdik/1998</div>
          </div>
          <div className="text-space-y-1">
            <div className="text-xs text-slate-400">Sertifikat Akreditasi</div>
            <div className="text-sm font-bold text-white">BAN-S/M No. 02.00/203/SK/2021</div>
          </div>
          <div className="text-space-y-1">
            <div className="text-xs text-slate-400">Nomor Pokok Sekolah Nasional</div>
            <div className="text-sm font-bold text-emerald-400">NPSN 20258129</div>
          </div>
        </div>
      </section>

    </div>
  );
}
