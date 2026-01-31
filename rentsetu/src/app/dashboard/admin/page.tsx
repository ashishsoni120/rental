"use client";

import { useState } from "react";
import { useUserStore } from "@/store/user-store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
    Users,
    Shield,
    AlertTriangle,
    CheckCircle,
    XCircle,
    Package,
    TrendingUp,
    IndianRupee,
    Eye,
    Search,
    Filter,
    BarChart3,
    Clock,
    Building2,
} from "lucide-react";
import { formatPrice, cn } from "@/lib/utils";

const mockVendors = [
    {
        id: "1",
        business_name: "ProGear Rentals",
        owner: "Rahul Sharma",
        city: "New Delhi",
        products: 24,
        revenue: 125000,
        status: "verified",
        joined: "2025-06-15",
    },
    {
        id: "2",
        business_name: "TechRent Pro",
        owner: "Priya Patel",
        city: "Mumbai",
        products: 18,
        revenue: 89000,
        status: "verified",
        joined: "2025-08-20",
    },
    {
        id: "3",
        business_name: "CameraHub",
        owner: "Amit Verma",
        city: "Bangalore",
        products: 12,
        revenue: 56000,
        status: "pending",
        joined: "2026-01-25",
    },
];

const mockPendingApprovals = [
    {
        id: "1",
        business_name: "EventPro Services",
        owner: "Vikram Singh",
        gstin: "27AABCU9603R1ZM",
        city: "Pune",
        docs: ["Business License", "GSTIN Certificate", "ID Proof"],
        submitted: "2 hours ago",
    },
    {
        id: "2",
        business_name: "Delhi Rentals Hub",
        owner: "Neha Gupta",
        gstin: "07AABCU9603R1ZP",
        city: "Delhi",
        docs: ["Business License", "GSTIN Certificate"],
        submitted: "5 hours ago",
    },
];

const mockUsers = [
    { id: "1", name: "Ravi Kumar", email: "ravi@email.com", orders: 12, joined: "2025-12-01" },
    { id: "2", name: "Sneha Reddy", email: "sneha@email.com", orders: 8, joined: "2026-01-05" },
    { id: "3", name: "Arjun Mehta", email: "arjun@email.com", orders: 5, joined: "2026-01-15" },
];

