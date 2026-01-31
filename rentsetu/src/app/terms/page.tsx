"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
    FileText,
    Shield,
    Users,
    AlertTriangle,
    CreditCard,
    Truck,
    Scale,
    HelpCircle,
} from "lucide-react";

export default function TermsPage() {
    const sections = [
        {
            icon: FileText,
            title: "Acceptance of Terms",
            content: `By accessing and using RentSetu, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to abide by the above, please do not use this service.`
        },
        {
            icon: Users,
            title: "User Accounts",
            content: `You must be at least 18 years old to use this service. You are responsible for maintaining the confidentiality of your account and password. You agree to accept responsibility for all activities that occur under your account.`
        },
        {
            icon: Shield,
            title: "Rental Agreements",
            content: `When you rent an item through RentSetu, you enter into a rental agreement with the vendor. You agree to return the item in the same condition as received, normal wear and tear excepted. Security deposits may be retained for damages.`
        },
        {
            icon: CreditCard,
            title: "Payments & Refunds",
            content: `All payments are processed securely through our payment partners. Rental fees are charged upfront. Security deposits are refundable upon satisfactory return of items. GST (18%) is applicable on all rentals as per Indian tax laws.`
        },
        {
            icon: Truck,
            title: "Pickup & Returns",
            content: `Items must be picked up and returned at the times specified in your booking. Late returns may incur additional charges. You are responsible for transportation unless otherwise specified by the vendor.`
        },
        {
            icon: AlertTriangle,
            title: "Liability & Insurance",
            content: `RentSetu acts as a marketplace connecting renters with vendors. We are not liable for any damages, injuries, or losses arising from the use of rented items. Users are encouraged to obtain appropriate insurance coverage.`
        },
        {
            icon: Scale,
            title: "Dispute Resolution",
            content: `Any disputes arising from rentals should first be resolved directly with the vendor. If unresolved, RentSetu may mediate. All disputes are subject to the jurisdiction of courts in New Delhi, India.`
        },
        {
            icon: HelpCircle,
            title: "Changes to Terms",
            content: `RentSetu reserves the right to modify these terms at any time. Continued use of the platform after changes constitutes acceptance of the new terms. Users will be notified of significant changes via email.`
        },
    ];

    return (
        <div className="min-h-screen bg-[hsl(var(--background))] py-24 px-4">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
                    <p className="text-[hsl(var(--muted-foreground))]">
                        Last updated: January 2026
                    </p>
                </motion.div>

                <div className="space-y-6">
                    {sections.map((section, index) => (
                        <motion.div
                            key={section.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))]"
                        >
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-xl bg-[hsl(var(--primary))/0.1]">
                                    <section.icon className="w-6 h-6 text-[hsl(var(--primary))]" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-semibold mb-2">{section.title}</h2>
                                    <p className="text-[hsl(var(--muted-foreground))] leading-relaxed">
                                        {section.content}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <p className="text-[hsl(var(--muted-foreground))] mb-4">
                        Have questions about our terms?
                    </p>
                    <Link href="/about" className="btn-primary">
                        Contact Us
                    </Link>
                </div>
            </div>
        </div>
    );
}
