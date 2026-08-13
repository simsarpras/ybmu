import React from "react";
import { SCHOOL_INFO } from "../../../data/schoolData";
import { 
  MapPin, 
  PhoneCall, 
  Mail, 
  Clock, 
  Navigation, 
  MessageSquare, 
  Send,
  Bus
} from "lucide-react";

export default function KontakView() {
  return (
    <div className="space-y-16 py-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-black tracking-widest text-emerald-700 uppercase bg-emerald-100 px-3 py-1 rounded-full">
          Lokasi & Komunikasi
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-display">
          Kontak & Petunjuk Arah
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Kunjungi kampus SLB G YBMU Baleendah atau hubungi sekretariat kami untuk informasi lebih lanjut.
        </p>
      </div>

      {/* Main Grid: Info Kontak + Form Pesan */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Contact Info Cards */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-bold text-slate-500 uppercase">Alamat Lengkap</div>
                <div className="text-sm font-bold text-slate-900 leading-snug">{SCHOOL_INFO.address}</div>
                <p className="text-xs text-slate-500">Kecamatan Baleendah, Kabupaten Bandung, Jawa Barat</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-bold text-slate-500 uppercase">Telepon & WhatsApp</div>
                <div className="text-sm font-bold text-slate-900">
                  <a href={`https://wa.me/${SCHOOL_INFO.whatsapp.replace(/[^0-9]/g, "")}`} target="_blank" rel="noreferrer" className="hover:text-emerald-700">
                    WhatsApp: {SCHOOL_INFO.whatsapp}
                  </a>
                </div>
                <div className="text-xs text-slate-600">Kantor: {SCHOOL_INFO.phone}</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-bold text-slate-500 uppercase">Email Resmi</div>
                <div className="text-sm font-bold text-slate-900">{SCHOOL_INFO.email}</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-bold text-slate-500 uppercase">Jam Operasional</div>
                <div className="text-sm font-bold text-slate-900">{SCHOOL_INFO.jamOperasional}</div>
                <p className="text-xs text-slate-500">Sabtu — Minggu & Hari Libur Nasional Tutup</p>
              </div>
            </div>
          </div>
        </div>

        {/* Transport Guide & Message Form */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Map & Directions Card */}
          <div className="bg-slate-900 text-white p-8 rounded-3xl space-y-4 shadow-xl">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
              <Navigation className="w-4 h-4" />
              <span>Petunjuk Akses Transportasi</span>
            </div>
            <h2 className="text-xl font-bold font-display text-white">
              Akses Menuju Kampus SLB G YBMU Baleendah
            </h2>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-start gap-2 bg-slate-800 p-3 rounded-xl">
                <Bus className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Dari Kota Bandung / Stasiun:</strong> Naik Angkutan Kota (Angkot) jurusan Bandung — Kebon Kelapa — Baleendah, turun di pertigaan Alun-alun Baleendah, lanjut 300 meter menuju Jl. Adipati Agung.</span>
              </div>
              <div className="flex items-start gap-2 bg-slate-800 p-3 rounded-xl">
                <Bus className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Dari Ciparay / Majalaya:</strong> Naik Angkot jurusan Majalaya — Tegalluar — Baleendah, berhenti tepat di depan gerbang Yayasan Bina Mandiri Utama.</span>
              </div>
            </div>
          </div>

          {/* Quick Message Form */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-lg font-bold text-slate-900 font-display">
              Kirim Pesan Ke Sekretariat
            </h3>
            <form onSubmit={(e) => { e.preventDefault(); alert("Pesan Anda telah dikirim ke sekretariat!"); }} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Nama Lengkap Anda"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
                <input
                  type="email"
                  required
                  placeholder="Alamat Email / No. HP"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
              <textarea
                rows={3}
                required
                placeholder="Tuliskan pertanyaan atau permohonan kunjungan..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
              <button
                type="submit"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Kirim Pesan</span>
              </button>
            </form>
          </div>

        </div>

      </div>

    </div>
  );
}
