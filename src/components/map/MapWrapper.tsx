"use client";

import React from "react";
import dynamic from "next/dynamic";

interface MapWrapperProps {
    districts: any[];
    assets: any[];
}

// Memuat komponen Map secara dinamis hanya di sisi Client (ssr: false)
const DynamicMap = dynamic(
    () => import("./Map").then((mod) => mod.Map),
    {
        ssr: false, // Bypass Server-Side Rendering untuk mencegah error "window is not defined"
        loading: () => (
            <div className="w-full h-full flex flex-col items-center justify-center bg-[#f8fafc] text-[#0f172a] border border-[#e2e8f0]">
                <div className="text-center">
                    {/* Ocean Blue Neon Spinner */}
                    <div className="w-10 h-10 border-4 border-[#0071bc] border-t-transparent animate-spin mx-auto mb-4"></div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#0071bc] animate-pulse">
                        Inisialisasi Mesin Spasial...
                    </p>
                    <p className="text-[9px] text-[#64748b] mt-1 font-medium">
                        Menyiapkan kanvas geospasial SIMKAD
                    </p>
                </div>
            </div>
        )
    }
);

export default function MapWrapper(props: MapWrapperProps) {
    return (
        <div className="w-full h-full min-h-[500px] relative z-0 overflow-hidden bg-[#f1f5f9]">
            <DynamicMap {...props} />
        </div>
    );
}