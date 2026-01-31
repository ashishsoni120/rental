"use client";

import Link from "next/link";
import Image from "next/image";
import {
    Facebook,
    Twitter,
    Instagram,
    Youtube,
    Mail,
    Phone,
    MapPin,
    Heart,
} from "lucide-react";
import { useLanguageStore } from "@/store/language-store";
import { t } from "@/lib/translations";

export function Footer() {
    const { language } = useLanguageStore();
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[hsl(var(--card))] border-t border-[hsl(var(--border))]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
                    {/* Brand */}
                    <div className="col-span-2 lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 relative rounded-xl overflow-hidden">
                                <Image
                                    src="/logo.jpg"
                                    alt="RentSetu Logo"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <span className="font-bold text-xl">RentSetu</span>
                        </Link>
                        <p className="text-sm text-[hsl(var(--muted-foreground))] mb-4">
                            {t("footer.tagline", language)}
                        </p>
                        {/* Social Links */}
                        <div className="flex items-center gap-3">
                            {[
                                { icon: Facebook, href: "#" },
                                { icon: Twitter, href: "#" },
                                { icon: Instagram, href: "#" },
                                { icon: Youtube, href: "#" },
                            ].map(({ icon: Icon, href }, index) => (
                                <a
                                    key={index}
                                    href={href}
                                    className="w-9 h-9 rounded-lg bg-[hsl(var(--muted))] flex items-center justify-center hover:bg-[hsl(var(--primary))] hover:text-white transition-colors"
                                >
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold text-[hsl(var(--foreground))] mb-4">
                            {t("footer.quickLinks", language)}
                        </h3>
                        <ul className="space-y-2">
                            {[
                                { key: "nav.home", href: "/" },
                                { key: "nav.products", href: "/products" },
                                { key: "nav.categories", href: "/products" },
                                { key: "nav.about", href: "/about" },
                            ].map((link) => (
                                <li key={link.key}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] transition-colors"
                                    >
                                        {t(link.key, language)}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="font-semibold text-[hsl(var(--foreground))] mb-4">
                            {t("footer.support", language)}
                        </h3>
                        <ul className="space-y-2">
                            {[
                                { key: "footer.helpCenter", href: "/help" },
                                { key: "footer.contactUs", href: "/contact" },
                                { key: "footer.faq", href: "/faq" },
                            ].map((link) => (
                                <li key={link.key}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] transition-colors"
                                    >
                                        {t(link.key, language)}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="font-semibold text-[hsl(var(--foreground))] mb-4">
                            {t("footer.legal", language)}
                        </h3>
                        <ul className="space-y-2">
                            {[
                                { key: "footer.termsConditions", href: "/terms" },
                                { key: "footer.privacyPolicy", href: "/privacy" },
                                { key: "footer.refundPolicy", href: "/refund" },
                            ].map((link) => (
                                <li key={link.key}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] transition-colors"
                                    >
                                        {t(link.key, language)}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="col-span-2 md:col-span-4 lg:col-span-1">
                        <h3 className="font-semibold text-[hsl(var(--foreground))] mb-4">
                            {t("footer.contactUs", language)}
                        </h3>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-2">
                                <MapPin className="w-4 h-4 mt-1 text-[hsl(var(--primary))]" />
                                <span className="text-sm text-[hsl(var(--muted-foreground))]">
                                    {language === "en"
                                        ? "Connaught Place, New Delhi, 110001"
                                        : "कनॉट प्लेस, नई दिल्ली, 110001"}
                                </span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone className="w-4 h-4 text-[hsl(var(--primary))]" />
                                <a
                                    href="tel:+919876543210"
                                    className="text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]"
                                >
                                    +91 98765 43210
                                </a>
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail className="w-4 h-4 text-[hsl(var(--primary))]" />
                                <a
                                    href="mailto:support@rentsetu.in"
                                    className="text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]"
                                >
                                    support@rentsetu.in
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-[hsl(var(--border))]">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-sm text-[hsl(var(--muted-foreground))]">
                            © {currentYear} RentSetu. {t("footer.allRightsReserved", language)}
                        </p>
                        <p className="text-sm text-[hsl(var(--muted-foreground))] flex items-center gap-1">
                            {t("footer.madeWith", language)}{" "}
                            <Heart className="w-4 h-4 text-red-500 fill-red-500" />{" "}
                            {t("footer.inIndia", language)} 🇮🇳
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
