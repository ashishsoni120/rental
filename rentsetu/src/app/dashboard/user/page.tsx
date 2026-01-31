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
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800 p-8 pt-24">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between mb-8"
                >
                    <div>
                        <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">My Account</h1>
                        <p className="text-blue-600 dark:text-blue-400">
                            Welcome back, {user.full_name}
                        </p>
                    </div>
                    <Link href="/products" className="btn-secondary flex items-center gap-2">
                        Browse Products
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </motion.div>

                {/* Stats Grid - Blue + Green Theme */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-blue-100 dark:border-blue-900 shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
                                <ShoppingBag className="w-6 h-6" />
                            </div>
                            <h3 className="font-semibold text-gray-900 dark:text-white">Active Rentals</h3>
                        </div>
                        <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">2</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Items currently with you</p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-green-100 dark:border-green-900 shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-xl">
                                <Clock className="w-6 h-6" />
                            </div>
                            <h3 className="font-semibold text-gray-900 dark:text-white">Order History</h3>
                        </div>
                        <p className="text-3xl font-bold text-green-600 dark:text-green-400">15</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Total orders placed</p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-blue-100 dark:border-blue-900 shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-500 rounded-xl">
                                <Heart className="w-6 h-6" />
                            </div>
                            <h3 className="font-semibold text-gray-900 dark:text-white">Wishlist</h3>
                        </div>
                        <p className="text-3xl font-bold text-red-500">5</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Saved items</p>
                    </motion.div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <Link href="/orders" className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-blue-100 dark:border-blue-900 shadow-sm hover:shadow-md transition-all hover:border-blue-300 dark:hover:border-blue-700 group">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
                                    <Package className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white">View All Orders</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Track your rental history</p>
                                </div>
                            </div>
                            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                        </div>
                    </Link>

                    <Link href="/profile" className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-green-100 dark:border-green-900 shadow-sm hover:shadow-md transition-all hover:border-green-300 dark:hover:border-green-700 group">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-xl">
                                    <CreditCard className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white">Profile Settings</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Manage your account</p>
                                </div>
                            </div>
                            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" />
                        </div>
                    </Link>
                </div>

                {/* Current Orders Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-white dark:bg-gray-800 rounded-2xl border border-blue-100 dark:border-blue-900 overflow-hidden shadow-sm"
                >
                    <div className="p-6 border-b border-blue-100 dark:border-blue-900 bg-gradient-to-r from-blue-50 to-white dark:from-blue-900/20 dark:to-gray-800">
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Current Rentals</h2>
                    </div>
                    <div className="p-6">
                        <div className="flex flex-col md:flex-row gap-6 items-start border border-gray-200 dark:border-gray-700 rounded-xl p-4 mb-4 hover:border-blue-300 dark:hover:border-blue-700 transition-colors">
                            <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900/30 dark:to-blue-800/20 rounded-xl flex items-center justify-center">
                                <Package className="w-10 h-10 text-blue-400" />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-lg text-gray-900 dark:text-white">Sony A7 III Camera Kit</h4>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Order #ORD-2023-001</p>
                                <div className="flex gap-4 mt-2 text-sm">
                                    <span className="flex items-center gap-1 text-blue-600 dark:text-blue-400">
                                        <Clock className="w-4 h-4" /> Due: Tomorrow, 10 AM
                                    </span>
                                    <span className="flex items-center gap-1 text-green-600 dark:text-green-400">
                                        <MapPin className="w-4 h-4" /> Delivered
                                    </span>
                                </div>
                            </div>
                            <button className="px-4 py-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl text-sm hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors">
                                Return Item
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
