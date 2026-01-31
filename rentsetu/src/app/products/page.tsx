"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
    Search,
    Filter,
    SlidersHorizontal,
    Grid3X3,
    List,
    X,
    MapPin,
    ChevronDown,
} from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { Product, Category } from "@/types";
import { cn } from "@/lib/utils";
import { useLanguageStore } from "@/store/language-store";
import { t } from "@/lib/translations";

// Sample data - will be replaced with Supabase
const allProducts: Product[] = [
    {
        id: "1",
        vendor_id: "v1",
        name: "Canon EOS R5 Camera",
        name_hi: "कैनन EOS R5 कैमरा",
        slug: "canon-eos-r5-camera",
        description: "Professional mirrorless camera with 8K video",
        hourly_rate: 500,
        daily_rate: 3000,
        weekly_rate: 18000,
        security_deposit: 10000,
        quantity_total: 5,
        quantity_available: 3,
        images: ["https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400"],
        is_published: true,
        is_featured: true,
        city: "New Delhi",
        state: "Delhi",
        category: { id: "c1", name: "Cameras", name_hi: "कैमरा", slug: "cameras" },
    },
    {
        id: "2",
        vendor_id: "v2",
        name: "Sony A7 IV Mirrorless",
        name_hi: "सोनी A7 IV मिररलेस",
        slug: "sony-a7-iv-mirrorless",
        description: "Full-frame mirrorless for professionals",
        hourly_rate: 400,
        daily_rate: 2500,
        weekly_rate: 15000,
        security_deposit: 8000,
        quantity_total: 3,
        quantity_available: 2,
        images: ["https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400"],
        is_published: true,
        is_featured: true,
        city: "Mumbai",
        state: "Maharashtra",
        category: { id: "c1", name: "Cameras", name_hi: "कैमरा", slug: "cameras" },
    },
    {
        id: "3",
        vendor_id: "v3",
        name: "MacBook Pro 16-inch",
        name_hi: "मैकबुक प्रो 16-इंच",
        slug: "macbook-pro-16-inch",
        description: "M3 Pro chip, 36GB RAM, perfect for editing",
        daily_rate: 1500,
        weekly_rate: 9000,
        security_deposit: 15000,
        quantity_total: 4,
        quantity_available: 2,
        images: ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400"],
        is_published: true,
        is_featured: true,
        city: "Bangalore",
        state: "Karnataka",
        category: { id: "c2", name: "Electronics", name_hi: "इलेक्ट्रॉनिक्स", slug: "electronics" },
    },
    {
        id: "4",
        vendor_id: "v4",
        name: "JBL PartyBox 310",
        name_hi: "JBL पार्टीबॉक्स 310",
        slug: "jbl-partybox-310",
        description: "Powerful party speaker with light effects",
        hourly_rate: 200,
        daily_rate: 1200,
        weekly_rate: 7000,
        security_deposit: 5000,
        quantity_total: 6,
        quantity_available: 4,
        images: ["https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400"],
        is_published: true,
        is_featured: false,
        city: "Hyderabad",
        state: "Telangana",
        category: { id: "c3", name: "Event Equipment", name_hi: "इवेंट उपकरण", slug: "event-equipment" },
    },
    {
        id: "5",
        vendor_id: "v5",
        name: "DJI Mavic 3 Pro Drone",
        name_hi: "DJI मेविक 3 प्रो ड्रोन",
        slug: "dji-mavic-3-pro-drone",
        description: "Professional drone with Hasselblad camera",
        hourly_rate: 800,
        daily_rate: 5000,
        weekly_rate: 30000,
        security_deposit: 20000,
        quantity_total: 2,
        quantity_available: 1,
        images: ["https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400"],
        is_published: true,
        is_featured: true,
        city: "Chennai",
        state: "Tamil Nadu",
        category: { id: "c1", name: "Cameras", name_hi: "कैमरा", slug: "cameras" },
    },
    {
        id: "6",
        vendor_id: "v6",
        name: "Professional LED Light Kit",
        name_hi: "प्रोफेशनल LED लाइट किट",
        slug: "professional-led-light-kit",
        description: "3-point lighting setup for video production",
        hourly_rate: 150,
        daily_rate: 800,
        weekly_rate: 4500,
        security_deposit: 3000,
        quantity_total: 8,
        quantity_available: 5,
        images: ["https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=400"],
        is_published: true,
        is_featured: false,
        city: "Pune",
        state: "Maharashtra",
        category: { id: "c3", name: "Event Equipment", name_hi: "इवेंट उपकरण", slug: "event-equipment" },
    },
    {
        id: "7",
        vendor_id: "v7",
        name: "Bosch Electric Drill Set",
        name_hi: "बॉश इलेक्ट्रिक ड्रिल सेट",
        slug: "bosch-electric-drill-set",
        description: "Complete drill set with 50+ accessories",
        daily_rate: 300,
        weekly_rate: 1500,
        security_deposit: 2000,
        quantity_total: 10,
        quantity_available: 7,
        images: ["https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400"],
        is_published: true,
        is_featured: false,
        city: "Ahmedabad",
        state: "Gujarat",
        category: { id: "c4", name: "Tools", name_hi: "औजार", slug: "tools" },
    },
    {
        id: "8",
        vendor_id: "v8",
        name: "Premium Sofa Set",
        name_hi: "प्रीमियम सोफा सेट",
        slug: "premium-sofa-set",
        description: "Luxury 5-seater sofa for events",
        daily_rate: 2000,
        weekly_rate: 10000,
        security_deposit: 5000,
        quantity_total: 3,
        quantity_available: 2,
        images: ["https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400"],
        is_published: true,
        is_featured: false,
        city: "Kolkata",
        state: "West Bengal",
        category: { id: "c5", name: "Furniture", name_hi: "फर्नीचर", slug: "furniture" },
    },
];

