"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
    Mail,
    Lock,
    Eye,
    EyeOff,
    User,
    Phone,
    Building,
    ArrowRight,
    Loader2,
    CheckCircle2,
} from "lucide-react";
import { cn, validateGSTIN } from "@/lib/utils";

const signupSchema = z
    .object({
        fullName: z.string().min(2, "Name must be at least 2 characters"),
        email: z.string().email("Please enter a valid email"),
        phone: z.string().regex(/^[6-9]\d{9}$/, "Please enter a valid Indian mobile number"),
        companyName: z.string().optional(),
        gstin: z
            .string()
            .optional()
            .refine(
                (val) => !val || validateGSTIN(val),
                "Please enter a valid GSTIN"
            ),
        password: z.string().min(8, "Password must be at least 8 characters"),
        confirmPassword: z.string(),
        acceptTerms: z.boolean().refine((val) => val, "You must accept the terms"),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords don't match",
        path: ["confirmPassword"],
    });

type SignupFormData = z.infer<typeof signupSchema>;

export default function SignupPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [userType, setUserType] = useState<"customer" | "vendor">("customer");

    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
    } = useForm<SignupFormData>({
        resolver: zodResolver(signupSchema),
        defaultValues: {
            acceptTerms: false,
        },
    });

    const password = watch("password", "");

    const passwordStrength = () => {
        let strength = 0;
        if (password.length >= 8) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        return strength;
    };

    const getStrengthColor = () => {
        const strength = passwordStrength();
        if (strength <= 2) return "bg-red-500";
        if (strength <= 3) return "bg-yellow-500";
        return "bg-green-500";
    };

    const onSubmit = async (data: SignupFormData) => {
        setIsLoading(true);
        console.log("Signup data:", { ...data, userType });
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen bg-[hsl(var(--background))] flex">
            {/* Left Side - Image/Branding - Orange Gradient */}
            <div className="hidden lg:flex lg:w-[45%] gradient-primary items-center justify-center p-12 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-20 right-20 w-40 h-40 rounded-full border-4 border-white" />
                    <div className="absolute bottom-20 left-20 w-60 h-60 rounded-full border-4 border-white" />
                </div>

                <div className="relative text-center text-white max-w-md">
                    <h2 className="text-4xl font-bold mb-6">
                        Join RentSetu Today
                    </h2>
                    <p className="text-white/80 text-lg mb-8">
                        Start your rental journey with India&apos;s most trusted platform.
                        Whether you want to rent or become a vendor, we&apos;ve got you covered.
                    </p>

                    {/* Benefits */}
                    <div className="space-y-4 text-left">
                        {[
                            "Access 10,000+ products across India",
                            "100% verified vendors & secure payments",
                            "Free GST invoices on all orders",
                            "24/7 customer support via WhatsApp",
                        ].map((benefit, index) => (
                            <div key={index} className="flex items-center gap-3">
                                <CheckCircle2 className="w-5 h-5 text-green-300 flex-shrink-0" />
                                <span className="text-white/90">{benefit}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex-1 flex items-center justify-center px-4 py-8 overflow-y-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-lg"
                >
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 mb-6">
                        <div className="w-10 h-10 relative rounded-xl overflow-hidden">
                            <Image
                                src="/logo.jpg"
                                alt="RentSetu Logo"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <span className="font-bold text-2xl">RentSetu</span>
                    </Link>

                    {/* Header */}
                    <div className="mb-6">
                        <h1 className="text-3xl font-bold text-[hsl(var(--foreground))] mb-2">
                            Create Account
                        </h1>
                        <p className="text-[hsl(var(--muted-foreground))]">
                            Join thousands of users already renting on RentSetu
                        </p>
                    </div>

                    {/* User Type Toggle */}
                    <div className="flex gap-2 p-1 bg-[hsl(var(--muted))] rounded-xl mb-6">
                        <button
                            type="button"
                            onClick={() => setUserType("customer")}
                            className={cn(
                                "flex-1 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2",
                                userType === "customer"
                                    ? "bg-[hsl(var(--card))] text-[hsl(var(--foreground))] shadow"
                                    : "text-[hsl(var(--muted-foreground))]"
                            )}
                        >
                            <User className="w-4 h-4" />
                            I want to Rent
                        </button>
                        <button
                            type="button"
                            onClick={() => setUserType("vendor")}
                            className={cn(
                                "flex-1 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2",
                                userType === "vendor"
                                    ? "bg-[hsl(var(--card))] text-[hsl(var(--foreground))] shadow"
                                    : "text-[hsl(var(--muted-foreground))]"
                            )}
                        >
                            <Building className="w-4 h-4" />
                            I want to List
                        </button>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        {/* Full Name */}
                        <div>
                            <label className="block text-sm font-medium mb-2">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[hsl(var(--muted-foreground))]" />
                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    {...register("fullName")}
                                    className={cn(
                                        "w-full pl-12 pr-4 py-3 rounded-xl border bg-[hsl(var(--card))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] transition-all",
                                        errors.fullName
                                            ? "border-[hsl(var(--destructive))]"
                                            : "border-[hsl(var(--border))]"
                                    )}
                                />
                            </div>
                            {errors.fullName && (
                                <p className="text-sm text-[hsl(var(--destructive))] mt-1">
                                    {errors.fullName.message}
                                </p>
                            )}
                        </div>

                        {/* Email & Phone Row */}
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-2">Email</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[hsl(var(--muted-foreground))]" />
                                    <input
                                        type="email"
                                        placeholder="you@example.com"
                                        {...register("email")}
                                        className={cn(
                                            "w-full pl-12 pr-4 py-3 rounded-xl border bg-[hsl(var(--card))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] transition-all",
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

                            <div>
                                <label className="block text-sm font-medium mb-2">Mobile</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))] text-sm font-medium">
                                        +91
                                    </span>
                                    <input
                                        type="tel"
                                        placeholder="9876543210"
                                        maxLength={10}
                                        {...register("phone")}
                                        className={cn(
                                            "w-full pl-14 pr-4 py-3 rounded-xl border bg-[hsl(var(--card))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] transition-all",
                                            errors.phone
                                                ? "border-[hsl(var(--destructive))]"
                                                : "border-[hsl(var(--border))]"
                                        )}
                                    />
                                </div>
                                {errors.phone && (
                                    <p className="text-sm text-[hsl(var(--destructive))] mt-1">
                                        {errors.phone.message}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Vendor Fields */}
                        {userType === "vendor" && (
                            <>
                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Business Name
                                    </label>
                                    <div className="relative">
                                        <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[hsl(var(--muted-foreground))]" />
                                        <input
                                            type="text"
                                            placeholder="Your business name"
                                            {...register("companyName")}
                                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] transition-all"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        GSTIN <span className="text-[hsl(var(--muted-foreground))]">(Optional)</span>
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="27AABCU9603R1ZM"
                                        maxLength={15}
                                        {...register("gstin")}
                                        className={cn(
                                            "w-full px-4 py-3 rounded-xl border bg-[hsl(var(--card))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] transition-all uppercase",
                                            errors.gstin
                                                ? "border-[hsl(var(--destructive))]"
                                                : "border-[hsl(var(--border))]"
                                        )}
                                    />
                                    {errors.gstin && (
                                        <p className="text-sm text-[hsl(var(--destructive))] mt-1">
                                            {errors.gstin.message}
                                        </p>
                                    )}
                                </div>
                            </>
                        )}

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium mb-2">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[hsl(var(--muted-foreground))]" />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Create a strong password"
                                    {...register("password")}
                                    className={cn(
                                        "w-full pl-12 pr-12 py-3 rounded-xl border bg-[hsl(var(--card))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] transition-all",
                                        errors.password
                                            ? "border-[hsl(var(--destructive))]"
                                            : "border-[hsl(var(--border))]"
                                    )}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                            {/* Password Strength */}
                            {password && (
                                <div className="mt-2">
                                    <div className="flex gap-1">
                                        {[1, 2, 3, 4, 5].map((i) => (
                                            <div
                                                key={i}
                                                className={cn(
                                                    "h-1 flex-1 rounded-full transition-colors",
                                                    i <= passwordStrength()
                                                        ? getStrengthColor()
                                                        : "bg-[hsl(var(--muted))]"
                                                )}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                            {errors.password && (
                                <p className="text-sm text-[hsl(var(--destructive))] mt-1">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="block text-sm font-medium mb-2">Confirm Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[hsl(var(--muted-foreground))]" />
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="Confirm your password"
                                    {...register("confirmPassword")}
                                    className={cn(
                                        "w-full pl-12 pr-12 py-3 rounded-xl border bg-[hsl(var(--card))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] transition-all",
                                        errors.confirmPassword
                                            ? "border-[hsl(var(--destructive))]"
                                            : "border-[hsl(var(--border))]"
                                    )}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]"
                                >
                                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                            {errors.confirmPassword && (
                                <p className="text-sm text-[hsl(var(--destructive))] mt-1">
                                    {errors.confirmPassword.message}
                                </p>
                            )}
                        </div>

                        {/* Terms */}
                        <div className="flex items-start gap-3">
                            <input
                                type="checkbox"
                                id="terms"
                                {...register("acceptTerms")}
                                className="w-5 h-5 rounded border-[hsl(var(--border))] mt-0.5"
                            />
                            <label htmlFor="terms" className="text-sm text-[hsl(var(--muted-foreground))]">
                                I agree to the{" "}
                                <Link href="/terms" className="text-[hsl(var(--primary))] hover:underline">
                                    Terms of Service
                                </Link>{" "}
                                and{" "}
                                <Link href="/privacy" className="text-[hsl(var(--primary))] hover:underline">
                                    Privacy Policy
                                </Link>
                            </label>
                        </div>
                        {errors.acceptTerms && (
                            <p className="text-sm text-[hsl(var(--destructive))]">
                                {errors.acceptTerms.message}
                            </p>
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-70"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Creating account...
                                </>
                            ) : (
                                <>
                                    Create Account
                                    <ArrowRight className="w-5 h-5" />
                                </>
                            )}
                        </button>
                    </form>

                    {/* Login Link */}
                    <p className="text-center mt-6 text-[hsl(var(--muted-foreground))]">
                        Already have an account?{" "}
                        <Link
                            href="/login"
                            className="text-[hsl(var(--primary))] font-medium hover:underline"
                        >
                            Sign in
                        </Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
