"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    MessageSquare,
    Send,
    Loader2,
    CheckCircle,
    HelpCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
    {
        q: "How do I rent an item?",
        a: "Browse products, select your rental dates, add to cart, and checkout. You'll receive confirmation and pickup details."
    },
    {
        q: "What payment methods do you accept?",
        a: "We accept UPI, bank transfers, and cash on pickup. All online payments are secured with industry-standard encryption."
    },
    {
        q: "Is there a security deposit?",
        a: "Yes, vendors require a refundable security deposit. It's returned after you return the item in good condition."
    },
    {
        q: "How do I become a vendor?",
        a: "Sign up as a vendor, complete verification with your GSTIN and documents, and start listing your products."
    },
];

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsSubmitting(false);
        setIsSubmitted(true);
    };

    return (
        <div className="min-h-screen bg-[hsl(var(--background))] py-24 px-4">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
                    <p className="text-[hsl(var(--muted-foreground))] max-w-xl mx-auto">
                        Have questions? We're here to help. Reach out to us through any of the channels below.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-8 mb-12">
                    {/* Contact Info Cards */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))] text-center"
                    >
                        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl gradient-primary flex items-center justify-center">
                            <Phone className="w-7 h-7 text-white" />
                        </div>
                        <h3 className="font-semibold text-lg mb-2">Call Us</h3>
                        <p className="text-[hsl(var(--muted-foreground))] text-sm mb-3">Mon-Sat, 9 AM - 7 PM</p>
                        <a href="tel:+911800123456" className="text-[hsl(var(--primary))] font-medium">
                            +91 1800-123-4567
                        </a>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))] text-center"
                    >
                        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl gradient-primary flex items-center justify-center">
                            <Mail className="w-7 h-7 text-white" />
                        </div>
                        <h3 className="font-semibold text-lg mb-2">Email Us</h3>
                        <p className="text-[hsl(var(--muted-foreground))] text-sm mb-3">We reply within 24 hours</p>
                        <a href="mailto:support@rentsetu.in" className="text-[hsl(var(--primary))] font-medium">
                            support@rentsetu.in
                        </a>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))] text-center"
                    >
                        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl gradient-primary flex items-center justify-center">
                            <MapPin className="w-7 h-7 text-white" />
                        </div>
                        <h3 className="font-semibold text-lg mb-2">Visit Us</h3>
                        <p className="text-[hsl(var(--muted-foreground))] text-sm mb-3">Head Office</p>
                        <p className="text-sm">123 MG Road, Connaught Place<br />New Delhi - 110001</p>
                    </motion.div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-[hsl(var(--card))] rounded-2xl p-8 border border-[hsl(var(--border))]"
                    >
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                            <MessageSquare className="w-6 h-6 text-[hsl(var(--primary))]" />
                            Send a Message
                        </h2>

                        {isSubmitted ? (
                            <div className="text-center py-12">
                                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                                <h3 className="text-xl font-semibold mb-2">Message Sent!</h3>
                                <p className="text-[hsl(var(--muted-foreground))]">
                                    We'll get back to you within 24 hours.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Name</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Phone</label>
                                        <input
                                            type="tel"
                                            value={formData.phone}
                                            onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">Email</label>
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">Subject</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.subject}
                                        onChange={e => setFormData({ ...formData, subject: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">Message</label>
                                    <textarea
                                        rows={4}
                                        required
                                        value={formData.message}
                                        onChange={e => setFormData({ ...formData, message: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] resize-none"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full btn-primary flex items-center justify-center gap-2"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Send className="w-5 h-5" />
                                            Send Message
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </motion.div>

                    {/* FAQs */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                            <HelpCircle className="w-6 h-6 text-[hsl(var(--primary))]" />
                            Frequently Asked Questions
                        </h2>
                        <div className="space-y-4">
                            {faqs.map((faq, i) => (
                                <div key={i} className="bg-[hsl(var(--card))] rounded-2xl p-6 border border-[hsl(var(--border))]">
                                    <h3 className="font-semibold mb-2">{faq.q}</h3>
                                    <p className="text-sm text-[hsl(var(--muted-foreground))]">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
