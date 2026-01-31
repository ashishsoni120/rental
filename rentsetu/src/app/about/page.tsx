"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
    Shield,
    Users,
    MapPin,
    Leaf,
    Target,
    Heart,
    ArrowRight,
    CheckCircle2,
    Building2,
    Phone,
    Mail,
} from "lucide-react";

const stats = [
    { number: "10,000+", label: "Happy Customers" },
    { number: "500+", label: "Verified Vendors" },
    { number: "15,000+", label: "Products Listed" },
    { number: "50+", label: "Cities Covered" },
];

const values = [
    {
        icon: Shield,
        title: "Trust & Safety",
        titleHi: "विश्वास और सुरक्षा",
        description: "All vendors are verified and products are quality-checked before listing.",
    },
    {
        icon: Users,
        title: "Community First",
        titleHi: "समुदाय पहले",
        description: "We believe in building a community where sharing resources benefits everyone.",
    },
    {
        icon: Leaf,
        title: "Sustainability",
        titleHi: "स्थिरता",
        description: "Renting instead of buying reduces waste and promotes sustainable consumption.",
    },
    {
        icon: Target,
        title: "Accessibility",
        titleHi: "सुलभता",
        description: "Making premium equipment and products accessible to everyone at affordable rates.",
    },
];

const team = [
    {
        name: "Rahul Sharma",
        role: "Founder & CEO",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    },
    {
        name: "Priya Patel",
        role: "Head of Operations",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
    },
    {
        name: "Vikram Singh",
        role: "CTO",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
    },
    {
        name: "Ananya Reddy",
        role: "Head of Marketing",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop",
    },
];

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-[hsl(var(--background))]">
            {/* Hero Section */}
            <section className="relative py-24 px-4 overflow-hidden">
                <div className="absolute inset-0 gradient-primary opacity-5" />
                <div className="max-w-5xl mx-auto text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">
                            Making Rentals{" "}
                            <span className="bg-clip-text text-transparent gradient-primary">
                                Simple & Accessible
                            </span>
                        </h1>
                        <p className="text-xl text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto mb-8">
                            RentSetu bridges the gap between those who have and those who need.
                            Our platform connects you with trusted vendors across India for all your rental needs.
                        </p>
                        <p className="text-lg text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto">
                            रेंटसेतु उनके बीच सेतु का काम करता है जिनके पास है और जिन्हें जरूरत है।
                            हमारा प्लेटफॉर्म आपको भारत भर में विश्वसनीय विक्रेताओं से जोड़ता है।
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-16 px-4 bg-[hsl(var(--card))] border-y border-[hsl(var(--border))]">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="text-center"
                            >
                                <p className="text-4xl md:text-5xl font-bold text-[hsl(var(--primary))]">
                                    {stat.number}
                                </p>
                                <p className="text-[hsl(var(--muted-foreground))] mt-2">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                            <p className="text-[hsl(var(--muted-foreground))] mb-4">
                                RentSetu was born from a simple observation: most of us own things we rarely use,
                                while others need those very items for short periods. We saw an opportunity to
                                create a more efficient, sustainable way of accessing products.
                            </p>
                            <p className="text-[hsl(var(--muted-foreground))] mb-4">
                                Founded in 2025, we started with a small team passionate about the sharing economy.
                                Today, we're one of India's fastest-growing rental marketplaces, connecting thousands
                                of customers with verified vendors every day.
                            </p>
                            <p className="text-[hsl(var(--muted-foreground))]">
                                Our mission is to make every product accessible to everyone, promoting sustainability
                                and smart consumption across India.
                            </p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative aspect-square rounded-2xl overflow-hidden"
                        >
                            <Image
                                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600"
                                alt="RentSetu Team"
                                fill
                                className="object-cover"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="py-20 px-4 bg-[hsl(var(--muted))/0.3]">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4">Our Values</h2>
                        <p className="text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto">
                            These core values guide everything we do at RentSetu
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((value, index) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))]"
                            >
                                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                                    <value.icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="font-semibold text-lg mb-1">{value.title}</h3>
                                <p className="text-sm text-[hsl(var(--primary))] mb-2">{value.titleHi}</p>
                                <p className="text-sm text-[hsl(var(--muted-foreground))]">
                                    {value.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="order-2 md:order-1 space-y-6">
                            {[
                                "Verified vendors with quality-checked products",
                                "Transparent pricing with GST invoicing",
                                "Multiple payment options including UPI",
                                "Secure refundable deposits",
                                "Support in English and Hindi",
                                "Pan-India coverage with local pickup",
                            ].map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="flex items-center gap-3"
                                >
                                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    <span>{item}</span>
                                </motion.div>
                            ))}
                        </div>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="order-1 md:order-2"
                        >
                            <h2 className="text-3xl font-bold mb-6">Why Choose RentSetu?</h2>
                            <p className="text-[hsl(var(--muted-foreground))] mb-4">
                                We're not just another rental platform. We're building a trusted ecosystem
                                where quality, transparency, and customer satisfaction come first.
                            </p>
                            <Link href="/products" className="btn-primary inline-flex items-center gap-2">
                                Start Browsing
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-20 px-4 bg-[hsl(var(--muted))/0.3]">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
                        <p className="text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto">
                            The passionate people behind RentSetu
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {team.map((member, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))] text-center"
                            >
                                <div className="relative w-24 h-24 mx-auto rounded-full overflow-hidden mb-4">
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <h3 className="font-semibold">{member.name}</h3>
                                <p className="text-sm text-[hsl(var(--muted-foreground))]">{member.role}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-[hsl(var(--card))] rounded-2xl p-8 md:p-12 border border-[hsl(var(--border))] text-center">
                        <Heart className="w-12 h-12 mx-auto text-[hsl(var(--primary))] mb-6" />
                        <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
                        <p className="text-[hsl(var(--muted-foreground))] mb-8 max-w-xl mx-auto">
                            Have questions or want to partner with us? We'd love to hear from you!
                        </p>
                        <div className="grid sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
                            <div className="p-4 rounded-xl bg-[hsl(var(--muted))]">
                                <Building2 className="w-6 h-6 mx-auto mb-2 text-[hsl(var(--primary))]" />
                                <p className="text-sm font-medium">Office</p>
                                <p className="text-xs text-[hsl(var(--muted-foreground))]">New Delhi, India</p>
                            </div>
                            <div className="p-4 rounded-xl bg-[hsl(var(--muted))]">
                                <Mail className="w-6 h-6 mx-auto mb-2 text-[hsl(var(--primary))]" />
                                <p className="text-sm font-medium">Email</p>
                                <p className="text-xs text-[hsl(var(--muted-foreground))]">support@rentsetu.in</p>
                            </div>
                            <div className="p-4 rounded-xl bg-[hsl(var(--muted))]">
                                <Phone className="w-6 h-6 mx-auto mb-2 text-[hsl(var(--primary))]" />
                                <p className="text-sm font-medium">Phone</p>
                                <p className="text-xs text-[hsl(var(--muted-foreground))]">+91 1800-123-4567</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
