import React, { useEffect, useRef } from "react";
import JsBarcode from "jsbarcode";
import { Download, Printer } from "lucide-react";

export default function BarcodeGenerator({ value, label, sublabel }) {
  const svgRef = useRef(null);

  useEffect(() => {
    if (svgRef.current && value) {
      try {
        svgRef.current.innerHTML = "";
        JsBarcode(svgRef.current, value, {
          format: "CODE128",
          width: 1.8,
          height: 50,
          displayValue: true,
          fontSize: 12,
          margin: 10,
          lineColor: "#0f172a",
          background: "#ffffff"
        });
      } catch (err) {
        console.error("Barcode generation error:", err);
      }
    }
  }, [value, label]);

  const handlePrint = () => {
    try {
      const printWindow = window.open("", "_blank");
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>Cetak Label Barcode - ${value}</title>
              <style>
                body {
                  font-family: system-ui, -apple-system, sans-serif;
                  display: flex;
                  flex-direction: column;
                  align-items: center;
                  justify-content: center;
                  padding: 20px;
                  margin: 0;
                }
                .label-box {
                  border: 2px dashed #000;
                  padding: 16px 24px;
                  text-align: center;
                  border-radius: 8px;
                  max-width: 320px;
                }
                .title { font-size: 14px; font-weight: bold; margin-bottom: 4px; }
                .subtitle { font-size: 11px; color: #555; margin-bottom: 8px; }
                .school { font-size: 10px; font-weight: bold; margin-top: 8px; border-top: 1px solid #ccc; pt: 4px; }
              </style>
            </head>
            <body>
              <div class="label-box">
                <div class="title">${label || "INVENTARIS SLB G YBMU"}</div>
                ${sublabel ? `<div class="subtitle">${sublabel}</div>` : ''}
                ${svgRef.current?.outerHTML || ''}
                <div class="school">SLB G YBMU BALEENDAH — BANDUNG</div>
              </div>
              <script>
                window.onload = function() { window.print(); window.close(); };
              </script>
            </body>
          </html>
        `);
        printWindow.document.close();
      } else {
        window.print();
      }
    } catch (err) {
      window.print();
    }
  };

  const handleDownload = () => {
    const svgElement = svgRef.current;
    if (!svgElement) return;

    const xml = new XMLSerializer().serializeToString(svgElement);
    const svg64 = btoa(unescape(encodeURIComponent(xml)));
    const image64 = `data:image/svg+xml;base64,${svg64}`;

    const downloadLink = document.createElement("a");
    downloadLink.href = image64;
    downloadLink.download = `BARCODE-${value}.svg`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  if (!value) return null;

  return (
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center gap-3">
      <div className="text-center">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
          Label Barcode Inventaris (Code128)
        </span>
        {label && <span className="text-sm font-bold text-slate-800 block mt-0.5">{label}</span>}
      </div>

      <div className="p-2 bg-white rounded border border-slate-100 flex justify-center">
        <svg ref={svgRef}></svg>
      </div>

      <div className="flex gap-2 w-full">
        <button
          type="button"
          onClick={handlePrint}
          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition-colors"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Cetak Label</span>
        </button>
        <button
          type="button"
          onClick={handleDownload}
          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Unduh SVG</span>
        </button>
      </div>
    </div>
  );
}
