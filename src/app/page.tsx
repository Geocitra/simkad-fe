import React from "react";
import Link from "next/link";
import {
  MapPin,
  ShieldCheck,
  TrendingUp,
  Building2,
  ArrowRight,
  Layers
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-[#0f172a] font-sans selection:bg-[#0071bc] selection:text-white">

      {/* HEADER ALUR MASUK */}
      <header className="h-16 border-b border-[#e2e8f0] bg-white flex items-center justify-between px-8 z-30 shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-[#1e293b] text-white px-3 py-1.5 font-black text-xs tracking-widest flex items-center gap-2">
            <Building2 size={14} />
            SIMKAD
          </div>
          <div className="h-4 w-px bg-[#e2e8f0]"></div>
          <p className="text-xs text-[#64748b] font-bold uppercase tracking-widest hidden sm:block">
            Sistem Informasi Manajemen & Komersialisasi Aset Daerah
          </p>
        </div>

        <nav>
          <Link
            href="/login"
            className="btn-primary uppercase tracking-widest text-[11px] px-6 py-2.5"
          >
            Masuk Portal <ArrowRight size={14} />
          </Link>
        </nav>
      </header>

      {/* HERO SECTION */}
      <main className="flex-1 flex flex-col items-center justify-center relative overflow-hidden px-6 py-20">

        {/* Dekorasi Latar Belakang Spasial (Opsional/Estetika) */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-[0.03]">
          <Layers size={800} />
        </div>

        <div className="max-w-3xl w-full text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#e0f2fe] border border-[#bae6fd] text-[#0071bc] text-[10px] font-black uppercase tracking-widest mb-4">
            <span className="w-2 h-2 bg-[#0071bc] animate-pulse"></span>
            Prototyping Phase V4
          </div>

          <h1 className="text-4xl md:text-5xl font-black text-[#0f172a] leading-tight tracking-tight">
            Presisi Spasial untuk <br />
            <span className="text-[#0071bc]">Optimalisasi Aset Daerah</span>
          </h1>

          <p className="text-sm md:text-base text-[#64748b] font-medium leading-relaxed max-w-2xl mx-auto">
            Platform tata kelola aset fisik berbasis Geofencing ketat. Dirancang untuk menginventarisasi, mengawasi, dan memonetisasi aset daerah guna memaksimalkan Pendapatan Asli Daerah (PAD) secara transparan dan akuntabel.
          </p>

          <div className="pt-8 flex justify-center gap-4">
            <Link
              href="/login"
              className="btn-primary text-sm px-8 py-3.5 shadow-lg shadow-blue-900/10 hover:shadow-none transition-all uppercase tracking-wider"
            >
              Mulai Sesi Kerja
            </Link>
          </div>
        </div>

        {/* FEATURE HIGHLIGHTS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full mt-24 relative z-10">

          <div className="bg-white border border-[#e2e8f0] p-6 hover:border-[#0071bc] transition-colors">
            <div className="w-10 h-10 bg-[#f1f5f9] text-[#1e293b] flex items-center justify-center mb-4">
              <ShieldCheck size={20} strokeWidth={2.5} />
            </div>
            <h3 className="text-xs font-black uppercase tracking-widest text-[#0f172a] mb-2">
              Strict Geofencing
            </h3>
            <p className="text-[11px] text-[#64748b] leading-relaxed font-medium">
              Validasi kewilayahan mutlak menggunakan algoritma spasial. Mencegah pendaftaran aset di luar batas administrasi distrik yang ditetapkan.
            </p>
          </div>

          <div className="bg-white border border-[#e2e8f0] p-6 hover:border-[#0071bc] transition-colors">
            <div className="w-10 h-10 bg-[#f1f5f9] text-[#1e293b] flex items-center justify-center mb-4">
              <MapPin size={20} strokeWidth={2.5} />
            </div>
            <h3 className="text-xs font-black uppercase tracking-widest text-[#0f172a] mb-2">
              Dynamic Spatial Entity
            </h3>
            <p className="text-[11px] text-[#64748b] leading-relaxed font-medium">
              Dukungan fleksibel untuk berbagai format geometri (Titik, Poligon) dan skema metadata dinamis menyesuaikan kategori aset fisik.
            </p>
          </div>

          <div className="bg-white border border-[#e2e8f0] p-6 hover:border-[#0071bc] transition-colors">
            <div className="w-10 h-10 bg-[#f1f5f9] text-[#1e293b] flex items-center justify-center mb-4">
              <TrendingUp size={20} strokeWidth={2.5} />
            </div>
            <h3 className="text-xs font-black uppercase tracking-widest text-[#0f172a] mb-2">
              Monetization Engine
            </h3>
            <p className="text-[11px] text-[#64748b] leading-relaxed font-medium">
              Pemantauan nilai komersial aset secara proaktif dengan peringatan dini masa berlaku kontrak sewa pihak ketiga.
            </p>
          </div>

        </div>
      </main>

      {/* FOOTER */}
      <footer className="py-6 border-t border-[#e2e8f0] bg-white text-center shrink-0">
        <p className="text-[10px] font-bold text-[#94a3b8] uppercase tracking-widest">
          © 2026 Badan Pengelola Keuangan dan Aset Daerah. Hak Cipta Dilindungi.
        </p>
      </footer>

    </div>
  );
}