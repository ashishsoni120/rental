"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Camera,
  Laptop,
  Speaker,
  Wrench,
  Sofa,
  Car,
  ArrowRight,
  CheckCircle2,
  Star,
  Shield,
  Clock,
  IndianRupee,
  Users,
  Package,
  TrendingUp,
} from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { useLanguageStore } from "@/store/language-store";
import { t } from "@/lib/translations";
import { Product } from "@/types";

// Sample products data (will be replaced with Supabase data)
const featuredProducts: Product[] = [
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
];

const categoryIcons = [Camera, Laptop, Speaker, Wrench, Sofa, Car];
const categoryColors = [
  "from-orange-500 to-red-500",
  "from-blue-500 to-cyan-500",
  "from-purple-500 to-pink-500",
  "from-yellow-500 to-orange-500",
  "from-green-500 to-teal-500",
  "from-gray-600 to-gray-800",
];
const categorySlugs = ["cameras", "electronics", "event-equipment", "tools", "furniture", "vehicles"];
const categoryCounts = [234, 189, 156, 98, 145, 67];

const testimonials = [
  {
    name: "Rahul Sharma",
    nameHi: "राहुल शर्मा",
    role: "Photographer",
    roleHi: "फोटोग्राफर",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    content: "RentSetu helped me rent a Canon R5 for my wedding shoot. Seamless experience and great pricing!",
    contentHi: "RentSetu ने मुझे मेरे वेडिंग शूट के लिए Canon R5 किराए पर लेने में मदद की। बेहतरीन अनुभव और शानदार कीमत!",
    rating: 5,
  },
  {
    name: "Priya Patel",
    nameHi: "प्रिया पटेल",
    role: "Event Planner",
    roleHi: "इवेंट प्लानर",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
    content: "Best platform for event equipment rentals. The UPI payment option is so convenient!",
    contentHi: "इवेंट उपकरण किराए के लिए सबसे अच्छा प्लेटफॉर्म। UPI भुगतान विकल्प बहुत सुविधाजनक है!",
    rating: 5,
  },
  {
    name: "Amit Kumar",
    nameHi: "अमित कुमार",
    role: "YouTuber",
    roleHi: "यूट्यूबर",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
    content: "Rented a complete studio setup for my YouTube videos. Saved lakhs compared to buying!",
    contentHi: "मेरे YouTube वीडियो के लिए पूरा स्टूडियो सेटअप किराए पर लिया। खरीदने की तुलना में लाखों बचाए!",
    rating: 5,
  },
];

