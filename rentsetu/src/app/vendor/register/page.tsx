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
    User,
    Phone,
    Building,
    ArrowRight,
    Loader2,
    CheckCircle2,
    MapPin,
    IndianRupee,
    TrendingUp,
    Shield,
    Users,
} from "lucide-react";
import { cn, validateGSTIN, validatePincode } from "@/lib/utils";

const vendorSchema = z
    .object({
        fullName: z.string().min(2, "Name must be at least 2 characters"),
        email: z.string().email("Please enter a valid email"),
        phone: z.string().regex(/^[6-9]\d{9}$/, "Please enter a valid Indian mobile number"),
        businessName: z.string().min(2, "Business name is required"),
        gstin: z
            .string()
            .optional()
            .refine(
                (val) => !val || validateGSTIN(val),
                "Please enter a valid GSTIN"
            ),
        city: z.string().min(2, "City is required"),
        state: z.string().min(2, "State is required"),
        pincode: z.string().refine(validatePincode, "Enter valid 6-digit pincode"),
        password: z.string().min(8, "Password must be at least 8 characters"),
        confirmPassword: z.string(),
        acceptTerms: z.boolean().refine((val) => val, "You must accept the terms"),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords don't match",
        path: ["confirmPassword"],
    });

type VendorFormData = z.infer<typeof vendorSchema>;

const vendorBenefits = [
    {
        icon: IndianRupee,
        title: "Earn Extra Income",
        description: "Turn your idle assets into a revenue stream",
    },
    {
        icon: Users,
        title: "Reach More Customers",
        description: "Access thousands of verified renters across India",
    },
    {
        icon: Shield,
        title: "Secure Transactions",
        description: "Verified customers and protected payments",
    },
    {
        icon: TrendingUp,
        title: "Grow Your Business",
        description: "Analytics and tools to scale your rental business",
    },
];

export default function VendorRegisterPage() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
    } = useForm<VendorFormData>({
        resolver: zodResolver(vendorSchema),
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

    const onSubmit = async (data: VendorFormData) => {
        setIsLoading(true);
        console.log("Vendor Registration:", data);
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setIsLoading(false);
        // Redirect to vendor dashboard or verification pending page
        router.push("/dashboard/vendor");
    };

    return (
        <div className="min-h-screen bg-[hsl(var(--background))]">
            <div className="flex flex-col lg:flex-row">
                {/* Left Side - Benefits */}
                <div className="lg:w-[45%] gradient-primary p-8 lg:p-12 lg:min-h-screen flex flex-col justify-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-20 right-20 w-40 h-40 rounded-full border-4 border-white" />
                        <div className="absolute bottom-20 left-20 w-60 h-60 rounded-full border-4 border-white" />
                    </div>

                    <div className="relative text-white max-w-md mx-auto lg:mx-0">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <h1 className="text-3xl lg:text-4xl font-bold mb-4">
                                Start Earning with RentSetu
                            </h1>
                            <p className="text-white/80 text-lg mb-8">
                                Join India&apos;s fastest-growing rental marketplace and turn your assets into income.
                            </p>
                        </motion.div>

                        <div className="grid sm:grid-cols-2 gap-6">
                            {vendorBenefits.map((benefit, index) => (
                                <motion.div
                                    key={benefit.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + index * 0.1 }}
                                    className="bg-white/10 backdrop-blur-sm rounded-xl p-4"
                                >
                                    <benefit.icon className="w-8 h-8 mb-3" />
                                    <h3 className="font-semibold mb-1">{benefit.title}</h3>
                                    <p className="text-sm text-white/70">{benefit.description}</p>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="mt-8 flex items-center gap-4"
                        >
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4].map((i) => (
                                    <div
                                        key={i}
                                        className="w-10 h-10 rounded-full bg-white/20 border-2 border-white flex items-center justify-center text-sm font-medium"
                                    >
                                        V{i}
                                    </div>
                                ))}
                            </div>
                            <div>
                                <p className="font-semibold">500+ Vendors</p>
                                <p className="text-sm text-white/70">Already earning with us</p>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Right Side - Form */}
                <div className="flex-1 flex items-center justify-center px-4 py-8 lg:py-12">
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
                            <h2 className="text-3xl font-bold text-[hsl(var(--foreground))] mb-2">
                                Vendor Registration
                            </h2>
                            <p className="text-[hsl(var(--muted-foreground))]">
                                Create your vendor account to start listing products
                            </p>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            {/* Full Name & Business Name */}
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Full Name</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[hsl(var(--muted-foreground))]" />
                                        <input
                                            type="text"
                                            placeholder="Your full name"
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

                                <div>
                                    <label className="block text-sm font-medium mb-2">Business Name</label>
                                    <div className="relative">
                                        <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[hsl(var(--muted-foreground))]" />
                                        <input
                                            type="text"
                                            placeholder="Your business name"
                                            {...register("businessName")}
                                            className={cn(
                                                "w-full pl-12 pr-4 py-3 rounded-xl border bg-[hsl(var(--card))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] transition-all",
                                                errors.businessName
                                                    ? "border-[hsl(var(--destructive))]"
                                                    : "border-[hsl(var(--border))]"
                                            )}
                                        />
                                    </div>
                                    {errors.businessName && (
                                        <p className="text-sm text-[hsl(var(--destructive))] mt-1">
                                            {errors.businessName.message}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Email & Phone */}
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

                            {/* GSTIN */}
                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    GSTIN <span className="text-[hsl(var(--muted-foreground))]">(Optional - for GST invoices)</span>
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

                            {/* Location */}
                            <div className="grid sm:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">City</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[hsl(var(--muted-foreground))]" />
                                        <input
                                            type="text"
                                            placeholder="City"
                                            {...register("city")}
                                            className={cn(
                                                "w-full pl-12 pr-4 py-3 rounded-xl border bg-[hsl(var(--card))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] transition-all",
                                                errors.city
                                                    ? "border-[hsl(var(--destructive))]"
                                                    : "border-[hsl(var(--border))]"
                                            )}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">State</label>
                                    <input
                                        type="text"
                                        placeholder="State"
                                        {...register("state")}
                                        className={cn(
                                            "w-full px-4 py-3 rounded-xl border bg-[hsl(var(--card))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] transition-all",
                                            errors.state
                                                ? "border-[hsl(var(--destructive))]"
                                                : "border-[hsl(var(--border))]"
                                        )}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">Pincode</label>
                                    <input
                                        type="text"
                                        placeholder="110001"
                                        maxLength={6}
                                        {...register("pincode")}
                                        className={cn(
                                            "w-full px-4 py-3 rounded-xl border bg-[hsl(var(--card))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] transition-all",
                                            errors.pincode
                                                ? "border-[hsl(var(--destructive))]"
                                                : "border-[hsl(var(--border))]"
                                        )}
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Password</label>
                                    <div className="relative">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[hsl(var(--muted-foreground))]" />
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Create password"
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
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">Confirm Password</label>
                                    <div className="relative">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[hsl(var(--muted-foreground))]" />
                                        <input
                                            type={showConfirmPassword ? "text" : "password"}
                                            placeholder="Confirm password"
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
                                        Vendor Terms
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
                                        Register as Vendor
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

                        {/* Customer Signup Link */}
                        <p className="text-center mt-3 text-[hsl(var(--muted-foreground))]">
                            Want to rent instead?{" "}
                            <Link
                                href="/signup"
                                className="text-[hsl(var(--primary))] font-medium hover:underline"
                            >
                                Sign up as Customer
                            </Link>
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
