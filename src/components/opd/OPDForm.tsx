"use client";

import React from "react";
import { useAssetFormStore } from "@/stores/useAssetFormStore";
import { useGeotaggingStore } from "@/stores/useGeotaggingStore";
import { useUserStore } from "@/stores/useUserStore";

import {
    Building,
    XCircle,
    CheckCircle,
    Sliders,
    Trash2,
    AlertTriangle
} from "lucide-react";

interface OPDFormProps {
    districts: any[];
    categories: any[];
    selectedDistrictId: number | null;
    handleDistrictChange: (districtId: number) => void;
    handleCategoryChange: (categoryId: number) => void;
    handleSubmitAsset: (e: React.FormEvent) => void;
    isSubmitting: boolean;
    formError: string | null;
    formSuccess: string | null;
}

export default function OPDForm({
    districts,
    categories,
    selectedDistrictId,
    handleDistrictChange,
    handleCategoryChange,
    handleSubmitAsset,
    isSubmitting,
    formError,
    formSuccess
}: OPDFormProps) {
    // Hanya memanggil store untuk kebutuhan data persisten form dan identitas instance
    const currentUser = useUserStore((state) => state.currentUser);
    const form = useAssetFormStore();
    const { drawnGeometry, isWithinBoundary } = useGeotaggingStore();

    return (
        <div className="flex flex-col gap-5 text-[#0f172a] font-sans select-none">
            {/* Header Form */}
            <div className="border-b border-[#e2e8f0] pb-3">
                <div className="flex items-center gap-2 mb-1 text-[#1e293b]">
                    <Building size={16} strokeWidth={2.5} />
                    <h2 className="text-xs font-black uppercase tracking-wider">Registrasi Geospasial</h2>
                </div>
                <p className="text-[11px] text-[#64748b] font-medium leading-relaxed">
                    Entri aset milik <strong className="text-[#0f172a]">{currentUser.opd_name}</strong>.
                </p>
            </div>

            <form onSubmit={handleSubmitAsset} className="flex flex-col gap-4">
                {/* Umpan Balik Notifikasi */}
                {formError && (
                    <div className="bg-[#fee2e2] border-l-2 border-[#ef4444] text-[#ef4444] text-[11px] px-3 py-2.5 flex items-start gap-2 shadow-flat">
                        <XCircle size={14} className="shrink-0 mt-0.5" />
                        <span className="font-semibold leading-normal">{formError}</span>
                    </div>
                )}

                {formSuccess && (
                    <div className="bg-[#ccfbf1] border-l-2 border-[#0d9488] text-[#0d9488] text-[11px] px-3 py-2.5 flex items-start gap-2 shadow-flat">
                        <CheckCircle size={14} className="shrink-0 mt-0.5" />
                        <span className="font-semibold leading-normal">{formSuccess}</span>
                    </div>
                )}

                {/* Atribut Dasar */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-bold text-[#64748b] uppercase tracking-widest">
                        Nama Aset Fisik <span className="text-[#ef4444]">*</span>
                    </label>
                    <input
                        type="text"
                        required
                        disabled={isSubmitting}
                        placeholder="Ketik nama aset..."
                        value={form.name}
                        onChange={(e) => form.setName(e.target.value)}
                        className="input-field"
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-bold text-[#64748b] uppercase tracking-widest">
                        Keterangan / Deskripsi
                    </label>
                    <textarea
                        disabled={isSubmitting}
                        placeholder="Ketik deskripsi singkat..."
                        value={form.description}
                        onChange={(e) => form.setDescription(e.target.value)}
                        className="input-field h-16 resize-none"
                    />
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-bold text-[#64748b] uppercase tracking-widest">
                            Nilai (Rp)
                        </label>
                        <input
                            type="number"
                            disabled={isSubmitting}
                            placeholder="0"
                            value={form.estimatedValue}
                            onChange={(e) => form.setEstimatedValue(e.target.value === "" ? "" : Number(e.target.value))}
                            className="input-field font-mono"
                        />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-bold text-[#64748b] uppercase tracking-widest">
                            Status Operasional
                        </label>
                        <select
                            value={form.status}
                            onChange={(e) => form.setStatus(e.target.value)}
                            disabled={isSubmitting}
                            className="input-field font-semibold"
                        >
                            <option value="Aktif">Aktif</option>
                            <option value="Disewakan">Disewakan</option>
                            <option value="Non-aktif">Non-aktif</option>
                        </select>
                    </div>
                </div>

                {/* Referensi Kewilayahan */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-bold text-[#64748b] uppercase tracking-widest">
                        Distrik Administrasi <span className="text-[#ef4444]">*</span>
                    </label>
                    <select
                        required
                        value={selectedDistrictId || ""}
                        onChange={(e) => handleDistrictChange(Number(e.target.value))}
                        disabled={isSubmitting}
                        className="input-field font-bold text-[#0071bc]"
                    >
                        <option value="" disabled>-- Pilih Distrik --</option>
                        {districts.map((d) => (
                            <option key={d.id} value={d.id}>{d.name}</option>
                        ))}
                    </select>
                </div>

                {/* Polimorfisme Kategori & Dynamic Metadata */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-bold text-[#64748b] uppercase tracking-widest">
                        Kategori Aset <span className="text-[#ef4444]">*</span>
                    </label>
                    <select
                        required
                        value={form.categoryId || ""}
                        onChange={(e) => handleCategoryChange(Number(e.target.value))}
                        disabled={isSubmitting}
                        className="input-field font-bold"
                    >
                        <option value="" disabled>-- Pilih Kategori --</option>
                        {categories.map((c) => (
                            <option key={c.id} value={c.id}>
                                {c.name} ({c.geometry_type})
                            </option>
                        ))}
                    </select>
                </div>

                {/* Render Atribut Dinamis (EAV Pattern) */}
                {form.categoryId && (
                    <div className="bg-[#f1f5f9] border border-[#e2e8f0] p-3 space-y-3">
                        <span className="text-[9px] font-bold uppercase tracking-widest text-[#0071bc] flex items-center gap-1 border-b border-[#e2e8f0] pb-1.5">
                            <Sliders size={12} /> Atribut Spesifikasi Kategori
                        </span>
                        {(() => {
                            const cat = categories.find((c) => c.id === form.categoryId);
                            if (!cat || !cat.metadata_schema) return null;

                            const props = cat.metadata_schema.properties;
                            const req = cat.metadata_schema.required || [];

                            return Object.keys(props).map((key) => {
                                const field = props[key];
                                const isReq = req.includes(key);

                                return (
                                    <div key={key} className="flex flex-col gap-1">
                                        <label className="text-[9px] font-bold text-[#334155] uppercase tracking-widest">
                                            {field.title || key} {isReq ? <span className="text-[#ef4444]">*</span> : ""}
                                        </label>
                                        <input
                                            type={field.type === "number" ? "number" : "text"}
                                            required={isReq}
                                            disabled={isSubmitting}
                                            value={form.metadata[key] || ""}
                                            onChange={(e) => form.setMetadataField(key, field.type === "number" ? Number(e.target.value) : e.target.value)}
                                            placeholder={`Input ${key}...`}
                                            className="input-field bg-white"
                                        />
                                    </div>
                                );
                            });
                        })()}
                    </div>
                )}

                {/* Dokumentasi */}
                <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-bold text-[#64748b] uppercase tracking-widest">
                        Foto / Dokumen (URL)
                    </label>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            disabled={isSubmitting}
                            placeholder="https://..."
                            value={form.photoUrlInput}
                            onChange={(e) => form.setPhotoUrlInput(e.target.value)}
                            className="input-field flex-1"
                        />
                        <button
                            type="button"
                            disabled={isSubmitting}
                            onClick={form.addPhotoUrl}
                            className="btn-secondary px-4 py-2 text-xs font-bold shrink-0"
                        >
                            +
                        </button>
                    </div>

                    {form.photoUrls.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-1">
                            {form.photoUrls.map((url, i) => (
                                <div key={i} className="bg-[#f1f5f9] border border-[#e2e8f0] px-2 py-1 flex items-center gap-2 text-xs font-medium">
                                    <span className="truncate max-w-[120px] text-[#334155] font-mono">{url}</span>
                                    <Trash2
                                        size={12}
                                        className="text-[#ef4444] cursor-pointer"
                                        onClick={() => form.removePhotoUrl(i)}
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Strict Geofencing Indicator */}
                {selectedDistrictId && (
                    <div className={`p-3 border border-dashed transition-colors ${drawnGeometry
                        ? (isWithinBoundary
                            ? "bg-[#ccfbf1] border-[#99f6e4] text-[#0d9488]"
                            : "bg-[#fee2e2] border-[#fecaca] text-[#ef4444]")
                        : "bg-[#f1f5f9] border-[#cbd5e1] text-[#64748b]"
                        }`}>
                        <div className="flex justify-between items-center text-[10px] font-bold">
                            <span className="uppercase tracking-wider">Validasi Geofence:</span>
                            {!drawnGeometry ? (
                                <span className="italic">Menunggu digitasi peta...</span>
                            ) : isWithinBoundary ? (
                                <span className="uppercase tracking-wider flex items-center gap-1">
                                    <CheckCircle size={12} /> Terverifikasi
                                </span>
                            ) : (
                                <span className="uppercase tracking-wider flex items-center gap-1">
                                    <AlertTriangle size={12} /> Di Luar Batas Wilayah
                                </span>
                            )}
                        </div>
                    </div>
                )}

                <button
                    type="submit"
                    disabled={isSubmitting || (selectedDistrictId !== null && !isWithinBoundary)}
                    className="btn-primary w-full py-3.5 uppercase tracking-widest text-xs mt-2"
                >
                    {isSubmitting ? "Memproses Data..." : "Simpan Aset"}
                </button>
            </form>
        </div>
    );
}