export default function HomePage() {
  const { language } = useLanguageStore();

  const categoryKeys = [
    "categories.cameras",
    "categories.electronics",
    "categories.eventEquipment",
    "categories.tools",
    "categories.furniture",
    "categories.vehicles",
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero py-20 lg:py-32">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[hsl(var(--primary))] rounded-full blur-[128px]" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[hsl(var(--secondary))] rounded-full blur-[128px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[hsl(var(--primary))/0.1] text-[hsl(var(--primary))] text-sm font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-[hsl(var(--primary))] animate-pulse" />
                {t("hero.badge", language)}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[hsl(var(--foreground))] leading-tight mb-6">
                {t("hero.title1", language)}
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--secondary))]">
                  {t("hero.title2", language)}
                </span>
              </h1>

              <p className="text-lg text-[hsl(var(--muted-foreground))] mb-8 max-w-lg">
                {t("hero.subtitle", language)}{" "}
                <span className="font-medium text-[hsl(var(--foreground))]">
                  {t("hero.trustedBy", language)}
                </span>
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link
                  href="/products"
                  className="btn-primary inline-flex items-center justify-center gap-2"
                >
                  {t("hero.exploreBtn", language)}
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/vendor/register"
                  className="btn-outline inline-flex items-center justify-center gap-2"
                >
                  {t("hero.vendorBtn", language)}
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-[hsl(var(--muted-foreground))]">
                    {t("hero.verifiedVendors", language)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-blue-500" />
                  <span className="text-sm text-[hsl(var(--muted-foreground))]">
                    {t("hero.securePayments", language)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <IndianRupee className="w-5 h-5 text-orange-500" />
                  <span className="text-sm text-[hsl(var(--muted-foreground))]">
                    {t("hero.bestPrices", language)}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right Content - Hero Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative aspect-square max-w-lg mx-auto">
                {/* Main Image */}
                <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
                    alt="Rental Equipment"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>

                {/* Floating Cards */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-4 -right-4 glass p-4 rounded-2xl shadow-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
                      <Camera className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">
                        {language === "en" ? "Camera Rental" : "कैमरा किराया"}
                      </p>
                      <p className="text-xs text-[hsl(var(--muted-foreground))]">
                        {language === "en" ? "From ₹500/day" : "₹500/दिन से"}
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                  className="absolute -bottom-4 -left-4 glass p-4 rounded-2xl shadow-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-orange-400 to-red-500"
                        />
                      ))}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">
                        {language === "en" ? "50K+ Users" : "50K+ उपयोगकर्ता"}
                      </p>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-[hsl(var(--card))] border-y border-[hsl(var(--border))]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: "50K+", key: "stats.happyCustomers", icon: Users },
              { value: "10K+", key: "stats.productsListed", icon: Package },
              { value: "₹2Cr+", key: "stats.rentalValue", icon: TrendingUp },
              { value: "500+", key: "stats.verifiedVendors", icon: Shield },
            ].map((stat, index) => (
              <motion.div
                key={stat.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl gradient-primary mb-3">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-[hsl(var(--foreground))]">{stat.value}</h3>
                <p className="text-sm text-[hsl(var(--muted-foreground))]">{t(stat.key, language)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-[hsl(var(--foreground))] mb-4">
              {t("categories.title", language)}
            </h2>
            <p className="text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto">
              {t("categories.subtitle", language)}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categoryKeys.map((key, index) => {
              const Icon = categoryIcons[index];
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Link
                    href={`/products?category=${categorySlugs[index]}`}
                    className="block group"
                  >
                    <div className="relative aspect-square rounded-2xl overflow-hidden bg-[hsl(var(--muted))] card-hover">
                      <div className={`absolute inset-0 bg-gradient-to-br ${categoryColors[index]} opacity-10 group-hover:opacity-20 transition-opacity`} />
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${categoryColors[index]} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <h3 className="font-semibold text-[hsl(var(--foreground))] text-center">
                          {t(key, language)}
                        </h3>
                        <p className="text-xs text-[hsl(var(--muted-foreground))]">
                          {categoryCounts[index]} {t("categories.items", language)}
                        </p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 lg:py-24 bg-[hsl(var(--muted))/0.3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-[hsl(var(--foreground))] mb-2">
                {t("featured.title", language)}
              </h2>
              <p className="text-[hsl(var(--muted-foreground))]">
                {t("featured.subtitle", language)}
              </p>
            </div>
            <Link
              href="/products"
              className="hidden sm:inline-flex items-center gap-2 text-[hsl(var(--primary))] font-medium hover:gap-3 transition-all"
            >
              {t("featured.viewAll", language)}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8 sm:hidden">
            <Link
              href="/products"
              className="btn-outline inline-flex items-center gap-2"
            >
              {t("featured.viewAll", language)}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-[hsl(var(--foreground))] mb-4">
              {t("howItWorks.title", language)}
            </h2>
            <p className="text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto">
              {t("howItWorks.subtitle", language)}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((step, index) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Connector Line */}
                {index < 3 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-[hsl(var(--primary))] to-transparent" />
                )}

                <div className="text-center">
                  <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-2xl gradient-primary mb-6 shadow-lg">
                    <span className="text-2xl font-bold text-white">{step}</span>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-white flex items-center justify-center shadow">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-[hsl(var(--foreground))] mb-2">
                    {t(`howItWorks.step${step}Title`, language)}
                  </h3>
                  <p className="text-[hsl(var(--muted-foreground))] text-sm">
                    {t(`howItWorks.step${step}Desc`, language)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 lg:py-24 bg-[hsl(var(--muted))/0.3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-[hsl(var(--foreground))] mb-4">
              {t("testimonials.title", language)}
            </h2>
            <p className="text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto">
              {t("testimonials.subtitle", language)}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))] card-hover"
              >
                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-[hsl(var(--foreground))] mb-6">
                  &ldquo;{language === "en" ? testimonial.content : testimonial.contentHi}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <Image
                    src={testimonial.image}
                    alt={language === "en" ? testimonial.name : testimonial.nameHi}
                    width={48}
                    height={48}
                    className="rounded-full"
                  />
                  <div>
                    <p className="font-semibold text-[hsl(var(--foreground))]">
                      {language === "en" ? testimonial.name : testimonial.nameHi}
                    </p>
                    <p className="text-sm text-[hsl(var(--muted-foreground))]">
                      {language === "en" ? testimonial.role : testimonial.roleHi}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 gradient-primary" />
            <div className="absolute inset-0 bg-black/20" />

            {/* Content */}
            <div className="relative py-16 lg:py-24 px-8 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                  {t("cta.title", language)}
                </h2>
                <p className="text-white/80 max-w-2xl mx-auto mb-8">
                  {t("cta.subtitle", language)}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/products"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-[hsl(var(--primary))] font-semibold hover:bg-white/90 transition-colors"
                  >
                    {t("cta.browseBtn", language)}
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link
                    href="/vendor/register"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-white text-white font-semibold hover:bg-white/10 transition-colors"
                  >
                    {t("cta.listBtn", language)}
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
