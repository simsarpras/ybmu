import React, { useState, useMemo } from "react";
import {
  Home, Users, BookOpen, Wallet, Package, Library, FileText, Bell,
  Settings, GraduationCap, Calendar, ClipboardList, MessageCircle,
  CreditCard, Heart, Phone, Mail, MapPin, ChevronRight, Plus, Minus,
  Contrast, LogIn, LogOut, ArrowRight, Newspaper, ShieldCheck,
  Sparkles, Menu, X, Baby, HeartHandshake, HandHeart, Stethoscope,
  UserCog, Award, ClipboardCheck, ChevronLeft
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* DESIGN TOKENS                                                       */
/* ------------------------------------------------------------------ */
const tokens = {
  bg: "#F4F6F4",
  bgAlt: "#EAF0EE",
  surface: "#FFFFFF",
  ink: "#1B2A28",
  inkSoft: "#4B5C59",
  primary: "#1F6F5C",
  primaryDark: "#154B3F",
  primarySoft: "#DCEEE8",
  gold: "#E4A62A",
  goldSoft: "#FBEBC8",
  sky: "#6FA8B5",
  skySoft: "#E3EFF1",
  line: "#D9E2DF",
};

const hcTokens = {
  bg: "#0B1210",
  bgAlt: "#111C19",
  surface: "#0F1917",
  ink: "#FFFFFF",
  inkSoft: "#E7EFEC",
  primary: "#3FD9AE",
  primaryDark: "#22B490",
  primarySoft: "#12332C",
  gold: "#FFD166",
  goldSoft: "#3A2E10",
  sky: "#8FE3F2",
  skySoft: "#0F2A2E",
  line: "#2B3A37",
};

const fontImport = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
`;

/* ------------------------------------------------------------------ */
/* CONTENT / DATA                                                      */
/* ------------------------------------------------------------------ */
const NAV_SECTIONS = [
  { id: "beranda", label: "Beranda" },
  { id: "profil", label: "Profil" },
  { id: "program", label: "Program" },
  { id: "ppdb", label: "PPDB" },
  { id: "berita", label: "Berita" },
  { id: "galeri", label: "Galeri" },
  { id: "kontak", label: "Kontak" },
];

const PROGRAMS = [
  { icon: Users, title: "Tunaganda (Kategori G)", desc: "Layanan utama sekolah untuk peserta didik dengan lebih dari satu jenis hambatan, dengan pendekatan yang disusun per anak." },
  { icon: HeartHandshake, title: "Terapi Penunjang", desc: "Terapi wicara, terapi okupasi, dan fisioterapi terjadwal, terintegrasi dengan proses belajar di kelas." },
  { icon: GraduationCap, title: "Jenjang TKLB–SMALB", desc: "Pendampingan berkelanjutan dari usia dini hingga jenjang menengah atas, dengan transisi yang terpantau." },
  { icon: HandHeart, title: "Bina Diri & Kemandirian", desc: "Fokus pada keterampilan hidup sehari-hari agar peserta didik semakin mandiri di rumah dan lingkungan." },
];

const NEWS = [
  { title: "Penerimaan Peserta Didik Baru Segera Dibuka", date: "Agu 2026", tag: "PPDB" },
  { title: "Pelatihan Guru: Asesmen Kebutuhan Individual", date: "Jul 2026", tag: "Kegiatan" },
  { title: "Kunjungan Orang Tua & Konsultasi Perkembangan Anak", date: "Jul 2026", tag: "Komunikasi" },
];

const GALLERY = [
  "Kegiatan Bina Diri", "Ruang Terapi", "Kelas Tematik", "Upacara Sekolah",
  "Kegiatan Olahraga", "Pentas Seni",
];

/* Module maps per role — the "foundation" for future development */
const MODULES = {
  admin: [
    { icon: Home, title: "Ringkasan", desc: "Ikhtisar jumlah siswa, guru, dan status PPDB secara keseluruhan." },
    { icon: ClipboardCheck, title: "PPDB", desc: "Kelola pendaftaran, asesmen awal, dan status penerimaan calon siswa." },
    { icon: BookOpen, title: "Akademik", desc: "Kurikulum, jadwal, dan Program Pembelajaran Individual (PPI) tiap siswa." },
    { icon: Users, title: "Data Siswa", desc: "Data induk siswa termasuk kebutuhan khusus dan riwayat penanganan." },
    { icon: UserCog, title: "Data Guru & Staf", desc: "Data kepegawaian, sertifikasi, dan penugasan mengajar/terapi." },
    { icon: Wallet, title: "Keuangan", desc: "SPP, dana bantuan (BOS), dan laporan keuangan sekolah." },
    { icon: Package, title: "Sarana & Prasarana", desc: "Inventaris alat bantu, alat terapi, dan fasilitas sekolah." },
    { icon: Library, title: "Perpustakaan", desc: "Katalog buku dan media ajar adaptif." },
    { icon: FileText, title: "Surat & Arsip", desc: "Persuratan resmi dan pengarsipan dokumen sekolah." },
    { icon: Bell, title: "Pengumuman", desc: "Publikasikan informasi ke guru dan orang tua sekaligus." },
    { icon: Settings, title: "Pengaturan", desc: "Manajemen pengguna, peran akses, dan konfigurasi sistem." },
  ],
  guru: [
    { icon: Home, title: "Ringkasan", desc: "Jadwal hari ini dan pengingat tugas pengajaran." },
    { icon: Calendar, title: "Jadwal Mengajar", desc: "Jadwal kelas dan sesi terapi yang diampu." },
    { icon: Users, title: "Siswa Bimbingan", desc: "Daftar siswa binaan beserta catatan kebutuhan khususnya." },
    { icon: ClipboardList, title: "Program Pembelajaran Individual", desc: "Susun dan pantau PPI untuk tiap siswa bimbingan." },
    { icon: ClipboardCheck, title: "Presensi", desc: "Catat kehadiran siswa per sesi kelas atau terapi." },
    { icon: Award, title: "Rapor & Perkembangan", desc: "Catatan perkembangan naratif dan capaian per periode." },
    { icon: BookOpen, title: "Perangkat Ajar", desc: "Unggah dan kelola RPP serta materi ajar adaptif." },
    { icon: Bell, title: "Pengumuman", desc: "Informasi dari sekolah dan pengumuman internal." },
  ],
  ortu: [
    { icon: Home, title: "Ringkasan", desc: "Info terbaru mengenai perkembangan anak Anda." },
    { icon: Baby, title: "Profil Anak", desc: "Data dan kebutuhan khusus anak yang terdaftar." },
    { icon: Award, title: "Perkembangan & Rapor", desc: "Pantau capaian belajar dan catatan perkembangan anak." },
    { icon: Stethoscope, title: "Jadwal Kelas & Terapi", desc: "Lihat jadwal kelas dan sesi terapi mingguan." },
    { icon: CreditCard, title: "Pembayaran SPP", desc: "Riwayat dan status pembayaran SPP." },
    { icon: MessageCircle, title: "Komunikasi dengan Guru", desc: "Ruang tanya-jawab langsung dengan guru/terapis." },
    { icon: Bell, title: "Pengumuman", desc: "Informasi resmi dari sekolah." },
  ],
};

const ROLE_LABEL = { admin: "Admin Sekolah", guru: "Guru / Terapis", ortu: "Orang Tua / Wali" };

/* ------------------------------------------------------------------ */
/* MAIN APP                                                             */
/* ------------------------------------------------------------------ */
export default function App() {
  const [view, setView] = useState("site"); // site | login | dashboard
  const [role, setRole] = useState(null);
  const [activeModule, setActiveModule] = useState(0);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [fontScale, setFontScale] = useState(1);
  const [highContrast, setHighContrast] = useState(false);
  const t = highContrast ? hcTokens : tokens;

  const goSection = (id) => {
    setView("site");
    setMobileNavOpen(false);
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const handleLogin = (chosenRole) => {
    setRole(chosenRole);
    setActiveModule(0);
    setView("dashboard");
  };

  const handleLogout = () => {
    setRole(null);
    setView("site");
  };

  return (
    <div
      style={{
        "--bg": t.bg, "--bgAlt": t.bgAlt, "--surface": t.surface, "--ink": t.ink,
        "--inkSoft": t.inkSoft, "--primary": t.primary, "--primaryDark": t.primaryDark,
        "--primarySoft": t.primarySoft, "--gold": t.gold, "--goldSoft": t.goldSoft,
        "--sky": t.sky, "--skySoft": t.skySoft, "--line": t.line,
        fontSize: `${16 * fontScale}px`,
        background: "var(--bg)",
        color: "var(--ink)",
        minHeight: "100vh",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        transition: "background .3s ease, color .3s ease",
      }}
    >
      <style>{`
        ${fontImport}
        * { box-sizing: border-box; }
        h1, h2, h3, .display { font-family: 'Fraunces', serif; }
        a { color: inherit; text-decoration: none; }
        button { font-family: inherit; cursor: pointer; }
        ::selection { background: var(--gold); color: var(--primaryDark); }
        .container { max-width: 1120px; margin: 0 auto; padding: 0 24px; }
        .btn {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 12px 22px; border-radius: 999px; font-weight: 700;
          font-size: .95rem; border: 2px solid transparent; transition: transform .15s ease, box-shadow .15s ease;
        }
        .btn:focus-visible { outline: 3px solid var(--gold); outline-offset: 2px; }
        .btn:hover { transform: translateY(-2px); }
        .btn-primary { background: var(--primary); color: #fff; }
        .btn-primary:hover { box-shadow: 0 8px 20px -8px var(--primary); }
        .btn-ghost { background: transparent; color: var(--primary); border-color: var(--primary); }
        .btn-gold { background: var(--gold); color: var(--primaryDark); }
        .card {
          background: var(--surface); border: 1px solid var(--line); border-radius: 20px;
        }
        .path-divider {
          height: 60px; width: 100%; display: block;
        }
        input, textarea {
          font-family: inherit; font-size: 1rem; padding: 12px 14px; border-radius: 12px;
          border: 1.5px solid var(--line); background: var(--surface); color: var(--ink); width: 100%;
        }
        input:focus, textarea:focus { outline: 2px solid var(--primary); border-color: var(--primary); }
        @media (max-width: 760px) {
          .hide-mobile { display: none !important; }
          .container { padding: 0 18px; }
        }
      `}</style>

      {view !== "dashboard" && (
        <PublicSite
          t={t}
          goSection={goSection}
          mobileNavOpen={mobileNavOpen}
          setMobileNavOpen={setMobileNavOpen}
          setView={setView}
          view={view}
          handleLogin={handleLogin}
          fontScale={fontScale}
          setFontScale={setFontScale}
          highContrast={highContrast}
          setHighContrast={setHighContrast}
        />
      )}

      {view === "dashboard" && (
        <Dashboard
          role={role}
          activeModule={activeModule}
          setActiveModule={setActiveModule}
          handleLogout={handleLogout}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          fontScale={fontScale}
          setFontScale={setFontScale}
          highContrast={highContrast}
          setHighContrast={setHighContrast}
        />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* ACCESSIBILITY WIDGET — the signature interaction                    */
/* ------------------------------------------------------------------ */
function AccessibilityWidget({ fontScale, setFontScale, highContrast, setHighContrast, floating = true }) {
  return (
    <div
      role="group"
      aria-label="Pengaturan aksesibilitas"
      style={{
        position: floating ? "fixed" : "static",
        right: floating ? 20 : undefined,
        bottom: floating ? 20 : undefined,
        zIndex: 60,
        display: "flex", alignItems: "center", gap: 6,
        background: "var(--surface)", border: "1.5px solid var(--line)",
        borderRadius: 999, padding: "8px 10px",
        boxShadow: floating ? "0 10px 30px -12px rgba(0,0,0,.25)" : "none",
      }}
    >
      <Sparkles size={16} color="var(--gold)" />
      <button
        aria-label="Perkecil huruf"
        onClick={() => setFontScale((s) => Math.max(0.9, +(s - 0.1).toFixed(2)))}
        style={{ background: "var(--bgAlt)", border: "none", borderRadius: "50%", width: 30, height: 30, display: "grid", placeItems: "center" }}
      >
        <Minus size={14} />
      </button>
      <span style={{ fontSize: ".8rem", fontWeight: 700, minWidth: 30, textAlign: "center" }}>Aa</span>
      <button
        aria-label="Perbesar huruf"
        onClick={() => setFontScale((s) => Math.min(1.4, +(s + 0.1).toFixed(2)))}
        style={{ background: "var(--bgAlt)", border: "none", borderRadius: "50%", width: 30, height: 30, display: "grid", placeItems: "center" }}
      >
        <Plus size={14} />
      </button>
      <div style={{ width: 1, height: 20, background: "var(--line)", margin: "0 4px" }} />
      <button
        aria-pressed={highContrast}
        aria-label="Mode kontras tinggi"
        onClick={() => setHighContrast((v) => !v)}
        style={{
          background: highContrast ? "var(--primary)" : "var(--bgAlt)",
          color: highContrast ? "#fff" : "var(--ink)",
          border: "none", borderRadius: 999, padding: "6px 10px", display: "flex", alignItems: "center", gap: 6, fontSize: ".78rem", fontWeight: 700,
        }}
      >
        <Contrast size={14} /> Kontras
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* PUBLIC SITE                                                          */
/* ------------------------------------------------------------------ */
function PublicSite({ t, goSection, mobileNavOpen, setMobileNavOpen, setView, view, handleLogin, fontScale, setFontScale, highContrast, setHighContrast }) {
  return (
    <>
      <header style={{ position: "sticky", top: 0, zIndex: 50, background: "var(--bg)cc", backdropFilter: "blur(8px)", borderBottom: "1px solid var(--line)" }}>
        <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 76 }}>
          <button onClick={() => goSection("beranda")} style={{ background: "none", border: "none", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: "var(--primary)", display: "grid", placeItems: "center" }}>
              <HeartHandshake size={22} color="#fff" />
            </div>
            <div style={{ textAlign: "left" }}>
              <div className="display" style={{ fontWeight: 700, fontSize: "1.05rem", lineHeight: 1.1 }}>SLB G YBMU</div>
              <div style={{ fontSize: ".72rem", color: "var(--inkSoft)", letterSpacing: ".04em" }}>BALEENDAH</div>
            </div>
          </button>

          <nav className="hide-mobile" style={{ display: "flex", gap: 28 }}>
            {NAV_SECTIONS.map((n) => (
              <button key={n.id} onClick={() => goSection(n.id)} style={{ background: "none", border: "none", fontWeight: 600, fontSize: ".92rem", color: "var(--inkSoft)" }}>
                {n.label}
              </button>
            ))}
          </nav>

          <div className="hide-mobile" style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button className="btn btn-primary" onClick={() => setView("login")}>
              <LogIn size={16} /> Masuk
            </button>
          </div>

          <button className="hide-mobile-inverse" onClick={() => setMobileNavOpen((v) => !v)} style={{ display: "none", background: "none", border: "none" }}>
            <Menu size={22} />
          </button>
          <button
            onClick={() => setMobileNavOpen((v) => !v)}
            style={{ background: "none", border: "none" }}
            aria-label="Buka menu"
          >
            <span className="hide-mobile" style={{ display: "none" }} />
            <Menu size={22} className="mobile-only" style={{ display: "inline-block" }} />
          </button>
        </div>

        {mobileNavOpen && (
          <div className="container" style={{ paddingBottom: 16, display: "flex", flexDirection: "column", gap: 8 }}>
            {NAV_SECTIONS.map((n) => (
              <button key={n.id} onClick={() => goSection(n.id)} style={{ textAlign: "left", background: "none", border: "none", padding: "8px 0", fontWeight: 600 }}>
                {n.label}
              </button>
            ))}
            <button className="btn btn-primary" style={{ justifyContent: "center", marginTop: 8 }} onClick={() => setView("login")}>
              <LogIn size={16} /> Masuk
            </button>
          </div>
        )}
      </header>

      {view === "login" ? (
        <LoginScreen onBack={() => setView("site")} onLogin={handleLogin} />
      ) : (
        <main>
          {/* HERO */}
          <section id="beranda" style={{ padding: "72px 0 40px" }}>
            <div className="container" style={{ display: "grid", gridTemplateColumns: "1.1fr .9fr", gap: 48, alignItems: "center" }}>
              <div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "var(--goldSoft)", color: "var(--primaryDark)", padding: "6px 14px", borderRadius: 999, fontWeight: 700, fontSize: ".78rem", marginBottom: 18 }}>
                  <Sparkles size={14} /> Satu jalur belajar untuk setiap anak
                </div>
                <h1 className="display" style={{ fontSize: "clamp(2.1rem, 4vw, 3.1rem)", lineHeight: 1.08, fontWeight: 700, margin: "0 0 18px" }}>
                  Setiap anak punya jalannya sendiri menuju mandiri.
                </h1>
                <p style={{ fontSize: "1.05rem", color: "var(--inkSoft)", lineHeight: 1.6, marginBottom: 28, maxWidth: 480 }}>
                  SLB G YBMU Baleendah mendampingi peserta didik dengan hambatan ganda melalui program belajar
                  dan terapi yang disusun khusus untuk setiap anak — bukan satu kurikulum untuk semua.
                </p>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <button className="btn btn-primary" onClick={() => goSection("ppdb")}>
                    Daftar PPDB <ArrowRight size={16} />
                  </button>
                  <button className="btn btn-ghost" onClick={() => goSection("profil")}>
                    Kenali Sekolah Kami
                  </button>
                </div>
              </div>

              <div style={{ position: "relative" }}>
                <svg viewBox="0 0 420 380" style={{ width: "100%", height: "auto" }} aria-hidden="true">
                  <path d="M40 330 C 100 260, 60 200, 130 170 C 200 140, 180 80, 260 50" fill="none" stroke="var(--sky)" strokeWidth="10" strokeLinecap="round" strokeDasharray="1 22" />
                  <circle cx="40" cy="330" r="16" fill="var(--primary)" />
                  <circle cx="130" cy="170" r="12" fill="var(--gold)" />
                  <circle cx="260" cy="50" r="20" fill="var(--primaryDark)" />
                  <rect x="20" y="30" width="380" height="330" rx="28" fill="var(--primarySoft)" opacity="0.55" />
                  <g transform="translate(150,110)">
                    <circle cx="0" cy="0" r="70" fill="var(--surface)" />
                    <path d="M-30 10 q30 -45 60 0" stroke="var(--primary)" strokeWidth="8" fill="none" strokeLinecap="round" />
                    <circle cx="-22" cy="-12" r="7" fill="var(--gold)" />
                    <circle cx="22" cy="-12" r="7" fill="var(--gold)" />
                  </g>
                </svg>
                <p style={{ textAlign: "center", fontSize: ".82rem", color: "var(--inkSoft)", marginTop: 8 }}>
                  Jalur belajar setiap anak — bukan garis lurus, tapi tetap menuju arah yang sama.
                </p>
              </div>
            </div>
          </section>

          {/* PROFIL */}
          <section id="profil" style={{ padding: "56px 0", background: "var(--bgAlt)" }}>
            <div className="container">
              <SectionEyebrow icon={ShieldCheck} label="Profil Sekolah" />
              <h2 className="display" style={{ fontSize: "1.9rem", margin: "8px 0 16px" }}>Dikenal, dipercaya, mendampingi sejak awal.</h2>
              <p style={{ color: "var(--inkSoft)", maxWidth: 640, lineHeight: 1.7, marginBottom: 32 }}>
                SLB G YBMU Baleendah berdiri untuk melayani peserta didik dengan hambatan ganda (kategori G) di
                Baleendah dan sekitarnya, dari jenjang TKLB hingga SMALB, dengan tenaga pendidik dan terapis yang
                terlatih menangani kebutuhan yang beragam.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
                {[
                  { label: "Jenjang", value: "TKLB – SMALB" },
                  { label: "Kategori Layanan", value: "Tunaganda (G)" },
                  { label: "Lokasi", value: "Baleendah, Kab. Bandung" },
                ].map((s) => (
                  <div key={s.label} className="card" style={{ padding: 20 }}>
                    <div style={{ fontSize: ".78rem", color: "var(--inkSoft)", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".04em" }}>{s.label}</div>
                    <div className="display" style={{ fontSize: "1.2rem", marginTop: 6 }}>{s.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* PROGRAM */}
          <section id="program" style={{ padding: "64px 0" }}>
            <div className="container">
              <SectionEyebrow icon={GraduationCap} label="Program Layanan" />
              <h2 className="display" style={{ fontSize: "1.9rem", margin: "8px 0 32px" }}>Dirancang mengikuti kebutuhan anak, bukan sebaliknya.</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
                {PROGRAMS.map((p) => (
                  <div key={p.title} className="card" style={{ padding: 24, display: "flex", gap: 16 }}>
                    <div style={{ width: 48, height: 48, borderRadius: 14, background: "var(--primarySoft)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                      <p.icon size={22} color="var(--primary)" />
                    </div>
                    <div>
                      <h3 style={{ margin: "0 0 6px", fontSize: "1.05rem", fontFamily: "'Plus Jakarta Sans'", fontWeight: 700 }}>{p.title}</h3>
                      <p style={{ margin: 0, color: "var(--inkSoft)", fontSize: ".92rem", lineHeight: 1.6 }}>{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* PPDB */}
          <section id="ppdb" style={{ padding: "64px 0", background: "var(--primaryDark)", color: "#fff" }}>
            <div className="container" style={{ display: "grid", gridTemplateColumns: "1.2fr .8fr", gap: 40, alignItems: "center" }}>
              <div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,.12)", padding: "6px 14px", borderRadius: 999, fontWeight: 700, fontSize: ".78rem", marginBottom: 16 }}>
                  <ClipboardCheck size={14} /> Penerimaan Peserta Didik Baru
                </div>
                <h2 className="display" style={{ fontSize: "1.9rem", margin: "0 0 14px" }}>Mulai langkah pertama bersama kami.</h2>
                <p style={{ color: "rgba(255,255,255,.85)", lineHeight: 1.7, maxWidth: 520, marginBottom: 24 }}>
                  Pendaftaran mencakup formulir data anak, unggah dokumen pendukung, dan asesmen awal kebutuhan
                  khusus bersama tim sekolah — tahap ini akan tersedia penuh di aplikasi pada versi berikutnya.
                </p>
                <button className="btn btn-gold">Info Pendaftaran <ChevronRight size={16} /></button>
              </div>
              <div style={{ display: "grid", gap: 12 }}>
                {["Formulir data anak", "Unggah dokumen pendukung", "Jadwal asesmen awal", "Pengumuman hasil"].map((s, i) => (
                  <div key={s} style={{ display: "flex", alignItems: "center", gap: 12, background: "rgba(255,255,255,.08)", borderRadius: 14, padding: "12px 16px" }}>
                    <div style={{ width: 28, height: 28, borderRadius: "50%", background: "var(--gold)", color: "var(--primaryDark)", display: "grid", placeItems: "center", fontWeight: 800, fontSize: ".8rem" }}>{i + 1}</div>
                    <span style={{ fontSize: ".92rem" }}>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* BERITA */}
          <section id="berita" style={{ padding: "64px 0" }}>
            <div className="container">
              <SectionEyebrow icon={Newspaper} label="Berita & Kegiatan" />
              <h2 className="display" style={{ fontSize: "1.9rem", margin: "8px 0 32px" }}>Yang terbaru dari sekolah.</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
                {NEWS.map((n) => (
                  <div key={n.title} className="card" style={{ padding: 22 }}>
                    <span style={{ fontSize: ".72rem", fontWeight: 700, color: "var(--primary)", background: "var(--primarySoft)", padding: "4px 10px", borderRadius: 999 }}>{n.tag}</span>
                    <h3 style={{ fontSize: "1.02rem", margin: "14px 0 8px", fontFamily: "'Plus Jakarta Sans'" }}>{n.title}</h3>
                    <span style={{ fontSize: ".8rem", color: "var(--inkSoft)" }}>{n.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* GALERI */}
          <section id="galeri" style={{ padding: "64px 0", background: "var(--bgAlt)" }}>
            <div className="container">
              <SectionEyebrow icon={Sparkles} label="Galeri" />
              <h2 className="display" style={{ fontSize: "1.9rem", margin: "8px 0 32px" }}>Momen di lingkungan sekolah.</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
                {GALLERY.map((g, i) => (
                  <div key={g} style={{
                    aspectRatio: "4/3", borderRadius: 18,
                    background: i % 2 === 0 ? "var(--primarySoft)" : "var(--skySoft)",
                    display: "flex", alignItems: "flex-end", padding: 16,
                  }}>
                    <span style={{ fontWeight: 700, fontSize: ".9rem", color: "var(--primaryDark)" }}>{g}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* KONTAK */}
          <section id="kontak" style={{ padding: "64px 0" }}>
            <div className="container" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
              <div>
                <SectionEyebrow icon={Phone} label="Kontak" />
                <h2 className="display" style={{ fontSize: "1.9rem", margin: "8px 0 20px" }}>Hubungi kami.</h2>
                <div style={{ display: "grid", gap: 14 }}>
                  <ContactRow icon={MapPin} text="Baleendah, Kabupaten Bandung, Jawa Barat" />
                  <ContactRow icon={Phone} text="(022) xxx-xxxx" />
                  <ContactRow icon={Mail} text="info@slbgybmubaleendah.sch.id" />
                </div>
              </div>
              <form className="card" style={{ padding: 24, display: "grid", gap: 12 }} onSubmit={(e) => e.preventDefault()}>
                <input placeholder="Nama Anda" aria-label="Nama Anda" />
                <input placeholder="Email atau No. WhatsApp" aria-label="Email atau No. WhatsApp" />
                <textarea placeholder="Pesan Anda" rows={4} aria-label="Pesan Anda" />
                <button className="btn btn-primary" type="submit" style={{ justifyContent: "center" }}>Kirim Pesan</button>
              </form>
            </div>
          </section>

          <footer style={{ background: "var(--primaryDark)", color: "rgba(255,255,255,.75)", padding: "32px 0" }}>
            <div className="container" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
              <span style={{ fontSize: ".85rem" }}>© 2026 SLB G YBMU Baleendah</span>
              <span style={{ fontSize: ".85rem" }}>Fondasi aplikasi — modul lanjutan menyusul</span>
            </div>
          </footer>
        </main>
      )}

      <AccessibilityWidget fontScale={fontScale} setFontScale={setFontScale} highContrast={highContrast} setHighContrast={setHighContrast} />
    </>
  );
}

function SectionEyebrow({ icon: Icon, label }) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--primary)", fontWeight: 800, fontSize: ".78rem", letterSpacing: ".06em", textTransform: "uppercase" }}>
      <Icon size={16} /> {label}
    </div>
  );
}

function ContactRow({ icon: Icon, text }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div style={{ width: 38, height: 38, borderRadius: 12, background: "var(--primarySoft)", display: "grid", placeItems: "center", flexShrink: 0 }}>
        <Icon size={17} color="var(--primary)" />
      </div>
      <span style={{ fontSize: ".92rem", color: "var(--inkSoft)" }}>{text}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* LOGIN                                                                */
/* ------------------------------------------------------------------ */
function LoginScreen({ onBack, onLogin }) {
  const [pickedRole, setPickedRole] = useState(null);

  return (
    <div className="container" style={{ padding: "56px 0 80px", maxWidth: 480 }}>
      <button onClick={onBack} style={{ background: "none", border: "none", display: "flex", alignItems: "center", gap: 6, color: "var(--inkSoft)", marginBottom: 24, fontWeight: 600 }}>
        <ChevronLeft size={16} /> Kembali ke beranda
      </button>

      {!pickedRole ? (
        <>
          <h1 className="display" style={{ fontSize: "1.7rem", marginBottom: 8 }}>Masuk sebagai...</h1>
          <p style={{ color: "var(--inkSoft)", marginBottom: 28, fontSize: ".95rem" }}>Pilih peran Anda untuk melanjutkan ke halaman masuk.</p>
          <div style={{ display: "grid", gap: 12 }}>
            {Object.entries(ROLE_LABEL).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setPickedRole(key)}
                className="card"
                style={{ padding: 18, display: "flex", alignItems: "center", justifyContent: "space-between", textAlign: "left" }}
              >
                <span style={{ fontWeight: 700 }}>{label}</span>
                <ChevronRight size={18} color="var(--primary)" />
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <button onClick={() => setPickedRole(null)} style={{ background: "none", border: "none", display: "flex", alignItems: "center", gap: 6, color: "var(--inkSoft)", marginBottom: 16, fontSize: ".85rem" }}>
            <ChevronLeft size={14} /> Ganti peran
          </button>
          <h1 className="display" style={{ fontSize: "1.5rem", marginBottom: 4 }}>Masuk — {ROLE_LABEL[pickedRole]}</h1>
          <p style={{ color: "var(--inkSoft)", marginBottom: 24, fontSize: ".9rem" }}>Ini adalah fondasi tampilan. Autentikasi sungguhan akan dihubungkan pada tahap pengembangan berikutnya.</p>
          <form
            className="card"
            style={{ padding: 24, display: "grid", gap: 14 }}
            onSubmit={(e) => { e.preventDefault(); onLogin(pickedRole); }}
          >
            <label style={{ fontSize: ".85rem", fontWeight: 700 }}>
              Nama pengguna
              <input placeholder="contoh: budi.guru" style={{ marginTop: 6 }} />
            </label>
            <label style={{ fontSize: ".85rem", fontWeight: 700 }}>
              Kata sandi
              <input type="password" placeholder="••••••••" style={{ marginTop: 6 }} />
            </label>
            <button className="btn btn-primary" type="submit" style={{ justifyContent: "center", marginTop: 6 }}>
              Masuk ke Dasbor <ArrowRight size={16} />
            </button>
          </form>
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* DASHBOARD                                                            */
/* ------------------------------------------------------------------ */
function Dashboard({ role, activeModule, setActiveModule, handleLogout, sidebarOpen, setSidebarOpen, fontScale, setFontScale, highContrast, setHighContrast }) {
  const modules = MODULES[role] || MODULES.admin;
  const current = modules[activeModule];

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <aside
        style={{
          width: sidebarOpen ? 260 : 76,
          transition: "width .2s ease",
          background: "var(--surface)",
          borderRight: "1px solid var(--line)",
          padding: "20px 14px",
          display: "flex", flexDirection: "column", gap: 4,
          position: "sticky", top: 0, height: "100vh", overflowY: "auto",
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: sidebarOpen ? "space-between" : "center", marginBottom: 18, padding: "0 6px" }}>
          {sidebarOpen && (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: "var(--primary)", display: "grid", placeItems: "center" }}>
                <HeartHandshake size={18} color="#fff" />
              </div>
              <div className="display" style={{ fontWeight: 700, fontSize: ".92rem" }}>YBMU</div>
            </div>
          )}
          <button onClick={() => setSidebarOpen((v) => !v)} style={{ background: "var(--bgAlt)", border: "none", borderRadius: 10, width: 32, height: 32, display: "grid", placeItems: "center" }}>
            <Menu size={16} />
          </button>
        </div>

        {sidebarOpen && (
          <div style={{ fontSize: ".72rem", fontWeight: 800, color: "var(--inkSoft)", textTransform: "uppercase", letterSpacing: ".06em", padding: "0 10px", marginBottom: 6 }}>
            {ROLE_LABEL[role]}
          </div>
        )}

        <nav style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {modules.map((m, i) => (
            <button
              key={m.title}
              onClick={() => setActiveModule(i)}
              style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "10px 12px", borderRadius: 12, border: "none",
                background: i === activeModule ? "var(--primarySoft)" : "transparent",
                color: i === activeModule ? "var(--primaryDark)" : "var(--inkSoft)",
                fontWeight: i === activeModule ? 700 : 600, fontSize: ".88rem",
                justifyContent: sidebarOpen ? "flex-start" : "center",
              }}
              title={m.title}
            >
              <m.icon size={18} style={{ flexShrink: 0 }} />
              {sidebarOpen && <span style={{ textAlign: "left" }}>{m.title}</span>}
            </button>
          ))}
        </nav>

        <div style={{ marginTop: "auto", paddingTop: 14, borderTop: "1px solid var(--line)" }}>
          <button
            onClick={handleLogout}
            style={{
              display: "flex", alignItems: "center", gap: 12, width: "100%",
              padding: "10px 12px", borderRadius: 12, border: "none", background: "transparent",
              color: "#B4453A", fontWeight: 700, fontSize: ".88rem",
              justifyContent: sidebarOpen ? "flex-start" : "center",
            }}
          >
            <LogOut size={18} /> {sidebarOpen && "Keluar"}
          </button>
        </div>
      </aside>

      <main style={{ flex: 1, padding: "32px 40px", maxWidth: 980 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: ".8rem", color: "var(--inkSoft)", fontWeight: 700 }}>Dasbor {ROLE_LABEL[role]}</div>
            <h1 className="display" style={{ fontSize: "1.7rem", margin: "4px 0 0" }}>{current.title}</h1>
          </div>
          <AccessibilityWidget fontScale={fontScale} setFontScale={setFontScale} highContrast={highContrast} setHighContrast={setHighContrast} floating={false} />
        </div>

        <div className="card" style={{ padding: 32, textAlign: "left" }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: "var(--primarySoft)", display: "grid", placeItems: "center", marginBottom: 18 }}>
            <current.icon size={26} color="var(--primary)" />
          </div>
          <p style={{ color: "var(--inkSoft)", lineHeight: 1.7, maxWidth: 560, marginBottom: 20 }}>{current.desc}</p>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "var(--goldSoft)", color: "var(--primaryDark)", padding: "6px 14px", borderRadius: 999, fontWeight: 700, fontSize: ".78rem" }}>
            <Sparkles size={14} /> Fondasi modul siap — pengembangan detail menyusul
          </span>
        </div>

        <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {modules.filter((_, i) => i !== activeModule).slice(0, 3).map((m, idx) => {
            const realIndex = modules.findIndex((x) => x.title === m.title);
            return (
              <button
                key={m.title}
                onClick={() => setActiveModule(realIndex)}
                className="card"
                style={{ padding: 18, textAlign: "left", display: "flex", flexDirection: "column", gap: 10 }}
              >
                <m.icon size={20} color="var(--primary)" />
                <span style={{ fontWeight: 700, fontSize: ".9rem" }}>{m.title}</span>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}
