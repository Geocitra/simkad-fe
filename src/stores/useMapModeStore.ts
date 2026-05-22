import { create } from "zustand";

export type MapMode = "explorer" | "geotagging";

interface MapModeState {
    mode: MapMode;
    selectedDistrictId: number | null;
    mapInstance: any | null;

    setMode: (mode: MapMode) => void;
    setSelectedDistrictId: (id: number | null) => void;
    setMapInstance: (map: any) => void;
    flyToDistrict: (boundaryGeoJSON: any) => void;
}

export const useMapModeStore = create<MapModeState>((set, get) => ({
    mode: "explorer",
    selectedDistrictId: null,
    mapInstance: null,

    setMode: (mode) => set({ mode }),
    setSelectedDistrictId: (id) => set({ selectedDistrictId: id }),
    setMapInstance: (map) => set({ mapInstance: map }),

    flyToDistrict: (boundaryGeoJSON) => {
        const map = get().mapInstance;

        if (map && boundaryGeoJSON && typeof window !== "undefined") {
            try {
                const L = require("leaflet");
                const layer = L.geoJSON(boundaryGeoJSON);
                const bounds = layer.getBounds();

                map.fitBounds(bounds, {
                    padding: [50, 50],
                    animate: true,
                    duration: 1.5
                });
            } catch (err) {
                console.error("Gagal melakukan transisi kamera Leaflet ke batas distrik:", err);
            }
        }
    },
}));