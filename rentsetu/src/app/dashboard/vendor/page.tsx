"use client";

import { useState } from "react";
import { useUserStore } from "@/store/user-store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
    LayoutDashboard,
    Package,
    ShoppingBag,
    Settings,
    Plus,
    TrendingUp,
    Clock,
    CheckCircle,
    XCircle,
    Eye,
    Calendar,
    IndianRupee,
    BarChart3,
    Users,
} from "lucide-react";
import { formatPrice, cn } from "@/lib/utils";

const mockOrders = [
    {
        id: "1",
        order_number: "RO-2026-101",
        customer_name: "Rahul Kumar",
        product: { name: "Canon EOS R5", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=100" },
        status: "active",
        payment_status: "paid",
        rental_start: "2026-01-29",
        rental_end: "2026-02-01",
        amount: 9000,
    },
    {
        id: "2",
        order_number: "RO-2026-102",
        customer_name: "Priya Shah",
        product: { name: "Sony A7 IV", image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=100" },
        status: "pending",
        payment_status: "verification_pending",
        rental_start: "2026-02-01",
        rental_end: "2026-02-03",
        amount: 5000,
    },
    {
        id: "3",
        order_number: "RO-2026-103",
        customer_name: "Amit Verma",
        product: { name: "DJI Mavic 3", image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=100" },
        status: "completed",
        payment_status: "paid",
        rental_start: "2026-01-25",
        rental_end: "2026-01-28",
        amount: 15000,
    },
];

const mockProducts = [
    { id: "1", name: "Canon EOS R5", daily_rate: 3000, quantity: 5, active_rentals: 2 },
    { id: "2", name: "Sony A7 IV", daily_rate: 2500, quantity: 3, active_rentals: 1 },
    { id: "3", name: "DJI Mavic 3", daily_rate: 5000, quantity: 2, active_rentals: 0 },
];

const statusConfig: Record<string, { label: string; color: string }> = {
    pending: { label: "Pending", color: "bg-yellow-100 text-yellow-700" },
    confirmed: { label: "Confirmed", color: "bg-blue-100 text-blue-700" },
    active: { label: "Active", color: "bg-green-100 text-green-700" },
    completed: { label: "Completed", color: "bg-gray-100 text-gray-700" },
    cancelled: { label: "Cancelled", color: "bg-red-100 text-red-700" },
};

export default function VendorDashboard() {
    const { user, vendor, isAuthenticated } = useUserStore();
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<"overview" | "orders" | "products">("overview");

    useEffect(() => {
        if (!isAuthenticated) {
            router.push("/login");
        }
    }, [isAuthenticated, router]);

    if (!isAuthenticated || !vendor) return null;

    return (
        <div className="min-h-screen bg-[hsl(var(--background))]">
            <div className="flex">
                {/* Sidebar - Theme Light */}
                <aside className="w-64 min-h-screen bg-[hsl(var(--card))] border-r border-[hsl(var(--border))] p-6 hidden md:block fixed z-30">
                    <div className="mb-8 pt-16">
                        <h2 className="font-bold text-lg text-[hsl(var(--foreground))]">{vendor.business_name}</h2>
                        <p className="text-sm text-[hsl(var(--muted-foreground))]">{vendor.city}</p>
                    </div>
                    <nav className="space-y-2">
                        {[
                            { id: "overview", label: "Overview", icon: LayoutDashboard },
                            { id: "orders", label: "Orders", icon: ShoppingBag },
                            { id: "products", label: "Products", icon: Package },
                        ].map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id as any)}
                                className={cn(
                                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]",
                                    activeTab === item.id
                                        ? "gradient-primary text-white shadow-lg"
                                        : "hover:bg-[hsl(var(--muted))]"
                                )}
                            >
                                <item.icon className="w-5 h-5" />
                                {item.label}
                            </button>
                        ))}
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="flex-1 md:ml-64 p-8 pt-24">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-3xl font-bold">
                                {activeTab === "overview" && "Dashboard Overview"}
                                {activeTab === "orders" && "Manage Orders"}
                                {activeTab === "products" && "My Products"}
                            </h1>
                            <p className="text-[hsl(var(--muted-foreground))] mt-1">
                                Welcome back, {vendor.business_name}
                            </p>
                        </div>
                        <Link href="/products/new" className="btn-primary flex items-center gap-2">
                            <Plus className="w-4 h-4" />
                            Add Product
                        </Link>
                    </div>

                    {/* Overview Tab */}
                    {activeTab === "overview" && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            {/* Stats Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                                <div className="bg-[hsl(var(--card))] p-6 rounded-2xl border border-[hsl(var(--border))]">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="p-3 bg-green-100/10 text-green-500 rounded-xl">
                                            <IndianRupee className="w-6 h-6" />
                                        </div>
                                        <h3 className="font-semibold text-[hsl(var(--muted-foreground))]">Revenue</h3>
                                    </div>
                                    <p className="text-3xl font-bold">{formatPrice(75200)}</p>
                                    <p className="text-sm text-green-500 mt-2 flex items-center gap-1">
                                        <TrendingUp className="w-4 h-4" />
                                        +18% this month
                                    </p>
                                </div>

                                <div className="bg-[hsl(var(--card))] p-6 rounded-2xl border border-[hsl(var(--border))]">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="p-3 bg-purple-100/10 text-purple-500 rounded-xl">
                                            <ShoppingBag className="w-6 h-6" />
                                        </div>
                                        <h3 className="font-semibold text-[hsl(var(--muted-foreground))]">Active Orders</h3>
                                    </div>
                                    <p className="text-3xl font-bold">12</p>
                                    <p className="text-sm text-[hsl(var(--muted-foreground))] mt-2">4 pending pickup</p>
                                </div>

                                <div className="bg-[hsl(var(--card))] p-6 rounded-2xl border border-[hsl(var(--border))]">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="p-3 bg-orange-100/10 text-orange-500 rounded-xl">
                                            <Package className="w-6 h-6" />
                                        </div>
                                        <h3 className="font-semibold text-[hsl(var(--muted-foreground))]">Products</h3>
                                    </div>
                                    <p className="text-3xl font-bold">24</p>
                                    <p className="text-sm text-[hsl(var(--muted-foreground))] mt-2">All active</p>
                                </div>

                                <div className="bg-[hsl(var(--card))] p-6 rounded-2xl border border-[hsl(var(--border))]">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="p-3 bg-blue-100/10 text-blue-500 rounded-xl">
                                            <Users className="w-6 h-6" />
                                        </div>
                                        <h3 className="font-semibold text-[hsl(var(--muted-foreground))]">Customers</h3>
                                    </div>
                                    <p className="text-3xl font-bold">156</p>
                                    <p className="text-sm text-[hsl(var(--muted-foreground))] mt-2">+23 this month</p>
                                </div>
                            </div>

                            {/* Recent Orders */}
                            <div className="bg-[hsl(var(--card))] rounded-2xl border border-[hsl(var(--border))] overflow-hidden">
                                <div className="p-6 border-b border-[hsl(var(--border))] flex justify-between items-center">
                                    <h2 className="text-xl font-bold">Recent Orders</h2>
                                    <button
                                        onClick={() => setActiveTab("orders")}
                                        className="text-[hsl(var(--primary))] text-sm font-medium hover:underline"
                                    >
                                        View All
                                    </button>
                                </div>
                                <div className="divide-y divide-[hsl(var(--border))]">
                                    {mockOrders.slice(0, 3).map((order) => (
                                        <div key={order.id} className="p-4 flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-lg overflow-hidden relative">
                                                <Image src={order.product.image} alt="" fill className="object-cover" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-medium">{order.order_number}</p>
                                                <p className="text-sm text-[hsl(var(--muted-foreground))]">{order.customer_name}</p>
                                            </div>
                                            <span className={cn(
                                                "px-3 py-1 rounded-full text-xs font-medium",
                                                statusConfig[order.status]?.color
                                            )}>
                                                {statusConfig[order.status]?.label}
                                            </span>
                                            <span className="font-semibold">{formatPrice(order.amount)}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* Orders Tab */}
                    {activeTab === "orders" && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className="bg-[hsl(var(--card))] rounded-2xl border border-[hsl(var(--border))] overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="bg-[hsl(var(--muted))]">
                                            <tr>
                                                <th className="px-6 py-4 text-left text-sm font-semibold">Order</th>
                                                <th className="px-6 py-4 text-left text-sm font-semibold">Customer</th>
                                                <th className="px-6 py-4 text-left text-sm font-semibold">Product</th>
                                                <th className="px-6 py-4 text-left text-sm font-semibold">Dates</th>
                                                <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                                                <th className="px-6 py-4 text-left text-sm font-semibold">Amount</th>
                                                <th className="px-6 py-4 text-left text-sm font-semibold">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-[hsl(var(--border))]">
                                            {mockOrders.map((order) => (
                                                <tr key={order.id} className="hover:bg-[hsl(var(--muted))/0.5]">
                                                    <td className="px-6 py-4">
                                                        <p className="font-medium">{order.order_number}</p>
                                                    </td>
                                                    <td className="px-6 py-4">{order.customer_name}</td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-10 h-10 rounded-lg overflow-hidden relative">
                                                                <Image src={order.product.image} alt="" fill className="object-cover" />
                                                            </div>
                                                            <span className="text-sm">{order.product.name}</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 text-sm">
                                                        <div className="flex items-center gap-1 text-[hsl(var(--muted-foreground))]">
                                                            <Calendar className="w-4 h-4" />
                                                            {order.rental_start} - {order.rental_end}
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <span className={cn(
                                                            "px-3 py-1 rounded-full text-xs font-medium",
                                                            statusConfig[order.status]?.color
                                                        )}>
                                                            {statusConfig[order.status]?.label}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 font-semibold">{formatPrice(order.amount)}</td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex gap-2">
                                                            <button className="p-2 rounded-lg hover:bg-[hsl(var(--muted))]">
                                                                <Eye className="w-4 h-4" />
                                                            </button>
                                                            {order.status === "pending" && (
                                                                <button className="p-2 rounded-lg bg-green-100 text-green-600 hover:bg-green-200">
                                                                    <CheckCircle className="w-4 h-4" />
                                                                </button>
                                                            )}
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* Products Tab */}
                    {activeTab === "products" && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {mockProducts.map((product) => (
                                    <div key={product.id} className="bg-[hsl(var(--card))] rounded-2xl border border-[hsl(var(--border))] p-6">
                                        <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                                        <p className="text-[hsl(var(--primary))] font-bold mb-4">
                                            {formatPrice(product.daily_rate)}/day
                                        </p>
                                        <div className="flex justify-between text-sm text-[hsl(var(--muted-foreground))]">
                                            <span>Total: {product.quantity}</span>
                                            <span>Active: {product.active_rentals}</span>
                                        </div>
                                        <div className="mt-4 pt-4 border-t border-[hsl(var(--border))] flex gap-2">
                                            <button className="flex-1 btn-outline text-sm py-2">Edit</button>
                                            <button className="flex-1 btn-primary text-sm py-2">View</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </main>
            </div>
        </div>
    );
}