export default function AdminDashboard() {
    const { user, isAdmin, isAuthenticated } = useUserStore();
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<"overview" | "vendors" | "users" | "approvals">("overview");
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        if (!isAuthenticated) {
            router.push("/login");
        } else if (!isAdmin) {
            router.push("/");
        }
    }, [isAuthenticated, isAdmin, router]);

    if (!isAuthenticated || !isAdmin) return null;

    return (
        <div className="min-h-screen bg-[hsl(var(--background))]">
            <div className="flex">
                {/* Sidebar - Theme Light */}
                <aside className="w-64 min-h-screen bg-[hsl(var(--card))] border-r border-[hsl(var(--border))] p-6 hidden md:block fixed z-30">
                    <div className="mb-8 pt-16">
                        <h2 className="font-bold text-lg text-[hsl(var(--foreground))] flex items-center gap-2">
                            <Shield className="w-5 h-5 text-[hsl(var(--primary))]" />
                            Admin Panel
                        </h2>
                        <p className="text-sm text-[hsl(var(--muted-foreground))]">RentSetu Management</p>
                    </div>
                    <nav className="space-y-2">
                        {[
                            { id: "overview", label: "Overview", icon: BarChart3 },
                            { id: "vendors", label: "Vendors", icon: Building2 },
                            { id: "users", label: "Users", icon: Users },
                            { id: "approvals", label: "Approvals", icon: AlertTriangle, badge: mockPendingApprovals.length },
                        ].map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id as any)}
                                className={cn(
                                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] relative",
                                    activeTab === item.id
                                        ? "gradient-primary text-white shadow-lg"
                                        : "hover:bg-[hsl(var(--muted))]"
                                )}
                            >
                                <item.icon className="w-5 h-5" />
                                {item.label}
                                {item.badge && (
                                    <span className="absolute right-3 px-2 py-0.5 text-xs font-bold bg-red-500 text-white rounded-full">
                                        {item.badge}
                                    </span>
                                )}
                            </button>
                        ))}
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="flex-1 md:ml-64 p-8 pt-24">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-3xl font-bold">
                                {activeTab === "overview" && "Dashboard Overview"}
                                {activeTab === "vendors" && "Manage Vendors"}
                                {activeTab === "users" && "Manage Users"}
                                {activeTab === "approvals" && "Pending Approvals"}
                            </h1>
                            <p className="text-[hsl(var(--muted-foreground))] mt-1">
                                System Management & Analytics
                            </p>
                        </div>
                    </div>

                    {/* Overview Tab */}
                    {
                        activeTab === "overview" && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                {/* Stats Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                                    <div className="bg-[hsl(var(--card))] p-6 rounded-2xl border border-[hsl(var(--border))]">
                                        <div className="flex items-center gap-3 mb-2">
                                            <IndianRupee className="w-5 h-5 text-green-500" />
                                            <h3 className="font-semibold text-[hsl(var(--muted-foreground))]">Total Revenue</h3>
                                        </div>
                                        <p className="text-3xl font-bold">{formatPrice(1245000)}</p>
                                        <p className="text-sm text-green-500 mt-2 flex items-center gap-1">
                                            <TrendingUp className="w-4 h-4" />
                                            +24% this month
                                        </p>
                                    </div>

                                    <div className="bg-[hsl(var(--card))] p-6 rounded-2xl border border-[hsl(var(--border))]">
                                        <div className="flex items-center gap-3 mb-2">
                                            <Users className="w-5 h-5 text-blue-500" />
                                            <h3 className="font-semibold text-[hsl(var(--muted-foreground))]">Total Users</h3>
                                        </div>
                                        <p className="text-3xl font-bold">1,234</p>
                                        <p className="text-sm text-[hsl(var(--muted-foreground))] mt-2">+89 this week</p>
                                    </div>

                                    <div className="bg-[hsl(var(--card))] p-6 rounded-2xl border border-[hsl(var(--border))]">
                                        <div className="flex items-center gap-3 mb-2">
                                            <Shield className="w-5 h-5 text-purple-500" />
                                            <h3 className="font-semibold text-[hsl(var(--muted-foreground))]">Vendors</h3>
                                        </div>
                                        <p className="text-3xl font-bold">56</p>
                                        <p className="text-sm text-[hsl(var(--muted-foreground))] mt-2">52 verified</p>
                                    </div>

                                    <div className="bg-[hsl(var(--card))] p-6 rounded-2xl border border-[hsl(var(--border))]">
                                        <div className="flex items-center gap-3 mb-2">
                                            <AlertTriangle className="w-5 h-5 text-orange-500" />
                                            <h3 className="font-semibold text-[hsl(var(--muted-foreground))]">Pending</h3>
                                        </div>
                                        <p className="text-3xl font-bold text-orange-500">{mockPendingApprovals.length}</p>
                                        <p className="text-sm text-[hsl(var(--muted-foreground))] mt-2">Need review</p>
                                    </div>
                                </div>

                                {/* Charts placeholder */}
                                <div className="grid lg:grid-cols-2 gap-6 mb-8">
                                    <div className="bg-[hsl(var(--card))] p-6 rounded-2xl border border-[hsl(var(--border))]">
                                        <h3 className="font-semibold mb-4">Revenue Trend</h3>
                                        <div className="h-48 flex items-end justify-between gap-2">
                                            {[40, 65, 55, 80, 75, 90, 85].map((height, i) => (
                                                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                                                    <div
                                                        className="w-full bg-gradient-to-t from-[hsl(var(--primary))] to-[hsl(var(--primary))/0.5] rounded-t-lg"
                                                        style={{ height: `${height}%` }}
                                                    />
                                                    <span className="text-xs text-[hsl(var(--muted-foreground))]">
                                                        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="bg-[hsl(var(--card))] p-6 rounded-2xl border border-[hsl(var(--border))]">
                                        <h3 className="font-semibold mb-4">Top Categories</h3>
                                        <div className="space-y-4">
                                            {[
                                                { name: "Cameras", value: 35 },
                                                { name: "Electronics", value: 28 },
                                                { name: "Event Equipment", value: 20 },
                                                { name: "Vehicles", value: 17 },
                                            ].map((cat) => (
                                                <div key={cat.name}>
                                                    <div className="flex justify-between text-sm mb-1">
                                                        <span>{cat.name}</span>
                                                        <span className="font-medium">{cat.value}%</span>
                                                    </div>
                                                    <div className="h-2 bg-[hsl(var(--muted))] rounded-full overflow-hidden">
                                                        <div
                                                            className="h-full gradient-primary rounded-full"
                                                            style={{ width: `${cat.value}%` }}
                                                        />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Recent Activity */}
                                <div className="bg-[hsl(var(--card))] rounded-2xl border border-[hsl(var(--border))] p-6">
                                    <h3 className="font-semibold mb-4">Recent Activity</h3>
                                    <div className="space-y-4">
                                        {[
                                            { text: "New vendor registration: EventPro Services", time: "2 hours ago", type: "vendor" },
                                            { text: "User Ravi Kumar placed order #RO-2026-150", time: "3 hours ago", type: "order" },
                                            { text: "Vendor ProGear Rentals added 3 new products", time: "5 hours ago", type: "product" },
                                            { text: "Payment verified for order #RO-2026-148", time: "6 hours ago", type: "payment" },
                                        ].map((activity, i) => (
                                            <div key={i} className="flex items-center gap-4 py-2">
                                                <div className="w-2 h-2 rounded-full bg-[hsl(var(--primary))]" />
                                                <p className="flex-1 text-sm">{activity.text}</p>
                                                <span className="text-xs text-[hsl(var(--muted-foreground))]">{activity.time}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )
                    }

                    {/* Vendors Tab */}
                    {
                        activeTab === "vendors" && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                {/* Search */}
                                <div className="relative mb-6 max-w-md">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[hsl(var(--muted-foreground))]" />
                                    <input
                                        type="text"
                                        placeholder="Search vendors..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                                    />
                                </div>

                                <div className="bg-[hsl(var(--card))] rounded-2xl border border-[hsl(var(--border))] overflow-hidden">
                                    <div className="overflow-x-auto">
                                        <table className="w-full">
                                            <thead className="bg-[hsl(var(--muted))]">
                                                <tr>
                                                    <th className="px-6 py-4 text-left text-sm font-semibold">Vendor</th>
                                                    <th className="px-6 py-4 text-left text-sm font-semibold">City</th>
                                                    <th className="px-6 py-4 text-left text-sm font-semibold">Products</th>
                                                    <th className="px-6 py-4 text-left text-sm font-semibold">Revenue</th>
                                                    <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                                                    <th className="px-6 py-4 text-left text-sm font-semibold">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-[hsl(var(--border))]">
                                                {mockVendors.map((vendor) => (
                                                    <tr key={vendor.id} className="hover:bg-[hsl(var(--muted))/0.5]">
                                                        <td className="px-6 py-4">
                                                            <div>
                                                                <p className="font-medium">{vendor.business_name}</p>
                                                                <p className="text-sm text-[hsl(var(--muted-foreground))]">{vendor.owner}</p>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4">{vendor.city}</td>
                                                        <td className="px-6 py-4">{vendor.products}</td>
                                                        <td className="px-6 py-4 font-semibold">{formatPrice(vendor.revenue)}</td>
                                                        <td className="px-6 py-4">
                                                            <span className={cn(
                                                                "px-3 py-1 rounded-full text-xs font-medium",
                                                                vendor.status === "verified"
                                                                    ? "bg-green-100 text-green-700"
                                                                    : "bg-yellow-100 text-yellow-700"
                                                            )}>
                                                                {vendor.status.charAt(0).toUpperCase() + vendor.status.slice(1)}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            <button className="p-2 rounded-lg hover:bg-[hsl(var(--muted))]">
                                                                <Eye className="w-4 h-4" />
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </motion.div>
                        )
                    }

                    {/* Users Tab */}
                    {
                        activeTab === "users" && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <div className="bg-[hsl(var(--card))] rounded-2xl border border-[hsl(var(--border))] overflow-hidden">
                                    <div className="overflow-x-auto">
                                        <table className="w-full">
                                            <thead className="bg-[hsl(var(--muted))]">
                                                <tr>
                                                    <th className="px-6 py-4 text-left text-sm font-semibold">User</th>
                                                    <th className="px-6 py-4 text-left text-sm font-semibold">Email</th>
                                                    <th className="px-6 py-4 text-left text-sm font-semibold">Orders</th>
                                                    <th className="px-6 py-4 text-left text-sm font-semibold">Joined</th>
                                                    <th className="px-6 py-4 text-left text-sm font-semibold">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-[hsl(var(--border))]">
                                                {mockUsers.map((u) => (
                                                    <tr key={u.id} className="hover:bg-[hsl(var(--muted))/0.5]">
                                                        <td className="px-6 py-4 font-medium">{u.name}</td>
                                                        <td className="px-6 py-4">{u.email}</td>
                                                        <td className="px-6 py-4">{u.orders}</td>
                                                        <td className="px-6 py-4">{u.joined}</td>
                                                        <td className="px-6 py-4">
                                                            <button className="p-2 rounded-lg hover:bg-[hsl(var(--muted))]">
                                                                <Eye className="w-4 h-4" />
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </motion.div>
                        )
                    }

                    {/* Approvals Tab */}
                    {
                        activeTab === "approvals" && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="space-y-4"
                            >
                                {mockPendingApprovals.map((vendor) => (
                                    <div key={vendor.id} className="bg-[hsl(var(--card))] rounded-2xl border border-[hsl(var(--border))] p-6">
                                        <div className="flex items-start justify-between gap-4 flex-wrap">
                                            <div>
                                                <h3 className="font-semibold text-lg">{vendor.business_name}</h3>
                                                <p className="text-sm text-[hsl(var(--muted-foreground))]">
                                                    Owner: {vendor.owner} • {vendor.city}
                                                </p>
                                                <p className="text-sm text-[hsl(var(--muted-foreground))] mt-1">
                                                    GSTIN: {vendor.gstin}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))]">
                                                <Clock className="w-4 h-4" />
                                                Submitted {vendor.submitted}
                                            </div>
                                        </div>

                                        <div className="mt-4 flex flex-wrap gap-2">
                                            {vendor.docs.map((doc) => (
                                                <span key={doc} className="px-3 py-1 rounded-full bg-[hsl(var(--muted))] text-sm">
                                                    {doc}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="mt-6 flex gap-3">
                                            <button className="btn-outline flex items-center gap-2">
                                                <Eye className="w-4 h-4" />
                                                Review Documents
                                            </button>
                                            <button className="px-4 py-2 rounded-xl bg-green-500 text-white hover:bg-green-600 flex items-center gap-2">
                                                <CheckCircle className="w-4 h-4" />
                                                Approve
                                            </button>
                                            <button className="px-4 py-2 rounded-xl bg-red-500 text-white hover:bg-red-600 flex items-center gap-2">
                                                <XCircle className="w-4 h-4" />
                                                Reject
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </motion.div>
                        )
                    }
                </main >
            </div >
        </div >
    );
}
