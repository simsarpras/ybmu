import React, { useState } from "react";
import { supabase } from "../../../../lib/supabase";
import BarcodeGenerator from "../../../../components/BarcodeGenerator";
import { KATEGORI_OPTIONS } from "./InventarisScanTab";
import {
  RUANG_LIST,
  KATEGORI_SARPRAS_LIST
} from "../../../../data/masterBarangSarpras";
import { 
  Box, 
  Search, 
  Printer, 
  Trash2, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Eye, 
  Pencil,
  X,
  Layers,
  Save,
  ImagePlus
} from "lucide-react";

export default function AsetListTab({ items, loading }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("semua");
  const [filterKondisi, setFilterKondisi] = useState("semua");
  
  const [selectedItemForModal, setSelectedItemForModal] = useState(null);
  const [showBatchBarcodeModal, setShowBatchBarcodeModal] = useState(false);

  // --- State untuk Aksi Edit Barang ---
  const [editItem, setEditItem] = useState(null); // objek barang yang sedang diedit, null = modal tertutup
  const [editForm, setEditForm] = useState(null);
  const [editImageFile, setEditImageFile] = useState(null);
  const [editImagePreview, setEditImagePreview] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);

  const openEditModal = (item) => {
    setEditItem(item);
    setEditForm({
      nama_barang: item.nama_barang || "",
      kategori: item.kategori || "",
      merk_tipe: item.merk_tipe || "",
      spesifikasi: item.spesifikasi || "",
      lokasi: item.lokasi || "",
      jumlah: item.jumlah ?? "",
      satuan: item.satuan || "unit",
      kondisi: item.kondisi || "baik",
      harga_estimasi: item.harga_estimasi ?? "",
      kode_barang: item.kode_barang || ""
    });
    setEditImageFile(null);
    setEditImagePreview(item.fotoUrl || "");
  };

  const closeEditModal = () => {
    setEditItem(null);
    setEditForm(null);
    setEditImageFile(null);
    setEditImagePreview("");
  };

  const handleEditImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setEditImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setEditImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSaveEditItem = async (e) => {
    e.preventDefault();
    if (!editItem || !editForm) return;

    if (!editForm.nama_barang || !editForm.kode_barang) {
      alert("Nama barang dan kode barang wajib diisi.");
      return;
    }
    if (editForm.jumlah === "" || isNaN(editForm.jumlah) || Number(editForm.jumlah) <= 0) {
      alert("Kolom Jumlah wajib diisi manual dengan angka lebih dari 0.");
      return;
    }
    if (editForm.harga_estimasi === "" || isNaN(editForm.harga_estimasi)) {
      alert("Kolom Estimasi Nilai wajib diisi manual.");
      return;
    }

    setSavingEdit(true);
    let fotoUrl = editImagePreview;

    try {
      if (editImageFile) {
        const fileName = `${Date.now()}_${editImageFile.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
        const { data: uploadData, error: uploadErr } = await supabase.storage
          .from("inventaris")
          .upload(fileName, editImageFile);

        if (!uploadErr && uploadData) {
          const { data: urlData } = supabase.storage.from("inventaris").getPublicUrl(fileName);
          fotoUrl = urlData?.publicUrl || fotoUrl;
        }
      }

      const { error } = await supabase
        .from("inventaris")
        .update({
          nama_barang: editForm.nama_barang,
          kategori: editForm.kategori,
          merk_tipe: editForm.merk_tipe,
          spesifikasi: editForm.spesifikasi,
          lokasi: editForm.lokasi,
          jumlah: Number(editForm.jumlah),
          satuan: editForm.satuan,
          kondisi: editForm.kondisi,
          harga_estimasi: Number(editForm.harga_estimasi),
          kode_barang: editForm.kode_barang,
          foto_url: fotoUrl
        })
        .eq("id", editItem.id);

      if (error) throw error;

      closeEditModal();
    } catch (err) {
      alert("Gagal menyimpan perubahan barang: " + err.message);
    } finally {
      setSavingEdit(false);
    }
  };

  const filteredItems = items.filter((it) => {
    const matchCat = filterCategory === "semua" || it.kategori === filterCategory;
    const matchKon = filterKondisi === "semua" || it.kondisi === filterKondisi;
    const q = searchQuery.toLowerCase();
    const matchSearch = 
      (it.nama_barang || "").toLowerCase().includes(q) ||
      (it.kode_barang || "").toLowerCase().includes(q) ||
      (it.lokasi || "").toLowerCase().includes(q) ||
      (it.merk_tipe || "").toLowerCase().includes(q);
    return matchCat && matchKon && matchSearch;
  });

  const handleQuickKondisiChange = async (itemId, newKondisi) => {
    try {
      const { error } = await supabase
        .from("inventaris")
        .update({ kondisi: newKondisi })
        .eq("id", itemId);

      if (error) throw error;
    } catch (err) {
      alert("Gagal memperbarui kondisi di database: " + err.message);
    }
  };

  const handleDeleteItem = async (itemId, namaBarang) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus barang "${namaBarang}" dari database?`)) {
      try {
        const { error } = await supabase.from("inventaris").delete().eq("id", itemId);
        if (error) throw error;
      } catch (err) {
        alert("Gagal menghapus dari database: " + err.message);
      }
    }
  };

  const formatRupiah = (val) => {
    if (!val) return "Rp 0";
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Bar */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black font-display text-slate-900 flex items-center gap-2">
            <Box className="w-5 h-5 text-violet-600" />
            <span>Master Aset Sarana & Prasarana Sekolah</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Terhubung langsung dengan database Supabase `inventaris`. Total tercatat: <span className="font-bold text-violet-600">{items.length} item</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowBatchBarcodeModal(true)}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4 text-violet-400" />
            <span>Cetak Lembar Barcode Massal</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 text-xs">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Cari nama barang, kode barcode, merk, atau lokasi..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-medium focus:ring-2 focus:ring-violet-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-semibold text-slate-700"
          >
            <option value="semua">Semua Kategori</option>
            {KATEGORI_OPTIONS.map((k) => (
              <option key={k.id} value={k.id}>{k.label}</option>
            ))}
          </select>

          <select
            value={filterKondisi}
            onChange={(e) => setFilterKondisi(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-semibold text-slate-700"
          >
            <option value="semua">Semua Kondisi</option>
            <option value="baik">Baik (100%)</option>
            <option value="rusak_ringan">Rusak Ringan</option>
            <option value="rusak_berat">Rusak Berat</option>
          </select>
        </div>
      </div>

      {/* Inventory Items Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-900 text-slate-300 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3.5">Foto</th>
                <th className="p-3.5">Kode Barcode</th>
                <th className="p-3.5">Nama Barang & Spesifikasi</th>
                <th className="p-3.5">Kategori</th>
                <th className="p-3.5">Lokasi</th>
                <th className="p-3.5">Jumlah</th>
                <th className="p-3.5">Kondisi (Ubah Cepat)</th>
                <th className="p-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-400 font-medium">
                    Sinkronisasi data Firestore...
                  </td>
                </tr>
              ) : filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-400">
                    Tidak ada barang aset yang sesuai kriteria pencarian.
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3">
                      <img
                        src={item.fotoUrl || "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=100&q=80"}
                        alt={item.nama_barang}
                        className="w-12 h-12 object-cover rounded-xl border border-slate-200"
                      />
                    </td>
                    <td className="p-3 font-mono font-bold text-slate-900">
                      <span className="px-2 py-1 bg-slate-100 text-slate-800 rounded-lg text-[11px] border border-slate-200 block w-max">
                        {item.kode_barang}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className="font-bold block text-slate-900 text-sm">{item.nama_barang}</span>
                      <span className="text-[11px] text-slate-500 block">
                        {item.merk_tipe ? `[${item.merk_tipe}] ` : ""}{item.spesifikasi || "Tidak ada spesifikasi"}
                      </span>
                      <span className="text-[10px] text-emerald-700 font-semibold block mt-0.5">
                        Nilai: {formatRupiah(item.harga_estimasi)}
                      </span>
                    </td>
                    <td className="p-3 font-semibold text-violet-700">
                      {KATEGORI_OPTIONS.find(k => k.id === item.kategori)?.label || item.kategori}
                    </td>
                    <td className="p-3 font-medium text-slate-600">
                      {item.lokasi || "Ruang Terapi"}
                    </td>
                    <td className="p-3 font-bold text-slate-900">
                      {item.jumlah || 1} {item.satuan || "unit"}
                    </td>
                    <td className="p-3">
                      <select
                        value={item.kondisi || "baik"}
                        onChange={(e) => handleQuickKondisiChange(item.id, e.target.value)}
                        className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border cursor-pointer ${
                          item.kondisi === "baik"
                            ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                            : item.kondisi === "rusak_ringan"
                            ? "bg-amber-50 text-amber-800 border-amber-300"
                            : "bg-rose-50 text-rose-800 border-rose-300"
                        }`}
                      >
                        <option value="baik">Baik (100%)</option>
                        <option value="rusak_ringan">Rusak Ringan</option>
                        <option value="rusak_berat">Rusak Berat</option>
                      </select>
                    </td>
                    <td className="p-3 text-right space-x-1.5">
                      <button
                        onClick={() => setSelectedItemForModal(item)}
                        className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg cursor-pointer"
                        title="Lihat Detail & Barcode"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => openEditModal(item)}
                        className="p-1.5 bg-violet-50 hover:bg-violet-100 text-violet-700 rounded-lg cursor-pointer"
                        title="Edit Data Barang"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteItem(item.id, item.nama_barang)}
                        className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg cursor-pointer"
                        title="Hapus dari Firestore"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Item Detail Modal */}
      {selectedItemForModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-6 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900 font-display">
                Detail Barang & Barcode Label
              </h3>
              <button
                onClick={() => setSelectedItemForModal(null)}
                className="p-1.5 hover:bg-slate-100 rounded-xl text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <img
                src={selectedItemForModal.fotoUrl || "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=400&q=80"}
                alt={selectedItemForModal.nama_barang}
                className="w-full h-48 object-cover rounded-2xl border border-slate-200"
              />

              <div className="space-y-1">
                <span className="text-xs font-bold text-violet-600 uppercase">
                  {selectedItemForModal.kategori}
                </span>
                <h4 className="text-lg font-black text-slate-900">
                  {selectedItemForModal.nama_barang}
                </h4>
                <p className="text-xs text-slate-500">
                  {selectedItemForModal.spesifikasi || "Tidak ada spesifikasi khusus"}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3 rounded-2xl">
                <div>
                  <span className="text-slate-400 block font-semibold text-[10px]">LOKASI</span>
                  <span className="font-bold text-slate-800">{selectedItemForModal.lokasi || "Ruang Terapi"}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold text-[10px]">MERK / TIPE</span>
                  <span className="font-bold text-slate-800">{selectedItemForModal.merk_tipe || "-"}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold text-[10px]">JUMLAH</span>
                  <span className="font-bold text-slate-800">{selectedItemForModal.jumlah || 1} {selectedItemForModal.satuan || "unit"}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold text-[10px]">ESTIMASI NILAIBARANG</span>
                  <span className="font-bold text-emerald-700">{formatRupiah(selectedItemForModal.harga_estimasi)}</span>
                </div>
              </div>

              <BarcodeGenerator
                value={selectedItemForModal.kode_barang}
                label={selectedItemForModal.nama_barang}
                sublabel="SLB G YBMU BALEENDAH"
              />
            </div>
          </div>
        </div>
      )}

      {/* Edit Item Modal */}
      {editItem && editForm && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 space-y-5 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900 font-display flex items-center gap-2">
                <Pencil className="w-5 h-5 text-violet-600" />
                <span>Edit Data Barang Inventaris</span>
              </h3>
              <button
                onClick={closeEditModal}
                className="p-1.5 hover:bg-slate-100 rounded-xl text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEditItem} className="space-y-4 text-xs">
              {/* Foto */}
              <div className="flex items-center gap-4">
                <img
                  src={editImagePreview || "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=200&q=80"}
                  alt="Preview"
                  className="w-20 h-20 object-cover rounded-2xl border border-slate-200"
                />
                <label className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl cursor-pointer flex items-center gap-2">
                  <ImagePlus className="w-4 h-4" />
                  <span>Ganti Foto Barang</span>
                  <input type="file" accept="image/*" onChange={handleEditImageChange} className="hidden" />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Nama Barang *</label>
                  <input
                    type="text"
                    required
                    value={editForm.nama_barang}
                    onChange={(e) => setEditForm({ ...editForm, nama_barang: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-semibold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Kode Barcode *</label>
                  <input
                    type="text"
                    required
                    value={editForm.kode_barang}
                    onChange={(e) => setEditForm({ ...editForm, kode_barang: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Kategori</label>
                  <input
                    type="text"
                    list="edit-kategori-list"
                    value={editForm.kategori}
                    onChange={(e) => setEditForm({ ...editForm, kategori: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                  <datalist id="edit-kategori-list">
                    {KATEGORI_SARPRAS_LIST.map((k) => <option key={k} value={k} />)}
                  </datalist>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Merk / Tipe</label>
                  <input
                    type="text"
                    value={editForm.merk_tipe}
                    onChange={(e) => setEditForm({ ...editForm, merk_tipe: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Lokasi / Ruangan</label>
                <input
                  type="text"
                  list="edit-ruang-list"
                  value={editForm.lokasi}
                  onChange={(e) => setEditForm({ ...editForm, lokasi: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
                <datalist id="edit-ruang-list">
                  {RUANG_LIST.map((r) => <option key={r} value={r} />)}
                </datalist>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Jumlah *</label>
                  <input
                    type="number"
                    min="1"
                    required
                    placeholder="Isi manual"
                    value={editForm.jumlah}
                    onChange={(e) => setEditForm({ ...editForm, jumlah: e.target.value === "" ? "" : parseInt(e.target.value, 10) })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Satuan</label>
                  <select
                    value={editForm.satuan}
                    onChange={(e) => setEditForm({ ...editForm, satuan: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  >
                    <option value="unit">Unit</option>
                    <option value="buah">Buah</option>
                    <option value="set">Set</option>
                    <option value="pasang">Pasang</option>
                    <option value="box">Box</option>
                    <option value="eksemplar">Eksemplar</option>
                    <option value="meter">Meter</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Kondisi</label>
                  <select
                    value={editForm.kondisi}
                    onChange={(e) => setEditForm({ ...editForm, kondisi: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  >
                    <option value="baik">Baik (100%)</option>
                    <option value="rusak_ringan">Rusak Ringan</option>
                    <option value="rusak_berat">Rusak Berat</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Estimasi Nilai (Rp) *</label>
                  <input
                    type="number"
                    min="0"
                    required
                    placeholder="Isi manual"
                    value={editForm.harga_estimasi}
                    onChange={(e) => setEditForm({ ...editForm, harga_estimasi: e.target.value === "" ? "" : parseInt(e.target.value, 10) })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Spesifikasi Detail</label>
                <textarea
                  rows={3}
                  value={editForm.spesifikasi}
                  onChange={(e) => setEditForm({ ...editForm, spesifikasi: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="flex-1 py-3 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-xl shadow-md cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>{savingEdit ? "Menyimpan..." : "Simpan Perubahan"}</span>
                </button>
                <button
                  type="button"
                  onClick={closeEditModal}
                  className="px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl cursor-pointer"
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Batch Barcode Modal */}
      {showBatchBarcodeModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-4xl w-full p-6 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Printer className="w-5 h-5 text-violet-600" />
                <h3 className="text-base font-bold text-slate-900 font-display">
                  Cetak Lembar Barcode Massal ({filteredItems.length} Barang)
                </h3>
              </div>
              <button
                onClick={() => setShowBatchBarcodeModal(false)}
                className="p-1.5 hover:bg-slate-100 rounded-xl text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredItems.map((it) => (
                <BarcodeGenerator
                  key={it.id}
                  value={it.kode_barang}
                  label={it.nama_barang}
                  sublabel={it.lokasi || "SLB G YBMU"}
                />
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 text-center">
              <button
                onClick={() => window.print()}
                className="px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer"
              >
                Cetak Halaman Ini (Print / Save as PDF)
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
