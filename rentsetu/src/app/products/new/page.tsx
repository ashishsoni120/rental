"use client";

import { useState } from "react";
import { useUserStore } from "@/store/user-store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
    ArrowLeft,
    Upload,
    Plus,
    X,
    Save,
    Loader2,
    Camera,
    IndianRupee,
    MapPin,
    Package,
} from "lucide-react";
import { cn } from "@/lib/utils";

const productSchema = z.object({
    name: z.string().min(3, "Product name must be at least 3 characters"),
    nameHi: z.string().optional(),
    description: z.string().min(20, "Description must be at least 20 characters"),
    category: z.string().min(1, "Select a category"),
    hourlyRate: z.string().optional(),
    dailyRate: z.string().min(1, "Daily rate is required"),
    weeklyRate: z.string().optional(),
    monthlyRate: z.string().optional(),
    securityDeposit: z.string().min(1, "Security deposit is required"),
    quantity: z.string().min(1, "Quantity is required"),
    city: z.string().min(2, "City is required"),
    state: z.string().min(2, "State is required"),
    pincode: z.string().regex(/^\d{6}$/, "Enter valid 6-digit pincode"),
});

type ProductFormData = z.infer<typeof productSchema>;

const categories = [
    { id: "cameras", name: "Cameras", nameHi: "कैमरा" },
    { id: "electronics", name: "Electronics", nameHi: "इलेक्ट्रॉनिक्स" },
    { id: "event-equipment", name: "Event Equipment", nameHi: "इवेंट उपकरण" },
    { id: "tools", name: "Tools", nameHi: "उपकरण" },
    { id: "furniture", name: "Furniture", nameHi: "फर्नीचर" },
    { id: "vehicles", name: "Vehicles", nameHi: "वाहन" },
];

