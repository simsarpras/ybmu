import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { SCHOOL_INFO } from "../data/schoolData";
import { 
  HeartHandshake, 
  LogIn, 
  LayoutDashboard, 
  Menu, 
  X, 
  PhoneCall, 
  ShieldCheck,
  ChevronRight,
  Home,
  School,
  Brain,
  GraduationCap,
  Building2,
  Image as ImageIcon,
  FileText,
  MapPin
} from "lucide-react";

export default function Navbar({ activeTab = "beranda", setActiveTab }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { currentUser, role } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { id: "beranda", name: "Beranda", icon: Home },
    { id: "profil", name: "Profil & Visi Misi", icon: School },
    { id: "disabilitas", name: "Layanan Disabilitas", icon: Brain },
    { id: "program", name: "Program & Vokasi", icon: GraduationCap },
    { id: "fasilitas", name: "Fasilitas & Terapi", icon: Building2 },
    { id: "galeri", name: "Galeri & Prestasi", icon: ImageIcon },
    { id: "ppdb", name: "PPDB Online", icon: FileText },
    { id: "kontak", name: "Kontak & Lokasi", icon: MapPin }
  ];

  const handleTabClick = (tabId) => {
    setMobileMenuOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
    }
    if (setActiveTab) {
      setActiveTab(tabId);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      
      {/* Top Brand Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <Link to="/" onClick={() => handleTabClick("beranda")} className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-800 text-white flex items-center justify-center shadow-md shadow-emerald-900/10 group-hover:scale-105 transition-transform">
              <HeartHandshake className="w-7 h-7" />
            </div>
            <div>
              <span className="block text-xl font-black tracking-tight text-slate-900 leading-none font-display">
                SLB G YBMU
              </span>
              <span className="block text-xs font-bold text-emerald-700 tracking-wider uppercase mt-1">
                Baleendah Bandung
              </span>
            </div>
          </Link>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => handleTabClick("ppdb")}
              className="flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 rounded-xl border border-emerald-200 transition-colors cursor-pointer"
            >
              <PhoneCall className="w-4 h-4 text-emerald-600" />
              <span>Daftar PPDB 2026/2027</span>
            </button>

            {currentUser ? (
              <Link
                to="/dashboard"
                className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-md shadow-emerald-600/20 transition-all hover:scale-[1.02]"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Ke Dashboard</span>
              </Link>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-xl shadow-md shadow-slate-900/10 transition-all hover:scale-[1.02]"
              >
                <LogIn className="w-4 h-4 text-emerald-400" />
                <span>Portal Login</span>
              </Link>
            )}
          </div>

          {/* Mobile Toggle Button */}
          <div className="flex md:hidden items-center gap-2">
            {currentUser ? (
              <Link to="/dashboard" className="p-2 bg-emerald-600 text-white rounded-xl">
                <LayoutDashboard className="w-5 h-5" />
              </Link>
            ) : (
              <Link to="/login" className="p-2 bg-slate-900 text-white rounded-xl">
                <LogIn className="w-5 h-5" />
              </Link>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Top Menu Tabs Bar (Desktop Navigation Bar at Top) */}
      <div className="bg-slate-50/90 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto scrollbar-none">
          <nav className="flex items-center gap-1 sm:gap-2 py-2 min-w-max">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-emerald-600 text-white shadow-sm shadow-emerald-600/30"
                      : "text-slate-700 hover:text-emerald-700 hover:bg-emerald-100/60"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-emerald-600"}`} />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-2xl animate-in slide-in-from-top duration-200">
          <div className="text-xs font-bold text-slate-400 px-3 uppercase tracking-wider">
            Menu Halaman Landing
          </div>
          <div className="grid grid-cols-1 gap-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 text-sm font-bold rounded-xl transition-colors ${
                    isActive ? "bg-emerald-600 text-white" : "text-slate-800 hover:bg-emerald-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-emerald-600"}`} />
                    <span>{item.name}</span>
                  </div>
                  <ChevronRight className={`w-4 h-4 ${isActive ? "text-white/70" : "text-slate-400"}`} />
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => handleTabClick("ppdb")}
              className="w-full flex items-center justify-center gap-2 py-3 text-sm font-bold text-slate-900 bg-emerald-100 rounded-xl"
            >
              <PhoneCall className="w-4 h-4 text-emerald-700" />
              <span>Konsultasi PPDB 2026/2027</span>
            </button>
          </div>
        </div>
      )}

    </header>
  );
}
