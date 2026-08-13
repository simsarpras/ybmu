import React from "react";
import { Link } from "react-router-dom";
import { SCHOOL_INFO } from "../data/schoolData";
import { 
  HeartHandshake, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Award, 
  Shield, 
  ArrowUpRight
} from "lucide-react";

export default function Footer({ onNavigateTab }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNav = (tabId) => {
    if (onNavigateTab) {
      onNavigateTab(tabId);
    } else {
      scrollToTop();
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Column 1: School Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div>
                <span className="block text-lg font-black text-white leading-tight font-display">
                  {SCHOOL_INFO.name}
                </span>
                <span className="block text-[11px] font-bold text-emerald-400 uppercase tracking-wider">
                  Yayasan Bina Mandiri Utama
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              {SCHOOL_INFO.tagline}. Melayani siswa tunanetra, tunarungu, tunagrahita, tunadaksa, dan autisme secara inklusif.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] font-semibold text-emerald-400">
                <Award className="w-3.5 h-3.5" />
                Akreditasi {SCHOOL_INFO.akreditasi}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] font-semibold text-slate-400">
                <Shield className="w-3.5 h-3.5" />
                NPSN {SCHOOL_INFO.npsn}
              </span>
            </div>
          </div>

          {/* Column 2: Kontak & Alamat */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Kontak & Alamat
            </h3>
            <ul className="space-y-3 text-xs text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{SCHOOL_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Telepon: {SCHOOL_INFO.phone} / WA: {SCHOOL_INFO.whatsapp}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{SCHOOL_INFO.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{SCHOOL_INFO.jamOperasional}</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Navigasi Cepat */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Program & Layanan
            </h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><button onClick={() => handleNav("program")} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">TKLB & Intervensi Dini</button></li>
              <li><button onClick={() => handleNav("program")} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">SDLB Akademik Adaptif</button></li>
              <li><button onClick={() => handleNav("program")} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">SMPLB Pengembangan Mandiri</button></li>
              <li><button onClick={() => handleNav("program")} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">SMALB Pelatihan Vokasional</button></li>
              <li><button onClick={() => handleNav("fasilitas")} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">Klinik Fisioterapi & Wicara</button></li>
              <li><button onClick={() => handleNav("fasilitas")} className="hover:text-emerald-400 transition-colors cursor-pointer text-left">Ruang Sensori Integrasi</button></li>
            </ul>
          </div>

          {/* Column 4: Portal Sistem */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Sistem Informasi Sekolah
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Akses khusus untuk Kepala Sekolah, Guru, TU, Keuangan, Sarpras, Kesiswaan, dan Wali Siswa.
            </p>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md transition-all"
            >
              <span>Portal Login Multi-Role</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {SCHOOL_INFO.fullName}. Seluruh hak cipta dilindungi.</p>
          <button
            onClick={scrollToTop}
            className="hover:text-slate-300 transition-colors font-medium cursor-pointer"
          >
            Kembali ke Atas ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
