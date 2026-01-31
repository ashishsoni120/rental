"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
    Menu,
    X,
    Search,
    ShoppingCart,
    User,
    ChevronDown,
    Globe,
    LogOut,
    LayoutDashboard,
} from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { useLanguageStore } from "@/store/language-store";
import { useUserStore } from "@/store/user-store";
import { t, Language } from "@/lib/translations";
import { cn } from "@/lib/utils";



export function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const [isLanguageOpen, setIsLanguageOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const router = useRouter();
    const { language, setLanguage } = useLanguageStore();
    const { user, isAuthenticated, logout } = useUserStore();
    const items = useCartStore((state) => state.items);
    const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

    const handleLanguageChange = (lang: Language) => {
        setLanguage(lang);
        setIsLanguageOpen(false);
    };

    const handleLogout = () => {
        logout();
        setIsProfileOpen(false);
        setIsMobileMenuOpen(false);
        router.push("/");
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[hsl(var(--background))/0.8] backdrop-blur-xl border-b border-[hsl(var(--border))]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 flex-shrink-0">
                        <div className="w-10 h-10 relative rounded-xl overflow-hidden">
                            <Image
                                src="/logo.jpg"
                                alt="RentSetu Logo"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <span className="font-bold text-xl hidden sm:block">RentSetu</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-6">
                        <Link
                            href="/"
                            className="text-sm font-medium text-[hsl(var(--foreground))] hover:text-[hsl(var(--primary))] transition-colors"
                        >
                            {t("nav.home", language)}
                        </Link>



                        <Link
                            href="/products"
                            className="text-sm font-medium text-[hsl(var(--foreground))] hover:text-[hsl(var(--primary))] transition-colors"
                        >
                            {t("nav.products", language)}
                        </Link>

                        <Link
                            href="/about"
                            className="text-sm font-medium text-[hsl(var(--foreground))] hover:text-[hsl(var(--primary))] transition-colors"
                        >
                            {t("nav.about", language)}
                        </Link>
                    </div>

                    {/* Right Section */}
                    <div className="flex items-center gap-2 sm:gap-4">
                        {/* Search */}
                        <button className="p-2 rounded-lg hover:bg-[hsl(var(--muted))] transition-colors">
                            <Search className="w-5 h-5" />
                        </button>

                        {/* Language Switcher */}
                        <div className="relative">
                            <button
                                onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                                className="flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-[hsl(var(--muted))] transition-colors"
                            >
                                <Globe className="w-4 h-4" />
                                <span className="text-sm font-medium hidden sm:block">
                                    {language === "en" ? "EN" : "हिं"}
                                </span>
                                <ChevronDown className="w-3 h-3" />
                            </button>

                            <AnimatePresence>
                                {isLanguageOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="absolute top-full right-0 mt-2 w-40 bg-[hsl(var(--card))] rounded-xl border border-[hsl(var(--border))] shadow-xl overflow-hidden"
                                    >
                                        <button
                                            onClick={() => handleLanguageChange("en")}
                                            className={cn(
                                                "w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-[hsl(var(--muted))] transition-colors",
                                                language === "en" && "bg-[hsl(var(--primary))/0.1] text-[hsl(var(--primary))]"
                                            )}
                                        >
                                            <span className="font-bold text-sm w-6">EN</span>
                                            <span className="text-sm font-medium">English</span>
                                        </button>
                                        <button
                                            onClick={() => handleLanguageChange("hi")}
                                            className={cn(
                                                "w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-[hsl(var(--muted))] transition-colors",
                                                language === "hi" && "bg-[hsl(var(--primary))/0.1] text-[hsl(var(--primary))]"
                                            )}
                                        >
                                            <span className="font-bold text-sm w-6">HI</span>
                                            <span className="text-sm font-medium">हिंदी</span>
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Cart */}
                        <Link
                            href="/cart"
                            className="relative p-2 rounded-lg hover:bg-[hsl(var(--muted))] transition-colors"
                        >
                            <ShoppingCart className="w-5 h-5" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full gradient-primary text-white text-xs flex items-center justify-center font-medium">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {/* Profile / Login */}
                        {isAuthenticated && user ? (
                            <div className="relative">
                                <button
                                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                                    className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[hsl(var(--muted))] transition-colors"
                                    title={user.full_name}
                                >
                                    <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-sm">
                                        {user.full_name?.[0]?.toUpperCase() || "U"}
                                    </div>
                                    <span className="text-sm font-medium max-w-[100px] truncate">{user.full_name.split(' ')[0]}</span>
                                    <ChevronDown className="w-4 h-4 text-[hsl(var(--muted-foreground))]" />
                                </button>

                                <AnimatePresence>
                                    {isProfileOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                            className="absolute top-full right-0 mt-2 w-56 bg-[hsl(var(--card))] rounded-xl border border-[hsl(var(--border))] shadow-xl overflow-hidden"
                                        >
                                            <div className="px-4 py-3 border-b border-[hsl(var(--border))] bg-[hsl(var(--muted))/0.5]">
                                                <p className="text-sm font-semibold truncate">{user.full_name}</p>
                                                <p className="text-xs text-[hsl(var(--muted-foreground))] truncate">{user.email}</p>
                                                <span className="inline-block mt-1 text-[10px] font-medium uppercase tracking-wider px-1.5 py-0.5 rounded bg-[hsl(var(--primary))/0.1] text-[hsl(var(--primary))]">
                                                    {user.role}
                                                </span>
                                            </div>

                                            <div className="p-1">
                                                <Link
                                                    href={user.role === "vendor" ? "/dashboard/vendor" : user.role === "admin" ? "/dashboard/admin" : "/dashboard/user"}
                                                    onClick={() => setIsProfileOpen(false)}
                                                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-[hsl(var(--muted))] transition-colors"
                                                >
                                                    <LayoutDashboard className="w-4 h-4 text-[hsl(var(--muted-foreground))]" />
                                                    Dashboard
                                                </Link>

                                                {user.role === "customer" && (
                                                    <Link
                                                        href="/orders"
                                                        onClick={() => setIsProfileOpen(false)}
                                                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-[hsl(var(--muted))] transition-colors"
                                                    >
                                                        <ShoppingCart className="w-4 h-4 text-[hsl(var(--muted-foreground))]" />
                                                        My Orders
                                                    </Link>
                                                )}

                                                <Link
                                                    href="/profile"
                                                    onClick={() => setIsProfileOpen(false)}
                                                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-[hsl(var(--muted))] transition-colors"
                                                >
                                                    <User className="w-4 h-4 text-[hsl(var(--muted-foreground))]" />
                                                    Profile Settings
                                                </Link>


                                                <button
                                                    onClick={handleLogout}
                                                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors text-left"
                                                >
                                                    <LogOut className="w-4 h-4" />
                                                    Logout
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : (
                            /* Login Button */
                            <Link
                                href="/login"
                                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-[hsl(var(--muted))] hover:bg-[hsl(var(--muted-foreground))/0.2] transition-colors"
                            >
                                <User className="w-4 h-4" />
                                <span className="text-sm font-medium">{t("nav.login", language)}</span>
                            </Link>
                        )}

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="lg:hidden p-2 rounded-lg hover:bg-[hsl(var(--muted))] transition-colors"
                        >
                            {isMobileMenuOpen ? (
                                <X className="w-5 h-5" />
                            ) : (
                                <Menu className="w-5 h-5" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-[hsl(var(--card))] border-b border-[hsl(var(--border))]"
                    >
                        <div className="px-4 py-4 space-y-2">
                            {/* User Info Mobile */}
                            {isAuthenticated && user && (
                                <div className="p-3 mb-2 rounded-xl bg-[hsl(var(--muted))] flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-bold">
                                        {user.full_name?.[0]?.toUpperCase() || "U"}
                                    </div>
                                    <div className="overflow-hidden">
                                        <p className="text-sm font-bold truncate">{user.full_name}</p>
                                        <p className="text-xs text-[hsl(var(--muted-foreground))] truncate">{user.email}</p>
                                    </div>
                                </div>
                            )}

                            <Link
                                href="/"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="block px-4 py-3 rounded-lg hover:bg-[hsl(var(--muted))] font-medium transition-colors"
                            >
                                {t("nav.home", language)}
                            </Link>
                            <Link
                                href="/products"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="block px-4 py-3 rounded-lg hover:bg-[hsl(var(--muted))] font-medium transition-colors"
                            >
                                {t("nav.products", language)}
                            </Link>



                            {isAuthenticated ? (
                                <>
                                    <Link
                                        href={user?.role === "vendor" ? "/dashboard/vendor" : user?.role === "admin" ? "/dashboard/admin" : "/dashboard/user"}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="block px-4 py-3 rounded-lg hover:bg-[hsl(var(--muted))] font-medium transition-colors"
                                    >
                                        Dashboard
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="w-full text-left block px-4 py-3 rounded-lg text-red-500 hover:bg-red-50 font-medium transition-colors"
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <Link
                                    href="/login"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="block px-4 py-3 rounded-lg bg-[hsl(var(--primary))] text-white font-medium text-center transition-colors"
                                >
                                    {t("nav.login", language)}
                                </Link>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
