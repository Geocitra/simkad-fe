"use client";

import React, { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useUserStore } from "@/stores/useUserStore";
import Topbar from "@/components/layout/Topbar";
import Sidebar from "@/components/layout/Sidebar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const pathname = usePathname();
    const { currentUser } = useUserStore();

    // Dummy Security Guard
    useEffect(() => {
        if (currentUser.role === "BPKAD" && pathname.includes("/dashboard/opd")) {
            router.replace("/dashboard/bpkad");
        } else if (currentUser.role === "OPD" && pathname.includes("/dashboard/bpkad")) {
            router.replace("/dashboard/opd");
        }
    }, [currentUser, pathname, router]);

    return (
        <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#f8fafc] text-[#0f172a] font-sans">
            <Topbar />
            <div className="flex-1 flex relative overflow-hidden">
                <Sidebar />
                <main className="flex-1 relative h-full overflow-hidden">
                    {children}
                </main>
            </div>
        </div>
    );
}