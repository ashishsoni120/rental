"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    Star,
    MapPin,
    Shield,
    Clock,
    Calendar,
    Plus,
    Minus,
    ShoppingCart,
    Heart,
    Share2,
    CheckCircle2,
    Info,
    ChevronRight,
} from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { Product } from "@/types";
import { formatPrice, cn } from "@/lib/utils";
import { addDays, format } from "date-fns";

// Sample product data - will be replaced with Supabase fetch
const product: Product = {
    id: "1",
    vendor_id: "v1",
    name: "Canon EOS R5 Camera",
    name_hi: "कैनन EOS R5 कैमरा",
    slug: "canon-eos-r5-camera",
    description:
        "Professional mirrorless camera with 8K video recording, 45MP full-frame sensor, and advanced autofocus system. Perfect for professional photography and videography.",
    description_hi:
        "8K वीडियो रिकॉर्डिंग, 45MP फुल-फ्रेम सेंसर और उन्नत ऑटोफोकस सिस्टम के साथ प्रोफेशनल मिररलेस कैमरा। पेशेवर फोटोग्राफी और वीडियोग्राफी के लिए बिल्कुल सही।",
    hourly_rate: 500,
    daily_rate: 3000,
    weekly_rate: 18000,
    monthly_rate: 60000,
    security_deposit: 10000,
    quantity_total: 5,
    quantity_available: 3,
    images: [
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800",
        "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800",
        "https://images.unsplash.com/photo-1613274554329-70f997f5789f?w=800",
        "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=800",
    ],
    specifications: {
        Sensor: "45MP Full-Frame CMOS",
        Video: "8K 30fps, 4K 120fps",
        Autofocus: "Dual Pixel CMOS AF II",
        "ISO Range": "100-51200",
        Display: "3.2-inch Vari-angle Touch",
        Weight: "738g (body only)",
        Storage: "CFexpress + SD UHS-II",
        Battery: "LP-E6NH (320 shots)",
    },
    is_published: true,
    is_featured: true,
    city: "New Delhi",
    state: "Delhi",
    pincode: "110001",
    vendor: {
        id: "v1",
        user_id: "u1",
        business_name: "ProGear Rentals",
        business_name_hi: "प्रोगियर रेंटल्स",
        gstin: "07AABCU9603R1ZM",
        upi_id: "progear@paytm",
        is_verified: true,
        is_active: true,
        city: "New Delhi",
        state: "Delhi",
    },
    category: { id: "c1", name: "Cameras", name_hi: "कैमरा", slug: "cameras" },
};

const relatedProducts: Product[] = [
    {
        id: "2",
        vendor_id: "v2",
        name: "Sony A7 IV Mirrorless",
        slug: "sony-a7-iv-mirrorless",
        daily_rate: 2500,
        security_deposit: 8000,
        quantity_total: 3,
        quantity_available: 2,
        images: ["https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400"],
        is_published: true,
        is_featured: true,
        city: "Mumbai",
        state: "Maharashtra",
        category: { id: "c1", name: "Cameras", slug: "cameras" },
    },
    {
        id: "5",
        vendor_id: "v5",
        name: "DJI Mavic 3 Pro Drone",
        slug: "dji-mavic-3-pro-drone",
        daily_rate: 5000,
        security_deposit: 20000,
        quantity_total: 2,
        quantity_available: 1,
        images: ["https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400"],
        is_published: true,
        is_featured: true,
        city: "Chennai",
        state: "Tamil Nadu",
        category: { id: "c1", name: "Cameras", slug: "cameras" },
    },
];

type RateType = "hourly" | "daily" | "weekly" | "monthly";