const categories: Category[] = [
    { id: "c1", name: "Cameras", name_hi: "कैमरा", slug: "cameras" },
    { id: "c2", name: "Electronics", name_hi: "इलेक्ट्रॉनिक्स", slug: "electronics" },
    { id: "c3", name: "Event Equipment", name_hi: "इवेंट उपकरण", slug: "event-equipment" },
    { id: "c4", name: "Tools", name_hi: "औजार", slug: "tools" },
    { id: "c5", name: "Furniture", name_hi: "फर्नीचर", slug: "furniture" },
    { id: "c6", name: "Vehicles", name_hi: "वाहन", slug: "vehicles" },
];

const locations = [
    "All India",
    "New Delhi",
    "Mumbai",
    "Bangalore",
    "Chennai",
    "Hyderabad",
    "Pune",
    "Kolkata",
    "Ahmedabad",
];

const priceRanges = [
    { label: "All Prices", min: 0, max: Infinity },
    { label: "Under ₹500/day", min: 0, max: 500 },
    { label: "₹500 - ₹1,000/day", min: 500, max: 1000 },
    { label: "₹1,000 - ₹3,000/day", min: 1000, max: 3000 },
    { label: "₹3,000 - ₹5,000/day", min: 3000, max: 5000 },
    { label: "Above ₹5,000/day", min: 5000, max: Infinity },
];

