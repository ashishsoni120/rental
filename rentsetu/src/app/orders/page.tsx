"use client";

import { useState } from "react";
import { useUserStore } from "@/store/user-store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
    Package,
    Clock,
    CheckCircle,
    XCircle,
    ChevronRight,
    Calendar,
    MapPin,
    Filter,
} from "lucide-react";
import { formatPrice, cn } from "@/lib/utils";

// Mock orders data
const mockOrders = [
    {
        id: "1",
        order_number: "RO-2026-001",
        status: "active",
        payment_status: "paid",
        created_at: "2026-01-28T10:00:00Z",
        rental_start: "2026-01-29T10:00:00Z",
        rental_end: "2026-02-01T10:00:00Z",
        total_amount: 12500,
        items: [
            {
                product: {
                    name: "Canon EOS R5 Camera",
                    images: ["https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400"],
                    slug: "canon-eos-r5-camera",
                },
                quantity: 1,
                line_total: 9000,
            },
        ],
        vendor: { business_name: "ProGear Rentals", city: "New Delhi" },
    },
    {
        id: "2",
        order_number: "RO-2026-002",
        status: "completed",
        payment_status: "paid",
        created_at: "2026-01-20T10:00:00Z",
        rental_start: "2026-01-21T10:00:00Z",
        rental_end: "2026-01-24T10:00:00Z",
        total_amount: 4500,
        items: [
            {
                product: {
                    name: "MacBook Pro 16-inch",
                    images: ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400"],
                    slug: "macbook-pro-16-inch",
                },
                quantity: 1,
                line_total: 4500,
            },
        ],
        vendor: { business_name: "TechRent Pro", city: "Mumbai" },
    },
    {
        id: "3",
        order_number: "RO-2026-003",
        status: "pending",
        payment_status: "verification_pending",
        created_at: "2026-01-30T10:00:00Z",
        rental_start: "2026-02-01T10:00:00Z",
        rental_end: "2026-02-03T10:00:00Z",
        total_amount: 6000,
        items: [
            {
                product: {
                    name: "Sony A7 IV Mirrorless",
                    images: ["https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400"],
                    slug: "sony-a7-iv-mirrorless",
                },
                quantity: 1,
                line_total: 5000,
            },
        ],
        vendor: { business_name: "CameraHub", city: "Bangalore" },
    },
];

const statusConfig: Record<string, { label: string; color: string; icon: any }> = {
    pending: { label: "Pending", color: "text-yellow-600 bg-yellow-100", icon: Clock },
    confirmed: { label: "Confirmed", color: "text-blue-600 bg-blue-100", icon: CheckCircle },
    active: { label: "Active", color: "text-green-600 bg-green-100", icon: Package },
    completed: { label: "Completed", color: "text-gray-600 bg-gray-100", icon: CheckCircle },
    cancelled: { label: "Cancelled", color: "text-red-600 bg-red-100", icon: XCircle },
};

