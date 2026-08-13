import React, { useState, useEffect, useCallback } from "react";
import { supabase } from "../../../lib/supabase";
import {
  FileText,
  Plus,
  Search,
  CheckCircle,
  Clock,
  Printer,
  Filter,
  Sparkles,
  BarChart2,
  Download,
  Loader2,
  AlertTriangle
} from "lucide-react";

export default function GenericModule({ roleObj, activeMenu }) {
  const modulId = `${roleObj.id}:${activeMenu.id}`;

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [saving, setSaving] = useState(false);

  const [showAddModal, setShowAddModal] = useState(false);
  const [formJudul, setFormJudul] = useState("");
  const [formKet, setFormKet] = useState("");

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setErrorMsg("");
    const { data, error } = await supabase
      .from("modul_records")
      .select("*")
      .eq("modul_id", modulId)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Gagal memuat data modul:", error);
      setErrorMsg(
        "Gagal memuat data dari Supabase. Pastikan tabel 'modul_records' sudah dibuat (lihat supabase/schema.sql)."
      );
      setItems([]);
    } else {
      setItems(data || []);
    }
    setLoading(false);
  }, [modulId]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!formJudul) return;

    setSaving(true);
    setErrorMsg("");

    const { data, error } = await supabase
      .from("modul_records")
      .insert([
        {
          modul_id: modulId,
          role_id: roleObj.id,
          menu_label: activeMenu.label,
          judul: formJudul,
          keterangan: formKet || "Tercatat dalam sistem",
          petugas: roleObj.label,
          status: "Disetujui",
          tanggal: new Date().toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "short",
            year: "numeric"
          })
        }
      ])
      .select();

    if (error) {
      console.error("Gagal menyimpan record:", error);
      setErrorMsg(
        "Gagal menyimpan ke Supabase. Pastikan tabel 'modul_records' & RLS policy-nya sudah dijalankan (lihat supabase/schema.sql)."
      );
    } else if (data && data[0]) {
      setItems((prev) => [data[0], ...prev]);
      setFormJudul("");
      setFormKet("");
      setShowAddModal(false);
    }
    setSaving(false);
  };

  return (
    <div className="space-y-8">

      {/* Module Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-800 rounded-full text-xs font-bold border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Modul Operasional: {roleObj.label}</span>
          </div>
          <h2 className="text-2xl font-bold font-display text-slate-900">
            {activeMenu.label}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
            Area pencatatan, pengolahan data, dan pelaporan khusus bidang <strong>{roleObj.title}</strong>.
            Data tersimpan langsung ke database Supabase (tabel <code className="bg-slate-100 px-1 rounded">modul_records</code>).
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-emerald-400" />
            <span>Tambah Record Baru</span>
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-xs font-semibold rounded-2xl p-4 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Total Record</span>
          <span className="text-2xl font-black text-slate-900 font-display">
            {loading ? "…" : `${items.length} Entri`}
          </span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Status Terverifikasi</span>
          <span className="text-2xl font-black text-emerald-600 font-display">
            {loading
              ? "…"
              : items.length
              ? `${Math.round(
                  (items.filter((it) => it.status === "Disetujui").length / items.length) * 100
                )}% Selesai`
              : "0% Selesai"}
          </span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Unit Terkait</span>
          <span className="text-2xl font-black text-slate-900 font-display">SLB G YBMU</span>
        </div>
      </div>

      {/* Modal Add Item */}
      {showAddModal && (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-lg space-y-4 animate-in fade-in">
          <h3 className="text-base font-bold text-slate-900">
            Formulir Tambah Record Baru ({activeMenu.label})
          </h3>
          <form onSubmit={handleAddItem} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Judul / Subjek Data *</label>
              <input
                type="text"
                required
                placeholder="Masukkan judul pencatatan..."
                value={formJudul}
                onChange={(e) => setFormJudul(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Catatan & Keterangan</label>
              <textarea
                rows={3}
                placeholder="Deskripsi ringkas..."
                value={formKet}
                onChange={(e) => setFormKet(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm"
              ></textarea>
            </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                disabled={saving}
                className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl disabled:opacity-50"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-2 disabled:opacity-60"
              >
                {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>{saving ? "Menyimpan..." : "Simpan Entri"}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Table Data */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 font-display">
            Riwayat & Arsip {activeMenu.label}
          </h3>
          <button
            onClick={() => window.print()}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Cetak Rekap</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-10 text-slate-400 text-sm">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Memuat data dari Supabase...</span>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-10 text-slate-400 text-sm">
              Belum ada data untuk modul ini. Klik "Tambah Record Baru" untuk mulai mencatat.
            </div>
          ) : (
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 border-y border-slate-200 font-bold uppercase tracking-wider text-[10px] text-slate-500">
                <tr>
                  <th className="p-3">ID Dokumen</th>
                  <th className="p-3">Judul / Subjek Record</th>
                  <th className="p-3">Keterangan</th>
                  <th className="p-3">Tanggal</th>
                  <th className="p-3">Petugas</th>
                  <th className="p-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((it) => (
                  <tr key={it.id} className="hover:bg-slate-50">
                    <td className="p-3 font-mono font-bold text-slate-900">
                      {it.id.slice(0, 8).toUpperCase()}
                    </td>
                    <td className="p-3 font-bold text-slate-900">{it.judul}</td>
                    <td className="p-3 text-slate-600">{it.keterangan}</td>
                    <td className="p-3 text-slate-500">{it.tanggal}</td>
                    <td className="p-3 font-semibold text-emerald-700">{it.petugas}</td>
                    <td className="p-3 text-right">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        {it.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

    </div>
  );
}
