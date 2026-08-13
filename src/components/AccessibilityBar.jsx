import React from "react";
import { useAccessibility } from "../context/AccessibilityContext";
import { ZoomIn, ZoomOut, RotateCcw, Contrast, Volume2, Eye } from "lucide-react";

export default function AccessibilityBar() {
  const { 
    fontScale, 
    increaseFont, 
    decreaseFont, 
    resetFont, 
    highContrast, 
    toggleHighContrast, 
    speakText, 
    speaking 
  } = useAccessibility();

  const handleReadPage = () => {
    const mainText = document.querySelector("main")?.innerText || "Selamat datang di website SLB G YBMU Baleendah.";
    speakText(mainText.substring(0, 300) + "...");
  };

  return (
    <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-medium text-emerald-400">
          <Eye className="w-4 h-4 text-emerald-400" />
          <span>Aksesibilitas SLB Adaptif</span>
          <span className="hidden sm:inline text-slate-500">|</span>
          <span className="hidden sm:inline text-slate-400 text-[11px]">
            Layanan Khusus Disabilitas & Kebutuhan Khusus
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <div className="flex items-center bg-slate-800 rounded-lg p-0.5 border border-slate-700">
            <span className="text-[11px] px-2 text-slate-400 font-medium">Ukuran Teks:</span>
            <button
              onClick={decreaseFont}
              title="Perkecil Teks"
              className="p-1 hover:bg-slate-700 rounded text-slate-300 transition-colors"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-1.5 font-bold text-emerald-400 min-w-[2.5rem] text-center">
              {Math.round(fontScale * 100)}%
            </span>
            <button
              onClick={increaseFont}
              title="Perbesar Teks"
              className="p-1 hover:bg-slate-700 rounded text-slate-300 transition-colors"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={resetFont}
              title="Reset Teks"
              className="p-1 hover:bg-slate-700 rounded text-slate-400 hover:text-slate-200 transition-colors ml-0.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={toggleHighContrast}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all border ${
              highContrast 
                ? "bg-amber-400 text-slate-950 border-amber-300 shadow-sm" 
                : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
            }`}
          >
            <Contrast className="w-3.5 h-3.5" />
            <span>{highContrast ? "Mode Kontras Aktif" : "Kontras Tinggi"}</span>
          </button>

          <button
            onClick={handleReadPage}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all border ${
              speaking 
                ? "bg-emerald-500 text-white border-emerald-400 animate-pulse" 
                : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
            }`}
            title="Dengarkan Suara Halaman (Text-to-Speech)"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{speaking ? "Membaca..." : "Suara Halaman"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
