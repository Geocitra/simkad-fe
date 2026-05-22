"use client";

import React, { useEffect, useState } from "react";
import { useMapModeStore } from "@/stores/useMapModeStore";

import MapWrapper from "@/components/map/MapWrapper";
import MapHUD from "@/components/map/MapHUD";
import ControlTower from "@/components/admin/ControlTower";

import {
    MOCK_DISTRICTS,
    MOCK_CATEGORIES,
    MOCK_FALLBACK_ASSETS,
    MOCK_FALLBACK_CONTRACTS,
} from "@/app/lib/mocks/simkadMocks";

export default function BPKADWorkspacePage() {
    const { setMode, mode } = useMapModeStore();

    // --- Local Database States ---
    const [districts, setDistricts] = useState<any[]>([]);
    const [categories, setCategories] = useState<any[]>([]);
    const [assets, setAssets] = useState<any[]>([]);
    const [contracts, setContracts] = useState<any[]>([]);

    // --- Filtering States ---
    const [searchTerm, setSearchTerm] = useState<string>("");
    const [filterCategory, setFilterCategory] = useState<string>("");
    const [filterOPD, setFilterOPD] = useState<string>("");

    useEffect(() => {
        setDistricts(MOCK_DISTRICTS);
        setCategories(MOCK_CATEGORIES);
        setAssets(MOCK_FALLBACK_ASSETS);
        setContracts(MOCK_FALLBACK_CONTRACTS);

        // BPKAD Workspace mutlak beroperasi di mode explorer (Read-Only Spatial)
        setMode("explorer");
    }, [setMode]);

    // --- Aggregation & Logic ---
    const totalAssetsValue = assets.reduce((sum, item) => sum + (item.estimated_value || 0), 0);
    const activeContractsCount = contracts.filter((c) => c.status === "Aktif").length;
    const expiringSoonCount = contracts.filter((c) => c.is_expiring_soon).length;

    const filteredAssets = assets.filter((asset) => {
        const matchesSearch =
            searchTerm === "" ||
            asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (asset.description && asset.description.toLowerCase().includes(searchTerm.toLowerCase()));

        const matchesCategory = filterCategory === "" || asset.category_id.toString() === filterCategory;
        const matchesOPD = filterOPD === "" || asset.opd_id.toString() === filterOPD;

        return matchesSearch && matchesCategory && matchesOPD;
    });

    const handleOpenDetailModal = (assetId: number) => {
        // Area pengembangan selanjutnya: Membuka Modal Detail Aset
        alert(`Membuka Data JSON Spasial Lengkap untuk Aset ID #${assetId}`);
    };

    return (
        <>
            {/* LAPISAN PETA SPASIAL (Background) */}
            <div className="absolute inset-0 z-0">
                <MapWrapper districts={districts} assets={filteredAssets} />
            </div>

            <MapHUD />

            {/* PANEL KONTROL KIRI (Drawer / Split View UI) */}
            <section className="absolute top-0 bottom-0 left-0 w-80 bg-white border-r border-[#e2e8f0] z-10 flex flex-col overflow-y-auto custom-scrollbar shadow-flat">
                <div className="px-5 py-4 border-b border-[#e2e8f0] bg-[#f8fafc] flex justify-between items-center shrink-0">
                    <span className="text-[10px] font-bold text-[#64748b] uppercase tracking-wider">
                        Workspace BPKAD
                    </span>
                    <span className="text-[9px] bg-[#e2e8f0] text-[#334155] px-2 py-0.5 font-bold uppercase">
                        Analytic Mode
                    </span>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                    <ControlTower
                        assets={assets}
                        contracts={contracts}
                        categories={categories}
                        filteredAssets={filteredAssets}
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        filterCategory={filterCategory}
                        setFilterCategory={setFilterCategory}
                        filterOPD={filterOPD}
                        setFilterOPD={setFilterOPD}
                        totalAssetsValue={totalAssetsValue}
                        activeContractsCount={activeContractsCount}
                        expiringSoonCount={expiringSoonCount}
                        handleOpenDetail={handleOpenDetailModal}
                    />
                </div>
            </section>

            {/* INDIKATOR HUD BPKAD (Opsional untuk visibilitas mode) */}
            <div className="absolute top-4 right-4 z-10 bg-white border border-[#e2e8f0] px-4 py-2 flex items-center gap-2.5 pointer-events-none shadow-flat">
                <div className="w-2 h-2 bg-[#0071bc]"></div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#0f172a]">
                    God-View Observer
                </span>
            </div>
        </>
    );
}