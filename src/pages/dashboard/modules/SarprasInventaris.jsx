import React, { useState, useEffect } from "react";
import { supabase } from "../../../lib/supabase";

import InventarisScanTab from "./sarpras/InventarisScanTab";
import AsetListTab from "./sarpras/AsetListTab";
import PeminjamanTab from "./sarpras/PeminjamanTab";
import MaintenanceTab from "./sarpras/MaintenanceTab";
import PengajuanTab from "./sarpras/PengajuanTab";
import KondisiTab from "./sarpras/KondisiTab";
import LaporanSarprasTab from "./sarpras/LaporanSarprasTab";

import { 
  Scan, 
  Box, 
  Wrench, 
  CheckCircle2, 
  FilePlus, 
  ClipboardList, 
  FileBarChart 
} from "lucide-react";

export default function SarprasInventaris({ activeTab: externalTab }) {
  const [internalTab, setInternalTab] = useState(externalTab || "inventaris_scan");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Sync internal tab whenever external menu tab changes from Dashboard sidebar
  useEffect(() => {
    if (externalTab) {
      setInternalTab(externalTab);
    }
  }, [externalTab]);

  // Initial Sample Data as fallback when Firestore is empty
  const SAMPLE_ITEMS = [
    {
      id: "INV-DEMO-01",
      nama_barang: "Bola Terapi Sensori Vestibular 65cm",
      kode_barang: "ALA-202608-A101",
      kategori: "alat_terapi",
      merk_tipe: "Gymnic Physio Pro",
      spesifikasi: "Bahan karet PVC elastis tebal diameter 65cm untuk stimuasi sensori & motorik",
      lokasi: "Ruang Terapi Sensori A",
      jumlah: 3,
      satuan: "unit",
      kondisi: "baik",
      harga_estimasi: 450000,
      fotoUrl: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: "INV-DEMO-02",
      nama_barang: "Papan Titian Keseimbangan Motorik",
      kode_barang: "ALA-202608-B202",
      kategori: "alat_olahraga",
      merk_tipe: "KiddieBalance Pro",
      spesifikasi: "Kayu halus lapis karet anti-selip panjang 2 meter",
      lokasi: "Ruang Olahraga Adaptif",
      jumlah: 2,
      satuan: "set",
      kondisi: "baik",
      harga_estimasi: 850000,
      fotoUrl: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: "INV-DEMO-03",
      nama_barang: "Kursi Roda Adaptif Anak ABK",
      kode_barang: "KND-202608-C303",
      kategori: "alat_terapi",
      merk_tipe: "Karma Flex Pro",
      spesifikasi: "Sandaran fleksibel dengan penahan leher & sabuk pengaman khusus",
      lokasi: "Ruang Terapi Fisik",
      jumlah: 1,
      satuan: "unit",
      kondisi: "rusak_ringan",
      harga_estimasi: 3500000,
      fotoUrl: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=400&q=80"
    }
  ];

  const [dbError, setDbError] = useState(null);
  const [isRealDb, setIsRealDb] = useState(false);
  const [showSqlGuide, setShowSqlGuide] = useState(false);

  const fetchItems = async () => {
    try {
      const { data, error } = await supabase
        .from("inventaris")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        setDbError(error.message);
        setIsRealDb(false);
        setItems(SAMPLE_ITEMS);
      } else {
        setDbError(null);
        setIsRealDb(true);
        if (!data || data.length === 0) {
          setItems([]);
        } else {
          const mapped = data.map((d) => ({
            ...d,
            fotoUrl: d.foto_url || d.fotoUrl
          }));
          setItems(mapped);
        }
      }
    } catch (err) {
      setDbError(err.message);
      setIsRealDb(false);
      setItems(SAMPLE_ITEMS);
    } finally {
      setLoading(false);
    }
  };

  // Subscribe to real-time Supabase `inventaris` table
  useEffect(() => {
    fetchItems();

    const channel = supabase
      .channel("inventaris-changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "inventaris" }, fetchItems)
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const TABS = [
    { id: "inventaris_scan", label: "Pencatatan (AI Auto)", icon: Scan },
    { id: "aset_list", label: "Aset Sarpras", icon: Box },
    { id: "kondisi", label: "Kelayakan Aset", icon: CheckCircle2 },
    { id: "peminjaman", label: "Peminjaman Alat", icon: ClipboardList },
    { id: "maintenance", label: "Maintenance", icon: Wrench },
    { id: "pengajuan", label: "Pengajuan Baru", icon: FilePlus },
    { id: "laporan_sarpras", label: "Laporan Bulanan", icon: FileBarChart }
  ];

  const handleItemAddedLocally = (newItem) => {
    setItems((prev) => [newItem, ...prev.filter((i) => i.id !== newItem.id)]);
  };

  const SQL_SCRIPT = `-- Run query ini di Supabase Dashboard -> SQL Editor:

CREATE TABLE IF NOT EXISTS public.users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  uid TEXT UNIQUE,
  nama TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT DEFAULT 'pengajar',
  bidang TEXT,
  aktif BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.inventaris (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nama_barang TEXT NOT NULL,
  kode_barang TEXT UNIQUE NOT NULL,
  kategori TEXT DEFAULT 'alat_terapi',
  merk_tipe TEXT,
  spesifikasi TEXT,
  lokasi TEXT,
  jumlah INT DEFAULT 1,
  satuan TEXT DEFAULT 'unit',
  kondisi TEXT DEFAULT 'baik',
  harga_estimasi NUMERIC DEFAULT 0,
  foto_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.peminjaman_sarpras (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  barang_id TEXT,
  nama_barang TEXT NOT NULL,
  kode_barang TEXT,
  jenis_peminjam TEXT DEFAULT 'internal',
  peminjam TEXT NOT NULL,
  role_peminjam TEXT,
  instansi_asal TEXT,
  no_identitas TEXT,
  no_telp TEXT,
  alamat TEXT,
  jumlah INT DEFAULT 1,
  tgl_pinjam TEXT,
  tgl_kembali_rencana TEXT,
  tgl_kembali_aktual TEXT,
  tujuan_penggunaan TEXT,
  catatan TEXT,
  status TEXT DEFAULT 'dipinjam',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.maintenance_sarpras (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  barang_id TEXT,
  nama_barang TEXT NOT NULL,
  kode_barang TEXT,
  lokasi TEXT,
  jenis_perbaikan TEXT,
  prioritas TEXT DEFAULT 'sedang',
  biaya_estimasi NUMERIC DEFAULT 0,
  teknisi_vendor TEXT,
  catatan TEXT,
  status TEXT DEFAULT 'perlu_perbaikan',
  tgl_pengajuan TEXT,
  tgl_selesai TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.pengajuan_sarpras (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nama_barang TEXT NOT NULL,
  kategori TEXT DEFAULT 'alat_terapi',
  jumlah INT DEFAULT 1,
  estimasi_harga NUMERIC DEFAULT 0,
  alasan_kebutuhan TEXT,
  urgensi TEXT DEFAULT 'sedang',
  pemohon TEXT,
  catatan_kepsek TEXT,
  status TEXT DEFAULT 'menunggu',
  tgl_pengajuan TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Hak Akses Schema Public untuk role anon & authenticated
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated, service_role;

-- Aktifkan Row Level Security
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventaris ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.peminjaman_sarpras ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.maintenance_sarpras ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pengajuan_sarpras ENABLE ROW LEVEL SECURITY;

-- Drop Policy lama jika ada
DROP POLICY IF EXISTS "Allow public access users" ON public.users;
DROP POLICY IF EXISTS "Allow public access inventaris" ON public.inventaris;
DROP POLICY IF EXISTS "Allow public access peminjaman" ON public.peminjaman_sarpras;
DROP POLICY IF EXISTS "Allow public access maintenance" ON public.maintenance_sarpras;
DROP POLICY IF EXISTS "Allow public access pengajuan" ON public.pengajuan_sarpras;

-- Buat Ulang Policy Akses Publik
CREATE POLICY "Allow public access users" ON public.users FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public access inventaris" ON public.inventaris FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public access peminjaman" ON public.peminjaman_sarpras FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public access maintenance" ON public.maintenance_sarpras FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public access pengajuan" ON public.pengajuan_sarpras FOR ALL USING (true) WITH CHECK (true);`;

  return (
    <div className="space-y-6">
      
      {/* Database Connection Status Banner */}
      <div className={`p-4 rounded-2xl border text-xs sm:text-sm font-semibold flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
        isRealDb 
          ? "bg-emerald-950/60 border-emerald-800/80 text-emerald-200" 
          : "bg-amber-950/70 border-amber-800/80 text-amber-200"
      }`}>
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full shrink-0 ${isRealDb ? "bg-emerald-400 animate-pulse" : "bg-amber-400 animate-ping"}`} />
          <div>
            {isRealDb ? (
              <p>
                <span className="font-bold text-white">Database Supabase Terhubung Aktif!</span> (Tabel <code className="bg-emerald-900 px-1.5 py-0.5 rounded text-emerald-300">inventaris</code> terdeteksi di proyek <span className="font-mono text-emerald-300">ypimpefyrbuqgpcotlde</span>)
              </p>
            ) : (
              <p>
                <span className="font-bold text-amber-300">Database Supabase Belum Siap / Tabel Belum Dibuat</span>: <span className="text-amber-100 font-mono text-xs">{dbError || "Menghubungkan ke Supabase..."}</span>
              </p>
            )}
          </div>
        </div>

        {!isRealDb && (
          <button
            onClick={() => setShowSqlGuide(!showSqlGuide)}
            className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs shadow-sm transition-all cursor-pointer shrink-0"
          >
            {showSqlGuide ? "Sembunyikan Script SQL" : "Cara Buat Tabel di Supabase"}
          </button>
        )}
      </div>

      {showSqlGuide && (
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-3 animate-in fade-in">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-amber-400 text-sm">Langkah Mudah Menghubungkan Database Supabase:</h4>
            <button
              onClick={() => {
                navigator.clipboard.writeText(SQL_SCRIPT);
                alert("Script SQL berhasil disalin ke clipboard!");
              }}
              className="px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-lg text-xs font-bold hover:bg-amber-500/30 cursor-pointer"
            >
              📋 Salin Script SQL
            </button>
          </div>
          <ol className="list-decimal list-inside text-xs text-slate-300 space-y-1">
            <li>Buka Dashboard Supabase: <a href="https://supabase.com/dashboard/project/ypimpefyrbuqgpcotlde/sql" target="_blank" rel="noreferrer" className="text-violet-400 underline font-mono">https://supabase.com/dashboard/project/ypimpefyrbuqgpcotlde/sql</a></li>
            <li>Pilih <strong>SQL Editor</strong> di menu sebelah kiri &rarr; klik <strong>New Query</strong></li>
            <li>Tempelkan (Paste) skrip SQL di bawah ini, lalu klik tombol <strong>RUN</strong></li>
          </ol>
          <pre className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-[11px] font-mono text-slate-300 overflow-x-auto max-h-52">
            {SQL_SCRIPT}
          </pre>
          <p className="text-[11px] text-amber-300/90">
            Catatan: kalau tabel <code className="bg-slate-800 px-1 rounded">peminjaman_sarpras</code> sudah pernah dibuat sebelumnya,
            script di atas tidak akan menambah kolom baru (Jenis Peminjam, Instansi, dsb). Jalankan juga file
            <code className="bg-slate-800 px-1 rounded mx-1">supabase/migrations/003_peminjaman_eksternal.sql</code>
            di SQL Editor agar fitur Peminjaman Pihak Luar Sekolah berfungsi.
          </p>
        </div>
      )}

      {/* Sub-Navigation Tabs */}
      <div className="bg-slate-900 text-slate-300 p-2 rounded-2xl shadow-md border border-slate-800 flex items-center gap-1.5 overflow-x-auto text-xs font-bold scrollbar-none">
        {TABS.map((tab) => {
          const IconComponent = tab.icon;
          const isActive = internalTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setInternalTab(tab.id)}
              className={`
                flex items-center gap-2 px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap shrink-0
                ${isActive 
                  ? "bg-violet-600 text-white shadow-md shadow-violet-600/30 font-black" 
                  : "hover:bg-slate-800 text-slate-400 hover:text-slate-200"
                }
              `}
            >
              <IconComponent className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* View Switcher Render */}
      <div>
        {internalTab === "inventaris_scan" && (
          <InventarisScanTab onItemAdded={handleItemAddedLocally} />
        )}

        {internalTab === "aset_list" && (
          <AsetListTab items={items} loading={loading} />
        )}

        {internalTab === "kondisi" && (
          <KondisiTab items={items} onSwitchTab={(tabId) => setInternalTab(tabId)} />
        )}

        {internalTab === "peminjaman" && (
          <PeminjamanTab inventoryItems={items} />
        )}

        {internalTab === "maintenance" && (
          <MaintenanceTab inventoryItems={items} />
        )}

        {internalTab === "pengajuan" && (
          <PengajuanTab />
        )}

        {internalTab === "laporan_sarpras" && (
          <LaporanSarprasTab items={items} />
        )}
      </div>

    </div>
  );
}
