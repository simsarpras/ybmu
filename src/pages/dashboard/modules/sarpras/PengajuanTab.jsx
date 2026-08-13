import React, { useState, useEffect } from "react";
import { supabase } from "../../../../lib/supabase";
import { 
  FilePlus, 
  Plus, 
  CheckCircle, 
  Clock, 
  ArrowRight, 
  Search, 
  ShoppingBag, 
  Check 
} from "lucide-react";

export default function PengajuanTab() {
  const [pengajuanList, setPengajuanList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const [form, setForm] = useState({
    nama_barang: "",
    kategori: "alat_terapi",
    jumlah: 2,
    estimasi_harga: 1200000,
    alasan_kebutuhan: "Kebutuhan mendesak untuk kelas terapi siswa TKLB & SDLB Autis",
    urgensi: "tinggi",
    pemohon: "Unit Sarpras SLB G YBMU"
  });

  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const fetchPengajuan = async () => {
    try {
      const { data, error } = await supabase
        .from("pengajuan_sarpras")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data) {
        setPengajuanList(data);
      }
    } catch (err) {
      console.warn("Pengajuan fetch notice:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPengajuan();

    const channel = supabase
      .channel("pengajuan-changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "pengajuan_sarpras" }, fetchPengajuan)
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const handleSubmitPengajuan = async (e) => {
    e.preventDefault();
    if (!form.nama_barang || !form.alasan_kebutuhan) {
      alert("Lengkapi nama barang dan alasan kebutuhan.");
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.from("pengajuan_sarpras").insert([
        {
          nama_barang: form.nama_barang,
          kategori: form.kategori,
          jumlah: form.jumlah,
          estimasi_harga: form.estimasi_harga,
          alasan_kebutuhan: form.alasan_kebutuhan,
          urgensi: form.urgensi,
          pemohon: form.pemohon,
          status: "menunggu",
          tgl_pengajuan: new Date().toISOString().split("T")[0],
          created_at: new Date().toISOString()
        }
      ]);

      if (error) throw error;

      setSuccessMsg(`Usulan pengadaan "${form.nama_barang}" telah dikirim ke Kepala Sekolah!`);
      setForm({
        nama_barang: "",
        kategori: "alat_terapi",
        jumlah: 2,
        estimasi_harga: 1200000,
        alasan_kebutuhan: "Kebutuhan mendesak untuk kelas terapi siswa TKLB & SDLB Autis",
        urgensi: "tinggi",
        pemohon: "Unit Sarpras SLB G YBMU"
      });
      fetchPengajuan();
    } catch (err) {
      alert("Gagal mengirim usulan: " + err.message);
    }
    setSubmitting(false);
    setTimeout(() => setSuccessMsg(""), 5000);
  };

  const handleTransferToInventaris = async (pengajuan) => {
    if (window.confirm(`Transfer "${pengajuan.nama_barang}" langsung menjadi aset resmi di tabel Inventaris & buatkan Barcode?`)) {
      try {
        const prefix = (pengajuan.kategori || "ALA").substring(0, 3).toUpperCase();
        const now = new Date();
        const YYYY = now.getFullYear();
        const MM = String(now.getMonth() + 1).padStart(2, '0');
        const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
        const generatedCode = `${prefix}-${YYYY}${MM}-${rand}`;

        const { error: insErr } = await supabase.from("inventaris").insert([
          {
            nama_barang: pengajuan.nama_barang,
            kategori: pengajuan.kategori || "alat_terapi",
            kode_barang: generatedCode,
            merk_tipe: "Hasil Pengadaan Sekolah",
            spesifikasi: pengajuan.alasan_kebutuhan || "-",
            lokasi: "Ruang Terapi / Kelas ABK",
            jumlah: pengajuan.jumlah || 1,
            satuan: "unit",
            kondisi: "baik",
            harga_estimasi: pengajuan.estimasi_harga || 0,
            foto_url: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=400&q=80",
            created_at: new Date().toISOString()
          }
        ]);

        if (insErr) throw insErr;

        const { error: updErr } = await supabase
          .from("pengajuan_sarpras")
          .update({ status: "dibeli" })
          .eq("id", pengajuan.id);

        if (updErr) throw updErr;

        alert(`Barang "${pengajuan.nama_barang}" berhasil ditransfer ke Inventaris dengan Kode Barcode: ${generatedCode}!`);
        fetchPengajuan();
      } catch (err) {
        alert("Gagal menransfer ke inventaris: " + err.message);
      }
    }
  };

  const handleApproveByKepsek = async (id) => {
    try {
      const { error } = await supabase
        .from("pengajuan_sarpras")
        .update({
          status: "disetujui",
          catatan_kepsek: "Disetujui untuk dianggarkan pada anggaran operasional sekolah."
        })
        .eq("id", id);

      if (error) throw error;
      fetchPengajuan();
    } catch (err) {
      alert("Gagal update status: " + err.message);
    }
  };

  const formatRupiah = (val) => {
    if (!val) return "Rp 0";
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(val);
  };

  const filteredPengajuan = pengajuanList.filter((p) => {
    const q = searchQuery.toLowerCase();
    return (
      (p.nama_barang || "").toLowerCase().includes(q) ||
      (p.alasan_kebutuhan || "").toLowerCase().includes(q) ||
      (p.pemohon || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      
      {/* Banner */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black font-display text-slate-900 flex items-center gap-2">
            <FilePlus className="w-5 h-5 text-violet-600" />
            <span>Usulan Pengadaan Sarpras & Alat Terapi Baru</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Pengajuan fasilitas baru oleh Sarpras untuk disetujui Kepala Sekolah & Yayasan. Terhubung ke Firestore.
          </p>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-950 border border-emerald-800 text-emerald-200 rounded-2xl flex items-center gap-3 text-xs sm:text-sm font-bold animate-in fade-in">
          <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Form & Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Form Column */}
        <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Plus className="w-4 h-4 text-violet-600" />
            <span>Form Proposal Pengadaan Baru</span>
          </h3>

          <form onSubmit={handleSubmitPengajuan} className="space-y-3 text-xs">
            
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Nama Barang / Fasilitas *
              </label>
              <input
                type="text"
                required
                placeholder="Contoh: Ayunan Terapi Vestibular / Matras Terapis"
                value={form.nama_barang}
                onChange={(e) => setForm({ ...form, nama_barang: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Jumlah
                </label>
                <input
                  type="number"
                  min="1"
                  value={form.jumlah}
                  onChange={(e) => setForm({ ...form, jumlah: parseInt(e.target.value) || 1 })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Tingkat Urgensi
                </label>
                <select
                  value={form.urgensi}
                  onChange={(e) => setForm({ ...form, urgensi: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                >
                  <option value="rendah">Rendah</option>
                  <option value="sedang">Sedang</option>
                  <option value="tinggi">Tinggi</option>
                  <option value="mendesak">Mendesak</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Estimasi Total Biaya (Rp)
              </label>
              <input
                type="number"
                step="50000"
                value={form.estimasi_harga}
                onChange={(e) => setForm({ ...form, estimasi_harga: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-semibold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Alasan & Justifikasi Kebutuhan *
              </label>
              <textarea
                rows={3}
                required
                placeholder="Alasan mengapa alat ini dibutuhkan untuk pembelajaran / terapi siswa ABK..."
                value={form.alasan_kebutuhan}
                onChange={(e) => setForm({ ...form, alasan_kebutuhan: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-xl shadow-md cursor-pointer disabled:opacity-50"
            >
              {submitting ? "Kirim Proposal..." : "Kirim Pengajuan Ke Kepala Sekolah"}
            </button>

          </form>
        </div>

        {/* Table Column */}
        <div className="lg:col-span-8 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-3 text-xs">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
              <input
                type="text"
                placeholder="Cari proposal barang..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 border-y border-slate-200 font-bold uppercase tracking-wider text-[10px] text-slate-500">
                <tr>
                  <th className="p-3">Nama Usulan</th>
                  <th className="p-3">Estimasi Biaya</th>
                  <th className="p-3">Urgensi</th>
                  <th className="p-3">Status Persetujuan</th>
                  <th className="p-3 text-right">Aksi & Transfer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="p-6 text-center text-slate-400">
                      Memuat daftar usulan pengadaan...
                    </td>
                  </tr>
                ) : filteredPengajuan.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-6 text-center text-slate-400">
                      Belum ada usulan pengadaan barang.
                    </td>
                  </tr>
                ) : (
                  filteredPengajuan.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-3">
                        <span className="font-bold text-slate-900 block">{p.nama_barang} ({p.jumlah}x)</span>
                        <span className="text-[10px] text-slate-500 block max-w-xs">{p.alasan_kebutuhan}</span>
                      </td>
                      <td className="p-3 font-bold text-emerald-800">
                        {formatRupiah(p.estimasi_harga)}
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          p.urgensi === "mendesak" || p.urgensi === "tinggi" 
                            ? "bg-rose-100 text-rose-800" 
                            : "bg-amber-100 text-amber-800"
                        }`}>
                          {p.urgensi?.toUpperCase()}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          p.status === "disetujui" || p.status === "dibeli"
                            ? "bg-emerald-100 text-emerald-800"
                            : p.status === "ditolak"
                            ? "bg-rose-100 text-rose-800"
                            : "bg-amber-100 text-amber-800"
                        }`}>
                          {p.status === "menunggu" ? "MENUNGGU KEPSEK" : p.status?.toUpperCase()}
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-1">
                        {p.status === "menunggu" && (
                          <button
                            onClick={() => handleApproveByKepsek(p.id)}
                            className="px-2 py-1 bg-emerald-600 text-white font-bold text-[10px] rounded cursor-pointer"
                            title="Setujui Usulan"
                          >
                            Setujui
                          </button>
                        )}
                        {(p.status === "disetujui" || p.status === "menunggu") && (
                          <button
                            onClick={() => handleTransferToInventaris(p)}
                            className="px-2.5 py-1 bg-violet-600 hover:bg-violet-500 text-white font-bold text-[10px] rounded shadow-xs cursor-pointer flex items-center gap-1 ml-auto"
                            title="Telah Dibeli -> Buatkan Barcode"
                          >
                            <ShoppingBag className="w-3 h-3" />
                            <span>Transfer Aset</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
}