export default function ProductsPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [selectedLocation, setSelectedLocation] = useState("All India");
    const [selectedPriceRange, setSelectedPriceRange] = useState(priceRanges[0]);
    const [sortBy, setSortBy] = useState("relevance");
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [showFilters, setShowFilters] = useState(false);
    const [filteredProducts, setFilteredProducts] = useState(allProducts);

    const { language } = useLanguageStore();

    const sortOptions = [
        { label: t("common.relevance", language) || "Relevance", value: "relevance" },
        { label: t("common.priceLowHigh", language) || "Price: Low to High", value: "price_asc" },
        { label: t("common.priceHighLow", language) || "Price: High to Low", value: "price_desc" },
        { label: t("common.newestFirst", language) || "Newest First", value: "newest" },
    ];

    // Filter products
    useEffect(() => {
        let filtered = [...allProducts];

        // Search filter
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(
                (p) =>
                    p.name.toLowerCase().includes(query) ||
                    p.name_hi?.toLowerCase().includes(query) ||
                    p.description?.toLowerCase().includes(query)
            );
        }

        // Category filter
        if (selectedCategory) {
            filtered = filtered.filter((p) => p.category?.slug === selectedCategory);
        }

        // Location filter
        if (selectedLocation !== "All India") {
            filtered = filtered.filter((p) => p.city === selectedLocation);
        }

        // Price filter
        filtered = filtered.filter(
            (p) =>
                p.daily_rate >= selectedPriceRange.min &&
                p.daily_rate <= selectedPriceRange.max
        );

        // Sort
        switch (sortBy) {
            case "price_asc":
                filtered.sort((a, b) => a.daily_rate - b.daily_rate);
                break;
            case "price_desc":
                filtered.sort((a, b) => b.daily_rate - a.daily_rate);
                break;
            case "newest":
                filtered.reverse();
                break;
            default:
                break;
        }

        setFilteredProducts(filtered);
    }, [searchQuery, selectedCategory, selectedLocation, selectedPriceRange, sortBy]);

    const clearFilters = () => {
        setSearchQuery("");
        setSelectedCategory(null);
        setSelectedLocation("All India");
        setSelectedPriceRange(priceRanges[0]);
        setSortBy("relevance");
    };

    const activeFiltersCount = [
        selectedCategory,
        selectedLocation !== "All India" ? selectedLocation : null,
        selectedPriceRange.label !== "All Prices" ? selectedPriceRange : null,
    ].filter(Boolean).length;

    return (
        <div className="min-h-screen bg-[hsl(var(--background))]">
            {/* Header - Green Accent */}
            <div className="bg-[hsl(var(--card))] border-b border-[hsl(var(--border))] sticky top-16 z-40">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
                    {/* Search Bar */}
                    <div className="flex gap-4 mb-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[hsl(var(--muted-foreground))]" />
                            <input
                                type="text"
                                placeholder={t("nav.search", language)}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] transition-all"
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery("")}
                                    className="absolute right-4 top-1/2 -translate-y-1/2"
                                >
                                    <X className="w-5 h-5 text-[hsl(var(--muted-foreground))]" />
                                </button>
                            )}
                        </div>
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className={cn(
                                "lg:hidden flex items-center gap-2 px-4 py-3 rounded-xl border transition-colors",
                                showFilters
                                    ? "bg-[hsl(var(--primary))] text-white border-transparent"
                                    : "border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))]"
                            )}
                        >
                            <Filter className="w-5 h-5" />
                            {activeFiltersCount > 0 && (
                                <span className="w-5 h-5 rounded-full bg-white text-[hsl(var(--primary))] text-xs flex items-center justify-center font-medium">
                                    {activeFiltersCount}
                                </span>
                            )}
                        </button>
                    </div>

                    {/* Filter Bar */}
                    <div className="flex flex-wrap items-center gap-3">
                        {/* Location Dropdown */}
                        <div className="relative group">
                            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))] transition-colors text-sm">
                                <MapPin className="w-4 h-4" />
                                <span>{selectedLocation}</span>
                                <ChevronDown className="w-4 h-4" />
                            </button>
                            <div className="absolute top-full left-0 mt-2 w-48 bg-[hsl(var(--card))] rounded-xl border border-[hsl(var(--border))] shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                                {locations.map((location) => (
                                    <button
                                        key={location}
                                        onClick={() => setSelectedLocation(location)}
                                        className={cn(
                                            "w-full text-left px-4 py-2 text-sm hover:bg-[hsl(var(--muted))] transition-colors first:rounded-t-xl last:rounded-b-xl",
                                            selectedLocation === location && "text-[hsl(var(--primary))] font-medium"
                                        )}
                                    >
                                        {location}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Category Pills */}
                        <div className="hidden lg:flex items-center gap-2 overflow-x-auto">
                            <button
                                onClick={() => setSelectedCategory(null)}
                                className={cn(
                                    "px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors",
                                    !selectedCategory
                                        ? "bg-[hsl(var(--primary))] text-white"
                                        : "bg-[hsl(var(--muted))] hover:bg-[hsl(var(--muted-foreground))/0.2]"
                                )}
                            >
                                {t("common.all", language) || "All"}
                            </button>
                            {categories.map((category) => (
                                <button
                                    key={category.id}
                                    onClick={() => setSelectedCategory(category.slug)}
                                    className={cn(
                                        "px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors",
                                        selectedCategory === category.slug
                                            ? "bg-[hsl(var(--primary))] text-white"
                                            : "bg-[hsl(var(--muted))] hover:bg-[hsl(var(--muted-foreground))/0.2]"
                                    )}
                                >
                                    {language === "hi" ? category.name_hi : category.name}
                                </button>
                            ))}
                        </div>

                        {/* Spacer */}
                        <div className="flex-1" />

                        {/* Sort & View */}
                        <div className="flex items-center gap-2">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="px-4 py-2 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--background))] text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                            >
                                {sortOptions.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>

                            <div className="hidden sm:flex items-center border border-[hsl(var(--border))] rounded-lg overflow-hidden">
                                <button
                                    onClick={() => setViewMode("grid")}
                                    className={cn(
                                        "p-2 transition-colors",
                                        viewMode === "grid"
                                            ? "bg-[hsl(var(--primary))] text-white"
                                            : "hover:bg-[hsl(var(--muted))]"
                                    )}
                                >
                                    <Grid3X3 className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={() => setViewMode("list")}
                                    className={cn(
                                        "p-2 transition-colors",
                                        viewMode === "list"
                                            ? "bg-[hsl(var(--primary))] text-white"
                                            : "hover:bg-[hsl(var(--muted))]"
                                    )}
                                >
                                    <List className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex gap-8">
                    {/* Sidebar Filters - Desktop */}
                    <aside className="hidden lg:block w-64 flex-shrink-0">
                        <div className="sticky top-40 space-y-6">
                            {/* Categories */}
                            <div className="bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))]">
                                <h3 className="font-semibold text-[hsl(var(--foreground))] mb-4 flex items-center gap-2">
                                    <SlidersHorizontal className="w-4 h-4" />
                                    {t("nav.categories", language)}
                                </h3>
                                <div className="space-y-2">
                                    {categories.map((category) => (
                                        <button
                                            key={category.id}
                                            onClick={() =>
                                                setSelectedCategory(
                                                    selectedCategory === category.slug ? null : category.slug
                                                )
                                            }
                                            className={cn(
                                                "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                                                selectedCategory === category.slug
                                                    ? "bg-[hsl(var(--primary))/0.1] text-[hsl(var(--primary))] font-medium"
                                                    : "hover:bg-[hsl(var(--muted))]"
                                            )}
                                        >
                                            {language === "hi" ? category.name_hi : category.name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Price Range */}
                            <div className="bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))]">
                                <h3 className="font-semibold text-[hsl(var(--foreground))] mb-4">
                                    {t("common.priceRange", language) || "Price Range"}
                                </h3>
                                <div className="space-y-2">
                                    {priceRanges.map((range) => (
                                        <button
                                            key={range.label}
                                            onClick={() => setSelectedPriceRange(range)}
                                            className={cn(
                                                "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                                                selectedPriceRange.label === range.label
                                                    ? "bg-[hsl(var(--primary))/0.1] text-[hsl(var(--primary))] font-medium"
                                                    : "hover:bg-[hsl(var(--muted))]"
                                            )}
                                        >
                                            {range.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Clear Filters */}
                            {activeFiltersCount > 0 && (
                                <button
                                    onClick={clearFilters}
                                    className="w-full py-3 rounded-xl border border-[hsl(var(--destructive))] text-[hsl(var(--destructive))] font-medium hover:bg-[hsl(var(--destructive))/0.1] transition-colors"
                                >
                                    {t("common.clearFilters", language) || "Clear All Filters"}
                                </button>
                            )}
                        </div>
                    </aside>

                    {/* Products Grid */}
                    <main className="flex-1">
                        {/* Results Count */}
                        <div className="flex items-center justify-between mb-6">
                            <p className="text-[hsl(var(--muted-foreground))]">
                                {t("common.showing", language) || "Showing"}{" "}
                                <span className="font-semibold text-[hsl(var(--foreground))]">{filteredProducts.length}</span>{" "}
                                {t("common.products", language) || "products"}
                            </p>
                            {activeFiltersCount > 0 && (
                                <button
                                    onClick={clearFilters}
                                    className="lg:hidden text-sm text-[hsl(var(--destructive))] font-medium"
                                >
                                    {t("common.clear", language)}
                                </button>
                            )}
                        </div>

                        {/* Products */}
                        {filteredProducts.length > 0 ? (
                            <div
                                className={cn(
                                    "grid gap-6",
                                    viewMode === "grid"
                                        ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
                                        : "grid-cols-1"
                                )}
                            >
                                {filteredProducts.map((product, index) => (
                                    <motion.div
                                        key={product.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                    >
                                        <ProductCard product={product} />
                                    </motion.div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20">
                                <div className="w-24 h-24 rounded-full bg-[hsl(var(--muted))] flex items-center justify-center mx-auto mb-6">
                                    <Search className="w-10 h-10 text-[hsl(var(--muted-foreground))]" />
                                </div>
                                <h3 className="text-xl font-semibold text-[hsl(var(--foreground))] mb-2">
                                    {t("common.noResults", language)}
                                </h3>
                                <p className="text-[hsl(var(--muted-foreground))] mb-6">
                                    {t("common.tryAdjustingSearch", language) || "Try adjusting your search or filters to find what you're looking for."}
                                </p>
                                <button
                                    onClick={clearFilters}
                                    className="btn-primary"
                                >
                                    {t("common.clearFilters", language) || "Clear All Filters"}
                                </button>
                            </div>
                        )}
                    </main>
                </div>
            </div>

            {/* Mobile Filters Drawer */}
            {showFilters && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 lg:hidden"
                >
                    <div
                        className="absolute inset-0 bg-black/50"
                        onClick={() => setShowFilters(false)}
                    />
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        className="absolute right-0 top-0 bottom-0 w-80 bg-[hsl(var(--card))] p-6 overflow-y-auto"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-semibold">{t("common.filter", language)}</h2>
                            <button onClick={() => setShowFilters(false)}>
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Categories */}
                        <div className="mb-6">
                            <h3 className="font-semibold mb-3">{t("nav.categories", language)}</h3>
                            <div className="space-y-2">
                                {categories.map((category) => (
                                    <button
                                        key={category.id}
                                        onClick={() =>
                                            setSelectedCategory(
                                                selectedCategory === category.slug ? null : category.slug
                                            )
                                        }
                                        className={cn(
                                            "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                                            selectedCategory === category.slug
                                                ? "bg-[hsl(var(--primary))/0.1] text-[hsl(var(--primary))] font-medium"
                                                : "hover:bg-[hsl(var(--muted))]"
                                        )}
                                    >
                                        {language === "hi" ? category.name_hi : category.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Price Range */}
                        <div className="mb-6">
                            <h3 className="font-semibold mb-3">{t("common.priceRange", language) || "Price Range"}</h3>
                            <div className="space-y-2">
                                {priceRanges.map((range) => (
                                    <button
                                        key={range.label}
                                        onClick={() => setSelectedPriceRange(range)}
                                        className={cn(
                                            "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                                            selectedPriceRange.label === range.label
                                                ? "bg-[hsl(var(--primary))/0.1] text-[hsl(var(--primary))] font-medium"
                                                : "hover:bg-[hsl(var(--muted))]"
                                        )}
                                    >
                                        {range.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Apply Button */}
                        <button
                            onClick={() => setShowFilters(false)}
                            className="w-full btn-primary"
                        >
                            {t("common.apply", language)}
                        </button>
                    </motion.div>
                </motion.div>
            )}
        </div>
    );
}
