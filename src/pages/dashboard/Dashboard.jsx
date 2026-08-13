import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { ROLES } from "../../data/roleConfig";
import { SCHOOL_INFO } from "../../data/schoolData";

// Modules
import SarprasInventaris from "./modules/SarprasInventaris";
import MasterAdminUsers from "./modules/MasterAdminUsers";
import GenericModule from "./modules/GenericModule";

// Icons
import { 
  HeartHandshake, 
  LogOut, 
  ChevronRight, 
  Menu, 
  X, 
  User, 
  ShieldCheck, 
  Home, 
  Sparkles,
  LayoutDashboard,
  Users,
  Shield,
  Settings,
  History,
  FileCheck,
  BarChart3,
  Receipt,
  UserCheck,
  Inbox,
  Send,
  FolderGit2,
  BookOpen,
  CreditCard,
  TrendingUp,
  TrendingDown,
  Printer,
  FileText,
  CalendarCheck,
  Activity,
  Award,
  GraduationCap,
  UserPlus,
  Trophy,
  Scan,
  Box,
  Wrench,
  CheckCircle2,
  FilePlus,
  ClipboardList,
  FileBarChart,
  Heart,
  Clock,
  MessageSquare
} from "lucide-react";

const ICON_MAP = {
  LayoutDashboard,
  Users,
  ShieldCheck,
  Settings,
  History,
  FileCheck,
  BarChart3,
  Receipt,
  UserCheck,
  Inbox,
  Send,
  FolderGit2,
  BookOpen,
  CreditCard,
  TrendingUp,
  TrendingDown,
  Printer,
  FileText,
  CalendarCheck,
  Activity,
  Award,
  GraduationCap,
  UserPlus,
  Sparkles,
  Trophy,
  Scan,
  Box,
  Wrench,
  CheckCircle2,
  FilePlus,
  ClipboardList,
  FileBarChart,
  Heart,
  Clock,
  MessageSquare
};

export default function Dashboard() {
  const { currentUser, userProfile, role, logout } = useAuth();
  const navigate = useNavigate();

  // Kalau role tidak dikenali (harusnya tidak mungkin lolos ProtectedRoute,
  // tapi dijaga di sini juga), jangan diam-diam jatuh ke master_admin.
  const currentRoleObj = ROLES[role];
  const [activeMenuId, setActiveMenuId] = useState(currentRoleObj?.menus[0]?.id);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  if (!currentRoleObj) {
    return (
      <div className="min-h-screen grid place-items-center bg-slate-100 p-6">
        <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg border border-slate-200 text-center space-y-4">
          <h2 className="text-xl font-bold text-slate-900">Peran Tidak Dikenali</h2>
          <p className="text-sm text-slate-600">
            Akun ini memiliki peran yang tidak terdaftar di sistem. Hubungi Master Admin.
          </p>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl"
          >
            Keluar
          </button>
        </div>
      </div>
    );
  }

  const activeMenuObj = currentRoleObj.menus.find((m) => m.id === activeMenuId) || currentRoleObj.menus[0];

  const renderModuleContent = () => {
    if (role === "sarpras") {
      return <SarprasInventaris activeTab={activeMenuId} />;
    }
    if (role === "master_admin" && activeMenuId === "users") {
      return <MasterAdminUsers />;
    }
    return <GenericModule roleObj={currentRoleObj} activeMenu={activeMenuObj} />;
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      
      {/* Top Navigation Bar */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30 shadow-md">
        <div className="px-4 sm:px-6 py-3 flex items-center justify-between">
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-slate-800 rounded-xl transition-colors"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <div className="hidden sm:block">
                <span className="block text-sm font-black tracking-tight font-display text-white">
                  {SCHOOL_INFO.name}
                </span>
                <span className="block text-[10px] text-emerald-400 font-bold uppercase tracking-wider">
                  Portal Sistem Informasi
                </span>
              </div>
            </Link>
          </div>

          {/* User Profile Badge & Actions */}
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold transition-colors"
            >
              <Home className="w-3.5 h-3.5 text-emerald-400" />
              <span>Ke Website Utama</span>
            </Link>

            <div className="flex items-center gap-2 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700 text-xs">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: currentRoleObj.color }}></div>
              <div className="text-left">
                <span className="block font-bold text-white leading-tight">
                  {userProfile?.nama || currentUser?.email || "Pengguna"}
                </span>
                <span className="block text-[10px] text-emerald-400 font-bold">
                  {currentRoleObj.label}
                </span>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="p-2 bg-slate-800 hover:bg-rose-950 hover:text-rose-400 text-slate-300 rounded-xl border border-slate-700 transition-colors cursor-pointer"
              title="Keluar (Logout)"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex overflow-hidden max-w-[1600px] w-full mx-auto">
        
        {/* Dynamic Sidebar */}
        <aside className={`
          fixed lg:static inset-y-0 left-0 z-20 w-64 bg-slate-900 text-slate-300 border-r border-slate-800 flex flex-col justify-between transition-transform duration-200 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}>
          <div className="p-4 space-y-6 overflow-y-auto">
            
            {/* Current Active Role Card */}
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Peran Aktif
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold text-white" style={{ backgroundColor: currentRoleObj.color }}>
                  {currentRoleObj.label}
                </span>
              </div>
              <h3 className="text-xs font-bold text-slate-200">
                {currentRoleObj.title}
              </h3>
              <p className="text-[11px] text-slate-500 leading-snug">
                {currentRoleObj.desc}
              </p>
            </div>

            {/* Role Menu List */}
            <div className="space-y-1">
              <span className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                Menu Utama Bidang
              </span>

              {currentRoleObj.menus.map((menu) => {
                const IconComponent = ICON_MAP[menu.icon] || LayoutDashboard;
                const isActive = activeMenuId === menu.id;

                return (
                  <button
                    key={menu.id}
                    onClick={() => {
                      setActiveMenuId(menu.id);
                      setSidebarOpen(false);
                    }}
                    className={`
                      w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer
                      ${isActive 
                        ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20" 
                        : "hover:bg-slate-800 text-slate-400 hover:text-slate-200"
                      }
                    `}
                  >
                    <div className="flex items-center gap-2.5">
                      <IconComponent className="w-4 h-4 shrink-0" />
                      <span>{menu.label}</span>
                    </div>
                    {isActive && <ChevronRight className="w-3.5 h-3.5" />}
                  </button>
                );
              })}
            </div>

          </div>

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-slate-800/80 text-[11px] text-slate-500 text-center">
            SLB G YBMU Baleendah v2.5
          </div>
        </aside>

        {/* Overlay for mobile sidebar */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-slate-950/60 z-10 lg:hidden"
          ></div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {renderModuleContent()}
        </main>

      </div>

    </div>
  );
}