export default function ProductDetailPage() {
    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [rateType, setRateType] = useState<RateType>("daily");
    const [startDate, setStartDate] = useState(format(new Date(), "yyyy-MM-dd"));
    const [endDate, setEndDate] = useState(format(addDays(new Date(), 3), "yyyy-MM-dd"));
    const [isWishlisted, setIsWishlisted] = useState(false);

    const addItem = useCartStore((state) => state.addItem);

    const getRateLabel = (type: RateType) => {
        switch (type) {
            case "hourly":
                return { en: "per hour", hi: "प्रति घंटा" };
            case "daily":
                return { en: "per day", hi: "प्रति दिन" };
            case "weekly":
                return { en: "per week", hi: "प्रति सप्ताह" };
            case "monthly":
                return { en: "per month", hi: "प्रति माह" };
        }
    };

    const getRate = (type: RateType) => {
        switch (type) {
            case "hourly":
                return product.hourly_rate || 0;
            case "daily":
                return product.daily_rate;
            case "weekly":
                return product.weekly_rate || product.daily_rate * 6;
            case "monthly":
                return product.monthly_rate || product.daily_rate * 25;
        }
    };

    const calculateDuration = () => {
        const start = new Date(startDate);
        const end = new Date(endDate);
        const diffTime = Math.abs(end.getTime() - start.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        switch (rateType) {
            case "hourly":
                return diffDays * 8; // Assume 8 hours per day
            case "daily":
                return Math.max(1, diffDays);
            case "weekly":
                return Math.max(1, Math.ceil(diffDays / 7));
            case "monthly":
                return Math.max(1, Math.ceil(diffDays / 30));
        }
    };

    const duration = calculateDuration();
    const subtotal = getRate(rateType) * duration * quantity;

    const handleAddToCart = () => {
        addItem(
            product,
            new Date(startDate),
            new Date(endDate),
            rateType,
            quantity
        );
    };

    return (
        <div className="min-h-screen bg-[hsl(var(--background))]">
            {/* Breadcrumb */}
            <div className="bg-[hsl(var(--card))] border-b border-[hsl(var(--border))]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
                    <nav className="flex items-center gap-2 text-sm">
                        <Link
                            href="/products"
                            className="flex items-center gap-1 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Products
                        </Link>
                        <ChevronRight className="w-4 h-4 text-[hsl(var(--muted-foreground))]" />
                        <span className="text-[hsl(var(--primary))]">{product.category?.name}</span>
                        <ChevronRight className="w-4 h-4 text-[hsl(var(--muted-foreground))]" />
                        <span className="text-[hsl(var(--foreground))] font-medium truncate max-w-[200px]">
                            {product.name}
                        </span>
                    </nav>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* Left Column - Images */}
                    <div className="space-y-4">
                        {/* Main Image */}
                        <motion.div
                            key={selectedImage}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[hsl(var(--muted))]"
                        >
                            <Image
                                src={product.images[selectedImage]}
                                alt={product.name}
                                fill
                                className="object-cover"
                                priority
                            />
                            {product.is_featured && (
                                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full gradient-primary text-white text-sm font-medium">
                                    Featured
                                </div>
                            )}
                            <button
                                onClick={() => setIsWishlisted(!isWishlisted)}
                                className="absolute top-4 right-4 p-2.5 rounded-full bg-white/90 hover:bg-white transition-colors shadow-lg"
                            >
                                <Heart
                                    className={cn(
                                        "w-5 h-5 transition-colors",
                                        isWishlisted
                                            ? "fill-red-500 text-red-500"
                                            : "text-[hsl(var(--muted-foreground))]"
                                    )}
                                />
                            </button>
                        </motion.div>

                        {/* Thumbnails */}
                        <div className="flex gap-3 overflow-x-auto pb-2">
                            {product.images.map((image, index) => (
                                <button
                                    key={index}
                                    onClick={() => setSelectedImage(index)}
                                    className={cn(
                                        "relative w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all",
                                        selectedImage === index
                                            ? "border-[hsl(var(--primary))] ring-2 ring-[hsl(var(--primary))/0.2]"
                                            : "border-transparent hover:border-[hsl(var(--border))]"
                                    )}
                                >
                                    <Image
                                        src={image}
                                        alt={`${product.name} - Image ${index + 1}`}
                                        fill
                                        className="object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right Column - Details */}
                    <div className="space-y-6">
                        {/* Category & Vendor */}
                        <div className="flex items-center gap-3 flex-wrap">
                            <Link
                                href={`/products?category=${product.category?.slug}`}
                                className="px-3 py-1 rounded-full bg-[hsl(var(--primary))/0.1] text-[hsl(var(--primary))] text-sm font-medium hover:bg-[hsl(var(--primary))/0.2] transition-colors"
                            >
                                {product.category?.name}
                            </Link>
                            {product.vendor?.is_verified && (
                                <div className="flex items-center gap-1 text-sm text-green-600">
                                    <CheckCircle2 className="w-4 h-4" />
                                    Verified Vendor
                                </div>
                            )}
                        </div>

                        {/* Title & Rating */}
                        <div>
                            <h1 className="text-2xl lg:text-3xl font-bold text-[hsl(var(--foreground))] mb-2">
                                {product.name}
                            </h1>
                            <p className="text-lg text-[hsl(var(--muted-foreground))] mb-3">
                                {product.name_hi}
                            </p>
                            <div className="flex items-center gap-4 flex-wrap">
                                <div className="flex items-center gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            className={cn(
                                                "w-5 h-5",
                                                star <= 4
                                                    ? "fill-yellow-400 text-yellow-400"
                                                    : "fill-yellow-400/30 text-yellow-400/30"
                                            )}
                                        />
                                    ))}
                                    <span className="ml-2 font-medium">4.8</span>
                                    <span className="text-[hsl(var(--muted-foreground))]">(128 reviews)</span>
                                </div>
                                <div className="flex items-center gap-1 text-[hsl(var(--muted-foreground))]">
                                    <MapPin className="w-4 h-4" />
                                    <span>
                                        {product.city}, {product.state}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Pricing */}
                        <div className="bg-[hsl(var(--muted))/0.5] rounded-2xl p-6 space-y-4">
                            <div className="flex flex-wrap gap-2">
                                {product.hourly_rate && (
                                    <button
                                        onClick={() => setRateType("hourly")}
                                        className={cn(
                                            "px-4 py-2 rounded-xl text-sm font-medium transition-all",
                                            rateType === "hourly"
                                                ? "gradient-primary text-white shadow-lg"
                                                : "bg-[hsl(var(--card))] border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))]"
                                        )}
                                    >
                                        {formatPrice(product.hourly_rate)}/hr
                                    </button>
                                )}
                                <button
                                    onClick={() => setRateType("daily")}
                                    className={cn(
                                        "px-4 py-2 rounded-xl text-sm font-medium transition-all",
                                        rateType === "daily"
                                            ? "gradient-primary text-white shadow-lg"
                                            : "bg-[hsl(var(--card))] border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))]"
                                    )}
                                >
                                    {formatPrice(product.daily_rate)}/day
                                </button>
                                {product.weekly_rate && (
                                    <button
                                        onClick={() => setRateType("weekly")}
                                        className={cn(
                                            "px-4 py-2 rounded-xl text-sm font-medium transition-all",
                                            rateType === "weekly"
                                                ? "gradient-primary text-white shadow-lg"
                                                : "bg-[hsl(var(--card))] border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))]"
                                        )}
                                    >
                                        {formatPrice(product.weekly_rate)}/wk
                                    </button>
                                )}
                                {product.monthly_rate && (
                                    <button
                                        onClick={() => setRateType("monthly")}
                                        className={cn(
                                            "px-4 py-2 rounded-xl text-sm font-medium transition-all",
                                            rateType === "monthly"
                                                ? "gradient-primary text-white shadow-lg"
                                                : "bg-[hsl(var(--card))] border border-[hsl(var(--border))] hover:border-[hsl(var(--primary))]"
                                        )}
                                    >
                                        {formatPrice(product.monthly_rate)}/mo
                                    </button>
                                )}
                            </div>

                            {/* Date Selection */}
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-[hsl(var(--foreground))] mb-2">
                                        <Calendar className="w-4 h-4 inline mr-1" />
                                        Start Date
                                    </label>
                                    <input
                                        type="date"
                                        value={startDate}
                                        onChange={(e) => setStartDate(e.target.value)}
                                        min={format(new Date(), "yyyy-MM-dd")}
                                        className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[hsl(var(--foreground))] mb-2">
                                        <Calendar className="w-4 h-4 inline mr-1" />
                                        End Date
                                    </label>
                                    <input
                                        type="date"
                                        value={endDate}
                                        onChange={(e) => setEndDate(e.target.value)}
                                        min={startDate}
                                        className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                                    />
                                </div>
                            </div>

                            {/* Quantity */}
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">Quantity</span>
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        disabled={quantity <= 1}
                                        className="p-2 rounded-lg border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        <Minus className="w-4 h-4" />
                                    </button>
                                    <span className="w-12 text-center font-semibold text-lg">{quantity}</span>
                                    <button
                                        onClick={() =>
                                            setQuantity(Math.min(product.quantity_available, quantity + 1))
                                        }
                                        disabled={quantity >= product.quantity_available}
                                        className="p-2 rounded-lg border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        <Plus className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                            {/* Availability */}
                            <div className="flex items-center gap-2 text-sm">
                                <div
                                    className={cn(
                                        "w-2 h-2 rounded-full",
                                        product.quantity_available > 0 ? "bg-green-500" : "bg-red-500"
                                    )}
                                />
                                <span className="text-[hsl(var(--muted-foreground))]">
                                    {product.quantity_available} of {product.quantity_total} available
                                </span>
                            </div>
                        </div>

                        {/* Price Summary */}
                        <div className="bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))] space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-[hsl(var(--muted-foreground))]">
                                    {formatPrice(getRate(rateType))} × {duration} {getRateLabel(rateType).en} × {quantity}
                                </span>
                                <span>{formatPrice(subtotal)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-[hsl(var(--muted-foreground))]">Security Deposit (refundable)</span>
                                <span>{formatPrice(product.security_deposit * quantity)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-[hsl(var(--muted-foreground))]">GST (18%)</span>
                                <span>{formatPrice(subtotal * 0.18)}</span>
                            </div>
                            <div className="border-t border-[hsl(var(--border))] pt-3 flex justify-between">
                                <span className="font-semibold text-lg">Total</span>
                                <span className="font-bold text-xl text-[hsl(var(--primary))]">
                                    {formatPrice(subtotal + subtotal * 0.18 + product.security_deposit * quantity)}
                                </span>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-4">
                            <button
                                onClick={handleAddToCart}
                                className="flex-1 btn-primary flex items-center justify-center gap-2"
                            >
                                <ShoppingCart className="w-5 h-5" />
                                Add to Cart
                            </button>
                            <button className="p-3 rounded-xl border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))] transition-colors">
                                <Share2 className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-3 gap-4">
                            <div className="text-center p-4 rounded-xl bg-[hsl(var(--muted))/0.5]">
                                <Shield className="w-6 h-6 mx-auto mb-2 text-[hsl(var(--primary))]" />
                                <p className="text-xs font-medium">Verified Vendor</p>
                            </div>
                            <div className="text-center p-4 rounded-xl bg-[hsl(var(--muted))/0.5]">
                                <Clock className="w-6 h-6 mx-auto mb-2 text-[hsl(var(--primary))]" />
                                <p className="text-xs font-medium">Quick Pickup</p>
                            </div>
                            <div className="text-center p-4 rounded-xl bg-[hsl(var(--muted))/0.5]">
                                <CheckCircle2 className="w-6 h-6 mx-auto mb-2 text-[hsl(var(--primary))]" />
                                <p className="text-xs font-medium">Quality Assured</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Description & Specifications */}
                <div className="mt-12 grid lg:grid-cols-2 gap-8">
                    {/* Description */}
                    <div className="bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))]">
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <Info className="w-5 h-5 text-[hsl(var(--primary))]" />
                            Description
                        </h2>
                        <p className="text-[hsl(var(--muted-foreground))] leading-relaxed mb-4">
                            {product.description}
                        </p>
                        <p className="text-[hsl(var(--muted-foreground))] leading-relaxed">
                            {product.description_hi}
                        </p>
                    </div>

                    {/* Specifications */}
                    <div className="bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))]">
                        <h2 className="text-xl font-semibold mb-4">Specifications</h2>
                        <div className="space-y-3">
                            {Object.entries(product.specifications || {}).map(([key, value]) => (
                                <div
                                    key={key}
                                    className="flex justify-between py-2 border-b border-[hsl(var(--border))] last:border-0"
                                >
                                    <span className="text-[hsl(var(--muted-foreground))]">{key}</span>
                                    <span className="font-medium">{value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Vendor Info */}
                <div className="mt-8 bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))]">
                    <h2 className="text-xl font-semibold mb-4">About the Vendor</h2>
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-xl gradient-primary flex items-center justify-center text-white text-2xl font-bold">
                            {product.vendor?.business_name.charAt(0)}
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center gap-2">
                                <h3 className="font-semibold text-lg">{product.vendor?.business_name}</h3>
                                {product.vendor?.is_verified && (
                                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                                )}
                            </div>
                            <p className="text-[hsl(var(--muted-foreground))] text-sm">
                                {product.vendor?.city}, {product.vendor?.state}
                            </p>
                            <p className="text-xs text-[hsl(var(--muted-foreground))] mt-1">
                                GSTIN: {product.vendor?.gstin}
                            </p>
                        </div>
                        <Link
                            href={`/vendor/${product.vendor?.id}`}
                            className="btn-outline text-sm"
                        >
                            View Profile
                        </Link>
                    </div>
                </div>

                {/* Related Products */}
                <div className="mt-12">
                    <h2 className="text-2xl font-bold mb-6">Related Products</h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {relatedProducts.map((p) => (
                            <Link
                                key={p.id}
                                href={`/products/${p.slug}`}
                                className="group bg-[hsl(var(--card))] rounded-2xl overflow-hidden border border-[hsl(var(--border))] card-hover"
                            >
                                <div className="relative aspect-[4/3]">
                                    <Image
                                        src={p.images[0]}
                                        alt={p.name}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                                <div className="p-4">
                                    <h3 className="font-semibold line-clamp-1 group-hover:text-[hsl(var(--primary))] transition-colors">
                                        {p.name}
                                    </h3>
                                    <p className="text-[hsl(var(--primary))] font-bold mt-1">
                                        {formatPrice(p.daily_rate)}/day
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