export default function AddProductPage() {
    const { user, vendor, isAuthenticated } = useUserStore();
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [images, setImages] = useState<string[]>([]);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ProductFormData>({
        resolver: zodResolver(productSchema),
    });

    useEffect(() => {
        if (!isAuthenticated || !vendor) {
            router.push("/login");
        }
    }, [isAuthenticated, vendor, router]);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files) {
            Array.from(files).forEach((file) => {
                const reader = new FileReader();
                reader.onload = (event) => {
                    if (event.target?.result) {
                        setImages((prev) => [...prev, event.target!.result as string]);
                    }
                };
                reader.readAsDataURL(file);
            });
        }
    };

    const removeImage = (index: number) => {
        setImages((prev) => prev.filter((_, i) => i !== index));
    };

    const onSubmit = async (data: ProductFormData) => {
        setIsLoading(true);
        console.log("Product data:", data, images);
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setIsLoading(false);
        router.push("/dashboard/vendor");
    };

    if (!isAuthenticated || !vendor) return null;

    return (
        <div className="min-h-screen bg-[hsl(var(--background))] p-8 pt-24">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                    <Link
                        href="/dashboard/vendor"
                        className="p-2 rounded-lg hover:bg-[hsl(var(--muted))] transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold">Add New Product</h1>
                        <p className="text-[hsl(var(--muted-foreground))] mt-1">
                            List a new product for rent
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                    {/* Images */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))]"
                    >
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <Camera className="w-5 h-5 text-[hsl(var(--primary))]" />
                            Product Images
                        </h2>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {images.map((img, index) => (
                                <div key={index} className="relative aspect-square rounded-xl overflow-hidden bg-[hsl(var(--muted))]">
                                    <img src={img} alt="" className="w-full h-full object-cover" />
                                    <button
                                        type="button"
                                        onClick={() => removeImage(index)}
                                        className="absolute top-2 right-2 p-1 rounded-full bg-red-500 text-white"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                            {images.length < 4 && (
                                <label className="aspect-square rounded-xl border-2 border-dashed border-[hsl(var(--border))] flex flex-col items-center justify-center cursor-pointer hover:border-[hsl(var(--primary))] transition-colors">
                                    <Plus className="w-8 h-8 text-[hsl(var(--muted-foreground))]" />
                                    <span className="text-sm text-[hsl(var(--muted-foreground))] mt-2">Add Image</span>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        multiple
                                        onChange={handleImageUpload}
                                        className="hidden"
                                    />
                                </label>
                            )}
                        </div>
                    </motion.div>

                    {/* Basic Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))]"
                    >
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <Package className="w-5 h-5 text-[hsl(var(--primary))]" />
                            Basic Information
                        </h2>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium mb-2">Product Name (English)</label>
                                <input
                                    type="text"
                                    placeholder="e.g., Canon EOS R5 Camera"
                                    {...register("name")}
                                    className={cn(
                                        "w-full px-4 py-3 rounded-xl border bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]",
                                        errors.name ? "border-red-500" : "border-[hsl(var(--border))]"
                                    )}
                                />
                                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium mb-2">Product Name (Hindi) <span className="text-[hsl(var(--muted-foreground))]">- Optional</span></label>
                                <input
                                    type="text"
                                    placeholder="e.g., कैनन EOS R5 कैमरा"
                                    {...register("nameHi")}
                                    className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium mb-2">Description</label>
                                <textarea
                                    rows={4}
                                    placeholder="Describe your product in detail..."
                                    {...register("description")}
                                    className={cn(
                                        "w-full px-4 py-3 rounded-xl border bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] resize-none",
                                        errors.description ? "border-red-500" : "border-[hsl(var(--border))]"
                                    )}
                                />
                                {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">Category</label>
                                <select
                                    {...register("category")}
                                    className={cn(
                                        "w-full px-4 py-3 rounded-xl border bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]",
                                        errors.category ? "border-red-500" : "border-[hsl(var(--border))]"
                                    )}
                                >
                                    <option value="">Select Category</option>
                                    {categories.map((cat) => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                                {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category.message}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">Quantity Available</label>
                                <input
                                    type="number"
                                    min="1"
                                    placeholder="e.g., 5"
                                    {...register("quantity")}
                                    className={cn(
                                        "w-full px-4 py-3 rounded-xl border bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]",
                                        errors.quantity ? "border-red-500" : "border-[hsl(var(--border))]"
                                    )}
                                />
                                {errors.quantity && <p className="text-red-500 text-sm mt-1">{errors.quantity.message}</p>}
                            </div>
                        </div>
                    </motion.div>

                    {/* Pricing */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))]"
                    >
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <IndianRupee className="w-5 h-5 text-[hsl(var(--primary))]" />
                            Pricing (in ₹)
                        </h2>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-2">Hourly Rate <span className="text-[hsl(var(--muted-foreground))]">- Optional</span></label>
                                <input
                                    type="number"
                                    placeholder="e.g., 500"
                                    {...register("hourlyRate")}
                                    className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Daily Rate *</label>
                                <input
                                    type="number"
                                    placeholder="e.g., 3000"
                                    {...register("dailyRate")}
                                    className={cn(
                                        "w-full px-4 py-3 rounded-xl border bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]",
                                        errors.dailyRate ? "border-red-500" : "border-[hsl(var(--border))]"
                                    )}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Weekly Rate <span className="text-[hsl(var(--muted-foreground))]">- Optional</span></label>
                                <input
                                    type="number"
                                    placeholder="e.g., 18000"
                                    {...register("weeklyRate")}
                                    className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Monthly Rate <span className="text-[hsl(var(--muted-foreground))]">- Optional</span></label>
                                <input
                                    type="number"
                                    placeholder="e.g., 60000"
                                    {...register("monthlyRate")}
                                    className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                                />
                            </div>
                        </div>
                        <div className="mt-4">
                            <label className="block text-sm font-medium mb-2">Security Deposit *</label>
                            <input
                                type="number"
                                placeholder="e.g., 10000"
                                {...register("securityDeposit")}
                                className={cn(
                                    "w-full max-w-xs px-4 py-3 rounded-xl border bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]",
                                    errors.securityDeposit ? "border-red-500" : "border-[hsl(var(--border))]"
                                )}
                            />
                            {errors.securityDeposit && <p className="text-red-500 text-sm mt-1">{errors.securityDeposit.message}</p>}
                        </div>
                    </motion.div>

                    {/* Location */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))]"
                    >
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-[hsl(var(--primary))]" />
                            Pickup Location
                        </h2>
                        <div className="grid sm:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-2">City</label>
                                <input
                                    type="text"
                                    placeholder="e.g., New Delhi"
                                    {...register("city")}
                                    className={cn(
                                        "w-full px-4 py-3 rounded-xl border bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]",
                                        errors.city ? "border-red-500" : "border-[hsl(var(--border))]"
                                    )}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">State</label>
                                <input
                                    type="text"
                                    placeholder="e.g., Delhi"
                                    {...register("state")}
                                    className={cn(
                                        "w-full px-4 py-3 rounded-xl border bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]",
                                        errors.state ? "border-red-500" : "border-[hsl(var(--border))]"
                                    )}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Pincode</label>
                                <input
                                    type="text"
                                    placeholder="e.g., 110001"
                                    maxLength={6}
                                    {...register("pincode")}
                                    className={cn(
                                        "w-full px-4 py-3 rounded-xl border bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]",
                                        errors.pincode ? "border-red-500" : "border-[hsl(var(--border))]"
                                    )}
                                />
                            </div>
                        </div>
                    </motion.div>

                    {/* Submit */}
                    <div className="flex gap-4">
                        <Link href="/dashboard/vendor" className="btn-outline">
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="flex-1 btn-primary flex items-center justify-center gap-2"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Saving...
                                </>
                            ) : (
                                <>
                                    <Save className="w-5 h-5" />
                                    Save Product
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
