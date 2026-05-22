"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/stores/useUserStore";
import { Building2, ShieldAlert } from "lucide-react";

export default function LoginPage() {
    const router = useRouter();
    const { simulatedUsers, setCurrentUser } = useUserStore();
    const [selectedUserId, setSelectedUserId] = useState<number>(simulatedUsers[0]?.id || 1);
    const [isLoggingIn, setIsLoggingIn] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoggingIn(true);

        // Menetapkan pengguna aktif di global store
        setCurrentUser(selectedUserId);

        // Mendapatkan data pengguna terpilih untuk penentuan rute pengalihan (Otoritas Peran)
        const targetUser = simulatedUsers.find((u) => u.id === selectedUserId);

        if (targetUser) {
            if (targetUser.role === "BPKAD") {
                router.push("/dashboard/bpkad");
            } else if (targetUser.role === "OPD") {
                router.push("/dashboard/opd");
            }
        }
        setIsLoggingIn(false);
    };

    return (
        <div className="min-h-screen w-screen flex items-center justify-center bg-[#f8fafc] p-6 font-sans select-none">
            <div className="w-full max-w-sm bg-white border border-[#e2e8f0] p-8 shadow-flat">

                {/* Header Form */}
                <div className="flex flex-col items-center text-center mb-8">
                    <div className="bg-[#1e293b] text-white p-3 mb-3">
                        <Building2 size={24} />
                    </div>
                    <h2 className="text-sm font-black uppercase tracking-widest text-[#0f172a]">
                        Portal Autentikasi SIMKAD
                    </h2>
                    <p className="text-[11px] text-[#64748b] font-medium mt-1 uppercase tracking-wider">
                        Sistem Informasi Manajemen & Komersialisasi Aset
                    </p>
                </div>

                {/* Notifikasi Mode Purwarupa */}
                <div className="bg-[#fef3c7] border-l-2 border-[#d97706] text-[#d97706] text-[10px] px-3 py-2.5 mb-6 flex items-start gap-2">
                    <ShieldAlert size={14} className="shrink-0 mt-0.5" />
                    <span className="font-bold leading-normal uppercase tracking-wide">
                        Prototyping Active: Pilih Akun Simulasi Peran Sesuai Aturan RBAC.
                    </span>
                </div>

                {/* Formulir Login */}
                <form onSubmit={handleLogin} className="space-y-5">
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-bold text-[#64748b] uppercase tracking-widest">
                            Pilih Identitas Pengguna / Peran <span className="text-[#ef4444]">*</span>
                        </label>
                        <select
                            value={selectedUserId}
                            onChange={(e) => setSelectedUserId(Number(e.target.value))}
                            className="input-field font-bold text-xs cursor-pointer"
                        >
                            {simulatedUsers.map((user) => (
                                <option key={user.id} value={user.id}>
                                    [{user.role}] {user.opd_name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-bold text-[#64748b] uppercase tracking-widest">
                            Kunci Akses Keamanan (Simulasi)
                        </label>
                        <input
                            type="password"
                            disabled
                            placeholder="••••••••"
                            className="input-field bg-[#f1f5f9] text-xs cursor-not-allowed font-mono"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoggingIn}
                        className="btn-primary w-full py-3.5 uppercase tracking-widest text-xs font-bold mt-2"
                    >
                        {isLoggingIn ? "Mengotentikasi..." : "Masuk Sistem"}
                    </button>
                </form>
            </div>
        </div>
    );
}