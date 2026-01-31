"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
    ArrowLeft,
    MapPin,
    CreditCard,
    Smartphone,
    Building2,
    Banknote,
    CheckCircle2,
    Shield,
    Clock,
    Loader2,
    QrCode,
    Copy,
    Check,
} from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { formatPrice, calculateGST, validatePincode, cn } from "@/lib/utils";

const addressSchema = z.object({
    fullName: z.string().min(2, "Name is required"),
    phone: z.string().regex(/^[6-9]\d{9}$/, "Enter valid mobile number"),
    addressLine1: z.string().min(5, "Address is required"),
    addressLine2: z.string().optional(),
    city: z.string().min(2, "City is required"),
    state: z.string().min(2, "State is required"),
    pincode: z.string().refine(validatePincode, "Enter valid 6-digit pincode"),
    gstin: z.string().optional(),
});

type AddressFormData = z.infer<typeof addressSchema>;

const paymentMethods = [
    {
        id: "upi",
        name: "UPI Payment",
        nameHi: "UPI भुगतान",
        icon: Smartphone,
        description: "PhonePe, Google Pay, Paytm",
        free: true,
    },
    {
        id: "qr",
        name: "Scan QR Code",
        nameHi: "QR कोड स्कैन करें",
        icon: QrCode,
        description: "Scan and pay instantly",
        free: true,
    },
    {
        id: "bank",
        name: "Bank Transfer",
        nameHi: "बैंक ट्रांसफर",
        icon: Building2,
        description: "NEFT / RTGS / IMPS",
        free: true,
    },
    {
        id: "cod",
        name: "Cash on Pickup",
        nameHi: "पिकअप पर नकद",
        icon: Banknote,
        description: "Pay when you pickup",
        free: true,
    },
];

const bankDetails = {
    accountName: "RentSetu Pvt Ltd",
    accountNumber: "1234567890123456",
    ifscCode: "HDFC0001234",
    bankName: "HDFC Bank",
    branch: "Connaught Place, New Delhi",
};

const vendorUPI = "rentsetu@paytm";

