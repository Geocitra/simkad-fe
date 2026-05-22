// src/app/lib/mocks/simkadMocks.ts

export interface SimulatedUser {
    id: number;
    username: string;
    email: string;
    role: "OPD" | "BPKAD";
    opd_id: number | null;
    opd_name: string;
}

export interface MockDistrict {
    id: number;
    name: string;
    boundary: {
        type: "Polygon";
        coordinates: number[][][];
    };
}

export interface MockCategory {
    id: number;
    name: string;
    geometry_type: "Point" | "Polygon" | "Geometry";
    metadata_schema: {
        properties: Record<string, { type: string; title: string }>;
        required: string[];
    };
}

// ==========================================
// 1. DATA PENGGUNA SIMULASI
// ==========================================
export const SIMULATED_USERS: SimulatedUser[] = [
    {
        id: 1,
        username: "user_disdik",
        email: "disdik@mimika.go.id",
        role: "OPD",
        opd_id: 1,
        opd_name: "Dinas Pendidikan",
    },
    {
        id: 2,
        username: "user_dinkes",
        email: "dinkes@mimika.go.id",
        role: "OPD",
        opd_id: 2,
        opd_name: "Dinas Kesehatan",
    },
    {
        id: 3,
        username: "user_dishub",
        email: "dishub@mimika.go.id",
        role: "OPD",
        opd_id: 3,
        opd_name: "Dinas Perhubungan",
    },
    {
        id: 4,
        username: "admin_bpkad",
        email: "bpkad@mimika.go.id",
        role: "BPKAD",
        opd_id: null,
        opd_name: "BPKAD Admin",
    },
];

// ==========================================
// 2. DATA MASTER DISTRIK (GEOFENCE REFERENCE)
// ==========================================
export const MOCK_DISTRICTS: MockDistrict[] = [
    {
        id: 1,
        name: "Kecamatan Menteng",
        boundary: {
            type: "Polygon",
            coordinates: [[
                [106.820, -6.180],
                [106.850, -6.180],
                [106.850, -6.210],
                [106.820, -6.210],
                [106.820, -6.180]
            ]]
        }
    },
    {
        id: 2,
        name: "Kecamatan Tanah Abang",
        boundary: {
            type: "Polygon",
            coordinates: [[
                [106.785, -6.175],
                [106.820, -6.175],
                [106.820, -6.220],
                [106.785, -6.220],
                [106.785, -6.175]
            ]]
        }
    },
    {
        id: 3,
        name: "Kecamatan Gambir",
        boundary: {
            type: "Polygon",
            coordinates: [[
                [106.790, -6.150],
                [106.835, -6.150],
                [106.835, -6.175],
                [106.790, -6.175],
                [106.790, -6.150]
            ]]
        }
    }
];

// ==========================================
// 3. DATA MASTER KATEGORI (GEOMETRIC RULES)
// ==========================================
export const MOCK_CATEGORIES: MockCategory[] = [
    {
        id: 1,
        name: "Tanah",
        geometry_type: "Polygon",
        metadata_schema: {
            properties: {
                luas_sertifikat_m2: { type: "number", title: "Luas Sertifikat (m²)" },
                nomor_sertifikat: { type: "string", title: "Nomor Sertifikat Hak Pakai" }
            },
            required: ["luas_sertifikat_m2", "nomor_sertifikat"]
        }
    },
    {
        id: 2,
        name: "Bangunan",
        geometry_type: "Geometry",
        metadata_schema: {
            properties: {
                luas_bangunan_m2: { type: "number", title: "Luas Bangunan (m²)" },
                jumlah_lantai: { type: "number", title: "Jumlah Lantai" },
                kondisi: { type: "string", title: "Kondisi Bangunan (Baik/Rusak)" }
            },
            required: ["luas_bangunan_m2", "kondisi"]
        }
    },
    {
        id: 3,
        name: "Kendaraan Dinas",
        geometry_type: "Point",
        metadata_schema: {
            properties: {
                merk: { type: "string", title: "Merk Kendaraan" },
                tahun_pembuatan: { type: "number", title: "Tahun Pembuatan" },
                nomor_polisi: { type: "string", title: "Nomor Polisi" }
            },
            required: ["merk", "nomor_polisi"]
        }
    }
];

// ==========================================
// 4. DATA RIWAYAT ASET DAERAH
// ==========================================
export const MOCK_FALLBACK_ASSETS: any[] = [
    {
        id: 1,
        opd_id: 1,
        opd_name: "Dinas Pendidikan",
        category_id: 1,
        category_name: "Tanah",
        district_id: 1,
        district_name: "Kecamatan Menteng",
        name: "Lahan SDN Menteng 01",
        description: "Aset tanah sekolah dasar negeri Menteng 01, terletak di pusat area perumahan.",
        estimated_value: 12500000000,
        status: "Aktif",
        metadata_json: { luas_sertifikat_m2: 1500, nomor_sertifikat: "HP.09.08.07.123" },
        geom: {
            type: "Polygon",
            coordinates: [[
                [106.825, -6.185],
                [106.835, -6.185],
                [106.835, -6.195],
                [106.825, -6.195],
                [106.825, -6.185]
            ]]
        },
        photos: [{ id: 1, url: "https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80", description: "SDN Menteng 01" }]
    },
    {
        id: 2,
        opd_id: 2,
        opd_name: "Dinas Kesehatan",
        category_id: 2,
        category_name: "Bangunan",
        district_id: 2,
        district_name: "Kecamatan Tanah Abang",
        name: "Puskesmas Kebon Kacang",
        description: "Gedung operasional Puskesmas Kelurahan Kebon Kacang.",
        estimated_value: 4500000000,
        status: "Disewakan",
        metadata_json: { luas_bangunan_m2: 450, jumlah_lantai: 2, kondisi: "Baik" },
        geom: {
            type: "Point",
            coordinates: [106.805, -6.190]
        },
        photos: [{ id: 2, url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80", description: "Puskesmas" }]
    },
    {
        id: 3,
        opd_id: 3,
        opd_name: "Dinas Perhubungan",
        category_id: 3,
        category_name: "Kendaraan Dinas",
        district_id: 3,
        district_name: "Kecamatan Gambir",
        name: "Mobil Patroli Dishub",
        description: "Kendaraan operasional patroli jalan raya dinas perhubungan.",
        estimated_value: 320000000,
        status: "Aktif",
        metadata_json: { merk: "Toyota Hilux", tahun_pembuatan: 2021, nomor_polisi: "B 1012 PQA" },
        geom: {
            type: "Point",
            coordinates: [106.812, -6.162]
        },
        photos: [{ id: 3, url: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80", description: "Patroli" }]
    }
];

// ==========================================
// 5. DATA KONTRAK SEWA KOMERSIAL
// ==========================================
export const MOCK_FALLBACK_CONTRACTS: any[] = [
    {
        id: 1,
        asset_id: 2,
        asset_name: "Puskesmas Kebon Kacang",
        opd_name: "Dinas Kesehatan",
        party_name: "PT. Apotek Medika Bersama",
        start_date: "2025-06-01",
        end_date: "2026-06-10",
        contract_value: 120000000,
        status: "Aktif",
        days_remaining: 19,
        is_expiring_soon: true
    },
    {
        id: 2,
        asset_id: 1,
        asset_name: "Lahan SDN Menteng 01",
        opd_name: "Dinas Pendidikan",
        party_name: "Koperasi Sekolah Sejahtera",
        start_date: "2025-01-01",
        end_date: "2027-12-31",
        contract_value: 25000000,
        status: "Aktif",
        days_remaining: 588,
        is_expiring_soon: false
    }
];