"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
    Mail,
    Lock,
    Eye,
    EyeOff,
    Phone,
    ArrowRight,
    Loader2,
    Shield,
    User as UserIcon,
    Store,
    Terminal,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUserStore } from "@/store/user-store";
import { useLanguageStore } from "@/store/language-store";
import { t } from "@/lib/translations";
import { User, Vendor } from "@/types";

const loginSchema = z.object({
    email: z.string().email("Please enter a valid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [loginMethod, setLoginMethod] = useState<"email" | "phone">("email");

    const router = useRouter();
    const { login } = useUserStore();
    const { language } = useLanguageStore();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormData) => {
        setIsLoading(true);
        console.log("Login data:", data);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setIsLoading(false);
        // In a real app, this would validate against the backend
        // For now, we simulate a successful customer login
        handleDemoLogin("user");
    };

    const handleDemoLogin = async (role: "user" | "vendor" | "admin") => {
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const mockUser: User = {
            id: "demo-user-123",
            email: role === "admin" ? "admin@rentsetu.in" : role === "vendor" ? "vendor@rentsetu.in" : "customer@example.com",
            full_name: role === "admin" ? "System Admin" : role === "vendor" ? "Rajesh Electronics" : "Rahul Sharma",
            phone: "9876543210",
            created_at: new Date().toISOString(),
            role: role === "user" ? "customer" : role,
            preferred_language: "en",
        };

        let mockVendor: Vendor | null = null;
        let isAdmin = false;

        if (role === "vendor") {
            mockVendor = {
                id: "v1",
                user_id: mockUser.id,
                business_name: "Rajesh Electronics",
                description: "Best electronics rentals in Delhi",
                gstin: "27AABCU9603R1ZM",
                address: "Shop 12, Nehru Place",
                city: "New Delhi",
                state: "Delhi",
                pincode: "110019",
                is_verified: true,
                is_active: true,
            };
        } else if (role === "admin") {
            isAdmin = true;
        }

        login(mockUser, mockVendor, isAdmin);

        // Redirect based on role
        if (role === "vendor") {
            router.push("/dashboard/vendor");
        } else if (role === "admin") {
            router.push("/dashboard/admin");
        } else {
            router.push("/dashboard/user");
        }
    };

    return (
        <div className="min-h-screen bg-[hsl(var(--background))] flex">
            {/* Left Side - Form */}
            <div className="flex-1 flex items-center justify-center px-4 py-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-md"
                >
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 mb-8">
                        <div className="w-10 h-10 relative rounded-xl overflow-hidden">
                            <Image
                                src="/logo.jpg"
                                alt="RentSetu Logo"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <span className="font-bold text-2xl text-[hsl(var(--foreground))]">RentSetu</span>
                    </Link>

                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-[hsl(var(--foreground))] mb-2">
                            {t("auth.welcomeBack", language)}
                        </h1>
                        <p className="text-[hsl(var(--muted-foreground))]">
                            {t("auth.loginSubtitle", language)}
                        </p>
                    </div>

                    {/* Login Method Toggle */}
                    <div className="flex gap-2 p-1 bg-[hsl(var(--muted))] rounded-xl mb-6">
                        <button
                            type="button"
                            onClick={() => setLoginMethod("email")}
                            className={cn(
                                "flex-1 py-2.5 rounded-lg text-sm font-medium transition-all",
                                loginMethod === "email"
                                    ? "bg-[hsl(var(--card))] text-[hsl(var(--foreground))] shadow"
                                    : "text-[hsl(var(--muted-foreground))]"
                            )}
                        >
                            {t("auth.email", language)}
                        </button>
                        <button
                            type="button"
                            onClick={() => setLoginMethod("phone")}
                            className={cn(
                                "flex-1 py-2.5 rounded-lg text-sm font-medium transition-all",
                                loginMethod === "phone"
                                    ? "bg-[hsl(var(--card))] text-[hsl(var(--foreground))] shadow"
                                    : "text-[hsl(var(--muted-foreground))]"
                            )}
                        >
                            {t("auth.phoneOtp", language)}
                        </button>
                    </div>

                    {/* Demo Login Buttons */}
                    <div className="grid grid-cols-3 gap-3 mb-6">
                        <button
                            onClick={() => handleDemoLogin("user")}
                            className="flex flex-col items-center justify-center p-3 rounded-xl border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))] hover:border-[hsl(var(--primary))] transition-all group"
                        >
                            <UserIcon className="w-5 h-5 mb-2 text-[hsl(var(--muted-foreground))] group-hover:text-[hsl(var(--primary))]" />
                            <span className="text-xs font-medium">Demo User</span>
                        </button>
                        <button
                            onClick={() => handleDemoLogin("vendor")}
                            className="flex flex-col items-center justify-center p-3 rounded-xl border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))] hover:border-[hsl(var(--primary))] transition-all group"
                        >
                            <Store className="w-5 h-5 mb-2 text-[hsl(var(--muted-foreground))] group-hover:text-[hsl(var(--primary))]" />
                            <span className="text-xs font-medium">Demo Vendor</span>
                        </button>
                        <button
                            onClick={() => handleDemoLogin("admin")}
                            className="flex flex-col items-center justify-center p-3 rounded-xl border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))] hover:border-[hsl(var(--primary))] transition-all group"
                        >
                            <Shield className="w-5 h-5 mb-2 text-[hsl(var(--muted-foreground))] group-hover:text-[hsl(var(--primary))]" />
                            <span className="text-xs font-medium">Demo Admin</span>
                        </button>
                    </div>

                    {/* Credentials Highlight */}
                    <div className="mb-6 p-4 rounded-xl bg-[hsl(var(--muted))/0.5] border border-[hsl(var(--border))]">
                        <h3 className="text-xs font-semibold text-[hsl(var(--primary))] mb-2 uppercase tracking-wide">
                            Demo Credentials
                        </h3>
                        <div className="space-y-1.5 text-xs text-[hsl(var(--muted-foreground))]">
                            <div className="flex justify-between">
                                <span>User:</span>
                                <span className="font-mono text-[hsl(var(--foreground))]">customer@example.com</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Vendor:</span>
                                <span className="font-mono text-[hsl(var(--foreground))]">vendor@rentsetu.in</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Admin:</span>
                                <span className="font-mono text-[hsl(var(--foreground))]">admin@rentsetu.in</span>
                            </div>
                            <div className="pt-1 mt-1 border-t border-dashed border-[hsl(var(--border))] text-center text-[hsl(var(--muted-foreground))] opacity-75">
                                Password: Any 6+ characters
                            </div>
                        </div>
                    </div>

                    <div className="relative mb-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-[hsl(var(--border))]" />
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-4 bg-[hsl(var(--background))] text-[hsl(var(--muted-foreground))] uppercase text-xs font-semibold tracking-wider">
                                Or Login With
                            </span>
                        </div>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        {loginMethod === "email" ? (
                            <>
                                {/* Email Field */}
                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        {t("auth.email", language)}
                                    </label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[hsl(var(--muted-foreground))]" />
                                        <input
                                            type="email"
                                            placeholder={t("auth.emailPlaceholder", language)}
                                            {...register("email")}
                                            className={cn(
                                                "w-full pl-12 pr-4 py-3.5 rounded-xl border bg-[hsl(var(--card))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] transition-all",
                                                errors.email
                                                    ? "border-[hsl(var(--destructive))]"
                                                    : "border-[hsl(var(--border))]"
                                            )}
                                        />
                                    </div>
                                    {errors.email && (
                                        <p className="text-sm text-[hsl(var(--destructive))] mt-1">
                                            {errors.email.message}
                                        </p>
                                    )}
                                </div>

                                {/* Password Field */}
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <label className="text-sm font-medium">{t("auth.password", language)}</label>
                                        <Link
                                            href="/forgot-password"
                                            className="text-sm text-[hsl(var(--primary))] hover:underline"
                                        >
                                            {t("auth.forgotPassword", language)}
                                        </Link>
                                    </div>
                                    <div className="relative">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[hsl(var(--muted-foreground))]" />
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            placeholder="••••••••"
                                            {...register("password")}
                                            className={cn(
                                                "w-full pl-12 pr-12 py-3.5 rounded-xl border bg-[hsl(var(--card))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] transition-all",
                                                errors.password
                                                    ? "border-[hsl(var(--destructive))]"
                                                    : "border-[hsl(var(--border))]"
                                            )}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
                                        >
                                            {showPassword ? (
                                                <EyeOff className="w-5 h-5" />
                                            ) : (
                                                <Eye className="w-5 h-5" />
                                            )}
                                        </button>
                                    </div>
                                    {errors.password && (
                                        <p className="text-sm text-[hsl(var(--destructive))] mt-1">
                                            {errors.password.message}
                                        </p>
                                    )}
                                </div>
                            </>
                        ) : (
                            /* Phone OTP Login */
                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    {t("auth.mobile", language)}
                                </label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))] font-medium">
                                        +91
                                    </span>
                                    <input
                                        type="tel"
                                        placeholder="9876543210"
                                        maxLength={10}
                                        className="w-full pl-14 pr-4 py-3.5 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] transition-all"
                                    />
                                </div>
                                <p className="text-xs text-[hsl(var(--muted-foreground))] mt-2">
                                    We&apos;ll send you a 6-digit OTP to verify your number
                                </p>
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-70"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Please wait...
                                </>
                            ) : (
                                <>
                                    {loginMethod === "email" ? t("auth.signIn", language) : t("auth.sendOtp", language)}
                                    <ArrowRight className="w-5 h-5" />
                                </>
                            )}
                        </button>
                    </form>

                    {/* Sign Up Link */}
                    <p className="text-center mt-8 text-[hsl(var(--muted-foreground))]">
                        {t("auth.noAccount", language)}{" "}
                        <Link
                            href="/signup"
                            className="text-[hsl(var(--primary))] font-medium hover:underline"
                        >
                            {t("auth.signUpFree", language)}
                        </Link>
                    </p>
                </motion.div>
            </div>

            {/* Right Side - Image/Branding */}
            <div className="hidden lg:flex lg:flex-1 gradient-primary items-center justify-center p-12 relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-20 left-20 w-40 h-40 rounded-full border-4 border-white" />
                    <div className="absolute bottom-20 right-20 w-60 h-60 rounded-full border-4 border-white" />
                    <div className="absolute top-1/2 left-1/3 w-20 h-20 rounded-full bg-white/20" />
                </div>

                <div className="relative text-center text-white max-w-md">
                    <h2 className="text-4xl font-bold mb-6">
                        Rent Anything, Anytime
                    </h2>
                    <p className="text-white/80 text-lg mb-8">
                        Join 50,000+ customers who save money by renting instead of buying.
                        Access premium equipment without the premium price tag.
                    </p>
                    <div className="flex items-center justify-center gap-8">
                        <div className="text-center">
                            <p className="text-3xl font-bold">50K+</p>
                            <p className="text-white/70 text-sm">Happy Customers</p>
                        </div>
                        <div className="w-px h-12 bg-white/30" />
                        <div className="text-center">
                            <p className="text-3xl font-bold">10K+</p>
                            <p className="text-white/70 text-sm">Products</p>
                        </div>
                        <div className="w-px h-12 bg-white/30" />
                        <div className="text-center">
                            <p className="text-3xl font-bold">500+</p>
                            <p className="text-white/70 text-sm">Vendors</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