export default function CheckoutPage() {
    const { items, getSubtotal, clearCart } = useCartStore();
    const [step, setStep] = useState<"address" | "payment" | "confirmation">("address");
    const [selectedPayment, setSelectedPayment] = useState("upi");
    const [isLoading, setIsLoading] = useState(false);
    const [copied, setCopied] = useState<string | null>(null);
    const [utrNumber, setUtrNumber] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
    } = useForm<AddressFormData>({
        resolver: zodResolver(addressSchema),
    });

    const customerState = watch("state") || "Delhi";
    const subtotal = getSubtotal();
    const gst = calculateGST(subtotal, "Delhi", customerState);
    const securityDeposit = items.reduce(
        (total, item) => total + item.product.security_deposit * item.quantity,
        0
    );
    const grandTotal = gst.total + securityDeposit;

    const copyToClipboard = (text: string, field: string) => {
        navigator.clipboard.writeText(text);
        setCopied(field);
        setTimeout(() => setCopied(null), 2000);
    };

    const onAddressSubmit = async (data: AddressFormData) => {
        console.log("Address:", data);
        setStep("payment");
    };

    const handlePaymentSubmit = async () => {
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setIsLoading(false);
        setStep("confirmation");
        clearCart();
    };

    if (items.length === 0 && step !== "confirmation") {
        return (
            <div className="min-h-screen bg-[hsl(var(--background))] flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4 text-[hsl(var(--foreground))]">Your cart is empty</h2>
                    <Link href="/products" className="btn-secondary">
                        Browse Products
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[hsl(var(--background))]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 pt-24">
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                    <Link
                        href="/cart"
                        className="p-2 rounded-lg hover:bg-[hsl(var(--muted))] transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5 text-[hsl(var(--foreground))]" />
                    </Link>
                    <div>
                        <h1 className="text-2xl lg:text-3xl font-bold text-[hsl(var(--foreground))]">Checkout</h1>
                        <p className="text-[hsl(var(--muted-foreground))]">
                            Complete your rental order
                        </p>
                    </div>
                </div>

                {/* Progress Steps */}
                <div className="flex items-center justify-center mb-8">
                    {["Address", "Payment", "Confirmation"].map((s, index) => (
                        <div key={s} className="flex items-center">
                            <div
                                className={cn(
                                    "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors",
                                    (step === "address" && index === 0) ||
                                        (step === "payment" && index === 1) ||
                                        (step === "confirmation" && index === 2)
                                        ? "bg-[hsl(var(--primary))] text-white"
                                        : index <
                                            (step === "payment" ? 1 : step === "confirmation" ? 2 : 0)
                                            ? "bg-[hsl(var(--primary))] text-white"
                                            : "bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))]"
                                )}
                            >
                                {index <
                                    (step === "payment" ? 1 : step === "confirmation" ? 2 : 0) ? (
                                    <CheckCircle2 className="w-4 h-4" />
                                ) : (
                                    <span>{index + 1}</span>
                                )}
                                <span className="hidden sm:inline">{s}</span>
                            </div>
                            {index < 2 && (
                                <div
                                    className={cn(
                                        "w-12 h-0.5 mx-2",
                                        index <
                                            (step === "payment" ? 1 : step === "confirmation" ? 2 : 0)
                                            ? "bg-[hsl(var(--primary))]"
                                            : "bg-[hsl(var(--muted))]"
                                    )}
                                />
                            )}
                        </div>
                    ))}
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        {/* Address Step */}
                        {step === "address" && (
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))]"
                            >
                                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                                    <MapPin className="w-5 h-5 text-[hsl(var(--primary))]" />
                                    Delivery Address
                                </h2>

                                <form onSubmit={handleSubmit(onAddressSubmit)} className="space-y-4">
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Full Name</label>
                                            <input
                                                type="text"
                                                placeholder="Enter your name"
                                                {...register("fullName")}
                                                className={cn(
                                                    "w-full px-4 py-3 rounded-xl border bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]",
                                                    errors.fullName ? "border-red-500" : "border-[hsl(var(--border))]"
                                                )}
                                            />
                                            {errors.fullName && (
                                                <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
                                            )}
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Mobile Number</label>
                                            <div className="relative">
                                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]">
                                                    +91
                                                </span>
                                                <input
                                                    type="tel"
                                                    placeholder="9876543210"
                                                    maxLength={10}
                                                    {...register("phone")}
                                                    className={cn(
                                                        "w-full pl-14 pr-4 py-3 rounded-xl border bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]",
                                                        errors.phone ? "border-red-500" : "border-[hsl(var(--border))]"
                                                    )}
                                                />
                                            </div>
                                            {errors.phone && (
                                                <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">Address Line 1</label>
                                        <input
                                            type="text"
                                            placeholder="House/Flat No., Building Name"
                                            {...register("addressLine1")}
                                            className={cn(
                                                "w-full px-4 py-3 rounded-xl border bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]",
                                                errors.addressLine1 ? "border-red-500" : "border-[hsl(var(--border))]"
                                            )}
                                        />
                                        {errors.addressLine1 && (
                                            <p className="text-red-500 text-sm mt-1">{errors.addressLine1.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">Address Line 2</label>
                                        <input
                                            type="text"
                                            placeholder="Street, Area, Landmark"
                                            {...register("addressLine2")}
                                            className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                                        />
                                    </div>

                                    <div className="grid sm:grid-cols-3 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium mb-2">City</label>
                                            <input
                                                type="text"
                                                placeholder="City"
                                                {...register("city")}
                                                className={cn(
                                                    "w-full px-4 py-3 rounded-xl border bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]",
                                                    errors.city ? "border-red-500" : "border-[hsl(var(--border))]"
                                                )}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2">State</label>
                                            <select
                                                {...register("state")}
                                                className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                                            >
                                                <option value="">Select State</option>
                                                <option value="Delhi">Delhi</option>
                                                <option value="Maharashtra">Maharashtra</option>
                                                <option value="Karnataka">Karnataka</option>
                                                <option value="Tamil Nadu">Tamil Nadu</option>
                                                <option value="Gujarat">Gujarat</option>
                                                <option value="Rajasthan">Rajasthan</option>
                                                <option value="Uttar Pradesh">Uttar Pradesh</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Pincode</label>
                                            <input
                                                type="text"
                                                placeholder="110001"
                                                maxLength={6}
                                                {...register("pincode")}
                                                className={cn(
                                                    "w-full px-4 py-3 rounded-xl border bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]",
                                                    errors.pincode ? "border-red-500" : "border-[hsl(var(--border))]"
                                                )}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">
                                            GSTIN <span className="text-[hsl(var(--muted-foreground))]">(Optional - for GST invoice)</span>
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="27AABCU9603R1ZM"
                                            maxLength={15}
                                            {...register("gstin")}
                                            className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] uppercase"
                                        />
                                    </div>

                                    <button type="submit" className="w-full btn-primary mt-6">
                                        Continue to Payment
                                    </button>
                                </form>
                            </motion.div>
                        )}

                        {/* Payment Step */}
                        {step === "payment" && (
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="space-y-6"
                            >
                                <div className="bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))]">
                                    <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                                        <CreditCard className="w-5 h-5 text-[hsl(var(--primary))]" />
                                        Select Payment Method
                                    </h2>

                                    <div className="grid sm:grid-cols-2 gap-4">
                                        {paymentMethods.map((method) => (
                                            <button
                                                key={method.id}
                                                onClick={() => setSelectedPayment(method.id)}
                                                className={cn(
                                                    "p-4 rounded-xl border-2 text-left transition-all",
                                                    selectedPayment === method.id
                                                        ? "border-[hsl(var(--primary))] bg-[hsl(var(--primary))/0.05]"
                                                        : "border-[hsl(var(--border))] hover:border-[hsl(var(--primary))/0.5]"
                                                )}
                                            >
                                                <div className="flex items-start gap-3">
                                                    <div className={cn(
                                                        "p-2 rounded-lg",
                                                        selectedPayment === method.id
                                                            ? "bg-[hsl(var(--primary))] text-white"
                                                            : "bg-[hsl(var(--muted))]"
                                                    )}>
                                                        <method.icon className="w-5 h-5" />
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-2">
                                                            <p className="font-medium">{method.name}</p>
                                                            {method.free && (
                                                                <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700">
                                                                    FREE
                                                                </span>
                                                            )}
                                                        </div>
                                                        <p className="text-sm text-[hsl(var(--muted-foreground))]">
                                                            {method.description}
                                                        </p>
                                                    </div>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Payment Details */}
                                <div className="bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))]">
                                    {selectedPayment === "upi" && (
                                        <div className="text-center">
                                            <h3 className="font-semibold mb-4">Pay via UPI</h3>
                                            <div className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[hsl(var(--muted))] mb-4">
                                                <span className="font-mono text-lg">{vendorUPI}</span>
                                                <button
                                                    onClick={() => copyToClipboard(vendorUPI, "upi")}
                                                    className="p-1.5 rounded-lg hover:bg-[hsl(var(--background))]"
                                                >
                                                    {copied === "upi" ? (
                                                        <Check className="w-4 h-4 text-green-500" />
                                                    ) : (
                                                        <Copy className="w-4 h-4" />
                                                    )}
                                                </button>
                                            </div>
                                            <p className="text-sm text-[hsl(var(--muted-foreground))] mb-4">
                                                Open any UPI app (PhonePe, GPay, Paytm) and pay to the above UPI ID
                                            </p>
                                            <div className="max-w-xs mx-auto">
                                                <label className="block text-sm font-medium mb-2 text-left">
                                                    Enter UTR/Transaction ID after payment
                                                </label>
                                                <input
                                                    type="text"
                                                    placeholder="UTR Number: 416789234567"
                                                    value={utrNumber}
                                                    onChange={(e) => setUtrNumber(e.target.value)}
                                                    className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {selectedPayment === "qr" && (
                                        <div className="text-center">
                                            <h3 className="font-semibold mb-4">Scan QR Code to Pay</h3>
                                            <div className="w-48 h-48 mx-auto bg-white p-4 rounded-xl shadow-lg mb-4">
                                                <div className="w-full h-full bg-[hsl(var(--muted))] rounded flex items-center justify-center">
                                                    <QrCode className="w-24 h-24 text-[hsl(var(--muted-foreground))]" />
                                                </div>
                                            </div>
                                            <p className="text-sm text-[hsl(var(--muted-foreground))] mb-4">
                                                Scan with any UPI app to pay {formatPrice(grandTotal)}
                                            </p>
                                            <div className="max-w-xs mx-auto">
                                                <label className="block text-sm font-medium mb-2 text-left">
                                                    Enter UTR after payment
                                                </label>
                                                <input
                                                    type="text"
                                                    placeholder="UTR Number"
                                                    value={utrNumber}
                                                    onChange={(e) => setUtrNumber(e.target.value)}
                                                    className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {selectedPayment === "bank" && (
                                        <div>
                                            <h3 className="font-semibold mb-4 text-center">Bank Transfer Details</h3>
                                            <div className="space-y-3 max-w-md mx-auto">
                                                {Object.entries(bankDetails).map(([key, value]) => (
                                                    <div
                                                        key={key}
                                                        className="flex items-center justify-between p-3 rounded-lg bg-[hsl(var(--muted))]"
                                                    >
                                                        <div>
                                                            <p className="text-xs text-[hsl(var(--muted-foreground))] capitalize">
                                                                {key.replace(/([A-Z])/g, " $1")}
                                                            </p>
                                                            <p className="font-medium font-mono">{value}</p>
                                                        </div>
                                                        <button
                                                            onClick={() => copyToClipboard(value, key)}
                                                            className="p-2 rounded-lg hover:bg-[hsl(var(--background))]"
                                                        >
                                                            {copied === key ? (
                                                                <Check className="w-4 h-4 text-green-500" />
                                                            ) : (
                                                                <Copy className="w-4 h-4" />
                                                            )}
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="max-w-md mx-auto mt-4">
                                                <label className="block text-sm font-medium mb-2">
                                                    Enter UTR/Reference Number
                                                </label>
                                                <input
                                                    type="text"
                                                    placeholder="HDFC26012345678"
                                                    value={utrNumber}
                                                    onChange={(e) => setUtrNumber(e.target.value)}
                                                    className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {selectedPayment === "cod" && (
                                        <div className="text-center">
                                            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                                                <Banknote className="w-8 h-8 text-green-600" />
                                            </div>
                                            <h3 className="font-semibold mb-2">Pay Cash on Pickup</h3>
                                            <p className="text-[hsl(var(--muted-foreground))] max-w-sm mx-auto">
                                                Pay {formatPrice(grandTotal)} in cash when you pick up your rental items from the vendor.
                                            </p>
                                        </div>
                                    )}
                                </div>

                                <div className="flex gap-4">
                                    <button
                                        onClick={() => setStep("address")}
                                        className="btn-outline"
                                    >
                                        Back
                                    </button>
                                    <button
                                        onClick={handlePaymentSubmit}
                                        disabled={isLoading || ((selectedPayment !== "cod") && !utrNumber)}
                                        className="flex-1 btn-primary flex items-center justify-center gap-2 disabled:opacity-70"
                                    >
                                        {isLoading ? (
                                            <>
                                                <Loader2 className="w-5 h-5 animate-spin" />
                                                Processing...
                                            </>
                                        ) : (
                                            <>
                                                {selectedPayment === "cod" ? "Place Order" : "Confirm Payment"}
                                            </>
                                        )}
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* Confirmation Step */}
                        {step === "confirmation" && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-[hsl(var(--card))] rounded-2xl p-8 border border-[hsl(var(--border))] text-center"
                            >
                                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle2 className="w-10 h-10 text-green-600" />
                                </div>
                                <h2 className="text-2xl font-bold mb-2">Order Placed Successfully!</h2>
                                <p className="text-[hsl(var(--muted-foreground))] mb-6">
                                    Your order #RO-2026-{Math.floor(Math.random() * 1000).toString().padStart(3, "0")} has been placed.
                                    {selectedPayment !== "cod" && " We will verify your payment shortly."}
                                </p>

                                <div className="bg-[hsl(var(--muted))] rounded-xl p-4 mb-6 max-w-sm mx-auto">
                                    <p className="text-sm text-[hsl(var(--muted-foreground))]">
                                        You will receive confirmation via:
                                    </p>
                                    <div className="flex items-center justify-center gap-4 mt-2">
                                        <span className="text-sm font-medium">📧 Email</span>
                                        <span className="text-sm font-medium">📱 WhatsApp</span>
                                        <span className="text-sm font-medium">💬 SMS</span>
                                    </div>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <Link href="/orders" className="btn-primary">
                                        View My Orders
                                    </Link>
                                    <Link href="/products" className="btn-outline">
                                        Continue Shopping
                                    </Link>
                                </div>
                            </motion.div>
                        )}
                    </div>

                    {/* Order Summary Sidebar */}
                    {step !== "confirmation" && (
                        <div className="lg:col-span-1">
                            <div className="bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))] sticky top-24">
                                <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

                                {/* Items */}
                                <div className="space-y-4 pb-6 border-b border-[hsl(var(--border))]">
                                    {items.map((item) => (
                                        <div key={item.product.id} className="flex gap-3">
                                            <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                                                <Image
                                                    src={item.product.images[0]}
                                                    alt={item.product.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-medium text-sm line-clamp-1">{item.product.name}</p>
                                                <p className="text-xs text-[hsl(var(--muted-foreground))]">
                                                    {item.duration} {item.rate_type} × {item.quantity}
                                                </p>
                                                <p className="text-sm font-semibold text-[hsl(var(--primary))]">
                                                    {formatPrice(item.line_total)}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Totals */}
                                <div className="space-y-3 py-6 border-b border-[hsl(var(--border))]">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-[hsl(var(--muted-foreground))]">Subtotal</span>
                                        <span>{formatPrice(subtotal)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-[hsl(var(--muted-foreground))]">GST (18%)</span>
                                        <span>{formatPrice(gst.total - subtotal)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-[hsl(var(--muted-foreground))]">Security Deposit</span>
                                        <span>{formatPrice(securityDeposit)}</span>
                                    </div>
                                </div>

                                <div className="flex justify-between py-4">
                                    <span className="font-semibold text-lg">Total</span>
                                    <span className="font-bold text-2xl text-[hsl(var(--primary))]">
                                        {formatPrice(grandTotal)}
                                    </span>
                                </div>

                                {/* Trust */}
                                <div className="flex items-center justify-center gap-4 pt-4 text-xs text-[hsl(var(--muted-foreground))]">
                                    <div className="flex items-center gap-1">
                                        <Shield className="w-4 h-4" />
                                        Secure
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Clock className="w-4 h-4" />
                                        Fast Pickup
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
