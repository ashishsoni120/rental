"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User, Vendor } from "@/types";

interface UserState {
    user: User | null;
    vendor: Vendor | null;
    isAdmin: boolean;
    isAuthenticated: boolean;
    login: (user: User, vendor?: Vendor | null, isAdmin?: boolean) => void;
    logout: () => void;
    updateUser: (updates: Partial<User>) => void;
}

export const useUserStore = create<UserState>()(
    persist(
        (set) => ({
            user: null,
            vendor: null,
            isAdmin: false,
            isAuthenticated: false,
            login: (user, vendor = null, isAdmin = false) =>
                set({ user, vendor, isAdmin, isAuthenticated: true }),
            logout: () =>
                set({ user: null, vendor: null, isAdmin: false, isAuthenticated: false }),
            updateUser: (updates) =>
                set((state) => ({
                    user: state.user ? { ...state.user, ...updates } : null,
                })),
        }),
        {
            name: "rentsetu-user-storage",
        }
    )
);
