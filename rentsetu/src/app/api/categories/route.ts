import { NextResponse } from "next/server";

// Sample categories data - replace with Supabase queries
const categories = [
    {
        id: "c1",
        name: "Cameras",
        name_hi: "कैमरा",
        slug: "cameras",
        description: "DSLR, Mirrorless, Video Cameras & Accessories",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400",
        product_count: 234,
        is_active: true,
    },
    {
        id: "c2",
        name: "Electronics",
        name_hi: "इलेक्ट्रॉनिक्स",
        slug: "electronics",
        description: "Laptops, Tablets, Projectors & More",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
        product_count: 189,
        is_active: true,
    },
    {
        id: "c3",
        name: "Event Equipment",
        name_hi: "इवेंट उपकरण",
        slug: "event-equipment",
        description: "Speakers, Lights, Tents & Party Supplies",
        image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400",
        product_count: 156,
        is_active: true,
    },
    {
        id: "c4",
        name: "Tools",
        name_hi: "औजार",
        slug: "tools",
        description: "Power Tools, Hand Tools & Equipment",
        image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400",
        product_count: 98,
        is_active: true,
    },
    {
        id: "c5",
        name: "Furniture",
        name_hi: "फर्नीचर",
        slug: "furniture",
        description: "Sofas, Tables, Chairs & Event Furniture",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400",
        product_count: 145,
        is_active: true,
    },
    {
        id: "c6",
        name: "Vehicles",
        name_hi: "वाहन",
        slug: "vehicles",
        description: "Cars, Bikes, Scooters & Commercial Vehicles",
        image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400",
        product_count: 67,
        is_active: true,
    },
];

export async function GET() {
    try {
        return NextResponse.json({
            success: true,
            data: categories.filter((c) => c.is_active),
        });
    } catch (error) {
        console.error("Error fetching categories:", error);
        return NextResponse.json(
            { success: false, error: "Failed to fetch categories" },
            { status: 500 }
        );
    }
}
