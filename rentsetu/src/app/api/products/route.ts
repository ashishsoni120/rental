import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

// Mock Data Fallback
const MOCK_PRODUCTS = [
    {
        id: "1",
        vendor_id: "v1",
        name: "Canon EOS R5 Camera",
        name_hi: "कैनन EOS R5 कैमरा",
        slug: "canon-eos-r5-camera",
        description: "Professional mirrorless camera with 8K video recording, 45MP full-frame sensor, and advanced autofocus system.",
        hourly_rate: 500,
        daily_rate: 3000,
        weekly_rate: 18000,
        security_deposit: 10000,
        quantity_total: 5,
        quantity_available: 3,
        images: ["https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400"],
        is_published: true,
        is_featured: true,
        city: "New Delhi",
        state: "Delhi",
        category_id: "c1",
        category: { id: "c1", name: "Cameras", name_hi: "कैमरा", slug: "cameras" },
        vendor: { business_name: "ProGear Rentals", city: "New Delhi" },
        created_at: "2026-01-01T00:00:00Z",
    },
    {
        id: "2",
        vendor_id: "v2",
        name: "Sony A7 IV Mirrorless",
        name_hi: "सोनी A7 IV मिररलेस",
        slug: "sony-a7-iv-mirrorless",
        description: "Full-frame mirrorless camera for professionals with 33MP sensor and 4K video.",
        hourly_rate: 400,
        daily_rate: 2500,
        weekly_rate: 15000,
        security_deposit: 8000,
        quantity_total: 3,
        quantity_available: 2,
        images: ["https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400"],
        is_published: true,
        is_featured: true,
        city: "Mumbai",
        state: "Maharashtra",
        category_id: "c1",
        category: { id: "c1", name: "Cameras", name_hi: "कैमरा", slug: "cameras" },
        vendor: { business_name: "CameraHub", city: "Mumbai" },
        created_at: "2026-01-02T00:00:00Z",
    },
    {
        id: "3",
        vendor_id: "v3",
        name: "MacBook Pro 16-inch",
        name_hi: "मैकबुक प्रो 16-इंच",
        slug: "macbook-pro-16-inch",
        description: "M3 Pro chip, 36GB RAM, perfect for video editing and creative work.",
        daily_rate: 1500,
        weekly_rate: 9000,
        security_deposit: 15000,
        quantity_total: 4,
        quantity_available: 2,
        images: ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400"],
        is_published: true,
        is_featured: true,
        city: "Bangalore",
        state: "Karnataka",
        category_id: "c2",
        category: { id: "c2", name: "Electronics", name_hi: "इलेक्ट्रॉनिक्स", slug: "electronics" },
        vendor: { business_name: "TechRent Pro", city: "Bangalore" },
        created_at: "2026-01-03T00:00:00Z",
    },
    {
        id: "4",
        vendor_id: "v1",
        name: "DJI Mavic 3 Pro Drone",
        name_hi: "DJI मेविक 3 प्रो ड्रोन",
        slug: "dji-mavic-3-pro-drone",
        description: "Professional drone with Hasselblad camera, 4/3 CMOS sensor, 46 min flight time.",
        hourly_rate: 800,
        daily_rate: 5000,
        weekly_rate: 30000,
        security_deposit: 20000,
        quantity_total: 2,
        quantity_available: 1,
        images: ["https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400"],
        is_published: true,
        is_featured: true,
        city: "New Delhi",
        state: "Delhi",
        category_id: "c1",
        category: { id: "c1", name: "Cameras", name_hi: "कैमरा", slug: "cameras" },
        vendor: { business_name: "ProGear Rentals", city: "New Delhi" },
        created_at: "2026-01-04T00:00:00Z",
    },
    {
        id: "5",
        vendor_id: "v4",
        name: "JBL PartyBox 310",
        name_hi: "JBL पार्टीबॉक्स 310",
        slug: "jbl-partybox-310",
        description: "Powerful portable party speaker with light show and 18 hours battery.",
        daily_rate: 1200,
        weekly_rate: 7000,
        security_deposit: 5000,
        quantity_total: 6,
        quantity_available: 4,
        images: ["https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400"],
        is_published: true,
        is_featured: false,
        city: "Chennai",
        state: "Tamil Nadu",
        category_id: "c3",
        category: { id: "c3", name: "Event Equipment", name_hi: "इवेंट उपकरण", slug: "event-equipment" },
        vendor: { business_name: "EventPro Services", city: "Chennai" },
        created_at: "2026-01-05T00:00:00Z",
    },
    {
        id: "6",
        vendor_id: "v5",
        name: "Bosch Power Drill Kit",
        name_hi: "बॉश पावर ड्रिल किट",
        slug: "bosch-power-drill-kit",
        description: "Professional cordless drill with impact driver, batteries, and accessories.",
        daily_rate: 300,
        weekly_rate: 1800,
        security_deposit: 2000,
        quantity_total: 10,
        quantity_available: 8,
        images: ["https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400"],
        is_published: true,
        is_featured: false,
        city: "Pune",
        state: "Maharashtra",
        category_id: "c4",
        category: { id: "c4", name: "Tools", name_hi: "उपकरण", slug: "tools" },
        vendor: { business_name: "ToolsOnRent", city: "Pune" },
        created_at: "2026-01-06T00:00:00Z",
    },
];

