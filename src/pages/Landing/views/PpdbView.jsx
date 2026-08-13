import React, { useState } from "react";
import { SCHOOL_INFO } from "../../../data/schoolData";
import { PPDB_FAQ } from "../../../data/landingData";
import { 
  PhoneCall, 
  CheckCircle2, 
  ChevronDown, 
  Send, 
  Sparkles, 
  Calendar, 
  HelpCircle,
  FileCheck2,
  Clock,
  UserCheck
} from "lucide-react";

export default function PpdbView() {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [formData, setFormData] = useState({
    namaOrangTua: "",
    namaAnak: "",
    usiaAnak: "",
    kebutuhanKhusus: "autis",
    whatsapp: "",
    pesan: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 8000);
  };

  const handleOpenWa = () => {
    const text = `Halo Panitia PPDB SLB G YBMU Baleendah,%0ANama Orang Tua: ${formData.namaOrangTua}%0ANama Calon Siswa: ${formData.namaAnak} (${formData.usiaAnak} Tahun)%0AKebutuhan Khusus: ${formData.kebutuhanKhusus}%0ANo. WhatsApp: ${formData.whatsapp}%0APesan: ${formData.pesan}`;
    window.open(`https://wa.me/${SCHOOL_INFO.whatsapp.replace(/[^0-9]/g, "")}?text=${text}`, "_blank");
  };

  return (
    <div className="space-y-16 py-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-black tracking-widest text-emerald-700 uppercase bg-emerald-100 px-3 py-1 rounded-full">
          Penerimaan Murid Baru
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-display">
          PPDB & Konsultasi Online 2026/2027
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Pendaftaran siswa baru TKLB, SDLB, SMPLB, dan SMALB dibuka sepanjang tahun. Bebas biaya asesmen diagnostik awal.
        </p>
      </div>

      {/* Alur Pendaftaran 5 Langkah */}
      <section className="bg-slate-900 text-white p-8 sm:p-12 rounded-3xl space-y-8 shadow-xl">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-black tracking-widest text-emerald-400 uppercase bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
            Prosedur Mudah
          </span>
          <h2 className="text-2xl sm:text-3xl font-black font-display text-white">
            5 Tahap Pendaftaran Siswa Baru
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
          <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 text-center space-y-2">
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-slate-950 font-black text-xs mx-auto flex items-center justify-center">1</div>
            <div className="font-bold text-sm text-white">Form / WA</div>
            <p className="text-[11px] text-slate-400">Isi formulir online atau hubungi panitia PPDB.</p>
          </div>

          <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 text-center space-y-2">
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-slate-950 font-black text-xs mx-auto flex items-center justify-center">2</div>
            <div className="font-bold text-sm text-white">Konsultasi</div>
            <p className="text-[11px] text-slate-400">Wawancara awal perkembangan anak dengan tim sekolah.</p>
          </div>

          <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 text-center space-y-2">
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-slate-950 font-black text-xs mx-auto flex items-center justify-center">3</div>
            <div className="font-bold text-sm text-white">Asesmen Awal</div>
            <p className="text-[11px] text-slate-400">Pemeriksaan diagnostik fisik, wicara & psikologi gratis.</p>
          </div>

          <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 text-center space-y-2">
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-slate-950 font-black text-xs mx-auto flex items-center justify-center">4</div>
            <div className="font-bold text-sm text-white">Rencana PPI</div>
            <p className="text-[11px] text-slate-400">Penyusunan kurikulum individual disepakati orang tua.</p>
          </div>

          <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 text-center space-y-2">
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-slate-950 font-black text-xs mx-auto flex items-center justify-center">5</div>
            <div className="font-bold text-sm text-white">Penempatan</div>
            <p className="text-[11px] text-slate-400">Pemberian ruang kelas & jadwal terapi rutin.</p>
          </div>
        </div>
      </section>

      {/* Main Grid: Form Online + Syarat Dokumen */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Interactive Registration Form */}
        <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-slate-900 font-display">
              Formulir Pendaftaran & Konsultasi Online
            </h2>
            <p className="text-xs text-slate-500">
              Isi data di bawah ini untuk menjadwalkan sesi konsultasi dan asesmen gratis bersama tim terapis.
            </p>
          </div>

          {submitted && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-bold animate-in fade-in space-y-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Formulir Konsultasi Berhasil Terkirim!</span>
              </div>
              <p className="text-emerald-700 font-normal">
                Panitia PPDB akan segera menghubungi nomor WhatsApp Anda. Anda juga bisa langsung melanjutkan chat ke WhatsApp resmi sekolah.
              </p>
              <button
                type="button"
                onClick={handleOpenWa}
                className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold text-xs hover:bg-emerald-700"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Buka WhatsApp Sekarang</span>
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Nama Orang Tua / Wali *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Bp. Hendra Wijaya"
                  value={formData.namaOrangTua}
                  onChange={(e) => setFormData({ ...formData, namaOrangTua: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">No. WhatsApp Aktif *</label>
                <input
                  type="tel"
                  required
                  placeholder="Contoh: 081234567890"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Nama Calon Siswa *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Ananda Rizky"
                  value={formData.namaAnak}
                  onChange={(e) => setFormData({ ...formData, namaAnak: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Usia Calon Siswa (Tahun) *</label>
                <input
                  type="number"
                  required
                  placeholder="Contoh: 8"
                  value={formData.usiaAnak}
                  onChange={(e) => setFormData({ ...formData, usiaAnak: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Kategori Kebutuhan Khusus Utama *</label>
              <select
                value={formData.kebutuhanKhusus}
                onChange={(e) => setFormData({ ...formData, kebutuhanKhusus: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white"
              >
                <option value="autis">Autisme & Spektrum Terkait</option>
                <option value="tunanetra">Tunanetra (Hambatan Penglihatan)</option>
                <option value="tunarungu">Tunarungu (Hambatan Pendengaran)</option>
                <option value="tunagrahita">Tunagrahita (Hambatan Intelektual)</option>
                <option value="tunadaksa">Tunadaksa (Hambatan Motorik/Fisik)</option>
                <option value="ganda">Tunaganda (Hambatan Majemuk)</option>
                <option value="belum_pasti">Belum Dipastikan (Membutuhkan Asesmen)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Pesan / Pertanyaan Tambahan</label>
              <textarea
                rows={3}
                placeholder="Tuliskan riwayat singkat atau pertanyaan yang ingin disampaikan..."
                value={formData.pesan}
                onChange={(e) => setFormData({ ...formData, pesan: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Kirim Formulir Online</span>
              </button>

              <button
                type="button"
                onClick={handleOpenWa}
                className="py-3 px-5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                <span>Kirim Via WA</span>
              </button>
            </div>
          </form>
        </div>

        {/* Syarat Pendaftaran Administrasi */}
        <div className="lg:col-span-5 bg-slate-50 p-8 rounded-3xl border border-slate-200/80 space-y-6">
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-slate-900 font-display flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-emerald-600" />
              <span>Syarat Dokumen Administrasi</span>
            </h3>
            <p className="text-xs text-slate-500">Dapat diserahkan saat hadir asesmen ke sekolah.</p>
          </div>

          <ul className="space-y-3 text-xs text-slate-700">
            <li className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-slate-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Fotokopi Akta Kelahiran Calon Siswa (2 Lembar)</span>
            </li>
            <li className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-slate-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Fotokopi Kartu Keluarga & KTP Orang Tua / Wali</span>
            </li>
            <li className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-slate-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Pas Foto Anak Ukuran 3x4 (4 Lembar)</span>
            </li>
            <li className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-slate-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Hasil pemeriksaan/psikolog terdahulu (jika ada)</span>
            </li>
          </ul>

          <div className="bg-emerald-100/60 p-4 rounded-2xl border border-emerald-200 space-y-2">
            <div className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-emerald-700" />
              <span>Jam Layanan Sekretariat PPDB</span>
            </div>
            <p className="text-[11px] text-emerald-800 leading-relaxed">
              Senin — Jumat: 07.30 - 14.30 WIB<br />
              Jl. Adipati Agung No. 42, Baleendah, Kab. Bandung
            </p>
          </div>
        </div>

      </div>

      {/* Accordion FAQ PPDB */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-black tracking-widest text-emerald-700 uppercase bg-emerald-100 px-3 py-1 rounded-full">
            Tanya Jawab PPDB
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
            Pertanyaan Sering Diajukan Orang Tua
          </h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-3">
          {PPDB_FAQ.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={idx} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full p-5 text-left font-bold text-sm text-slate-900 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
