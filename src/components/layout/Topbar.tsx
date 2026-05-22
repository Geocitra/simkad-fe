"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/stores/useUserStore";
import { useMapModeStore } from "@/stores/useMapModeStore";
import { useGeotaggingStore } from "@/stores/useGeotaggingStore";
import { User } from "lucide-react";

export default function Topbar() {
    const router = useRouter();
    const { currentUser, simulatedUsers, setCurrentUser } = useUserStore();
    const { setMode, setSelectedDistrictId } = useMapModeStore();
    const { clear: clearGeotagging } = useGeotaggingStore();

    const handleUserSwitch = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const userId = Number(e.target.value);

        // 1. Update state pengguna global
        setCurrentUser(userId);
        const target = simulatedUsers.find((u) => u.id === userId);

        // 2. Reset status memori spasial peta (Mencegah kebocoran state antar peran)
        setMode("explorer");
        clearGeotagging();
        setSelectedDistrictId(null);

        // 3. Eksekusi Role-Based Routing
        if (target?.role === "BPKAD") {
            router.push("/dashboard/bpkad");
        } else {
            router.push("/dashboard/opd");
        }
    };

    return (
        <header className="h-16 border-b border-[#e2e8f0] bg-white flex items-center justify-between px-6 z-30 shrink-0 select-none">
            <div className="flex items-center gap-3">
                <div className="bg-[#1e293b] text-white px-3 py-1.5 font-bold text-xs tracking-wider">
                    SIMKAD SPATIAL
                </div>
                <div className="h-4 w-px bg-[#e2e8f0]"></div>
                <p className="text-xs text-[#64748b] font-medium uppercase tracking-widest hidden sm:block">
                    Sistem Informasi Manajemen Aset & Spasial
                </p>
            </div>

            <div className="flex items-center gap-4">
                <span className="px-2.5 py-1 bg-[#ccfbf1] text-[#0d9488] text-[10px] font-bold border border-[#99f6e4] uppercase tracking-wider">
                    Prototyping Active
                </span>

                {/* Panel Identitas & Switcher Cepat */}
                <div className="flex items-center gap-2 border border-[#e2e8f0] bg-[#f8fafc] px-3 py-1">
                    <User size={14} className="text-[#0071bc]" />
                    <select
                        value={currentUser.id}
                        onChange={handleUserSwitch}
                        className="bg-transparent text-xs font-bold text-[#0f172a] outline-none cursor-pointer border-none"
                    >
                        {simulatedUsers.map((user) => (
                            <option key={user.id} value={user.id}>
                                [{user.role}] {user.opd_name}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </header>
    );
}