"use client";

import React from "react";
import { Plus, Minus, Maximize } from "lucide-react";
import { useMapModeStore } from "@/stores/useMapModeStore";

// Pusat koordinat default simulasi untuk pemulihan fokus kamera
const DEFAULT_CENTER: [number, number] = [-6.2088, 106.8456];
const DEFAULT_ZOOM = 12;

export default function MapHUD() {
    const map = useMapModeStore((state) => state.mapInstance);

    const handleZoomIn = () => {
        if (map) {
            map.zoomIn();
        }
    };

    const handleZoomOut = () => {
        if (map) {
            map.zoomOut();
        }
    };

    const handleResetView = () => {
        if (map) {
            map.setView(DEFAULT_CENTER, DEFAULT_ZOOM, {
                animate: true,
                duration: 1.2,
            });
        }
    };

    // Jika peta belum siap/instance bernilai null, sembunyikan HUD
    if (!map) return null;

    return (
        <div className="absolute bottom-6 right-6 z-10 pointer-events-none flex flex-col select-none">
            {/* Container Kontrol HUD - Tanpa Sudut Bulat (Sharp/Flat Edges), Tanpa Bayangan Tebal */}
            <div className="pointer-events-auto flex flex-col bg-white border border-[#e2e8f0] divide-y divide-[#e2e8f0]">

                {/* Tombol Perbesar (Zoom In) */}
                <button
                    onClick={handleZoomIn}
                    type="button"
                    className="w-10 h-10 flex items-center justify-center text-[#334155] hover:bg-[#f1f5f9] transition-colors active:bg-[#e2e8f0]"
                    title="Perbesar Peta"
                >
                    <Plus size={16} strokeWidth={2.5} />
                </button>

                {/* Tombol Reset Fokus (Recenter View) */}
                <button
                    onClick={handleResetView}
                    type="button"
                    className="w-10 h-10 flex items-center justify-center text-[#334155] hover:bg-[#f1f5f9] transition-colors active:bg-[#e2e8f0]"
                    title="Reset Fokus Peta"
                >
                    <Maximize size={14} strokeWidth={2.5} />
                </button>

                {/* Tombol Perkecil (Zoom Out) */}
                <button
                    onClick={handleZoomOut}
                    type="button"
                    className="w-10 h-10 flex items-center justify-center text-[#334155] hover:bg-[#f1f5f9] transition-colors active:bg-[#e2e8f0]"
                    title="Perkecil Peta"
                >
                    <Minus size={16} strokeWidth={2.5} />
                </button>

            </div>
        </div>
    );
}