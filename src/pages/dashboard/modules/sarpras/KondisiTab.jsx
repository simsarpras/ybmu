import React from "react";
import { CheckCircle2, AlertTriangle, XCircle, Wrench, FileDown } from "lucide-react";
import { downloadAsWord, formatTanggalWord } from "../../../../lib/wordExport";

export default function KondisiTab({ items, onSwitchTab }) {
  const baikItems = items.filter((i) => i.kondisi === "baik");
  const rusakRinganItems = items.filter((i) => i.kondisi === "rusak_ringan");
  const rusakBeratItems = items.filter((i) => i.kondisi === "rusak_berat");

  const total = items.length || 1;
  const baikPct = Math.round((baikItems.length / total) * 100);
  const rusakRinganPct = Math.round((rusakRinganItems.length / total) * 100);
  const rusakBeratPct = Math.round((rusakBeratItems.length / total) * 100);

  const renderKategoriRows = (list, label) =>
    list.length === 0
      ? `<tr><td colspan="4" style="text-align:center; color:#888;">Tidak ada barang pada kategori ${label}</td></tr>`
      : list.map((it, idx) => `
          <tr>
            <td>${idx + 1}</td>
            <td>${it.nama_barang}${it.kode_barang ? ` (${it.kode_barang})` : ""}</td>
            <td>${it.lokasi || "-"}</td>
            <td>${it.jumlah || 1} ${it.satuan || "unit"}</td>
          </tr>`).join("");

  const handleExportWord = () => {
    const html = `
      <div class="doc-title">Laporan Kategori Kelayakan Aset Sarpras</div>
      <div class="doc-subtitle">Per tanggal ${formatTanggalWord(new Date())}</div>

      <table class="data-table" style="margin-bottom:14px;">
        <tr><th>Kategori Kelayakan</th><th>Jumlah Item</th><th>Persentase</th></tr>
        <tr><td>Baik (100%)</td><td>${baikItems.length}</td><td>${baikPct}%</td></tr>
        <tr><td>Rusak Ringan</td><td>${rusakRinganItems.length}</td><td>${rusakRinganPct}%</td></tr>
        <tr><td>Rusak Berat</td><td>${rusakBeratItems.length}</td><td>${rusakBeratPct}%</td></tr>
      </table>

      <p style="font-weight:bold; margin-top:16px;">Rincian Kategori: Baik</p>
      <table class="data-table" style="margin-bottom:14px;">
        <tr><th>No</th><th>Nama Barang</th><th>Lokasi</th><th>Jumlah</th></tr>
        ${renderKategoriRows(baikItems, "Baik")}
      </table>

      <p style="font-weight:bold;">Rincian Kategori: Rusak Ringan</p>
      <table class="data-table" style="margin-bottom:14px;">
        <tr><th>No</th><th>Nama Barang</th><th>Lokasi</th><th>Jumlah</th></tr>
        ${renderKategoriRows(rusakRinganItems, "Rusak Ringan")}
      </table>

      <p style="font-weight:bold;">Rincian Kategori: Rusak Berat</p>
      <table class="data-table" style="margin-bottom:20px;">
        <tr><th>No</th><th>Nama Barang</th><th>Lokasi</th><th>Jumlah</th></tr>
        ${renderKategoriRows(rusakBeratItems, "Rusak Berat")}
      </table>

      <table class="ttd-block">
        <tr>
          <td>Mengetahui,<br/>Kepala Sekolah<div class="ttd-space"></div><b>( ......................................... )</b></td>
          <td>Baleendah, ${formatTanggalWord(new Date())}<br/>Pengelola Sarpras<div class="ttd-space"></div><b>( ......................................... )</b></td>
        </tr>
      </table>
    `;
    downloadAsWord(html, "Laporan-Kelayakan-Aset-Sarpras", "Laporan Kelayakan Aset");
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black font-display text-slate-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-violet-600" />
            <span>Kondisi & Kelayakan Aset Sarpras SLB</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Monitoring tingkat kelayakan fisik alat terapi & fasilitas sekolah secara realtime.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportWord}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer"
          >
            <FileDown className="w-4 h-4 text-violet-400" />
            <span>Export Laporan Kelayakan (Word)</span>
          </button>
          <button
            onClick={() => onSwitchTab("maintenance")}
            className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Wrench className="w-4 h-4" />
            <span>Ke Menu Maintenance</span>
          </button>
        </div>
      </div>

      {/* KPI Condition Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        
        <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-3xl space-y-2">
          <div className="flex items-center justify-between text-emerald-800">
            <span className="text-xs font-bold uppercase tracking-wider">Kondisi Baik (100%)</span>
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
          </div>
          <div className="text-3xl font-black text-emerald-900">{baikItems.length} <span className="text-sm font-semibold text-emerald-700">Item</span></div>
          <p className="text-xs text-emerald-700 font-medium">{baikPct}% dari total aset siap pakai untuk pembelajaran ABK.</p>
        </div>

        <div className="bg-amber-50 border border-amber-200 p-6 rounded-3xl space-y-2">
          <div className="flex items-center justify-between text-amber-800">
            <span className="text-xs font-bold uppercase tracking-wider">Rusak Ringan</span>
            <AlertTriangle className="w-6 h-6 text-amber-600" />
          </div>
          <div className="text-3xl font-black text-amber-900">{rusakRinganItems.length} <span className="text-sm font-semibold text-amber-700">Item</span></div>
          <p className="text-xs text-amber-700 font-medium">{rusakRinganPct}% memerlukan perawatan ringan atau servis komponen.</p>
        </div>

        <div className="bg-rose-50 border border-rose-200 p-6 rounded-3xl space-y-2">
          <div className="flex items-center justify-between text-rose-800">
            <span className="text-xs font-bold uppercase tracking-wider">Rusak Berat</span>
            <XCircle className="w-6 h-6 text-rose-600" />
          </div>
          <div className="text-3xl font-black text-rose-900">{rusakBeratItems.length} <span className="text-sm font-semibold text-rose-700">Item</span></div>
          <p className="text-xs text-rose-700 font-medium">{rusakBeratPct}% memerlukan pergantian total atau perbaikan mayor.</p>
        </div>

      </div>

      {/* Damaged Assets Priority List */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-slate-900 font-display flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-600" />
          <span>Daftar Aset Yang Memerlukan Perhatian ({rusakRinganItems.length + rusakBeratItems.length})</span>
        </h3>

        {[...rusakRinganItems, ...rusakBeratItems].length === 0 ? (
          <div className="p-8 text-center text-slate-400 text-xs">
            Selamat! Semua barang aset sarpras sekolah dalam kondisi <span className="font-bold text-emerald-600">BAIK 100%</span>.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[...rusakRinganItems, ...rusakBeratItems].map((item) => (
              <div key={item.id} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={item.fotoUrl || "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=100&q=80"}
                    alt={item.nama_barang}
                    className="w-12 h-12 object-cover rounded-xl border border-slate-200"
                  />
                  <div>
                    <span className="font-bold text-slate-900 text-xs block">{item.nama_barang}</span>
                    <span className="text-[11px] text-slate-500 block">{item.lokasi || "Ruang Terapi"} | Kode: {item.kode_barang}</span>
                    <span className={`inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold ${
                      item.kondisi === "rusak_ringan" ? "bg-amber-100 text-amber-800" : "bg-rose-100 text-rose-800"
                    }`}>
                      Kondisi: {item.kondisi?.toUpperCase()}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onSwitchTab("maintenance")}
                  className="px-3 py-1.5 bg-violet-600 text-white font-bold text-[10px] rounded-xl cursor-pointer shrink-0"
                >
                  Servis
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
