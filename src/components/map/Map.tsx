"use client";

import React, { useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polygon, GeoJSON, FeatureGroup, useMap } from 'react-leaflet';
import { EditControl } from 'react-leaflet-draw';
import L from 'leaflet';

// Import CSS Wajib Leaflet & Leaflet Draw
import 'leaflet/dist/leaflet.css';
import 'leaflet-draw/dist/leaflet.draw.css';

// Import Stores
import { useMapModeStore } from '@/stores/useMapModeStore';
import { useGeotaggingStore } from '@/stores/useGeotaggingStore';

// Perbaikan Default Icon Leaflet di Lingkungan Bundler Next.js
const markerIcon = L.icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

// Pusat Peta Awal: Jakarta (Menyesuaikan dataset koordinat simulasi)
const DEFAULT_CENTER: L.LatLngExpression = [-6.2088, 106.8456];

interface MapProps {
    districts: any[];
    assets: any[];
}

// ============================================================================
// KOMPONEN MANAJER INSTANCE: REGISTRASI PETA KE STORE ZUSTAND
// ============================================================================
function MapInstanceManager() {
    const map = useMap();
    const setMapInstance = useMapModeStore(state => state.setMapInstance);

    useEffect(() => {
        setMapInstance(map);
        return () => setMapInstance(null);
    }, [map, setMapInstance]);

    return null;
}

// ============================================================================
// KOMPONEN UTAMA MAP CORE (Polymorphic Spatial Canvas)
// ============================================================================
export function Map({ districts, assets }: MapProps) {
    const { mode, selectedDistrictId } = useMapModeStore();
    const { setDrawnGeometry, clear: clearGeotagging } = useGeotaggingStore();

    // 1. Dapatkan poligon batas distrik terpilih saat mode geotagging diaktifkan
    const activeDistrictBoundary = useMemo(() => {
        if (mode !== 'geotagging' || !selectedDistrictId) return null;
        const target = districts.find(d => d.id === selectedDistrictId);
        return target ? target.boundary : null;
    }, [mode, selectedDistrictId, districts]);

    // 2. Parser Geometri: GeoJSON [Lng, Lat] ke Leaflet [Lat, Lng]
    const parseGeometry = (geom: any) => {
        if (!geom) return null;
        try {
            if (geom.type === "Point") {
                return [geom.coordinates[1], geom.coordinates[0]] as L.LatLngExpression;
            } else if (geom.type === "Polygon") {
                return geom.coordinates[0].map((coord: number[]) => [coord[1], coord[0]]) as L.LatLngExpression[];
            }
        } catch (err) {
            console.error("Gagal melakukan parsing data spasial:", err);
        }
        return null;
    };

    // 3. Callback Saat Pengguna Selesai Menggambar (Digitizing)
    const handleDrawCreated = (e: any) => {
        const layer = e.layer;
        const geojson = layer.toGeoJSON();

        // Kirim koordinat ke useGeotaggingStore untuk divalidasi dengan algoritma Ray-Casting
        setDrawnGeometry(geojson.geometry, activeDistrictBoundary);
    };

    // 4. Callback Saat Gambar Dihapus Oleh Pengguna
    const handleDrawDeleted = () => {
        clearGeotagging();
    };

    return (
        <MapContainer
            center={DEFAULT_CENTER}
            zoom={12}
            className="w-full h-full outline-none z-0 relative"
            zoomControl={true}
        >
            {/* Menggunakan Basemap Google Street / Carto Voyager Bertema Terang */}
            <TileLayer
                url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                attribution='&copy; <a href="https://carto.com/">Carto</a>'
            />

            <MapInstanceManager />

            {/* =====================================================================
          MODE A: EXPLORER (Render Semua Titik & Poligon Aset Lintas OPD)
          ====================================================================== */}
            {mode === 'explorer' && assets.map((asset) => {
                const parsedGeom = parseGeometry(asset.geom);
                if (!parsedGeom) return null;

                const isPoint = asset.geom.type === "Point";

                return isPoint ? (
                    <Marker key={asset.id} position={parsedGeom as L.LatLngExpression} icon={markerIcon}>
                        <Popup>
                            <div className="p-1 font-sans text-slate-800">
                                <span className="badge badge-info mb-1 inline-block">
                                    {asset.category_name}
                                </span>
                                <h4 className="text-xs font-bold leading-tight mb-0.5">{asset.name}</h4>
                                <p className="text-[10px] text-slate-500 font-medium">Pengelola: {asset.opd_name}</p>
                            </div>
                        </Popup>
                    </Marker>
                ) : (
                    <Polygon
                        key={asset.id}
                        positions={parsedGeom as L.LatLngExpression[]}
                        pathOptions={{
                            color: '#0071bc',
                            fillColor: '#0071bc',
                            fillOpacity: 0.15,
                            weight: 1.5
                        }}
                    >
                        <Popup>
                            <div className="p-1 font-sans text-slate-800">
                                <span className="badge badge-info mb-1 inline-block">
                                    {asset.category_name}
                                </span>
                                <h4 className="text-xs font-bold leading-tight mb-0.5">{asset.name}</h4>
                                <p className="text-[10px] text-slate-500 font-medium">Pengelola: {asset.opd_name}</p>
                            </div>
                        </Popup>
                    </Polygon>
                );
            })}

            {/* =====================================================================
          MODE B: GEOTAGGING (Render Geofence District & Aktifkan Drawing Tools)
          ====================================================================== */}
            {mode === 'geotagging' && (
                <>
                    {/* Render Batas Wilayah Distrik yang Sedang Di-tagging */}
                    {activeDistrictBoundary && (
                        <GeoJSON
                            key={selectedDistrictId}
                            data={activeDistrictBoundary}
                            style={{
                                color: '#ef4444',
                                weight: 2,
                                dashArray: '4',
                                fillColor: '#ef4444',
                                fillOpacity: 0.05
                            }}
                        />
                    )}

                    {/* Layer Gambar Aktif */}
                    <FeatureGroup>
                        <EditControl
                            position="topleft"
                            onCreated={handleDrawCreated}
                            onDeleted={handleDrawDeleted}
                            draw={{
                                rectangle: false,
                                circle: false,
                                circlemarker: false,
                                polyline: false,
                                // Mengunci gambar hanya pada Point atau Polygon sesuai spesifikasi
                                marker: { icon: markerIcon },
                                polygon: {
                                    allowIntersection: false,
                                    drawError: { color: '#ef4444', message: 'Simpul tidak boleh saling tumpang tindih!' },
                                    shapeOptions: { color: '#0071bc', weight: 2 }
                                }
                            }}
                        />
                    </FeatureGroup>
                </>
            )}
        </MapContainer>
    );
}