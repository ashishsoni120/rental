"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    CheckCircle,
    Package,
    Calendar,
    MapPin,
    Phone,
    Download,
    ArrowRight,
    Clock,
    Sparkles,
} from "lucide-react";
import { formatPrice } from "@/lib/utils";
import confetti from "canvas-confetti";

// Mock order data - in production this would come from the URL/state
const mockOrder = {
    order_number: "RO-2026-" + Math.floor(1000 + Math.random() * 9000),
    payment_method: "UPI",
    customer: {
        name: "Rahul Kumar",
        phone: "+91 9876543210",
        address: "123 MG Road, Connaught Place",
        city: "New Delhi",
        pincode: "110001",
    },
    items: [
        {
            name: "Canon EOS R5 Camera",
            quantity: 1,
            daily_rate: 3000,
            days: 3,
            line_total: 9000,
        },
    ],
    rental_start: new Date().toISOString(),
    rental_end: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    subtotal: 9000,
    gst: 1620,
    security_deposit: 5000,
    total: 15620,
    vendor: {
        business_name: "ProGear Rentals",
        phone: "+91 1234567890",
        address: "Shop 45, Nehru Place",
        city: "New Delhi",
    },
};

export default function ConfirmationPage() {
    const [order] = useState(mockOrder);

    useEffect(() => {
        // Trigger green confetti on mount
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ["#22C55E", "#4ADE80", "#86EFAC", "#FFFFFF"],
        });
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-b from-green-50 to-white dark:from-green-950/20 dark:to-gray-900 flex items-center justify-center p-4 pt-24">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-2xl w-full"
            >
                {/* Success Header */}
                <div className="text-center mb-8">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center animate-pulse-green"
                    >
                        <CheckCircle className="w-12 h-12 text-green-500" />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <h1 className="text-4xl font-bold mb-2 text-green-700 dark:text-green-400">
                            Order Confirmed!
                        </h1>
                        <p className="text-[hsl(var(--muted-foreground))] flex items-center justify-center gap-2">
                            <Sparkles className="w-4 h-4 text-green-500" />
                            Your rental order has been placed successfully
                            <Sparkles className="w-4 h-4 text-green-500" />
                        </p>
                    </motion.div>
                </div>

                {/* Order Details Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white dark:bg-gray-800 rounded-3xl border border-green-200 dark:border-green-800 overflow-hidden shadow-xl shadow-green-100 dark:shadow-green-900/20"
                >
                    {/* Order Number - Green Header */}
                    <div className="gradient-green p-6 text-white text-center">
                        <p className="text-white/80 text-sm mb-1">Order Number</p>
                        <p className="text-2xl font-bold">{order.order_number}</p>
                    </div>

                    <div className="p-6 space-y-6">
                        {/* Status */}
                        <div className="flex items-center gap-4 p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
                            <Clock className="w-6 h-6 text-amber-600" />
                            <div>
                                <p className="font-medium text-amber-800 dark:text-amber-200">Payment Verification Pending</p>
                                <p className="text-sm text-amber-700 dark:text-amber-300">
                                    We'll verify your {order.payment_method} payment and confirm within 30 minutes
                                </p>
                            </div>
                        </div>

                        {/* Rental Period */}
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="p-4 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                                <div className="flex items-center gap-2 text-sm text-green-700 dark:text-green-300 mb-1">
                                    <Calendar className="w-4 h-4" />
                                    Pickup Date
                                </div>
                                <p className="font-semibold text-green-800 dark:text-green-200">
                                    {new Date(order.rental_start).toLocaleDateString("en-IN", {
                                        weekday: "short",
                                        day: "numeric",
                                        month: "short",
                                        year: "numeric",
                                    })}
                                </p>
                            </div>
                            <div className="p-4 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                                <div className="flex items-center gap-2 text-sm text-green-700 dark:text-green-300 mb-1">
                                    <Calendar className="w-4 h-4" />
                                    Return Date
                                </div>
                                <p className="font-semibold text-green-800 dark:text-green-200">
                                    {new Date(order.rental_end).toLocaleDateString("en-IN", {
                                        weekday: "short",
                                        day: "numeric",
                                        month: "short",
                                        year: "numeric",
                                    })}
                                </p>
                            </div>
                        </div>

                        {/* Items */}
                        <div>
                            <h3 className="font-semibold mb-3 flex items-center gap-2 text-green-700 dark:text-green-300">
                                <Package className="w-5 h-5" />
                                Rental Items
                            </h3>
                            {order.items.map((item, i) => (
                                <div key={i} className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                                    <span>
                                        {item.name} x {item.quantity} ({item.days} days)
                                    </span>
                                    <span className="font-medium">{formatPrice(item.line_total)}</span>
                                </div>
                            ))}
                        </div>

                        {/* Pricing Summary */}
                        <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-[hsl(var(--muted-foreground))]">Subtotal</span>
                                    <span>{formatPrice(order.subtotal)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-[hsl(var(--muted-foreground))]">GST (18%)</span>
                                    <span>{formatPrice(order.gst)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-[hsl(var(--muted-foreground))]">Security Deposit (Refundable)</span>
                                    <span>{formatPrice(order.security_deposit)}</span>
                                </div>
                                <div className="flex justify-between text-lg font-bold pt-3 border-t border-gray-200 dark:border-gray-600">
                                    <span>Total Paid</span>
                                    <span className="text-green-600 dark:text-green-400">{formatPrice(order.total)}</span>
                                </div>
                            </div>
                        </div>

                        {/* Pickup Location */}
                        <div className="p-4 rounded-xl bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600">
                            <h3 className="font-semibold mb-2 flex items-center gap-2 text-green-700 dark:text-green-300">
                                <MapPin className="w-5 h-5" />
                                Pickup Location
                            </h3>
                            <p className="text-sm font-medium">{order.vendor.business_name}</p>
                            <p className="text-sm text-[hsl(var(--muted-foreground))]">
                                {order.vendor.address}, {order.vendor.city}
                            </p>
                            <p className="text-sm text-[hsl(var(--muted-foreground))] flex items-center gap-1 mt-2">
                                <Phone className="w-4 h-4" />
                                {order.vendor.phone}
                            </p>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-3">
                            <button className="flex-1 btn-outline-green flex items-center justify-center gap-2">
                                <Download className="w-4 h-4" />
                                Download Invoice
                            </button>
                            <Link href="/orders" className="flex-1 btn-success flex items-center justify-center gap-2">
                                View Orders
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </motion.div>

                {/* Help Text */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-center text-sm text-[hsl(var(--muted-foreground))] mt-6"
                >
                    A confirmation email has been sent to your registered email address.
                    <br />
                    For any queries, contact us at{" "}
                    <a href="tel:+911800123456" className="text-green-600 dark:text-green-400 font-medium hover:underline">
                        +91 1800-123-4567
                    </a>
                </motion.p>
            </motion.div>
        </div>
    );
}
