"use client";

import React, { useEffect, useState } from "react";
import { useUserStore } from "@/stores/useUserStore";
import { useMapModeStore } from "@/stores/useMapModeStore";
import { useGeotaggingStore } from "@/stores/useGeotaggingStore";
import { useAssetFormStore } from "@/stores/useAssetFormStore";

import MapWrapper from "@/components/map/MapWrapper";
import MapHUD from "@/components/map/MapHUD";
import OPDForm from "@/components/opd/OPDForm";

import {
    MOCK_DISTRICTS,
    MOCK_CATEGORIES,
    MOCK_FALLBACK_ASSETS,
} from "@/app/lib/mocks/simkadMocks";

export default function OPDWorkspacePage() {
    const { currentUser } = useUserStore();
    const { setMode, selectedDistrictId, setSelectedDistrictId, flyToDistrict } = useMapModeStore();
    const { drawnGeometry, isWithinBoundary, clear: clearGeotagging } = useGeotaggingStore();
    const form = useAssetFormStore();

    // --- Local Database States (Simulasi Prototyping) ---
    const [districts, setDistricts] = useState<any[]>([]);
    const [categories, setCategories] = useState<any[]>([]);
    const [assets, setAssets] = useState<any[]>([]);

    // --- Form Notification ---
    const [formError, setFormError] = useState<string | null>(null);
    const [formSuccess, setFormSuccess] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

    useEffect(() => {
        // Memuat data simulasi
        setDistricts(MOCK_DISTRICTS);
        setCategories(MOCK_CATEGORIES);
        setAssets(MOCK_FALLBACK_ASSETS);
        // Setel default mode ke explorer sebelum interaksi form dimulai
        setMode("explorer");
    }, [setMode]);

    const handleDistrictChange = (districtId: number) => {
        setSelectedDistrictId(districtId);
        setMode("geotagging"); // Paksa peta masuk ke mode digitasi
        clearGeotagging();
        const d = districts.find((item) => item.id === districtId);
        if (d) {
            flyToDistrict(d.boundary);
        }
    };

    const handleCategoryChange = (categoryId: number) => {
        form.setCategoryId(categoryId);
        clearGeotagging();
    };

    const handleSubmitAsset = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormError(null);
        setFormSuccess(null);

        if (!form.name || !form.categoryId || !selectedDistrictId) {
            setFormError("Atribut wajib (Nama, Kategori, Distrik) harus diisi.");
            return;
        }
        if (!drawnGeometry) {
            setFormError("Gambar koordinat geometri aset pada peta wajib ditentukan.");
            return;
        }
        if (!isWithinBoundary) {
            setFormError("Transaksi diblokir! Gambar koordinat berada di luar batas distrik terpilih.");
            return;
        }

        // Validasi Metadata Dinamis sesuai Skema Kategori (Polymorphism)
        const categoryObj = categories.find((c) => c.id === form.categoryId);
        if (categoryObj && categoryObj.metadata_schema) {
            const required = categoryObj.metadata_schema.required || [];
            for (const field of required) {
                if (!form.metadata[field] || form.metadata[field] === "") {
                    const title = categoryObj.metadata_schema.properties[field]?.title || field;
                    setFormError(`Atribut dinamis '${title}' wajib diisi.`);
                    return;
                }
            }
        }

        setIsSubmitting(true);

        const newAsset = {
            id: assets.length + 1,
            opd_id: currentUser.opd_id || 1,
            opd_name: currentUser.opd_name,
            category_id: form.categoryId,
            category_name: categoryObj?.name,
            district_id: selectedDistrictId,
            district_name: districts.find((d) => d.id === selectedDistrictId)?.name,
            name: form.name,
            description: form.description,
            estimated_value: form.estimatedValue ? Number(form.estimatedValue) : null,
            status: form.status,
            metadata_json: form.metadata,
            geom: drawnGeometry,
            photos: form.photoUrls.map((url, i) => ({ id: i, url, description: "Foto aset" })),
        };

        // Update state simulasi DB
        setAssets([newAsset, ...assets]);
        setFormSuccess("Aset berhasil disimpan dan tervalidasi secara spasial!");

        // Reset Form & Kembalikan konteks peta ke mode eksplorasi
        form.resetForm();
        setSelectedDistrictId(null);
        setMode("explorer");
        clearGeotagging();
        setIsSubmitting(false);
    };

    return (
        <>
            {/* LAPISAN PETA SPASIAL (Background) */}
            <div className="absolute inset-0 z-0">
                <MapWrapper districts={districts} assets={assets} />
            </div>

            <MapHUD />

            {/* PANEL KONTROL KIRI (Drawer / Split View UI) */}
            <section className="absolute top-0 bottom-0 left-0 w-80 bg-white border-r border-[#e2e8f0] z-10 flex flex-col overflow-y-auto custom-scrollbar shadow-flat">
                <div className="px-5 py-4 border-b border-[#e2e8f0] bg-[#f8fafc] flex justify-between items-center shrink-0">
                    <span className="text-[10px] font-bold text-[#64748b] uppercase tracking-wider">
                        Workspace OPD
                    </span>
                    <span className="text-[9px] bg-[#e2e8f0] text-[#334155] px-2 py-0.5 font-bold uppercase">
                        Input Mode
                    </span>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                    <OPDForm
                        districts={districts}
                        categories={categories}
                        selectedDistrictId={selectedDistrictId}
                        handleDistrictChange={handleDistrictChange}
                        handleCategoryChange={handleCategoryChange}
                        handleSubmitAsset={handleSubmitAsset}
                        isSubmitting={isSubmitting}
                        formError={formError}
                        formSuccess={formSuccess}
                    />
                </div>
            </section>
        </>
    );
}