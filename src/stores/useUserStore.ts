import { create } from "zustand";

export interface SimulatedUser {
    id: number;
    username: string;
    email: string;
    role: "OPD" | "BPKAD";
    opd_id: number | null;
    opd_name: string;
}

interface UserStore {
    currentUser: SimulatedUser;
    simulatedUsers: SimulatedUser[];
    isAuthenticated: boolean;

    // Mutator Actions
    setCurrentUser: (userId: number) => void;
    login: (userId: number) => void;
    logout: () => void;
}

const mockUsers: SimulatedUser[] = [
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

export const useUserStore = create<UserStore>((set) => ({
    currentUser: mockUsers[0],
    simulatedUsers: mockUsers,

    // Status awal di-set false untuk memaksa autentikasi di halaman /login
    isAuthenticated: false,

    setCurrentUser: (userId) => {
        // Digunakan untuk pergantian konteks (context switching) antar pengguna
        // secara cepat melalui Topbar saat sesi sudah aktif (Prototyping Mode).
        const user = mockUsers.find((u) => u.id === userId);
        if (user) {
            set({ currentUser: user });
        }
    },

    login: (userId) => {
        // Aksi spesifik saat pengguna melakukan otentikasi awal di halaman login
        const user = mockUsers.find((u) => u.id === userId);
        if (user) {
            set({
                currentUser: user,
                isAuthenticated: true
            });
        }
    },

    logout: () => {
        // Menghapus status validitas sesi. Pengguna dapat dikembalikan 
        // ke state default, namun yang paling krusial adalah mencabut hak akses.
        set({
            isAuthenticated: false
        });
    },
}));