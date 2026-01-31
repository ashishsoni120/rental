import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem, Product } from "@/types";
import { differenceInDays, differenceInHours } from "date-fns";

interface CartStore {
    items: CartItem[];
    addItem: (
        product: Product,
        rental_start: Date,
        rental_end: Date,
        rate_type: "hourly" | "daily" | "weekly" | "monthly",
        quantity?: number
    ) => void;
    removeItem: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    getSubtotal: () => number;
    getItemCount: () => number;
}

function calculateDuration(
    start: Date,
    end: Date,
    rate_type: "hourly" | "daily" | "weekly" | "monthly"
): number {
    switch (rate_type) {
        case "hourly":
            return Math.max(1, differenceInHours(end, start));
        case "daily":
            return Math.max(1, differenceInDays(end, start));
        case "weekly":
            return Math.max(1, Math.ceil(differenceInDays(end, start) / 7));
        case "monthly":
            return Math.max(1, Math.ceil(differenceInDays(end, start) / 30));
        default:
            return 1;
    }
}

function getRate(
    product: Product,
    rate_type: "hourly" | "daily" | "weekly" | "monthly"
): number {
    switch (rate_type) {
        case "hourly":
            return product.hourly_rate || product.daily_rate / 8;
        case "daily":
            return product.daily_rate;
        case "weekly":
            return product.weekly_rate || product.daily_rate * 6;
        case "monthly":
            return product.monthly_rate || product.daily_rate * 25;
        default:
            return product.daily_rate;
    }
}

export const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],

            addItem: (product, rental_start, rental_end, rate_type, quantity = 1) => {
                const duration = calculateDuration(rental_start, rental_end, rate_type);
                const unitPrice = getRate(product, rate_type);
                const line_total = unitPrice * duration * quantity;

                set((state) => {
                    const existingIndex = state.items.findIndex(
                        (item) => item.product.id === product.id
                    );

                    if (existingIndex >= 0) {
                        const updatedItems = [...state.items];
                        updatedItems[existingIndex] = {
                            ...updatedItems[existingIndex],
                            quantity,
                            rental_start,
                            rental_end,
                            rate_type,
                            duration,
                            line_total,
                        };
                        return { items: updatedItems };
                    }

                    return {
                        items: [
                            ...state.items,
                            {
                                product,
                                quantity,
                                rental_start,
                                rental_end,
                                rate_type,
                                duration,
                                line_total,
                            },
                        ],
                    };
                });
            },

            removeItem: (productId) => {
                set((state) => ({
                    items: state.items.filter((item) => item.product.id !== productId),
                }));
            },

            updateQuantity: (productId, quantity) => {
                set((state) => ({
                    items: state.items.map((item) => {
                        if (item.product.id === productId) {
                            const unitPrice = getRate(item.product, item.rate_type);
                            return {
                                ...item,
                                quantity,
                                line_total: unitPrice * item.duration * quantity,
                            };
                        }
                        return item;
                    }),
                }));
            },

            clearCart: () => set({ items: [] }),

            getSubtotal: () => {
                return get().items.reduce((total, item) => total + item.line_total, 0);
            },

            getItemCount: () => {
                return get().items.reduce((count, item) => count + item.quantity, 0);
            },
        }),
        {
            name: "rentsetu-cart",
        }
    )
);
