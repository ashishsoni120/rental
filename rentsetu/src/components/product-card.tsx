"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import { Product } from "@/types";
import { formatPrice, cn } from "@/lib/utils";
import { useLanguageStore } from "@/store/language-store";
import { t } from "@/lib/translations";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const { language } = useLanguageStore();
    const isAvailable = product.quantity_available > 0;

    const productName = language === "hi" && product.name_hi ? product.name_hi : product.name;
    const categoryName = language === "hi" && product.category?.name_hi
        ? product.category.name_hi
        : product.category?.name;

    return (
        <Link
            href={`/products/${product.slug}`}
            className="group block bg-[hsl(var(--card))] rounded-2xl overflow-hidden border border-[hsl(var(--border))] card-hover"
        >
            {/* Image */}
            <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                    src={product.images[0] || "/placeholder.jpg"}
                    alt={productName}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                />

                {/* Category Badge */}
                {product.category && (
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-medium">
                        {categoryName}
                    </div>
                )}

                {/* Featured Badge */}
                {product.is_featured && (
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full gradient-primary text-white text-xs font-medium">
                        ⭐ Featured
                    </div>
                )}

                {/* Availability Status */}
                <div
                    className={cn(
                        "absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-xs font-medium",
                        isAvailable
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                    )}
                >
                    {isAvailable ? t("product.available", language) : t("product.outOfStock", language)}
                </div>
            </div>

            {/* Content */}
            <div className="p-4">
                {/* Title */}
                <h3 className="font-semibold text-[hsl(var(--foreground))] line-clamp-1 group-hover:text-[hsl(var(--primary))] transition-colors">
                    {productName}
                </h3>

                {/* Location */}
                <div className="flex items-center gap-1 mt-1 text-sm text-[hsl(var(--muted-foreground))]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{product.city}</span>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mt-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">4.8</span>
                    <span className="text-xs text-[hsl(var(--muted-foreground))]">(128)</span>
                </div>

                {/* Pricing */}
                <div className="mt-3 pt-3 border-t border-[hsl(var(--border))]">
                    <div className="flex items-baseline gap-2 flex-wrap">
                        {product.hourly_rate && (
                            <span className="text-sm">
                                <span className="font-bold text-[hsl(var(--primary))]">
                                    {formatPrice(product.hourly_rate)}
                                </span>
                                <span className="text-[hsl(var(--muted-foreground))]">
                                    {t("product.perHour", language)}
                                </span>
                            </span>
                        )}
                        <span className="text-sm">
                            <span className="font-bold text-[hsl(var(--primary))]">
                                {formatPrice(product.daily_rate)}
                            </span>
                            <span className="text-[hsl(var(--muted-foreground))]">
                                {t("product.perDay", language)}
                            </span>
                        </span>
                        {product.weekly_rate && (
                            <span className="text-sm">
                                <span className="font-bold text-[hsl(var(--primary))]">
                                    {formatPrice(product.weekly_rate)}
                                </span>
                                <span className="text-[hsl(var(--muted-foreground))]">
                                    {t("product.perWeek", language)}
                                </span>
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
}
