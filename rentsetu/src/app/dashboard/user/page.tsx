"use client";

import { useUserStore } from "@/store/user-store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ShoppingBag, Clock, Heart, MapPin, ArrowRight, Package, CreditCard } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function UserDashboard() {
    const { user, isAuthenticated } = useUserStore();
    const router = useRouter();

    useEffect(() => {
        if (!isAuthenticated) {
            router.push("/login");
        }
    }, [isAuthenticated, router]);

    if (!isAuthenticated || !user) return null;

    return (
        <div className="min-h-screen bg-[hsl(var(--background))] p-8 pt-24">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between mb-8"
                >
                    <div>
                        <h1 className="text-3xl font-bold mb-2 text-[hsl(var(--foreground))]">My Account</h1>
                        <p className="text-[hsl(var(--muted-foreground))]">
                            Welcome back, {user.full_name}
                        </p>
                    </div>
                    <Link href="/products" className="btn-primary flex items-center gap-2">
                        Browse Products
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-[hsl(var(--card))] p-6 rounded-2xl border border-[hsl(var(--border))] shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 bg-[hsl(var(--primary))/0.1] text-[hsl(var(--primary))] rounded-xl">
                                <ShoppingBag className="w-6 h-6" />
                            </div>
                            <h3 className="font-semibold text-[hsl(var(--foreground))]">Active Rentals</h3>
                        </div>
                        <p className="text-3xl font-bold text-[hsl(var(--primary))]">2</p>
                        <p className="text-sm text-[hsl(var(--muted-foreground))] mt-2">Items currently with you</p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-[hsl(var(--card))] p-6 rounded-2xl border border-[hsl(var(--border))] shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 bg-[hsl(var(--secondary))/0.1] text-[hsl(var(--secondary))] rounded-xl">
                                <Clock className="w-6 h-6" />
                            </div>
                            <h3 className="font-semibold text-[hsl(var(--foreground))]">Order History</h3>
                        </div>
                        <p className="text-3xl font-bold text-[hsl(var(--secondary))]">15</p>
                        <p className="text-sm text-[hsl(var(--muted-foreground))] mt-2">Total orders placed</p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-[hsl(var(--card))] p-6 rounded-2xl border border-[hsl(var(--border))] shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 bg-red-100 text-red-500 rounded-xl">
                                <Heart className="w-6 h-6" />
                            </div>
                            <h3 className="font-semibold text-[hsl(var(--foreground))]">Wishlist</h3>
                        </div>
                        <p className="text-3xl font-bold text-red-500">5</p>
                        <p className="text-sm text-[hsl(var(--muted-foreground))] mt-2">Saved items</p>
                    </motion.div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <Link href="/orders" className="bg-[hsl(var(--card))] p-6 rounded-2xl border border-[hsl(var(--border))] shadow-sm hover:shadow-md transition-all hover:border-[hsl(var(--primary))] group">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-[hsl(var(--primary))/0.1] text-[hsl(var(--primary))] rounded-xl">
                                    <Package className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-[hsl(var(--foreground))]">View All Orders</h3>
                                    <p className="text-sm text-[hsl(var(--muted-foreground))]">Track your rental history</p>
                                </div>
                            </div>
                            <ArrowRight className="w-5 h-5 text-[hsl(var(--muted-foreground))] group-hover:text-[hsl(var(--primary))] group-hover:translate-x-1 transition-all" />
                        </div>
                    </Link>

                    <Link href="/profile" className="bg-[hsl(var(--card))] p-6 rounded-2xl border border-[hsl(var(--border))] shadow-sm hover:shadow-md transition-all hover:border-[hsl(var(--primary))] group">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-[hsl(var(--muted))] text-[hsl(var(--foreground))] rounded-xl">
                                    <CreditCard className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-[hsl(var(--foreground))]">Profile Settings</h3>
                                    <p className="text-sm text-[hsl(var(--muted-foreground))]">Manage your account</p>
                                </div>
                            </div>
                            <ArrowRight className="w-5 h-5 text-[hsl(var(--muted-foreground))] group-hover:text-[hsl(var(--primary))] group-hover:translate-x-1 transition-all" />
                        </div>
                    </Link>
                </div>

                {/* Current Orders Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-[hsl(var(--card))] rounded-2xl border border-[hsl(var(--border))] overflow-hidden shadow-sm"
                >
                    <div className="p-6 border-b border-[hsl(var(--border))] bg-[hsl(var(--muted))/0.5]">
                        <h2 className="text-xl font-bold text-[hsl(var(--foreground))]">Current Rentals</h2>
                    </div>
                    <div className="p-6">
                        <div className="flex flex-col md:flex-row gap-6 items-start border border-[hsl(var(--border))] rounded-xl p-4 mb-4 hover:border-[hsl(var(--primary))] transition-colors">
                            <div className="w-24 h-24 bg-[hsl(var(--muted))] rounded-xl flex items-center justify-center">
                                <Package className="w-10 h-10 text-[hsl(var(--primary))]" />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-lg text-[hsl(var(--foreground))]">Sony A7 III Camera Kit</h4>
                                <p className="text-sm text-[hsl(var(--muted-foreground))]">Order #ORD-2023-001</p>
                                <div className="flex gap-4 mt-2 text-sm">
                                    <span className="flex items-center gap-1 text-[hsl(var(--primary))]">
                                        <Clock className="w-4 h-4" /> Due: Tomorrow, 10 AM
                                    </span>
                                    <span className="flex items-center gap-1 text-green-600">
                                        <MapPin className="w-4 h-4" /> Delivered
                                    </span>
                                </div>
                            </div>
                            <button className="px-4 py-2 bg-[hsl(var(--primary))/0.1] text-[hsl(var(--primary))] rounded-xl text-sm hover:bg-[hsl(var(--primary))/0.2] transition-colors">
                                Return Item
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
