// src/lib/wordExport.js
//
// Generator dokumen Word (.doc) sisi-klien TANPA dependency tambahan.
// Caranya: bungkus HTML dalam MIME "application/msword" — MS Word & LibreOffice
// bisa membuka file HTML yang diberi ekstensi .doc secara native.
// Ini pendekatan yang paling ringan untuk aplikasi web sekolah seperti ini;
// kalau ke depan butuh format .docx "murni" (OOXML asli), baru pertimbangkan
// library seperti `docx` (npm) — tapi untuk kop surat, tabel, & tanda tangan
// pendekatan ini sudah cukup dan terbukti kompatibel di Word maupun WPS Office.

import { SCHOOL_INFO } from "../data/schoolData";

/**
 * Bungkus konten HTML body jadi dokumen Word lengkap dengan kop surat resmi.
 * @param {string} innerHtml - HTML konten surat/laporan (tanpa <html>/<body>)
 * @param {string} title - Judul dokumen (dipakai di <title> & <head>)
 */
export function buildKopSuratHtml(innerHtml, title = "Dokumen") {
  return `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="utf-8" />
<title>${title}</title>
<!--[if gte mso 9]>
<xml>
<w:WordDocument>
<w:View>Print</w:View>
<w:Zoom>100</w:Zoom>
<w:DoNotOptimizeForBrowser/>
</w:WordDocument>
</xml>
<![endif]-->
<style>
  @page { size: 21.59cm 33.02cm; margin: 2.5cm 2cm 2cm 2.5cm; }
  body { font-family: 'Calibri', 'Arial', sans-serif; font-size: 12pt; color: #1a1a1a; }
  table { border-collapse: collapse; width: 100%; }
  td, th { padding: 4px 6px; }
  .kop-surat { width: 100%; border-bottom: 3px double #000; padding-bottom: 8px; margin-bottom: 18px; }
  .kop-surat table { border: none; }
  .kop-surat td { border: none; vertical-align: middle; }
  .kop-logo { width: 80px; }
  .kop-logo img { width: 72px; height: 72px; object-fit: contain; }
  .kop-text h1 { font-size: 14pt; font-weight: bold; margin: 0; text-transform: uppercase; }
  .kop-text h2 { font-size: 12.5pt; font-weight: bold; margin: 2px 0; text-transform: uppercase; color: #6d28d9; }
  .kop-text p { font-size: 9.5pt; margin: 1px 0; }
  .doc-title { text-align: center; font-weight: bold; font-size: 13pt; text-decoration: underline; text-transform: uppercase; margin: 14px 0 4px 0; }
  .doc-subtitle { text-align: center; font-size: 10.5pt; margin-bottom: 16px; }
  .data-table th { background: #f3e8ff; border: 1px solid #333; font-size: 10pt; text-transform: uppercase; }
  .data-table td { border: 1px solid #333; font-size: 10pt; }
  .ttd-block { margin-top: 40px; width: 100%; }
  .ttd-block td { text-align: center; font-size: 10.5pt; vertical-align: top; }
  .ttd-space { height: 60px; }
  .footer-note { margin-top: 24px; font-size: 8.5pt; color: #555; }
</style>
</head>
<body>
  <div class="kop-surat">
    <table>
      <tr>
        <td class="kop-logo"><img src="${window.location.origin}/logo.jpg" alt="Logo" /></td>
        <td class="kop-text">
          <h1>${SCHOOL_INFO?.fullName || "Yayasan Bina Mandiri Utama Baleendah"}</h1>
          <h2>${SCHOOL_INFO?.name || "SLB G YBMU Baleendah"} — Unit Sarana &amp; Prasarana</h2>
          <p>${SCHOOL_INFO?.address || "Jl. Adipati Agung, Baleendah, Kab. Bandung, Jawa Barat"}</p>
          <p>Telp/WA: ${SCHOOL_INFO?.whatsapp || "-"} &nbsp;|&nbsp; Email: ${SCHOOL_INFO?.email || "-"} &nbsp;|&nbsp; NPSN: ${SCHOOL_INFO?.npsn || "-"}</p>
        </td>
      </tr>
    </table>
  </div>

  ${innerHtml}

  <div class="footer-note">
    Dokumen dibuat otomatis oleh Sistem Informasi Sarpras ${SCHOOL_INFO?.name || "SLB G YBMU Baleendah"} pada ${new Date().toLocaleString("id-ID")}.
  </div>
</body>
</html>`;
}

/**
 * Unduh HTML sebagai file Word (.doc).
 * @param {string} innerHtml - konten HTML (akan dibungkus kop surat otomatis)
 * @param {string} filename - nama file tanpa ekstensi
 * @param {string} title - judul dokumen
 */
export function downloadAsWord(innerHtml, filename = "dokumen", title = "Dokumen") {
  const fullHtml = buildKopSuratHtml(innerHtml, title);
  const blob = new Blob(["\ufeff", fullHtml], { type: "application/msword" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${filename}.doc`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 3000);
}

export const formatRupiahWord = (val) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(val || 0);

export const formatTanggalWord = (d) =>
  d ? new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) : "-";