interface ProductFilters {
    category?: string;
    search?: string;
    city?: string;
    minPrice?: number;
    maxPrice?: number;
    sortBy?: string;
    page?: number;
    limit?: number;
}

async function getProducts(filters: ProductFilters) {
    const { category, search, city, minPrice, maxPrice, sortBy, page = 1, limit = 12 } = filters;

    // Try Supabase first
    try {
        const supabase = await createClient();
        if (supabase) {
            let query = supabase
                .from('products')
                .select('*, categories!inner(*), vendors(*)', { count: 'exact' })
                .eq('is_published', true);

            if (category) query = query.eq('categories.slug', category);
            if (search) query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
            if (city) query = query.ilike('city', city);
            if (minPrice) query = query.gte('daily_rate', minPrice);
            if (maxPrice) query = query.lte('daily_rate', maxPrice);

            switch (sortBy) {
                case "price_asc": query = query.order('daily_rate', { ascending: true }); break;
                case "price_desc": query = query.order('daily_rate', { ascending: false }); break;
                case "newest": query = query.order('created_at', { ascending: false }); break;
                default: query = query.order('created_at', { ascending: false }); break;
            }

            const from = (page - 1) * limit;
            const to = from + limit - 1;
            const { data, count, error } = await query.range(from, to);

            if (!error && data) {
                const products = data.map(p => ({
                    ...p,
                    category: p.categories,
                    vendor: p.vendors
                }));

                return {
                    products,
                    total: count || 0,
                    page,
                    limit,
                    totalPages: Math.ceil((count || 0) / limit),
                    source: "database" as const
                };
            }
        }
    } catch (error) {
        console.warn("Supabase Fetch Failed, using mock data");
    }

    // Fallback to Mock Data
    let filtered = [...MOCK_PRODUCTS];

    if (category) filtered = filtered.filter(p => p.category.slug === category);
    if (search) {
        const q = search.toLowerCase();
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.name_hi.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        );
    }
    if (city) filtered = filtered.filter(p => p.city.toLowerCase() === city.toLowerCase());
    if (minPrice) filtered = filtered.filter(p => p.daily_rate >= minPrice);
    if (maxPrice) filtered = filtered.filter(p => p.daily_rate <= maxPrice);

    switch (sortBy) {
        case "price_asc": filtered.sort((a, b) => a.daily_rate - b.daily_rate); break;
        case "price_desc": filtered.sort((a, b) => b.daily_rate - a.daily_rate); break;
        case "newest": filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()); break;
    }

    const start = (page - 1) * limit;
    const result = filtered.slice(start, start + limit);

    return {
        products: result,
        total: filtered.length,
        page,
        limit,
        totalPages: Math.ceil(filtered.length / limit),
        source: "mock" as const
    };
}

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);

        const filters = {
            category: searchParams.get("category") || undefined,
            search: searchParams.get("search") || undefined,
            city: searchParams.get("city") || undefined,
            minPrice: searchParams.get("minPrice") ? parseInt(searchParams.get("minPrice")!) : undefined,
            maxPrice: searchParams.get("maxPrice") ? parseInt(searchParams.get("maxPrice")!) : undefined,
            sortBy: searchParams.get("sortBy") || undefined,
            page: parseInt(searchParams.get("page") || "1"),
            limit: parseInt(searchParams.get("limit") || "12"),
        };

        const result = await getProducts(filters);

        return NextResponse.json({
            success: true,
            data: {
                products: result.products,
                pagination: {
                    page: result.page,
                    limit: result.limit,
                    total: result.total,
                    totalPages: result.totalPages,
                },
                source: result.source,
            },
        });
    } catch (error) {
        console.error("Error fetching products:", error);
        return NextResponse.json(
            { success: false, error: "Failed to fetch products" },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        const supabase = await createClient();
        if (!supabase) {
            return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });
        }

        // 1. Auth Check
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError || !user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        // 2. Vendor Check
        const { data: vendor, error: vendorError } = await supabase
            .from('vendors')
            .select('id, is_active')
            .eq('user_id', user.id)
            .single();

        if (vendorError || !vendor) {
            return NextResponse.json({ error: "Vendor profile not found" }, { status: 403 });
        }

        if (!vendor.is_active) {
            return NextResponse.json({ error: "Vendor account is not active" }, { status: 403 });
        }

        // 3. Parse Body
        const body = await request.json();

        // Basic Validation
        if (!body.name || !body.daily_rate) {
            return NextResponse.json({ error: "Name and Daily Rate are required" }, { status: 400 });
        }

        // 4. Insert Product
        const { data: product, error: insertError } = await supabase
            .from('products')
            .insert({
                ...body,
                vendor_id: vendor.id,
                is_published: true, // Default to true or logic based on body
                created_at: new Date().toISOString(),
                slug: body.name.toLowerCase().replace(/ /g, '-') + '-' + Date.now().toString().slice(-4)
            })
            .select()
            .single();

        if (insertError) {
            console.error("Product insert error:", insertError);
            return NextResponse.json({ error: insertError.message }, { status: 400 });
        }

        return NextResponse.json({ success: true, data: product });

    } catch (error: any) {
        console.error("Create product error:", error);
        return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
    }
}
