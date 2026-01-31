"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
    Eye,
    Database,
    Shield,
    Share2,
    Cookie,
    Lock,
    UserCheck,
    Mail,
} from "lucide-react";

export default function PrivacyPage() {
    const sections = [
        {
            icon: Database,
            title: "Information We Collect",
            content: `We collect information you provide directly: name, email, phone number, address, and payment details. We also automatically collect device information, IP addresses, and usage data to improve our services.`
        },
        {
            icon: Eye,
            title: "How We Use Your Information",
            content: `Your information is used to: process rentals, communicate with you, improve our platform, send relevant notifications, prevent fraud, and comply with legal obligations. We do not sell your personal data.`
        },
        {
            icon: Share2,
            title: "Information Sharing",
            content: `We share your information with vendors to fulfill rentals, payment processors for transactions, and service providers who assist our operations. We may disclose information when required by law or to protect our rights.`
        },
        {
            icon: Lock,
            title: "Data Security",
            content: `We implement industry-standard security measures including encryption, secure servers, and regular security audits. However, no method of transmission over the Internet is 100% secure.`
        },
        {
            icon: Cookie,
            title: "Cookies & Tracking",
            content: `We use cookies and similar technologies to enhance your experience, remember preferences, and analyze usage. You can control cookies through your browser settings, though this may affect functionality.`
        },
        {
            icon: UserCheck,
            title: "Your Rights",
            content: `You have the right to access, correct, or delete your personal data. You can opt out of marketing communications at any time. Contact us at privacy@rentsetu.in to exercise these rights.`
        },
        {
            icon: Shield,
            title: "Data Retention",
            content: `We retain your data for as long as your account is active or as needed to provide services. After account deletion, we may retain certain information for legal and business purposes for up to 7 years.`
        },
        {
            icon: Mail,
            title: "Contact Us",
            content: `For privacy-related questions or concerns, contact our Data Protection Officer at privacy@rentsetu.in or write to: RentSetu Privacy Team, 123 MG Road, Connaught Place, New Delhi - 110001, India.`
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
                    <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
                    <p className="text-[hsl(var(--muted-foreground))]">
                        Last updated: January 2026
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-blue-50 dark:bg-blue-950/30 rounded-2xl p-6 mb-8 border border-blue-200 dark:border-blue-800"
                >
                    <p className="text-blue-800 dark:text-blue-200">
                        <strong>Your privacy matters to us.</strong> This policy explains how RentSetu
                        collects, uses, and protects your personal information in compliance with Indian
                        data protection laws and best practices.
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
                        Questions about your data?
                    </p>
                    <Link href="/about" className="btn-primary">
                        Contact Privacy Team
                    </Link>
                </div>
            </div>
        </div>
    );
}
