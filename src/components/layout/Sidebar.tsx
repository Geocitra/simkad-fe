"use client";

import React from "react";
import { useRouter, usePathname } from "next/navigation";
import { useUserStore } from "@/stores/useUserStore";
import { useMapModeStore } from "@/stores/useMapModeStore";
import { useGeotaggingStore } from "@/stores/useGeotaggingStore";
import { MapPin, Activity, LogOut } from "lucide-react";

export default function Sidebar() {
    const router = useRouter();
    const pathname = usePathname();
    const { currentUser } = useUserStore();
    const { setMode } = useMapModeStore();
    const { clear: clearGeotagging } = useGeotaggingStore();

    const handleLogout = () => {
        // Purge memori spasial sebelum terminasi sesi
        setMode("explorer");
        clearGeotagging();
        router.push("/login");
    };

    return (
        <aside className="w-16 border-r border-[#e2e8f0] bg-white flex flex-col items-center py-4 z-20 shrink-0 justify-between select-none">
            <div className="flex flex-col items-center gap-4 w-full">

                {/* Render Menu Kondisional - Level OPD */}
                {currentUser.role === "OPD" && (
                    <button
                        onClick={() => router.push("/dashboard/opd")}
                        className={`w-10 h-10 flex items-center justify-center transition-colors ${pathname === "/dashboard/opd" ? "bg-[#1e293b] text-white" : "text-[#64748b] hover:bg-[#f1f5f9]"
                            }`}
                        title="Registrasi & Geotagging"
                    >
                        <MapPin size={20} />
                    </button>
                )}

                {/* Render Menu Kondisional - Level Administrator BPKAD */}
                {currentUser.role === "BPKAD" && (
                    <button
                        onClick={() => router.push("/dashboard/bpkad")}
                        className={`w-10 h-10 flex items-center justify-center transition-colors ${pathname === "/dashboard/bpkad" ? "bg-[#1e293b] text-white" : "text-[#64748b] hover:bg-[#f1f5f9]"
                            }`}
                        title="BPKAD Control Tower"
                    >
                        <Activity size={20} />
                    </button>
                )}
            </div>

            {/* Kontrol Sesi Global */}
            <div className="w-full flex justify-center pb-2">
                <button
                    onClick={handleLogout}
                    className="w-10 h-10 flex items-center justify-center text-[#ef4444] hover:bg-[#fee2e2] transition-colors"
                    title="Keluar Portal"
                >
                    <LogOut size={18} />
                </button>
            </div>
        </aside>
    );
}