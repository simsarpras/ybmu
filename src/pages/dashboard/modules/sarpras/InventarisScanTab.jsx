import React, { useState, useEffect, useRef } from "react";
import { supabase } from "../../../../lib/supabase";
import BarcodeGenerator from "../../../../components/BarcodeGenerator";
import {
  RUANG_LIST,
  KATEGORI_SARPRAS_LIST,
  KATEGORI_OPTIONS,
  findMasterByNama,
  filterNamaBarang
} from "../../../../data/masterBarangSarpras";
import { 
  Scan, 
  Camera, 
  Upload, 
  Sparkles, 
  CheckCircle, 
  Plus, 
  Box, 
  FileText, 
  RefreshCw 
} from "lucide-react";

export { KATEGORI_OPTIONS };

export default function InventarisScanTab({ onItemAdded }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [aiAnalyzing, setAiAnalyzing] = useState(false);
  const [aiConfidence, setAiConfidence] = useState("");
  const [aiNotes, setAiNotes] = useState("");

  const [form, setForm] = useState({
    nama_barang: "",
    kategori: "",
    merk_tipe: "",
    spesifikasi: "",
    satuan: "unit",
    kondisi: "baik",
    // Sengaja TIDAK diberi angka default — sesuai kebijakan pencatatan,
    // kolom Jumlah & Estimasi Nilai WAJIB diisi manual oleh petugas,
    // bukan hasil isian otomatis/bawaan sistem.
    jumlah: "",
    harga_estimasi: "",
    lokasi: "",
    kode_barang: ""
  });

  const [lastSavedBarcode, setLastSavedBarcode] = useState(null);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState("");
  const [cameraActive, setCameraActive] = useState(false);
  const [saving, setSaving] = useState(false);

  const videoRef = useRef(null);
  const fileInputRef = useRef(null);

  const generateKodeBarang = (kat) => {
    const prefix = (kat || "ALA").substring(0, 3).toUpperCase();
    const now = new Date();
    const YYYY = now.getFullYear();
    const MM = String(now.getMonth() + 1).padStart(2, '0');
    const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `${prefix}-${YYYY}${MM}-${rand}`;
  };

  useEffect(() => {
    if (!form.kode_barang) {
      setForm((prev) => ({ ...prev, kode_barang: generateKodeBarang(prev.kategori) }));
    }
  }, [form.kategori]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        analyzeImageWithAI(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Fallback lokal dipakai HANYA kalau Edge Function 'analyze-inventory'
  // belum di-deploy / gagal dipanggil, supaya alur kerja petugas tidak
  // terhenti. Lihat supabase/functions/analyze-inventory/index.ts untuk
  // AI recognition yang sesungguhnya (panggil Claude API).
  const runLocalFallback = (noteSuffix) => {
    setForm((prev) => ({
      ...prev,
      kode_barang: prev.kode_barang || generateKodeBarang(prev.kategori)
    }));
    setAiConfidence("tidak_dikenali");
    setAiNotes(
      `AI Vision belum aktif${noteSuffix ? " (" + noteSuffix + ")" : ""}. Silakan isi data barang secara manual.`
    );
    setAiAnalyzing(false);
  };

  const analyzeImageWithAI = async (base64Data) => {
    setAiAnalyzing(true);
    setAiConfidence("");
    setAiNotes("");

    try {
      const commaIdx = base64Data.indexOf(",");
      const mimeMatch = base64Data.slice(0, commaIdx).match(/data:(.*);base64/);
      const mimeType = mimeMatch ? mimeMatch[1] : "image/jpeg";
      const rawBase64 = commaIdx >= 0 ? base64Data.slice(commaIdx + 1) : base64Data;

      const { data, error } = await supabase.functions.invoke("analyze-inventory", {
        body: { imageBase64: rawBase64, mimeType }
      });

      if (error || !data || data.error) {
        console.warn("AI Vision tidak tersedia, pakai mode manual:", error || data?.error);
        runLocalFallback("fungsi AI belum di-deploy di project Supabase Anda");
        return;
      }

      setForm((prev) => ({
        ...prev,
        nama_barang: data.nama_barang || prev.nama_barang,
        kategori: data.kategori || prev.kategori,
        merk_tipe: data.merk_tipe || prev.merk_tipe,
        spesifikasi: data.spesifikasi || prev.spesifikasi,
        satuan: data.satuan || prev.satuan,
        kondisi: data.kondisi_perkiraan || prev.kondisi,
        kode_barang: prev.kode_barang || generateKodeBarang(data.kategori || prev.kategori)
      }));
      setAiConfidence(data.confidence || "sedang");
      setAiNotes(data.catatan || "");
      setAiAnalyzing(false);
    } catch (err) {
      console.warn("AI Vision error, pakai mode manual:", err);
      runLocalFallback(err.message);
    }
  };

  const startCamera = async () => {
    setCameraActive(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      alert("Gagal mengakses kamera: " + err.message);
      setCameraActive(false);
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg");
    
    const stream = videoRef.current.srcObject;
    if (stream) stream.getTracks().forEach((track) => track.stop());
    setCameraActive(false);

    setImagePreview(dataUrl);
    analyzeImageWithAI(dataUrl);
  };

  const handleNamaBarangChange = (value) => {
    const match = findMasterByNama(value);
    if (match) {
      // Cocok persis dengan master → auto-isi field terkait sekaligus.
      // Pengguna masih bisa mengedit manual setelahnya kalau perlu.
      setForm((prev) => ({
        ...prev,
        nama_barang: value,
        kategori: match.kategori,
        lokasi: prev.lokasi || match.ruang,
        satuan: match.satuan.toLowerCase(),
        spesifikasi: prev.spesifikasi || match.deskripsi
      }));
    } else {
      setForm((prev) => ({ ...prev, nama_barang: value }));
    }
  };

  const namaBarangSuggestions = filterNamaBarang(form.lokasi, form.kategori);

  const handleSaveInventory = async (e) => {
    e.preventDefault();
    if (!form.nama_barang || !form.kode_barang) {
      alert("Nama barang dan kode barang wajib diisi.");
      return;
    }
    if (form.jumlah === "" || form.jumlah === null || isNaN(form.jumlah) || Number(form.jumlah) <= 0) {
      alert("Kolom Jumlah wajib diisi manual dengan angka lebih dari 0. Sistem tidak menyediakan angka bawaan.");
      return;
    }
    if (form.harga_estimasi === "" || form.harga_estimasi === null || isNaN(form.harga_estimasi)) {
      alert("Kolom Estimasi Nilai (Rp) wajib diisi manual. Sistem tidak menyediakan angka bawaan.");
      return;
    }

    setSaving(true);
    let imageUrl = "";

    if (selectedImage) {
      try {
        const fileName = `${Date.now()}_${selectedImage.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
        const { data: uploadData, error: uploadErr } = await supabase.storage
          .from("inventaris")
          .upload(fileName, selectedImage);

        if (!uploadErr && uploadData) {
          const { data: urlData } = supabase.storage.from("inventaris").getPublicUrl(fileName);
          imageUrl = urlData?.publicUrl || "";
        }
      } catch (err) {
        console.warn("Storage warning (using image preview data):", err);
      }
    }

    const savedCode = form.kode_barang;
    const savedName = form.nama_barang;

    const finalPhotoUrl = imageUrl || imagePreview || "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=400&q=80";

    const newRecord = {
      ...form,
      foto_url: finalPhotoUrl,
      fotoUrl: finalPhotoUrl,
      created_at: new Date().toISOString()
    };

    try {
      const { data, error } = await supabase
        .from("inventaris")
        .insert([{
          nama_barang: form.nama_barang,
          kode_barang: form.kode_barang,
          kategori: form.kategori,
          merk_tipe: form.merk_tipe,
          spesifikasi: form.spesifikasi,
          satuan: form.satuan,
          kondisi: form.kondisi,
          jumlah: form.jumlah,
          harga_estimasi: form.harga_estimasi,
          lokasi: form.lokasi,
          foto_url: finalPhotoUrl,
          created_at: new Date().toISOString()
        }])
        .select();

      if (error) throw error;
      if (data && data[0]) {
        newRecord.id = data[0].id;
      }

      setSaving(false);
      setLastSavedBarcode({ code: savedCode, name: savedName });
      setSaveSuccessMsg(`Data barang "${savedName}" (${savedCode}) berhasil disimpan ke Supabase & barcode Code128 telah terbit!`);

      if (onItemAdded) onItemAdded(newRecord);

      const nextCode = generateKodeBarang(form.kategori);
      setForm({
        nama_barang: "",
        kategori: form.kategori,
        merk_tipe: "",
        spesifikasi: "",
        satuan: "unit",
        kondisi: "baik",
        jumlah: "",
        harga_estimasi: "",
        lokasi: form.lokasi,
        kode_barang: nextCode
      });
      setSelectedImage(null);
      setImagePreview("");
      setAiConfidence("");
      setAiNotes("");

      setTimeout(() => setSaveSuccessMsg(""), 6000);
    } catch (err) {
      console.warn("Supabase save error:", err);
      setSaving(false);
      alert(`⚠️ Gagal menyimpan ke Database Supabase:\n${err.message}\n\nPastikan Anda sudah menjalankan Script SQL di Dashboard Supabase (SQL Editor).`);
      return;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Title & Banner */}
      <div className="bg-gradient-to-r from-violet-900 via-slate-900 to-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-violet-800/40 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-violet-500/20 text-violet-300 rounded-full text-xs font-bold border border-violet-500/30">
            <Scan className="w-4 h-4" />
            <span>AI Computer Vision Scanner</span>
          </div>
          <h2 className="text-2xl font-black font-display text-white">
            Pencatatan Otomatis Inventaris & Barcode Code128
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Foto alat terapi atau sarana sekolah menggunakan kamera/file → Sistem AI secara cerdas mengenali nama, kategori, dan spesifikasi → Simpan ke Supabase Database.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2.5 bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>Unggah Foto</span>
          </button>
          <button
            type="button"
            onClick={startCamera}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl border border-slate-700 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Camera className="w-4 h-4 text-violet-400" />
            <span>Kamera Live</span>
          </button>
        </div>
      </div>

      {saveSuccessMsg && (
        <div className="p-4 bg-emerald-950 border border-emerald-800 text-emerald-200 rounded-2xl flex items-center gap-3 text-xs sm:text-sm font-bold animate-in fade-in">
          <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{saveSuccessMsg}</span>
        </div>
      )}

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Visual Scanner Box */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-6">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Camera className="w-5 h-5 text-violet-600" />
            <span>1. Media Visual & Deteksi AI</span>
          </h3>

          <input
            type="file"
            ref={fileInputRef}
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />

          <div className="relative min-h-[260px] bg-slate-950 rounded-2xl overflow-hidden border-2 border-dashed border-slate-800 flex flex-col items-center justify-center p-4 text-center">
            {cameraActive ? (
              <div className="w-full space-y-3">
                <video ref={videoRef} autoPlay playsInline className="w-full h-56 object-cover rounded-xl"></video>
                <button
                  type="button"
                  onClick={capturePhoto}
                  className="w-full py-2.5 bg-emerald-600 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Camera className="w-4 h-4" />
                  <span>Ambil Foto</span>
                </button>
              </div>
            ) : imagePreview ? (
              <div className="relative w-full">
                <img src={imagePreview} alt="Preview" className="w-full h-56 object-cover rounded-xl" />
                <button
                  type="button"
                  onClick={() => { setImagePreview(""); setSelectedImage(null); }}
                  className="absolute top-2 right-2 bg-slate-900/80 text-white px-2.5 py-1 rounded-lg text-xs font-bold"
                >
                  Ganti Foto
                </button>
              </div>
            ) : (
              <div className="space-y-3 text-slate-400">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-violet-400">
                  <Box className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-slate-300">Belum Ada Foto Dipilih</p>
                  <p className="text-[11px] text-slate-500 max-w-xs">
                    Gunakan kamera atau unggah file foto alat terapi untuk dikenali otomatis oleh AI.
                  </p>
                </div>
              </div>
            )}
          </div>

          {aiAnalyzing && (
            <div className="p-4 bg-violet-50 border border-violet-200 text-violet-900 rounded-2xl flex items-center gap-3 text-xs font-semibold animate-pulse">
              <RefreshCw className="w-5 h-5 text-violet-600 animate-spin" />
              <span>AI Vision sedang mengamati visual barang...</span>
            </div>
          )}

          {aiConfidence && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-1 text-xs text-emerald-900">
              <div className="flex items-center gap-2 font-bold text-emerald-800">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>AI Detected (Confidence: {aiConfidence.toUpperCase()})</span>
              </div>
              <p className="text-[11px] text-emerald-700">{aiNotes}</p>
            </div>
          )}

          {lastSavedBarcode && (
            <div className="pt-4 border-t border-slate-100">
              <BarcodeGenerator
                value={lastSavedBarcode.code}
                label={lastSavedBarcode.name}
                sublabel="SLB G YBMU BALEENDAH"
              />
            </div>
          )}
        </div>

        {/* Right Column: Detailed Form */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-6">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-violet-600" />
            <span>2. Form Identitas Barcode & Spesifikasi</span>
          </h3>

          <form onSubmit={handleSaveInventory} className="space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Jenis / Kategori Sarpras
                </label>
                <input
                  type="text"
                  list="kategori-sarpras-list"
                  placeholder="Klik untuk pilih, atau ketik manual..."
                  value={form.kategori}
                  onChange={(e) => setForm({ ...form, kategori: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-violet-500"
                />
                <datalist id="kategori-sarpras-list">
                  {KATEGORI_SARPRAS_LIST.map((k) => (
                    <option key={k} value={k} />
                  ))}
                </datalist>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Kode Barcode Unik Code128 *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={form.kode_barang}
                    onChange={(e) => setForm({ ...form, kode_barang: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-mono font-bold text-slate-900"
                  />
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, kode_barang: generateKodeBarang(form.kategori) })}
                    className="absolute right-2 top-2 px-2 py-1 bg-slate-200 hover:bg-slate-300 text-slate-700 text-[10px] font-bold rounded-lg cursor-pointer"
                  >
                    Acak Kode
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Nama Barang Sarpras / Alat Terapi *
              </label>
              <input
                type="text"
                required
                list="nama-barang-list"
                placeholder="Klik untuk pilih dari master, atau ketik manual..."
                value={form.nama_barang}
                onChange={(e) => handleNamaBarangChange(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-violet-500 font-bold"
              />
              <datalist id="nama-barang-list">
                {namaBarangSuggestions.map((d) => (
                  <option key={d.nama} value={d.nama} />
                ))}
              </datalist>
              <p className="text-[10px] text-slate-400 mt-1">
                Pilih dari master ({namaBarangSuggestions.length} saran sesuai ruang/kategori terpilih) — spesifikasi & satuan terisi otomatis. Tidak ada di daftar? Ketik saja nama barangnya.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Merk / Tipe / Pabrikan
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Karma Flex Pro 2"
                  value={form.merk_tipe}
                  onChange={(e) => setForm({ ...form, merk_tipe: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Lokasi / Ruangan
                </label>
                <input
                  type="text"
                  list="ruang-list"
                  placeholder="Klik untuk pilih, atau ketik manual..."
                  value={form.lokasi}
                  onChange={(e) => setForm({ ...form, lokasi: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                />
                <datalist id="ruang-list">
                  {RUANG_LIST.map((r) => (
                    <option key={r} value={r} />
                  ))}
                </datalist>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Jumlah *
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  placeholder="Isi manual"
                  value={form.jumlah}
                  onChange={(e) => setForm({ ...form, jumlah: e.target.value === "" ? "" : parseInt(e.target.value, 10) })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold placeholder:font-normal placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Satuan
                </label>
                <select
                  value={form.satuan}
                  onChange={(e) => setForm({ ...form, satuan: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs"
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
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Kondisi Awal
                </label>
                <select
                  value={form.kondisi}
                  onChange={(e) => setForm({ ...form, kondisi: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold"
                >
                  <option value="baik">Baik (100%)</option>
                  <option value="rusak_ringan">Rusak Ringan</option>
                  <option value="rusak_berat">Rusak Berat</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Estimasi Nilai (Rp) *
                </label>
                <input
                  type="number"
                  min="0"
                  required
                  placeholder="Isi manual, cth: 450000"
                  value={form.harga_estimasi}
                  onChange={(e) => setForm({ ...form, harga_estimasi: e.target.value === "" ? "" : parseInt(e.target.value, 10) })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold placeholder:font-normal placeholder:text-slate-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Spesifikasi Detail & Catatan Fisik
              </label>
              <textarea
                rows={3}
                placeholder="Deskripsi bahan, warna, kelengkapan, garansi..."
                value={form.spesifikasi}
                onChange={(e) => setForm({ ...form, spesifikasi: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full py-3.5 bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md shadow-violet-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Plus className="w-5 h-5" />
              <span>{saving ? "Menyimpan ke Supabase..." : "Simpan Inventaris Ke Database & Cetak Barcode"}</span>
            </button>

          </form>
        </div>

      </div>

    </div>
  );
}
