import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "RentSetu - India's Most Trusted Rental Platform | भारत का सबसे भरोसेमंद किराया प्लेटफॉर्म",
    template: "%s | RentSetu",
  },
  description:
    "Rent cameras, electronics, event equipment, tools and more. RentSetu connects renters with trusted vendors across India. Easy booking, secure payments, doorstep delivery.",
  keywords: [
    "rental",
    "rent",
    "camera rental",
    "electronics rental",
    "event equipment",
    "India",
    "किराया",
    "भारत",
  ],
  authors: [{ name: "RentSetu" }],
  creator: "RentSetu",
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: "hi_IN",
    url: "https://rentsetu.in",
    siteName: "RentSetu",
    title: "RentSetu - India's Most Trusted Rental Platform",
    description:
      "Rent cameras, electronics, event equipment, tools and more. Easy booking, secure payments.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "RentSetu - Your Rental Bridge",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RentSetu - India's Most Trusted Rental Platform",
    description:
      "Rent cameras, electronics, event equipment, tools and more.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
