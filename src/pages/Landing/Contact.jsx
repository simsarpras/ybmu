import React, { useState } from "react";
import { SCHOOL_INFO } from "../../data/schoolData";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    nama: "",
    telepon: "",
    kategoriSiswa: "autis",
    pesan: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nama || !formData.telepon) return;
    setSubmitted(true);
  };

  return (
    <section id="kontak" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-black tracking-widest text-emerald-700 uppercase bg-emerald-100 px-3 py-1 rounded-full">
            Informasi & Konsultasi
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
            Hubungi Kami / Konsultasi PPDB
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Tim kami siap membantu menjawab pertanyaan seputar pendaftaran siswa baru, jadwal terapi, dan program pembelajaran.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Info Card */}
          <div className="lg:col-span-5 bg-slate-900 text-white p-8 rounded-3xl shadow-xl space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold font-display text-white">
                Sekretariat Sekolah
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-white">Alamat Lengkap:</span>
                    <span>{SCHOOL_INFO.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-white">Telepon & WhatsApp:</span>
                    <span>{SCHOOL_INFO.phone} / {SCHOOL_INFO.whatsapp}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-white">Email Resmi:</span>
                    <span>{SCHOOL_INFO.email}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-white">Jam Layanan Kantor:</span>
                    <span>{SCHOOL_INFO.jamOperasional}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800 text-xs text-slate-400">
              <p>📍 Lokasi strategis dekat pusat Kecamatan Baleendah Kabupaten Bandung, terjangkau oleh angkutan umum.</p>
            </div>
          </div>

          {/* Form Card */}
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Pesan Terkirim!</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Terima kasih Bpk/Ibu <strong>{formData.nama}</strong>. Tim panitia PPDB SLB G YBMU Baleendah akan segera menghubungi nomor <strong>{formData.telepon}</strong>.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 bg-slate-900 text-white font-bold text-xs rounded-xl"
                >
                  Kirim Pesan Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900 font-display">
                  Formulir Konsultasi Orang Tua
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nama Orang Tua / Wali *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Bpk. Hendra Kurnia"
                      value={formData.nama}
                      onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      No. WhatsApp / Telepon *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Contoh: 081234567890"
                      value={formData.telepon}
                      onChange={(e) => setFormData({ ...formData, telepon: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Hambatan / Kebutuhan Khusus Putra-Putri
                  </label>
                  <select
                    value={formData.kategoriSiswa}
                    onChange={(e) => setFormData({ ...formData, kategoriSiswa: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="autis">Autisme / Spektrum Terkait</option>
                    <option value="tunanetra">Tunanetra (Penglihatan)</option>
                    <option value="tunarungu">Tunarungu (Pendengaran)</option>
                    <option value="tunagrahita">Tunagrahita (Intelektual)</option>
                    <option value="tunadaksa">Tunadaksa (Fisik & Motorik)</option>
                    <option value="ganda">Tunaganda (Hambatan Majemuk)</option>
                    <option value="belum_tahu">Belum Didiagnosis / Konsultasi Dulu</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Catatan / Pertanyaan
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Sampaikan usia anak, kendala utama, atau pertanyaan mengenai proses pendaftaran..."
                    value={formData.pesan}
                    onChange={(e) => setFormData({ ...formData, pesan: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim Pesan Konsultasi</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
