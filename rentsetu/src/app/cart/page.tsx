"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
    ShoppingCart,
    Trash2,
    Minus,
    Plus,
    ArrowRight,
    Calendar,
    MapPin,
    Shield,
    AlertCircle,
} from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { formatPrice, formatDate, calculateGST, cn } from "@/lib/utils";

export default function CartPage() {
    const { items, removeItem, updateQuantity, clearCart, getSubtotal } =
        useCartStore();
    const [customerState, setCustomerState] = useState("Delhi");

    const subtotal = getSubtotal();
    const gst = calculateGST(subtotal, "Delhi", customerState);
    const securityDeposit = items.reduce(
        (total, item) => total + item.product.security_deposit * item.quantity,
        0
    );
    const grandTotal = gst.total + securityDeposit;

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-[hsl(var(--background))] flex items-center justify-center">
                <div className="text-center max-w-md px-4">
                    <div className="w-24 h-24 rounded-full bg-[hsl(var(--primary))/0.1] flex items-center justify-center mx-auto mb-6">
                        <ShoppingCart className="w-12 h-12 text-[hsl(var(--primary))]" />
                    </div>
                    <h1 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-2">
                        Your cart is empty
                    </h1>
                    <p className="text-[hsl(var(--muted-foreground))] mb-6">
                        Looks like you haven&apos;t added any products yet. Start browsing to find amazing rentals!
                    </p>
                    <Link href="/products" className="btn-primary inline-flex items-center gap-2">
                        Browse Products
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[hsl(var(--background))]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 pt-24">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl lg:text-3xl font-bold text-[hsl(var(--foreground))]">
                            Your Cart
                        </h1>
                        <p className="text-[hsl(var(--muted-foreground))] mt-1">
                            {items.length} item{items.length > 1 ? "s" : ""} in your cart
                        </p>
                    </div>
                    <button
                        onClick={clearCart}
                        className="text-sm text-red-600 hover:underline flex items-center gap-1"
                    >
                        <Trash2 className="w-4 h-4" />
                        Clear Cart
                    </button>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        <AnimatePresence>
                            {items.map((item) => (
                                <motion.div
                                    key={item.product.id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, x: -100 }}
                                    className="bg-[hsl(var(--card))] rounded-2xl p-4 sm:p-6 border border-[hsl(var(--border))]"
                                >
                                    <div className="flex gap-4 sm:gap-6">
                                        {/* Image */}
                                        <Link
                                            href={`/products/${item.product.slug}`}
                                            className="relative w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 rounded-xl overflow-hidden"
                                        >
                                            <Image
                                                src={item.product.images[0] || "/placeholder.jpg"}
                                                alt={item.product.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </Link>

                                        {/* Details */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-start justify-between gap-4">
                                                <div>
                                                    <Link
                                                        href={`/products/${item.product.slug}`}
                                                        className="font-semibold text-[hsl(var(--foreground))] hover:text-[hsl(var(--primary))] transition-colors line-clamp-1"
                                                    >
                                                        {item.product.name}
                                                    </Link>
                                                    <p className="text-sm text-[hsl(var(--muted-foreground))] mt-0.5">
                                                        {item.product.category?.name}
                                                    </p>
                                                </div>
                                                <button
                                                    onClick={() => removeItem(item.product.id)}
                                                    className="p-2 rounded-lg hover:bg-[hsl(var(--destructive))/0.1] text-[hsl(var(--destructive))] transition-colors"
                                                >
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            </div>

                                            {/* Rental Dates */}
                                            <div className="flex flex-wrap items-center gap-3 mt-3 text-sm text-[hsl(var(--muted-foreground))]">
                                                <div className="flex items-center gap-1">
                                                    <Calendar className="w-4 h-4" />
                                                    <span>
                                                        {formatDate(item.rental_start)} - {formatDate(item.rental_end)}
                                                    </span>
                                                </div>
                                                <span className="text-xs px-2 py-0.5 rounded-full bg-[hsl(var(--primary))/0.1] text-[hsl(var(--primary))] font-medium">
                                                    {item.duration} {item.rate_type === "daily" ? "days" : item.rate_type}
                                                </span>
                                            </div>

                                            {/* Location */}
                                            <div className="flex items-center gap-1 mt-2 text-sm text-[hsl(var(--muted-foreground))]">
                                                <MapPin className="w-4 h-4" />
                                                <span>
                                                    {item.product.city}, {item.product.state}
                                                </span>
                                            </div>

                                            {/* Quantity & Price */}
                                            <div className="flex items-center justify-between mt-4">
                                                <div className="flex items-center gap-3">
                                                    <button
                                                        onClick={() =>
                                                            updateQuantity(item.product.id, Math.max(1, item.quantity - 1))
                                                        }
                                                        disabled={item.quantity <= 1}
                                                        className="p-1.5 rounded-lg border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                                    >
                                                        <Minus className="w-4 h-4" />
                                                    </button>
                                                    <span className="w-8 text-center font-semibold">{item.quantity}</span>
                                                    <button
                                                        onClick={() =>
                                                            updateQuantity(
                                                                item.product.id,
                                                                Math.min(item.product.quantity_available, item.quantity + 1)
                                                            )
                                                        }
                                                        disabled={item.quantity >= item.product.quantity_available}
                                                        className="p-1.5 rounded-lg border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                                    >
                                                        <Plus className="w-4 h-4" />
                                                    </button>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-bold text-lg text-[hsl(var(--primary))]">
                                                        {formatPrice(item.line_total)}
                                                    </p>
                                                    <p className="text-xs text-[hsl(var(--muted-foreground))]">
                                                        + {formatPrice(item.product.security_deposit * item.quantity)} deposit
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))] sticky top-24">
                            <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

                            {/* State Selection for GST */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium mb-2">
                                    Delivery State
                                </label>
                                <select
                                    value={customerState}
                                    onChange={(e) => setCustomerState(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                                >
                                    <option>Delhi</option>
                                    <option>Maharashtra</option>
                                    <option>Karnataka</option>
                                    <option>Tamil Nadu</option>
                                    <option>Gujarat</option>
                                    <option>Rajasthan</option>
                                    <option>Uttar Pradesh</option>
                                </select>
                            </div>

                            {/* Price Breakdown */}
                            <div className="space-y-3 pb-6 border-b border-[hsl(var(--border))]">
                                <div className="flex justify-between text-sm">
                                    <span className="text-[hsl(var(--muted-foreground))]">Subtotal</span>
                                    <span>{formatPrice(subtotal)}</span>
                                </div>
                                {gst.isInterstate ? (
                                    <div className="flex justify-between text-sm">
                                        <span className="text-[hsl(var(--muted-foreground))]">IGST (18%)</span>
                                        <span>{formatPrice(gst.igst)}</span>
                                    </div>
                                ) : (
                                    <>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-[hsl(var(--muted-foreground))]">CGST (9%)</span>
                                            <span>{formatPrice(gst.cgst)}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-[hsl(var(--muted-foreground))]">SGST (9%)</span>
                                            <span>{formatPrice(gst.sgst)}</span>
                                        </div>
                                    </>
                                )}
                                <div className="flex justify-between text-sm">
                                    <span className="text-[hsl(var(--muted-foreground))]">
                                        Security Deposit
                                        <span className="text-xs ml-1">(refundable)</span>
                                    </span>
                                    <span>{formatPrice(securityDeposit)}</span>
                                </div>
                            </div>

                            {/* Total */}
                            <div className="flex justify-between py-6 border-b border-[hsl(var(--border))]">
                                <span className="font-semibold text-lg">Grand Total</span>
                                <span className="font-bold text-2xl text-[hsl(var(--primary))]">
                                    {formatPrice(grandTotal)}
                                </span>
                            </div>

                            {/* GST Notice */}
                            <div className="flex items-start gap-2 py-4 text-sm">
                                <AlertCircle className="w-4 h-4 mt-0.5 text-[hsl(var(--primary))] flex-shrink-0" />
                                <p className="text-[hsl(var(--muted-foreground))]">
                                    {gst.isInterstate
                                        ? "IGST applicable for interstate orders"
                                        : "GST split into CGST & SGST for intrastate orders"}
                                </p>
                            </div>

                            {/* Checkout Button */}
                            <Link
                                href="/checkout"
                                className="btn-primary w-full flex items-center justify-center gap-2"
                            >
                                Proceed to Checkout
                                <ArrowRight className="w-5 h-5" />
                            </Link>

                            {/* Trust Badges */}
                            <div className="flex items-center justify-center gap-4 mt-6 text-xs text-[hsl(var(--muted-foreground))]">
                                <div className="flex items-center gap-1">
                                    <Shield className="w-4 h-4" />
                                    Secure Payment
                                </div>
                                <div className="flex items-center gap-1">
                                    <Shield className="w-4 h-4" />
                                    GST Invoice
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
