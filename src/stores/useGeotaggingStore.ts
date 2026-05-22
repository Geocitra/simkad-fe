import { create } from "zustand";

// ============================================================================
// ALGORITMA RAY-CASTING UNTUK VALIDASI GEOFENCING SPASIAL
// ============================================================================

function isPointInRing(lng: number, lat: number, ring: number[][]): boolean {
    let inside = false;
    const n = ring.length;
    if (n < 3) return false;

    let j = n - 1;
    for (let i = 0; i < n; i++) {
        const xi = ring[i][0];
        const yi = ring[i][1];
        const xj = ring[j][0];
        const yj = ring[j][1];

        if ((yi > lat) !== (yj > lat)) {
            const intersect = ((xj - xi) * (lat - yi)) / (yj - yi + 1e-12) + xi;
            if (lng < intersect) {
                inside = !inside;
            }
        }
        j = i;
    }
    return inside;
}

function isPointInPolygon(lng: number, lat: number, polygon: any): boolean {
    const rings = polygon.coordinates;
    if (!rings || rings.length === 0) return false;

    if (!isPointInRing(lng, lat, rings[0])) return false;

    for (let i = 1; i < rings.length; i++) {
        if (isPointInRing(lng, lat, rings[i])) return false;
    }
    return true;
}

function isPointInMultiPolygon(lng: number, lat: number, multipolygon: any): boolean {
    const polygons = multipolygon.coordinates;
    for (const polyCoords of polygons) {
        if (isPointInPolygon(lng, lat, { coordinates: polyCoords })) {
            return true;
        }
    }
    return false;
}

function isPointInside(lng: number, lat: number, boundary: any): boolean {
    if (!boundary) return false;
    if (boundary.type === "Polygon") {
        return isPointInPolygon(lng, lat, boundary);
    } else if (boundary.type === "MultiPolygon") {
        return isPointInMultiPolygon(lng, lat, boundary);
    }
    return false;
}

export function validateGeofenceLocal(geom: any, boundary: any): boolean {
    if (!geom || !boundary) return false;

    if (geom.type === "Point") {
        const coords = geom.coordinates;
        if (!coords || coords.length < 2) return false;
        return isPointInside(coords[0], coords[1], boundary);
    }

    else if (geom.type === "Polygon") {
        const rings = geom.coordinates;
        if (!rings || !rings[0] || rings[0].length === 0) return false;

        // Seluruh simpul/vertex poligon wajib berada di dalam batas distrik
        for (const coord of rings[0]) {
            if (!isPointInside(coord[0], coord[1], boundary)) {
                return false;
            }
        }
        return true;
    }
    return false;
}

interface GeotaggingStore {
    drawnGeometry: any | null;
    isWithinBoundary: boolean | null;

    setDrawnGeometry: (geom: any, districtBoundary: any) => void;
    clear: () => void;
}

export const useGeotaggingStore = create<GeotaggingStore>((set) => ({
    drawnGeometry: null,
    isWithinBoundary: null,

    setDrawnGeometry: (geom, districtBoundary) => {
        if (!geom) {
            set({ drawnGeometry: null, isWithinBoundary: null });
            return;
        }

        const isWithin = validateGeofenceLocal(geom, districtBoundary);

        set({
            drawnGeometry: geom,
            isWithinBoundary: isWithin
        });
    },

    clear: () => set({ drawnGeometry: null, isWithinBoundary: null }),
}));