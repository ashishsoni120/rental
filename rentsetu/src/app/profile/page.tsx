"use client";

import { useState } from "react";
import { useUserStore } from "@/store/user-store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { motion } from "framer-motion";
import {
    User,
    Mail,
    Phone,
    MapPin,
    Building2,
    Edit3,
    Save,
    X,
    Shield,
    Calendar,
    CreditCard,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
    const { user, isAuthenticated, updateUser } = useUserStore();
    const router = useRouter();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        full_name: "",
        email: "",
        phone: "",
        company_name: "",
        gstin: "",
    });

    useEffect(() => {
        if (!isAuthenticated) {
            router.push("/login");
        } else if (user) {
            setFormData({
                full_name: user.full_name || "",
                email: user.email || "",
                phone: user.phone || "",
                company_name: user.company_name || "",
                gstin: user.gstin || "",
            });
        }
    }, [isAuthenticated, user, router]);

    const handleSave = () => {
        if (user) {
            updateUser({
                ...user,
                ...formData,
            });
        }
        setIsEditing(false);
    };

    if (!isAuthenticated || !user) return null;

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800 p-8 pt-24">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white dark:bg-gray-800 rounded-2xl border border-blue-100 dark:border-blue-900 overflow-hidden shadow-lg"
                >
                    {/* Header - Blue Gradient */}
                    <div className="relative h-32 gradient-blue">
                        <div className="absolute -bottom-12 left-8">
                            <div className="w-24 h-24 rounded-2xl bg-white shadow-lg flex items-center justify-center text-4xl font-bold text-blue-600">
                                {user.full_name?.[0]?.toUpperCase() || "U"}
                            </div>
                        </div>
                    </div>

                    <div className="pt-16 px-8 pb-8">
                        <div className="flex items-start justify-between mb-8">
                            <div>
                                <h1 className="text-2xl font-bold">{user.full_name}</h1>
                                <p className="text-[hsl(var(--muted-foreground))]">{user.email}</p>
                                <div className="flex items-center gap-2 mt-2">
                                    <span className={cn(
                                        "px-2 py-1 rounded-full text-xs font-medium uppercase",
                                        user.role === "admin" ? "bg-purple-100 text-purple-700" :
                                            user.role === "vendor" ? "bg-blue-100 text-blue-700" :
                                                "bg-green-100 text-green-700"
                                    )}>
                                        {user.role}
                                    </span>
                                    <span className="flex items-center gap-1 text-xs text-green-600">
                                        <Shield className="w-3 h-3" />
                                        Verified
                                    </span>
                                </div>
                            </div>
                            {!isEditing ? (
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="btn-outline flex items-center gap-2"
                                >
                                    <Edit3 className="w-4 h-4" />
                                    Edit Profile
                                </button>
                            ) : (
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setIsEditing(false)}
                                        className="btn-outline flex items-center gap-2"
                                    >
                                        <X className="w-4 h-4" />
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleSave}
                                        className="btn-primary flex items-center gap-2"
                                    >
                                        <Save className="w-4 h-4" />
                                        Save
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Profile Form */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="flex items-center gap-2 text-sm font-medium mb-2">
                                    <User className="w-4 h-4 text-[hsl(var(--muted-foreground))]" />
                                    Full Name
                                </label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={formData.full_name}
                                        onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                                    />
                                ) : (
                                    <p className="px-4 py-3 rounded-xl bg-[hsl(var(--muted))]">{user.full_name || "-"}</p>
                                )}
                            </div>

                            <div>
                                <label className="flex items-center gap-2 text-sm font-medium mb-2">
                                    <Mail className="w-4 h-4 text-[hsl(var(--muted-foreground))]" />
                                    Email
                                </label>
                                {isEditing ? (
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                                    />
                                ) : (
                                    <p className="px-4 py-3 rounded-xl bg-[hsl(var(--muted))]">{user.email || "-"}</p>
                                )}
                            </div>

                            <div>
                                <label className="flex items-center gap-2 text-sm font-medium mb-2">
                                    <Phone className="w-4 h-4 text-[hsl(var(--muted-foreground))]" />
                                    Phone
                                </label>
                                {isEditing ? (
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                                    />
                                ) : (
                                    <p className="px-4 py-3 rounded-xl bg-[hsl(var(--muted))]">{user.phone || "-"}</p>
                                )}
                            </div>

                            <div>
                                <label className="flex items-center gap-2 text-sm font-medium mb-2">
                                    <Building2 className="w-4 h-4 text-[hsl(var(--muted-foreground))]" />
                                    Company Name
                                </label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={formData.company_name}
                                        onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                                    />
                                ) : (
                                    <p className="px-4 py-3 rounded-xl bg-[hsl(var(--muted))]">{user.company_name || "-"}</p>
                                )}
                            </div>

                            <div className="md:col-span-2">
                                <label className="flex items-center gap-2 text-sm font-medium mb-2">
                                    <CreditCard className="w-4 h-4 text-[hsl(var(--muted-foreground))]" />
                                    GSTIN (for GST Invoice)
                                </label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={formData.gstin}
                                        onChange={(e) => setFormData({ ...formData, gstin: e.target.value.toUpperCase() })}
                                        placeholder="27AABCU9603R1ZM"
                                        maxLength={15}
                                        className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] uppercase"
                                    />
                                ) : (
                                    <p className="px-4 py-3 rounded-xl bg-[hsl(var(--muted))]">{user.gstin || "Not provided"}</p>
                                )}
                            </div>
                        </div>

                        {/* Account Info */}
                        <div className="mt-8 pt-8 border-t border-[hsl(var(--border))]">
                            <h3 className="font-semibold mb-4">Account Information</h3>
                            <div className="grid md:grid-cols-3 gap-4 text-sm">
                                <div className="p-4 rounded-xl bg-[hsl(var(--muted))]">
                                    <p className="text-[hsl(var(--muted-foreground))]">Member Since</p>
                                    <p className="font-medium mt-1">January 2026</p>
                                </div>
                                <div className="p-4 rounded-xl bg-[hsl(var(--muted))]">
                                    <p className="text-[hsl(var(--muted-foreground))]">Total Orders</p>
                                    <p className="font-medium mt-1">15 orders</p>
                                </div>
                                <div className="p-4 rounded-xl bg-[hsl(var(--muted))]">
                                    <p className="text-[hsl(var(--muted-foreground))]">Preferred Language</p>
                                    <p className="font-medium mt-1">{user.preferred_language === "hi" ? "हिंदी" : "English"}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
