export const ROLES = {
  master_admin: {
    id: "master_admin",
    label: "Master Admin",
    title: "Administrator Utama Sistem",
    desc: "Kelola penuh sistem, manajemen pengguna, hak akses, dan log aktivitas.",
    color: "#4F46E5", // Indigo
    badgeBg: "bg-indigo-600",
    menus: [
      { id: "dashboard", label: "Ringkasan Sistem", icon: "LayoutDashboard" },
      { id: "users", label: "Manajemen Akun User", icon: "Users" },
      { id: "roles", label: "Hak Akses & Peran", icon: "ShieldCheck" },
      { id: "settings", label: "Pengaturan Aplikasi", icon: "Settings" },
      { id: "logs", label: "Log Aktivitas Audit", icon: "History" }
    ]
  },
  kepala_sekolah: {
    id: "kepala_sekolah",
    label: "Kepala Sekolah",
    title: "Penanggung Jawab & Pengambil Kebijakan",
    desc: "Persetujuan usulan, laporan perkembangan sekolah, eksekutif monitoring.",
    color: "#0D9488", // Teal
    badgeBg: "bg-teal-600",
    menus: [
      { id: "dashboard", label: "Eksekutif Dashboard", icon: "LayoutDashboard" },
      { id: "approvals", label: "Persetujuan Proposal & Sarpras", icon: "FileCheck" },
      { id: "reports_academic", label: "Laporan Perkembangan Akademik", icon: "BarChart3" },
      { id: "reports_finance", label: "Ringkasan Keuangan Sekolah", icon: "Receipt" },
      { id: "staff_overview", label: "Monitoring Guru & Staf", icon: "UserCheck" }
    ]
  },
  tata_usaha: {
    id: "tata_usaha",
    label: "Tata Usaha",
    title: "Administrasi & Persuratan Sekolah",
    desc: "Kelola surat masuk/keluar, kepegawaian, arsip digital, dan legalitas.",
    color: "#2563EB", // Blue
    badgeBg: "bg-blue-600",
    menus: [
      { id: "dashboard", label: "Dashboard Administrasi", icon: "LayoutDashboard" },
      { id: "surat_masuk", label: "Surat Masuk & Disposisi", icon: "Inbox" },
      { id: "surat_keluar", label: "Surat Keluar & Keputusan", icon: "Send" },
      { id: "kepegawaian", label: "Arsip Data Pegawai / Guru", icon: "FolderGit2" },
      { id: "buku_tamu", label: "Buku Tamu Digital", icon: "BookOpen" }
    ]
  },
  keuangan: {
    id: "keuangan",
    label: "Bidang Keuangan",
    title: "Bendahara & Administrasi Keuangan",
    desc: "Pencatatan SPP, Bantuan Operasional Sekolah (BOS), gaji, dan kwitansi.",
    color: "#059669", // Emerald
    badgeBg: "bg-emerald-600",
    menus: [
      { id: "dashboard", label: "Dashboard Keuangan", icon: "LayoutDashboard" },
      { id: "spp", label: "Pembayaran SPP & Iuran", icon: "CreditCard" },
      { id: "kas_masuk", label: "Penerimaan & Dana BOS", icon: "TrendingUp" },
      { id: "pengeluaran", label: "Pengeluaran & Operasional", icon: "TrendingDown" },
      { id: "kwitansi", label: "Cetak Kwitansi & Laporan", icon: "Printer" }
    ]
  },
  pengajar: {
    id: "pengajar",
    label: "Bidang Pengajar (Guru & Terapis)",
    title: "Guru ABK & Terapis Khusus",
    desc: "Program Pembelajaran Individual (PPI), jurnal harian, dan evaluasi terapi.",
    color: "#7C3AED", // Purple
    badgeBg: "bg-purple-600",
    menus: [
      { id: "dashboard", label: "Dashboard Guru", icon: "LayoutDashboard" },
      { id: "ppi", label: "PPI (Program Pembelajaran Individual)", icon: "FileText" },
      { id: "presensi_kelas", label: "Presensi Siswa Harian", icon: "CalendarCheck" },
      { id: "jurnal_terapi", label: "Jurnal Terapi & Perkembangan", icon: "Activity" },
      { id: "nilai_rapor", label: "Input Evaluasi & Rapor ABK", icon: "Award" }
    ]
  },
  kesiswaan: {
    id: "kesiswaan",
    label: "Bidang Kesiswaan",
    title: "Pengembangan Bakat & Prestasi Siswa",
    desc: "Pendataan murid baru (PPDB), ekstrakurikuler adaptif, prestasi, dan minat.",
    color: "#D97706", // Amber
    badgeBg: "bg-amber-600",
    menus: [
      { id: "dashboard", label: "Dashboard Kesiswaan", icon: "LayoutDashboard" },
      { id: "data_siswa", label: "Data Pokok Siswa ABK", icon: "GraduationCap" },
      { id: "ppdb", label: "Penerimaan Murid Baru (PPDB)", icon: "UserPlus" },
      { id: "ekstrakurikuler", label: "Ekstrakurikuler & Terapi Bakat", icon: "Sparkles" },
      { id: "prestasi", label: "Catatan Prestasi & Lomba", icon: "Trophy" }
    ]
  },
  sarpras: {
    id: "sarpras",
    label: "Sarana Prasarana",
    title: "Pengelolaan Aset & Alat Terapi",
    desc: "Modul inventaris AI Vision, cetak barcode Code128, maintenance, dan fasilitas.",
    color: "#EA580C", // Orange
    badgeBg: "bg-orange-600",
    menus: [
      { id: "inventaris_scan", label: "Pencatatan Inventaris (AI Auto)", icon: "Scan" },
      { id: "aset_list", label: "Aset Sarana Prasarana", icon: "Box" },
      { id: "maintenance", label: "Maintenance & Perbaikan", icon: "Wrench" },
      { id: "kondisi", label: "Kondisi Kelayakan Aset", icon: "CheckCircle2" },
      { id: "pengajuan", label: "Pengajuan Pengadaan Baru", icon: "FilePlus" },
      { id: "peminjaman", label: "Peminjaman Alat Terapi", icon: "ClipboardList" },
      { id: "laporan_sarpras", label: "Laporan Bulanan Inventaris", icon: "FileBarChart" }
    ]
  },
  siswa: {
    id: "siswa",
    label: "Siswa & Orang Tua",
    title: "Portal Informasi Orang Tua Wali",
    desc: "Pantau jurnal perkembangan anak, catatan terapi, jadwal kelas, dan SPP.",
    color: "#DB2777", // Pink
    badgeBg: "bg-pink-600",
    menus: [
      { id: "dashboard", label: "Portal Informasi Anak", icon: "LayoutDashboard" },
      { id: "perkembangan", label: "Laporan Perkembangan Terapi", icon: "Heart" },
      { id: "jadwal", label: "Jadon Terapi & KBM", icon: "Clock" },
      { id: "tagihan", label: "Status SPP & Pembayaran", icon: "Receipt" },
      { id: "konsultasi", label: "Konsultasi Guru / Terapis", icon: "MessageSquare" }
    ]
  }
};
