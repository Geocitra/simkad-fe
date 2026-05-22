"use client";

import React from "react";
import {
    TrendingUp,
    AlertTriangle,
    DollarSign,
    Filter,
    Search,
    Clock
} from "lucide-react";

interface ControlTowerProps {
    assets: any[];
    contracts: any[];
    categories: any[];
    filteredAssets: any[];
    searchTerm: string;
    setSearchTerm: (val: string) => void;
    filterCategory: string;
    setFilterCategory: (val: string) => void;
    filterOPD: string;
    setFilterOPD: (val: string) => void;
    totalAssetsValue: number;
    activeContractsCount: number;
    expiringSoonCount: number;
    handleOpenDetail: (assetId: number) => void;
}

export default function ControlTower({
    assets,
    contracts,
    categories,
    filteredAssets,
    searchTerm,
    setSearchTerm,
    filterCategory,
    setFilterCategory,
    filterOPD,
    setFilterOPD,
    totalAssetsValue,
    activeContractsCount,
    expiringSoonCount,
    handleOpenDetail
}: ControlTowerProps) {
    return (
        <div className="flex flex-col gap-5 text-[#0f172a] font-sans select-none">
            {/* Header Tower */}
            <div className="border-b border-[#e2e8f0] pb-3">
                <div className="flex items-center gap-2 mb-1 text-[#1e293b]">
                    <TrendingUp size={16} strokeWidth={2.5} />
                    <h2 className="text-xs font-black uppercase tracking-wider">BPKAD God-View</h2>
                </div>
                <p className="text-[11px] text-[#64748b] font-medium leading-relaxed">
                    Pemantauan agregat dan analitik spasial lintas instansi.
                </p>
            </div>

            {/* Panel KPI Indikator Makro */}
            <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#f1f5f9] border border-[#e2e8f0] p-4 flex flex-col justify-center shadow-flat">
                    <p className="text-[9px] font-bold uppercase tracking-widest text-[#64748b]">Total Valuasi</p>
                    <h4 className="text-lg font-black tracking-tight text-[#0f172a] mt-1.5">
                        Rp {(totalAssetsValue / 1e9).toFixed(1)} M
                    </h4>
                    <p className="text-[9px] text-[#64748b] font-medium mt-0.5">Dari {assets.length} aset</p>
                </div>

                <div className={`p-4 border flex flex-col justify-center shadow-flat ${expiringSoonCount > 0
                    ? "bg-[#fee2e2] border-[#fecaca]"
                    : "bg-[#e2f0fd] border-[#bfdbfe]"
                    }`}>
                    <p className="text-[9px] font-bold uppercase tracking-widest text-[#64748b]">Sewa Komersial</p>
                    <h4 className="text-lg font-black tracking-tight text-[#0f172a] mt-1.5">
                        {activeContractsCount} Kontrak
                    </h4>
                    {expiringSoonCount > 0 ? (
                        <span className="text-[9px] text-[#ef4444] font-bold flex items-center gap-1 mt-0.5">
                            <AlertTriangle size={10} /> {expiringSoonCount} Jatuh Tempo
                        </span>
                    ) : (
                        <p className="text-[9px] text-[#0071bc] font-bold mt-0.5">Berjalan Aman</p>
                    )}
                </div>
            </div>

            {/* Sistem Peringatan Dini Komersialisasi */}
            <div className="border border-[#e2e8f0] p-4 bg-white shadow-flat flex flex-col gap-3">
                <div className="flex justify-between items-center border-b border-[#e2e8f0] pb-2">
                    <div className="flex items-center gap-1.5">
                        <Clock size={14} className="text-[#0071bc]" />
                        <h3 className="text-[10px] font-bold uppercase tracking-wider text-[#334155]">
                            Monetization Engine
                        </h3>
                    </div>
                </div>

                <div className="flex flex-col gap-2 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
                    {contracts.map((contract) => (
                        <div
                            key={contract.id}
                            className={`p-3 border transition-colors ${contract.is_expiring_soon
                                ? "border-[#fecaca] bg-[#fef2f2] text-[#ef4444]"
                                : "border-[#e2e8f0] bg-[#f8fafc]"
                                }`}
                        >
                            <div className="flex justify-between items-start gap-4">
                                <div className="min-w-0">
                                    <h4 className="text-xs font-bold text-[#0f172a] truncate">{contract.asset_name}</h4>
                                    <p className="text-[10px] text-[#64748b] font-medium mt-0.5 truncate">{contract.party_name}</p>
                                </div>
                                <span className={`text-[8px] font-bold uppercase px-2 py-0.5 border ${contract.is_expiring_soon
                                    ? "bg-[#fee2e2] text-[#ef4444] border-[#fecaca]"
                                    : "bg-[#e0f2fe] text-[#0071bc] border-[#bae6fd]"
                                    }`}>
                                    {contract.is_expiring_soon ? `${contract.days_remaining} Hari` : "Aktif"}
                                </span>
                            </div>

                            <div className="flex justify-between items-center border-t border-[#e2e8f0] pt-2 mt-2 text-[10px] font-semibold text-[#64748b]">
                                <span className="flex items-center gap-0.5 text-[#0071bc]">
                                    <DollarSign size={10} /> Rp {contract.contract_value.toLocaleString("id-ID")}
                                </span>
                                <span>{new Date(contract.end_date).toLocaleDateString("id-ID")}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Filter Dinamis Spasial */}
            <div className="space-y-3 pt-3 border-t border-[#e2e8f0]">
                <div className="flex items-center gap-1.5">
                    <Filter size={14} className="text-[#64748b]" />
                    <span className="text-[9px] font-bold uppercase tracking-widest text-[#64748b]">Penyaringan Layer</span>
                </div>

                <div className="relative group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0071bc] transition-colors" size={14} />
                    <input
                        type="text"
                        placeholder="Cari identifikasi aset..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="input-field pl-8"
                    />
                </div>

                <div className="grid grid-cols-2 gap-2">
                    <select
                        value={filterCategory}
                        onChange={(e) => setFilterCategory(e.target.value)}
                        className="input-field font-bold"
                    >
                        <option value="">Semua Kategori</option>
                        {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                    <select
                        value={filterOPD}
                        onChange={(e) => setFilterOPD(e.target.value)}
                        className="input-field font-bold"
                    >
                        <option value="">Semua OPD</option>
                        <option value="1">Dinas Pendidikan</option>
                        <option value="2">Dinas Kesehatan</option>
                        <option value="3">Dinas Perhubungan</option>
                    </select>
                </div>
            </div>

            {/* List Data View */}
            <div className="space-y-2">
                <span className="text-[9px] font-bold uppercase tracking-widest text-[#64748b]">
                    Hasil Penemuan ({filteredAssets.length})
                </span>
                <div className="flex flex-col gap-2 max-h-40 overflow-y-auto pr-1 custom-scrollbar">
                    {filteredAssets.map((asset) => (
                        <div
                            key={asset.id}
                            onClick={() => handleOpenDetail(asset.id)}
                            className="p-2.5 bg-white border border-[#e2e8f0] flex justify-between items-center hover:border-[#0071bc] cursor-pointer transition-colors shadow-flat"
                        >
                            <div className="min-w-0">
                                <h4 className="text-xs font-bold text-[#0f172a] truncate">{asset.name}</h4>
                                <p className="text-[9px] text-[#64748b] font-medium mt-0.5 truncate">
                                    {asset.opd_name} • {asset.district_name}
                                </p>
                            </div>
                            <span className="text-[9px] font-bold text-[#0071bc] shrink-0 uppercase tracking-wider">
                                Analisis
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}