export default function OrdersPage() {
    const { user, isAuthenticated } = useUserStore();
    const router = useRouter();
    const [filter, setFilter] = useState("all");

    useEffect(() => {
        if (!isAuthenticated) {
            router.push("/login");
        }
    }, [isAuthenticated, router]);

    if (!isAuthenticated || !user) return null;

    const filteredOrders = filter === "all"
        ? mockOrders
        : mockOrders.filter(o => o.status === filter);

    return (
        <div className="min-h-screen bg-[hsl(var(--background))] p-8 pt-24">
            <div className="max-w-5xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-[hsl(var(--foreground))]">My Orders</h1>
                        <p className="text-[hsl(var(--muted-foreground))] mt-1">
                            Track and manage your rental orders
                        </p>
                    </div>
                    <Link href="/products" className="btn-secondary">
                        Browse Products
                    </Link>
                </div>

                {/* Filters - Blue Theme */}
                <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
                    <Filter className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    {["all", "active", "pending", "completed", "cancelled"].map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilter(status)}
                            className={cn(
                                "px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap",
                                filter === status
                                    ? "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] shadow-md"
                                    : "bg-[hsl(var(--card))] border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))]"
                            )}
                        >
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                        </button>
                    ))}
                </div>

                {/* Orders List */}
                <div className="space-y-4">
                    {filteredOrders.length === 0 ? (
                        <div className="text-center py-12 bg-[hsl(var(--card))] rounded-2xl border border-[hsl(var(--border))]">
                            <Package className="w-12 h-12 mx-auto text-[hsl(var(--muted-foreground))] mb-4" />
                            <h3 className="text-lg font-semibold mb-2 text-[hsl(var(--foreground))]">No orders found</h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                You don't have any {filter !== "all" ? filter : ""} orders yet.
                            </p>
                        </div>
                    ) : (
                        filteredOrders.map((order, index) => {
                            const StatusIcon = statusConfig[order.status]?.icon || Clock;
                            return (
                                <motion.div
                                    key={order.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                                >
                                    {/* Order Header */}
                                    <div className="p-4 border-b border-[hsl(var(--border))] flex items-center justify-between flex-wrap gap-4 bg-[hsl(var(--muted))/0.3]">
                                        <div className="flex items-center gap-4">
                                            <div>
                                                <p className="font-semibold text-gray-900 dark:text-white">{order.order_number}</p>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    {new Date(order.created_at).toLocaleDateString("en-IN", {
                                                        day: "numeric",
                                                        month: "short",
                                                        year: "numeric",
                                                    })}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className={cn(
                                                "flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium",
                                                statusConfig[order.status]?.color
                                            )}>
                                                <StatusIcon className="w-4 h-4" />
                                                {statusConfig[order.status]?.label}
                                            </span>
                                            <span className="font-bold text-[hsl(var(--primary))]">
                                                {formatPrice(order.total_amount)}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Order Items */}
                                    <div className="p-4">
                                        {order.items.map((item, i) => (
                                            <div key={i} className="flex gap-4 items-center">
                                                <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                                                    <Image
                                                        src={item.product.images[0]}
                                                        alt={item.product.name}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </div>
                                                <div className="flex-1">
                                                    <Link
                                                        href={`/products/${item.product.slug}`}
                                                        className="font-semibold hover:text-[hsl(var(--primary))]"
                                                    >
                                                        {item.product.name}
                                                    </Link>
                                                    <p className="text-sm text-[hsl(var(--muted-foreground))]">
                                                        Qty: {item.quantity}
                                                    </p>
                                                    <div className="flex items-center gap-4 mt-2 text-sm text-[hsl(var(--muted-foreground))]">
                                                        <span className="flex items-center gap-1">
                                                            <Calendar className="w-4 h-4" />
                                                            {new Date(order.rental_start).toLocaleDateString()} - {new Date(order.rental_end).toLocaleDateString()}
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <MapPin className="w-4 h-4" />
                                                            {order.vendor.city}
                                                        </span>
                                                    </div>
                                                </div>
                                                <Link
                                                    href={`/orders/${order.id}`}
                                                    className="p-2 rounded-lg hover:bg-[hsl(var(--muted))] transition-colors"
                                                >
                                                    <ChevronRight className="w-5 h-5" />
                                                </Link>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Order Footer */}
                                    <div className="px-4 py-3 bg-[hsl(var(--muted))/0.5] flex items-center justify-between text-sm">
                                        <span className="text-[hsl(var(--muted-foreground))]">
                                            Vendor: <span className="font-medium text-[hsl(var(--foreground))]">{order.vendor.business_name}</span>
                                        </span>
                                        {order.status === "active" && (
                                            <button className="text-[hsl(var(--primary))] font-medium hover:underline">
                                                Request Return
                                            </button>
                                        )}
                                    </div>
                                </motion.div>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
}
