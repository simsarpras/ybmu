import React from "react";
import { FileBarChart, Printer, Download, Building, ShieldCheck, HeartHandshake, FileDown } from "lucide-react";
import { SCHOOL_INFO } from "../../../../data/schoolData";
import { downloadAsWord, formatTanggalWord } from "../../../../lib/wordExport";

export default function LaporanSarprasTab({ items }) {
  const totalItems = items.length;
  const totalValue = items.reduce((acc, curr) => acc + (curr.harga_estimasi || 0) * (curr.jumlah || 1), 0);
  const baikCount = items.filter(i => i.kondisi === "baik").length;
  const rusakCount = items.filter(i => i.kondisi !== "baik").length;

  const formatRupiah = (val) => {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(val);
  };

  const handlePrintReport = () => {
    window.print();
  };

  const handleExportWord = () => {
    const rows = items.length === 0
      ? `<tr><td colspan="8" style="text-align:center; color:#888;">Belum ada data aset</td></tr>`
      : items.map((it, idx) => `
          <tr>
            <td>${idx + 1}</td>
            <td>${it.kode_barang || "-"}</td>
            <td>${it.nama_barang}</td>
            <td>${it.kategori || "-"}</td>
            <td>${it.lokasi || "-"}</td>
            <td style="text-align:center;">${it.jumlah || 1} ${it.satuan || "unit"}</td>
            <td>${(it.kondisi || "baik").toUpperCase()}</td>
            <td style="text-align:right;">${formatRupiah((it.harga_estimasi || 0) * (it.jumlah || 1))}</td>
          </tr>`).join("");

    const html = `
      <div class="doc-title">Laporan Rekapitulasi Inventaris Aset &amp; Alat Terapi</div>
      <div class="doc-subtitle">Periode Laporan: ${new Date().toLocaleDateString("id-ID", { month: "long", year: "numeric" })}</div>

      <table class="data-table" style="margin-bottom:16px;">
        <tr><th>Total Item Aset</th><th>Kondisi Baik</th><th>Perlu Reparasi</th><th>Total Estimasi Valuasi</th></tr>
        <tr>
          <td style="text-align:center;">${totalItems}</td>
          <td style="text-align:center;">${baikCount}</td>
          <td style="text-align:center;">${rusakCount}</td>
          <td style="text-align:right;">${formatRupiah(totalValue)}</td>
        </tr>
      </table>

      <p style="font-weight:bold;">Rincian Barang Aset Terdaftar:</p>
      <table class="data-table" style="margin-bottom:20px;">
        <tr>
          <th>No</th><th>Kode Barcode</th><th>Nama Barang</th><th>Kategori</th>
          <th>Lokasi</th><th>Jumlah</th><th>Kondisi</th><th>Nilai Estimasi</th>
        </tr>
        ${rows}
      </table>

      <table class="ttd-block">
        <tr>
          <td>Mengetahui,<br/>Kepala Sekolah ${SCHOOL_INFO?.name || "SLB G YBMU Baleendah"}<div class="ttd-space"></div><b>( Hj. Penanggung Jawab, M.Pd )</b><br/><span style="font-size:9pt;">NIP. 19780512 200501 2 004</span></td>
          <td>Baleendah, ${formatTanggalWord(new Date())}<br/>Kepala Unit Sarana Prasarana<div class="ttd-space"></div><b>( Pengelola Sarpras SLB )</b><br/><span style="font-size:9pt;">NIP. 19850914 201001 1 008</span></td>
        </tr>
      </table>
    `;
    downloadAsWord(html, "Laporan-Bulanan-Sarpras", "Laporan Bulanan Sarpras");
  };

  return (
    <div className="space-y-6">
      
      {/* Action Bar */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4 print:hidden">
        <div>
          <h2 className="text-xl font-black font-display text-slate-900 flex items-center gap-2">
            <FileBarChart className="w-5 h-5 text-violet-600" />
            <span>Laporan Eksekutif Sarana Prasarana & Inventaris</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Laporan rekapitulasi aset resmi untuk Kepala Sekolah & Yayasan Bina Mandiri Utama.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExportWord}
            className="px-5 py-2.5 bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs rounded-xl shadow-md transition-colors flex items-center gap-2 cursor-pointer"
          >
            <FileDown className="w-4 h-4" />
            <span>Export Laporan Bulanan (Word)</span>
          </button>
          <button
            onClick={handlePrintReport}
            className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-md transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4 text-violet-400" />
            <span>Cetak Laporan / Simpan PDF</span>
          </button>
        </div>
      </div>

      {/* Printable Report Document Container */}
      <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-sm space-y-8 font-sans print:p-0 print:border-none print:shadow-none">
        
        {/* Official Kop Surat Header */}
        <div className="border-b-4 border-double border-slate-900 pb-6 text-center space-y-2">
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-violet-600 text-white flex items-center justify-center font-bold">
              <Building className="w-6 h-6" />
            </div>
            <div className="text-left">
              <h1 className="text-lg font-black uppercase tracking-tight text-slate-900">
                YAYASAN BINA MANDIRI UTAMA BALEENDAH
              </h1>
              <h2 className="text-base font-black text-violet-600 uppercase tracking-wide">
                SLB G YBMU BALEENDAH (PENDIDIKAN KHUSUS ABK)
              </h2>
              <p className="text-[11px] text-slate-600">
                Jl. Adipati Agung No. 23, Baleendah, Kec. Baleendah, Kab. Bandung, Jawa Barat 40375
              </p>
            </div>
          </div>
        </div>

        {/* Report Title */}
        <div className="text-center space-y-1">
          <h3 className="text-base font-bold text-slate-900 uppercase tracking-wider underline">
            LAPORAN REKAPITULASI INVENTARIS ASET & ALAT TERAPI
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            Periode Laporan: {new Date().toLocaleDateString("id-ID", { month: "long", year: "numeric" })}
          </p>
        </div>

        {/* Executive Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-center space-y-1">
            <span className="text-slate-500 font-bold block text-[10px] uppercase">TOTAL ITEM ASET</span>
            <span className="text-2xl font-black text-slate-900">{totalItems}</span>
            <span className="text-[10px] text-slate-500 block">Barang Terdaftar</span>
          </div>

          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-1">
            <span className="text-emerald-700 font-bold block text-[10px] uppercase">KONDISI BAIK</span>
            <span className="text-2xl font-black text-emerald-900">{baikCount}</span>
            <span className="text-[10px] text-emerald-700 block">Siap Pakai</span>
          </div>

          <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl text-center space-y-1">
            <span className="text-rose-700 font-bold block text-[10px] uppercase">PERLU REPARASI</span>
            <span className="text-2xl font-black text-rose-900">{rusakCount}</span>
            <span className="text-[10px] text-rose-700 block">Servis / Rusak</span>
          </div>

          <div className="p-4 bg-violet-50 border border-violet-200 rounded-2xl text-center space-y-1">
            <span className="text-violet-700 font-bold block text-[10px] uppercase">TOTAL ESTIMASI VALUASI</span>
            <span className="text-lg font-black text-violet-900 block truncate">{formatRupiah(totalValue)}</span>
            <span className="text-[10px] text-violet-700 block">Nilai Aset Terdaftar</span>
          </div>
        </div>

        {/* Detailed Table */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            Rincian Barang Aset Terdaftar:
          </h4>
          <table className="w-full text-left text-xs border border-slate-300">
            <thead className="bg-slate-100 font-bold uppercase text-[10px] text-slate-700 border-b border-slate-300">
              <tr>
                <th className="p-2 border.r border-slate-300">No</th>
                <th className="p-2 border-r border-slate-300">Kode Barcode</th>
                <th className="p-2 border-r border-slate-300">Nama Barang & Tipe</th>
                <th className="p-2 border-r border-slate-300">Kategori</th>
                <th className="p-2 border-r border-slate-300">Lokasi</th>
                <th className="p-2 border-r border-slate-300 text-center">Jumlah</th>
                <th className="p-2 border-r border-slate-300">Kondisi</th>
                <th className="p-2 text-right">Nilai Estimasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {items.map((it, idx) => (
                <tr key={it.id || idx}>
                  <td className="p-2 border-r border-slate-300 text-center">{idx + 1}</td>
                  <td className="p-2 border-r border-slate-300 font-mono font-bold">{it.kode_barang}</td>
                  <td className="p-2 border-r border-slate-300 font-bold">{it.nama_barang}</td>
                  <td className="p-2 border-r border-slate-300">{it.kategori}</td>
                  <td className="p-2 border-r border-slate-300">{it.lokasi || "-"}</td>
                  <td className="p-2 border-r border-slate-300 text-center font-bold">{it.jumlah || 1} {it.satuan || "unit"}</td>
                  <td className="p-2 border-r border-slate-300 font-bold uppercase text-[10px]">{it.kondisi || "BAIK"}</td>
                  <td className="p-2 text-right font-semibold">{formatRupiah((it.harga_estimasi || 0) * (it.jumlah || 1))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Signature Block */}
        <div className="pt-12 grid grid-cols-2 text-center text-xs text-slate-800">
          <div>
            <p>Mengetahui,</p>
            <p className="font-bold">Kepala Sekolah SLB G YBMU</p>
            <div className="h-16"></div>
            <p className="font-black underline">( Hj. Penanggung Jawab, M.Pd )</p>
            <p className="text-[10px] text-slate-500">NIP. 19780512 200501 2 004</p>
          </div>

          <div>
            <p>Baleendah, {new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</p>
            <p className="font-bold">Kepala Unit Sarana Prasarana</p>
            <div className="h-16"></div>
            <p className="font-black underline">( Pengelola Sarpras SLB )</p>
            <p className="text-[10px] text-slate-500">NIP. 19850914 201001 1 008</p>
          </div>
        </div>

      </div>

    </div>
  );
}
