import React, { useState, useEffect } from "react";
import { supabase } from "../../../../lib/supabase";
import { 
  Wrench, 
  Plus, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  Search, 
  CheckCheck,
  FileDown
} from "lucide-react";
import { downloadAsWord, formatRupiahWord, formatTanggalWord } from "../../../../lib/wordExport";

export default function MaintenanceTab({ inventoryItems }) {
  const [maintenanceList, setMaintenanceList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("semua");

  const [form, setForm] = useState({
    barangId: "",
    nama_barang: "",
    kode_barang: "",
    lokasi: "Ruang Terapi",
    jenis_perbaikan: "Servis Ringan / Pergantian Komponen",
    prioritas: "sedang",
    biaya_estimasi: 150000,
    teknisi_vendor: "Teknisi Sarpras Sekolah",
    catatan: ""
  });

  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const fetchMaintenance = async () => {
    try {
      const { data, error } = await supabase
        .from("maintenance_sarpras")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data) {
        setMaintenanceList(data);
      }
    } catch (err) {
      console.warn("Maintenance fetch notice:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMaintenance();

    const channel = supabase
      .channel("maintenance-changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "maintenance_sarpras" }, fetchMaintenance)
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const handleSelectBarang = (e) => {
    const selectedId = e.target.value;
    const item = inventoryItems.find((it) => it.id === selectedId);
    if (item) {
      setForm((prev) => ({
        ...prev,
        barangId: item.id,
        nama_barang: item.nama_barang,
        kode_barang: item.kode_barang,
        lokasi: item.lokasi || "Ruang Terapi"
      }));
    }
  };

  const handleSubmitMaintenance = async (e) => {
    e.preventDefault();
    if (!form.nama_barang) {
      alert("Pilih barang yang memerlukan perbaikan.");
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.from("maintenance_sarpras").insert([
        {
          barang_id: form.barangId,
          nama_barang: form.nama_barang,
          kode_barang: form.kode_barang,
          lokasi: form.lokasi,
          jenis_perbaikan: form.jenis_perbaikan,
          prioritas: form.prioritas,
          biaya_estimasi: form.biaya_estimasi,
          teknisi_vendor: form.teknisi_vendor,
          catatan: form.catatan,
          status: "perlu_perbaikan",
          tgl_pengajuan: new Date().toISOString().split("T")[0],
          created_at: new Date().toISOString()
        }
      ]);

      if (error) throw error;

      // Sync item condition in inventaris
      if (form.barangId) {
        await supabase
          .from("inventaris")
          .update({ kondisi: "rusak_ringan" })
          .eq("id", form.barangId);
      }

      setSuccessMsg(`Tiket perbaikan "${form.nama_barang}" berhasil dibuat di database Supabase!`);
      setForm({
        barangId: "",
        nama_barang: "",
        kode_barang: "",
        lokasi: "Ruang Terapi",
        jenis_perbaikan: "Servis Ringan / Pergantian Komponen",
        prioritas: "sedang",
        biaya_estimasi: 150000,
        teknisi_vendor: "Teknisi Sarpras Sekolah",
        catatan: ""
      });
      fetchMaintenance();
    } catch (err) {
      alert("Gagal membuat tiket: " + err.message);
    }
    setSubmitting(false);
    setTimeout(() => setSuccessMsg(""), 5000);
  };

  const handleUpdateStatus = async (item, newStatus) => {
    try {
      const updates = {
        status: newStatus,
        ...(newStatus === "selesai" ? { tgl_selesai: new Date().toISOString().split("T")[0] } : {})
      };

      const { error } = await supabase
        .from("maintenance_sarpras")
        .update(updates)
        .eq("id", item.id);

      if (error) throw error;

      // If finished, restore condition to 'baik' in inventaris
      const targetBarangId = item.barangId || item.barang_id;
      if (newStatus === "selesai" && targetBarangId) {
        await supabase
          .from("inventaris")
          .update({ kondisi: "baik" })
          .eq("id", targetBarangId);
      }

      fetchMaintenance();
    } catch (err) {
      alert("Gagal memperbarui status: " + err.message);
    }
  };

  const formatRupiah = (val) => {
    if (!val) return "Rp 0";
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(val);
  };

  const handleExportWord = () => {
    const rows = filteredList.length === 0
      ? `<tr><td colspan="7" style="text-align:center; color:#888;">Belum ada data tiket maintenance</td></tr>`
      : filteredList.map((m, idx) => `
          <tr>
            <td>${idx + 1}</td>
            <td>${m.nama_barang}${m.lokasi ? ` (${m.lokasi})` : ""}</td>
            <td>${m.jenis_perbaikan || "-"}</td>
            <td>${(m.prioritas || "-").toUpperCase()}</td>
            <td>${formatRupiahWord(m.biaya_estimasi)}</td>
            <td>${m.teknisi_vendor || "-"}</td>
            <td>${(m.status || "-").replace("_", " ").toUpperCase()}</td>
          </tr>`).join("");

    const totalBiaya = filteredList.reduce((acc, m) => acc + (m.biaya_estimasi || 0), 0);

    const html = `
      <div class="doc-title">Laporan Maintenance &amp; Perbaikan Aset Sarpras</div>
      <div class="doc-subtitle">Per tanggal ${formatTanggalWord(new Date())} — Total Tiket: ${filteredList.length}</div>

      <table class="data-table" style="margin-bottom:16px;">
        <tr>
          <th>No</th><th>Barang / Lokasi</th><th>Jenis Kerusakan</th><th>Prioritas</th>
          <th>Estimasi Biaya</th><th>Teknisi / Vendor</th><th>Status</th>
        </tr>
        ${rows}
      </table>

      <p style="font-weight:bold;">Total Estimasi Biaya Perbaikan: ${formatRupiahWord(totalBiaya)}</p>

      <table class="ttd-block">
        <tr>
          <td>Mengetahui,<br/>Kepala Sekolah<div class="ttd-space"></div><b>( ......................................... )</b></td>
          <td>Baleendah, ${formatTanggalWord(new Date())}<br/>Penanggung Jawab Maintenance<div class="ttd-space"></div><b>( ......................................... )</b></td>
        </tr>
      </table>
    `;
    downloadAsWord(html, "Laporan-Maintenance-Sarpras", "Laporan Maintenance Aset");
  };

  const filteredList = maintenanceList.filter((m) => {
    const matchStatus = filterStatus === "semua" || m.status === filterStatus;
    const q = searchQuery.toLowerCase();
    const matchQ = 
      (m.nama_barang || "").toLowerCase().includes(q) ||
      (m.teknisi_vendor || "").toLowerCase().includes(q) ||
      (m.jenis_perbaikan || "").toLowerCase().includes(q);
    return matchStatus && matchQ;
  });

  return (
    <div className="space-y-6">
      
      {/* Banner */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black font-display text-slate-900 flex items-center gap-2">
            <Wrench className="w-5 h-5 text-violet-600" />
            <span>Manajemen Maintenance & Perbaikan Aset</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Pantau tiket servis, biaya perbaikan, dan status pengerjaan fasilitas / alat terapi ABK.
          </p>
        </div>
        <button
          onClick={handleExportWord}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer shrink-0"
        >
          <FileDown className="w-4 h-4 text-violet-400" />
          <span>Export Laporan Maintenance (Word)</span>
        </button>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-950 border border-emerald-800 text-emerald-200 rounded-2xl flex items-center gap-3 text-xs sm:text-sm font-bold animate-in fade-in">
          <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: New Ticket Form */}
        <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Plus className="w-4 h-4 text-violet-600" />
            <span>Buat Tiket Perbaikan Baru</span>
          </h3>

          <form onSubmit={handleSubmitMaintenance} className="space-y-3 text-xs">
            
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Pilih Barang Perlu Perbaikan *
              </label>
              <select
                value={form.barangId}
                onChange={handleSelectBarang}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-semibold text-slate-800"
              >
                <option value="">-- Pilih Barang Terdaftar --</option>
                {inventoryItems.map((it) => (
                  <option key={it.id} value={it.id}>
                    {it.nama_barang} [{it.kondisi.toUpperCase()}]
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Jenis Kerusakan / Servis *
              </label>
              <input
                type="text"
                required
                placeholder="Contoh: Roda kendur / Kain robek / Sensor mati"
                value={form.jenis_perbaikan}
                onChange={(e) => setForm({ ...form, jenis_perbaikan: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Prioritas
                </label>
                <select
                  value={form.prioritas}
                  onChange={(e) => setForm({ ...form, prioritas: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                >
                  <option value="rendah">Rendah</option>
                  <option value="sedang">Sedang</option>
                  <option value="tinggi">Tinggi / Urgent</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Estimasi Biaya (Rp)
                </label>
                <input
                  type="number"
                  step="25000"
                  value={form.biaya_estimasi}
                  onChange={(e) => setForm({ ...form, biaya_estimasi: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Teknisi / Vendor Penanggung Jawab
              </label>
              <input
                type="text"
                value={form.teknisi_vendor}
                onChange={(e) => setForm({ ...form, teknisi_vendor: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Catatan Diagnosa Fisik
              </label>
              <textarea
                rows={2}
                placeholder="Keterangan kondisi fisik barang..."
                value={form.catatan}
                onChange={(e) => setForm({ ...form, catatan: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-xl shadow-md cursor-pointer disabled:opacity-50"
            >
              {submitting ? "Menyimpan..." : "Buat Tiket Perbaikan"}
            </button>

          </form>
        </div>

        {/* Right: Tickets List */}
        <div className="lg:col-span-8 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
              <input
                type="text"
                placeholder="Cari nama barang / teknisi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl"
              />
            </div>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl font-bold"
            >
              <option value="semua">Semua Status</option>
              <option value="perlu_perbaikan">Perlu Perbaikan</option>
              <option value="sedang_diperbaiki">Sedang Diperbaiki</option>
              <option value="selesai">Selesai (Diperbaiki)</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 border-y border-slate-200 font-bold uppercase tracking-wider text-[10px] text-slate-500">
                <tr>
                  <th className="p-3">Barang Aset</th>
                  <th className="p-3">Kerusakan</th>
                  <th className="p-3">Estimasi Biaya</th>
                  <th className="p-3">Prioritas</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Update Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="p-6 text-center text-slate-400">
                      Memuat tiket maintenance...
                    </td>
                  </tr>
                ) : filteredList.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-6 text-center text-slate-400">
                      Belum ada tiket maintenance recorded.
                    </td>
                  </tr>
                ) : (
                  filteredList.map((m) => (
                    <tr key={m.id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-3">
                        <span className="font-bold text-slate-900 block">{m.nama_barang}</span>
                        <span className="text-[10px] text-slate-500 block">{m.lokasi}</span>
                      </td>
                      <td className="p-3">
                        <span className="font-semibold text-slate-800 block">{m.jenis_perbaikan}</span>
                        <span className="text-[10px] text-slate-400 block">Teknisi: {m.teknisi_vendor}</span>
                      </td>
                      <td className="p-3 font-bold text-emerald-800">
                        {formatRupiah(m.biaya_estimasi)}
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          m.prioritas === "tinggi" ? "bg-rose-100 text-rose-800" : "bg-amber-100 text-amber-800"
                        }`}>
                          {m.prioritas?.toUpperCase()}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          m.status === "selesai" 
                            ? "bg-emerald-100 text-emerald-800" 
                            : m.status === "sedang_diperbaiki"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-rose-100 text-rose-800"
                        }`}>
                          {m.status?.replace("_", " ")?.toUpperCase()}
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-1">
                        {m.status !== "sedang_diperbaiki" && m.status !== "selesai" && (
                          <button
                            onClick={() => handleUpdateStatus(m, "sedang_diperbaiki")}
                            className="px-2 py-1 bg-blue-600 text-white font-bold text-[10px] rounded cursor-pointer"
                          >
                            Proses
                          </button>
                        )}
                        {m.status !== "selesai" && (
                          <button
                            onClick={() => handleUpdateStatus(m, "selesai")}
                            className="px-2 py-1 bg-emerald-600 text-white font-bold text-[10px] rounded cursor-pointer"
                          >
                            Selesai & Pulihkan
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
