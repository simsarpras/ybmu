import React, { useState, useEffect } from "react";
import { supabase } from "../../../../lib/supabase";
import { downloadAsWord, formatTanggalWord } from "../../../../lib/wordExport";
import { SCHOOL_INFO } from "../../../../data/schoolData";
import { 
  ClipboardList, 
  Plus, 
  CheckCircle, 
  Clock, 
  RotateCcw, 
  Search, 
  User, 
  Calendar,
  Building2,
  FileDown
} from "lucide-react";

const emptyForm = () => ({
  barangId: "",
  nama_barang: "",
  kode_barang: "",
  jenis_peminjam: "internal", // "internal" (warga sekolah) | "eksternal" (pihak luar)
  peminjam: "",
  role_peminjam: "Guru Terapi Sensori",
  // Detail khusus peminjam pihak luar sekolah
  instansi_asal: "",
  no_identitas: "",
  no_telp: "",
  alamat: "",
  jumlah: "",
  tgl_pinjam: new Date().toISOString().split("T")[0],
  tgl_kembali_rencana: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
  tujuan_penggunaan: "Praktik Terapi Wicara / Fisio ABK",
  catatan: ""
});

export default function PeminjamanTab({ inventoryItems }) {
  const [peminjamanList, setPeminjamanList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("semua");

  const [form, setForm] = useState(emptyForm());

  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const fetchPeminjaman = async () => {
    try {
      const { data, error } = await supabase
        .from("peminjaman_sarpras")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data) {
        setPeminjamanList(data);
      }
    } catch (err) {
      console.warn("Peminjaman fetch notice:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPeminjaman();

    const channel = supabase
      .channel("peminjaman-changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "peminjaman_sarpras" }, fetchPeminjaman)
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const handleSelectBarang = (e) => {
    const selectedId = e.target.value;
    const selectedItem = inventoryItems.find((it) => it.id === selectedId);
    if (selectedItem) {
      setForm((prev) => ({
        ...prev,
        barangId: selectedItem.id,
        nama_barang: selectedItem.nama_barang,
        kode_barang: selectedItem.kode_barang
      }));
    }
  };

  const handleSubmitPeminjaman = async (e) => {
    e.preventDefault();
    if (!form.nama_barang || !form.peminjam) {
      alert("Pilih barang dan isi nama peminjam.");
      return;
    }
    if (form.jumlah === "" || isNaN(form.jumlah) || Number(form.jumlah) <= 0) {
      alert("Kolom Jumlah Pinjam wajib diisi manual dengan angka lebih dari 0.");
      return;
    }
    if (form.jenis_peminjam === "eksternal" && (!form.instansi_asal || !form.no_telp)) {
      alert("Untuk peminjam pihak luar sekolah, Instansi Asal dan No. Telepon wajib diisi.");
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.from("peminjaman_sarpras").insert([
        {
          barang_id: form.barangId,
          nama_barang: form.nama_barang,
          kode_barang: form.kode_barang,
          jenis_peminjam: form.jenis_peminjam,
          peminjam: form.peminjam,
          role_peminjam: form.role_peminjam,
          instansi_asal: form.jenis_peminjam === "eksternal" ? form.instansi_asal : null,
          no_identitas: form.jenis_peminjam === "eksternal" ? form.no_identitas : null,
          no_telp: form.jenis_peminjam === "eksternal" ? form.no_telp : null,
          alamat: form.jenis_peminjam === "eksternal" ? form.alamat : null,
          jumlah: Number(form.jumlah),
          tgl_pinjam: form.tgl_pinjam,
          tgl_kembali_rencana: form.tgl_kembali_rencana,
          tujuan_penggunaan: form.tujuan_penggunaan,
          catatan: form.catatan,
          status: "dipinjam",
          created_at: new Date().toISOString()
        }
      ]);

      if (error) throw error;

      setSuccessMsg(`Peminjaman "${form.nama_barang}" oleh ${form.peminjam} berhasil dicatat!`);
      setForm(emptyForm());
      fetchPeminjaman();
    } catch (err) {
      alert("Gagal menyimpan peminjaman: " + err.message);
    }
    setSubmitting(false);
    setTimeout(() => setSuccessMsg(""), 5000);
  };

  const handleKembalikanBarang = async (id, namaBarang) => {
    if (window.confirm(`Konfirmasi pengembalian barang "${namaBarang}"?`)) {
      try {
        const { error } = await supabase
          .from("peminjaman_sarpras")
          .update({
            status: "dikembalikan",
            tgl_kembali_aktual: new Date().toISOString().split("T")[0]
          })
          .eq("id", id);

        if (error) throw error;
        fetchPeminjaman();
      } catch (err) {
        alert("Gagal mengubah status: " + err.message);
      }
    }
  };

  const generateSuratPengajuan = () => {
    if (!form.nama_barang || !form.peminjam) {
      alert("Lengkapi minimal Nama Barang dan Nama Peminjam sebelum membuat surat.");
      return;
    }

    const isEksternal = form.jenis_peminjam === "eksternal";
    const nomorSurat = `${Math.floor(Math.random() * 900 + 100)}/SRT-PJM/SARPRAS/${SCHOOL_INFO?.name?.replace(/\s+/g, "-") || "YBMU"}/${new Date().getFullYear()}`;

    // Catatan: ini template surat sementara/generik. Sesuai arahan, format surat
    // resmi final "menyusul" — tinggal ganti isi <div class="surat-body"> ini
    // begitu format resminya tersedia, struktur kop surat & tanda tangan sudah siap pakai.
    const html = `
      <p style="text-align:right; margin-bottom:20px;">Baleendah, ${formatTanggalWord(new Date())}</p>
      <table style="margin-bottom:16px; width:auto;">
        <tr><td style="width:110px;">Nomor</td><td>: ${nomorSurat}</td></tr>
        <tr><td>Lampiran</td><td>: -</td></tr>
        <tr><td>Perihal</td><td>: <b>Pengajuan Peminjaman Sarana &amp; Prasarana</b></td></tr>
      </table>

      <p>Kepada Yth.<br/>Kepala Unit Sarana &amp; Prasarana<br/>${SCHOOL_INFO?.name || "SLB G YBMU Baleendah"}<br/>di tempat</p>

      <p>Dengan hormat,</p>
      <p>
        Yang bertanda tangan di bawah ini:
      </p>
      <table class="data-table" style="margin-bottom:14px;">
        <tr><td style="width:180px; border:none;">Nama</td><td style="border:none;">: ${form.peminjam}</td></tr>
        <tr><td style="border:none;">${isEksternal ? "Instansi / Lembaga" : "Jabatan / Peran"}</td><td style="border:none;">: ${isEksternal ? (form.instansi_asal || "-") : (form.role_peminjam || "-")}</td></tr>
        ${isEksternal ? `<tr><td style="border:none;">No. Identitas (KTP/lainnya)</td><td style="border:none;">: ${form.no_identitas || "-"}</td></tr>` : ""}
        <tr><td style="border:none;">No. Telepon / WhatsApp</td><td style="border:none;">: ${form.no_telp || "-"}</td></tr>
        ${isEksternal ? `<tr><td style="border:none;">Alamat</td><td style="border:none;">: ${form.alamat || "-"}</td></tr>` : ""}
      </table>

      <p>
        Bermaksud mengajukan permohonan peminjaman barang sarana/prasarana milik
        ${SCHOOL_INFO?.name || "SLB G YBMU Baleendah"} dengan rincian sebagai berikut:
      </p>

      <table class="data-table" style="margin-bottom:16px;">
        <tr><th>Nama Barang</th><th>Kode Barang</th><th>Jumlah</th><th>Tgl Pinjam</th><th>Rencana Kembali</th></tr>
        <tr>
          <td>${form.nama_barang}</td>
          <td>${form.kode_barang || "-"}</td>
          <td>${form.jumlah || "-"} unit</td>
          <td>${formatTanggalWord(form.tgl_pinjam)}</td>
          <td>${formatTanggalWord(form.tgl_kembali_rencana)}</td>
        </tr>
      </table>

      <p>Tujuan &amp; keperluan penggunaan: ${form.tujuan_penggunaan || "-"}</p>
      ${form.catatan ? `<p>Catatan tambahan: ${form.catatan}</p>` : ""}

      <p>
        Demikian surat permohonan ini kami buat. Kami bersedia menjaga, merawat, dan
        mengembalikan barang tersebut tepat waktu dan dalam kondisi baik sesuai saat dipinjam.
        Atas perhatian dan izin yang diberikan, kami ucapkan terima kasih.
      </p>

      <table class="ttd-block">
        <tr>
          <td>
            Mengetahui,<br/>Kepala Unit Sarana Prasarana
            <div class="ttd-space"></div>
            <b>( ......................................... )</b>
          </td>
          <td>
            Pemohon / Peminjam,
            <div class="ttd-space"></div>
            <b>( ${form.peminjam} )</b>
          </td>
        </tr>
      </table>
    `;

    downloadAsWord(html, `Surat-Pengajuan-Peminjaman-${(form.nama_barang || "barang").replace(/\s+/g, "-")}`, "Surat Pengajuan Peminjaman");
  };

  const filteredPeminjaman = peminjamanList.filter((p) => {
    const matchStatus = filterStatus === "semua" || p.status === filterStatus;
    const q = searchQuery.toLowerCase();
    const matchQuery = 
      (p.nama_barang || "").toLowerCase().includes(q) ||
      (p.peminjam || "").toLowerCase().includes(q) ||
      (p.kode_barang || "").toLowerCase().includes(q);
    return matchStatus && matchQuery;
  });

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black font-display text-slate-900 flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-violet-600" />
            <span>Sirkulasi Peminjaman Alat Terapi & Media Belajar</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Catat peminjaman alat terapi oleh Guru, Terapis, maupun Siswa ABK. Real-time sync dengan Firestore.
          </p>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-950 border border-emerald-800 text-emerald-200 rounded-2xl flex items-center gap-3 text-xs sm:text-sm font-bold animate-in fade-in">
          <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Main Grid: Form Left, List Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Form Column */}
        <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Plus className="w-4 h-4 text-violet-600" />
            <span>Form Peminjaman Baru</span>
          </h3>

          <form onSubmit={handleSubmitPeminjaman} className="space-y-3 text-xs">
            
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Jenis Peminjam *
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, jenis_peminjam: "internal" })}
                  className={`py-2 rounded-xl font-bold border cursor-pointer flex items-center justify-center gap-1.5 ${
                    form.jenis_peminjam === "internal"
                      ? "bg-violet-600 text-white border-violet-600"
                      : "bg-slate-50 text-slate-600 border-slate-300"
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Warga Sekolah</span>
                </button>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, jenis_peminjam: "eksternal" })}
                  className={`py-2 rounded-xl font-bold border cursor-pointer flex items-center justify-center gap-1.5 ${
                    form.jenis_peminjam === "eksternal"
                      ? "bg-violet-600 text-white border-violet-600"
                      : "bg-slate-50 text-slate-600 border-slate-300"
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Pihak Luar Sekolah</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Pilih Barang dari Inventaris *
              </label>
              <select
                value={form.barangId}
                onChange={handleSelectBarang}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-semibold text-slate-800 focus:ring-2 focus:ring-violet-500"
              >
                <option value="">-- Pilih Barang Terdaftar --</option>
                {inventoryItems.map((it) => (
                  <option key={it.id} value={it.id}>
                    {it.nama_barang} ({it.kode_barang})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Nama Peminjam *
              </label>
              <input
                type="text"
                required
                placeholder="Contoh: Bpk. Ahmad (Terapis Wicara)"
                value={form.peminjam}
                onChange={(e) => setForm({ ...form, peminjam: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-medium"
              />
            </div>

            {form.jenis_peminjam === "internal" ? (
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Peran / Jabatan
                </label>
                <input
                  type="text"
                  value={form.role_peminjam}
                  onChange={(e) => setForm({ ...form, role_peminjam: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>
            ) : (
              <div className="p-3 bg-violet-50 border border-violet-200 rounded-xl space-y-3">
                <p className="font-bold text-violet-800 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Data Detail Peminjam Pihak Luar Sekolah</span>
                </p>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Instansi / Lembaga Asal *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: SLB X Kabupaten Bandung"
                    value={form.instansi_asal}
                    onChange={(e) => setForm({ ...form, instansi_asal: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">No. Identitas (KTP)</label>
                    <input
                      type="text"
                      value={form.no_identitas}
                      onChange={(e) => setForm({ ...form, no_identitas: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">No. Telepon / WA *</label>
                    <input
                      type="text"
                      required
                      value={form.no_telp}
                      onChange={(e) => setForm({ ...form, no_telp: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Alamat Lengkap</label>
                  <textarea
                    rows={2}
                    value={form.alamat}
                    onChange={(e) => setForm({ ...form, alamat: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Jumlah Pinjam *
              </label>
              <input
                type="number"
                min="1"
                required
                placeholder="Isi manual"
                value={form.jumlah}
                onChange={(e) => setForm({ ...form, jumlah: e.target.value === "" ? "" : parseInt(e.target.value, 10) })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold placeholder:font-normal placeholder:text-slate-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Tanggal Pinjam
                </label>
                <input
                  type="date"
                  value={form.tgl_pinjam}
                  onChange={(e) => setForm({ ...form, tgl_pinjam: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Estimasi Kembali
                </label>
                <input
                  type="date"
                  value={form.tgl_kembali_rencana}
                  onChange={(e) => setForm({ ...form, tgl_kembali_rencana: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Tujuan & Catatan Penggunaan
              </label>
              <textarea
                rows={2}
                placeholder="Keperluan terapi / KBM kelas..."
                value={form.tujuan_penggunaan}
                onChange={(e) => setForm({ ...form, tujuan_penggunaan: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-xl shadow-md cursor-pointer disabled:opacity-50"
            >
              {submitting ? "Menyimpan..." : "Simpan Transaksi Peminjaman"}
            </button>

            <button
              type="button"
              onClick={generateSuratPengajuan}
              className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl shadow-md cursor-pointer flex items-center justify-center gap-2"
            >
              <FileDown className="w-4 h-4 text-violet-400" />
              <span>Buat Surat Pengajuan Peminjaman (Word)</span>
            </button>
            <p className="text-[10px] text-slate-400 text-center -mt-1">
              Format surat masih template dasar — silakan sesuaikan setelah format resmi ditentukan.
            </p>

          </form>
        </div>

        {/* List Column */}
        <div className="lg:col-span-8 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
              <input
                type="text"
                placeholder="Cari peminjam / nama barang..."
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
              <option value="dipinjam">Sedang Dipinjam</option>
              <option value="dikembalikan">Sudah Dikembalikan</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 border-y border-slate-200 font-bold uppercase tracking-wider text-[10px] text-slate-500">
                <tr>
                  <th className="p-3">Nama Barang</th>
                  <th className="p-3">Peminjam</th>
                  <th className="p-3">Tgl Pinjam</th>
                  <th className="p-3">Target Kembali</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="p-6 text-center text-slate-400">
                      Memuat data peminjaman...
                    </td>
                  </tr>
                ) : filteredPeminjaman.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-6 text-center text-slate-400">
                      Belum ada catatan peminjaman barang.
                    </td>
                  </tr>
                ) : (
                  filteredPeminjaman.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-3">
                        <span className="font-bold text-slate-900 block">{item.nama_barang}</span>
                        <span className="text-[10px] font-mono text-slate-400 block">{item.kode_barang || "-"}</span>
                      </td>
                      <td className="p-3">
                        <span className="font-bold text-slate-800 block">{item.peminjam}</span>
                        <span className="text-[10px] text-slate-500 block">
                          {item.jenis_peminjam === "eksternal" ? (item.instansi_asal || "Pihak Luar Sekolah") : item.role_peminjam}
                        </span>
                        <span className={`inline-block mt-1 px-1.5 py-0.5 rounded text-[9px] font-bold ${
                          item.jenis_peminjam === "eksternal" ? "bg-violet-100 text-violet-700" : "bg-slate-100 text-slate-600"
                        }`}>
                          {item.jenis_peminjam === "eksternal" ? "LUAR SEKOLAH" : "INTERNAL"}
                        </span>
                      </td>
                      <td className="p-3 font-medium text-slate-600">
                        {item.tgl_pinjam}
                      </td>
                      <td className="p-3 font-medium text-slate-600">
                        {item.tgl_kembali_rencana}
                      </td>
                      <td className="p-3">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          item.status === "dipinjam"
                            ? "bg-amber-100 text-amber-800 border border-amber-300"
                            : "bg-emerald-100 text-emerald-800 border border-emerald-300"
                        }`}>
                          {item.status === "dipinjam" ? "DIPINJAM" : "DIKEMBALIKAN"}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        {item.status === "dipinjam" && (
                          <button
                            onClick={() => handleKembalikanBarang(item.id, item.nama_barang)}
                            className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] rounded-lg shadow-xs flex items-center gap-1 ml-auto cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Kembalikan</span>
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
