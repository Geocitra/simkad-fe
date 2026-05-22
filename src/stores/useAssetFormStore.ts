import { create } from "zustand";

interface AssetFormState {
    name: string;
    description: string;
    estimatedValue: number | "";
    categoryId: number | null;
    status: string;
    metadata: Record<string, any>;
    photoUrlInput: string;
    photoUrls: string[];

    setName: (name: string) => void;
    setDescription: (desc: string) => void;
    setEstimatedValue: (val: number | "") => void;
    setCategoryId: (id: number | null) => void;
    setStatus: (status: string) => void;
    setMetadataField: (key: string, value: any) => void;
    setPhotoUrlInput: (url: string) => void;
    addPhotoUrl: () => void;
    removePhotoUrl: (index: number) => void;
    resetForm: () => void;
}

export const useAssetFormStore = create<AssetFormState>((set) => ({
    name: "",
    description: "",
    estimatedValue: "",
    categoryId: null,
    status: "Aktif",
    metadata: {},
    photoUrlInput: "",
    photoUrls: [],

    setName: (name) => set({ name }),
    setDescription: (description) => set({ description }),
    setEstimatedValue: (estimatedValue) => set({ estimatedValue }),
    setCategoryId: (categoryId) => set({ categoryId, metadata: {} }),
    setStatus: (status) => set({ status }),
    setMetadataField: (key, value) =>
        set((state) => ({
            metadata: { ...state.metadata, [key]: value }
        })),
    setPhotoUrlInput: (photoUrlInput) => set({ photoUrlInput }),
    addPhotoUrl: () => set((state) => {
        if (!state.photoUrlInput.trim()) return state;
        return {
            photoUrls: [...state.photoUrls, state.photoUrlInput.trim()],
            photoUrlInput: ""
        };
    }),
    removePhotoUrl: (index) => set((state) => ({
        photoUrls: state.photoUrls.filter((_, i) => i !== index)
    })),
    resetForm: () => set({
        name: "",
        description: "",
        estimatedValue: "",
        categoryId: null,
        status: "Aktif",
        metadata: {},
        photoUrlInput: "",
        photoUrls: []
    })
}));