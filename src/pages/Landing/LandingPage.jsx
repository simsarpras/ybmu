import React, { useState, useEffect } from "react";
import AccessibilityBar from "../../components/AccessibilityBar";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

// Individual Separated Menu Views
import BerandaView from "./views/BerandaView";
import ProfilView from "./views/ProfilView";
import DisabilitasView from "./views/DisabilitasView";
import ProgramView from "./views/ProgramView";
import FasilitasView from "./views/FasilitasView";
import GaleriView from "./views/GaleriView";
import PpdbView from "./views/PpdbView";
import KontakView from "./views/KontakView";

export default function LandingPage() {
  const [activeTab, setActiveTab] = useState("beranda");

  // Scroll to top on menu tab change
  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-emerald-500 selection:text-white flex flex-col justify-between">
      <div>
        <AccessibilityBar />
        <Navbar activeTab={activeTab} setActiveTab={handleTabChange} />

        {/* Separated Content Container */}
        <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeTab === "beranda" && <BerandaView onNavigateTab={handleTabChange} />}
          {activeTab === "profil" && <ProfilView />}
          {activeTab === "disabilitas" && <DisabilitasView onNavigateTab={handleTabChange} />}
          {activeTab === "program" && <ProgramView onNavigateTab={handleTabChange} />}
          {activeTab === "fasilitas" && <FasilitasView />}
          {activeTab === "galeri" && <GaleriView />}
          {activeTab === "ppdb" && <PpdbView />}
          {activeTab === "kontak" && <KontakView />}
        </main>
      </div>

      <Footer onNavigateTab={handleTabChange} />
    </div>
  );
}
