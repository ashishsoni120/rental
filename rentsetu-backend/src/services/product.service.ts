import { supabase } from "../config/supabase";

// Mock Data Fallback
const MOCK_PRODUCTS = [
    {
        id: "1",
        vendor_id: "v1",
        name: "Canon EOS R5 Camera",
        name_hi: "कैनन EOS R5 कैमरा",
        slug: "canon-eos-r5-camera",
        description: "Professional mirrorless camera with 8K video",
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
        created_at: "2026-01-01T00:00:00Z",
    },
    {
        id: "2",
        vendor_id: "v2",
        name: "Sony A7 IV Mirrorless",
        name_hi: "सोनी A7 IV मिररलेस",
        slug: "sony-a7-iv-mirrorless",
        description: "Full-frame mirrorless for professionals",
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
        created_at: "2026-01-02T00:00:00Z",
    },
    {
        id: "3",
        vendor_id: "v3",
        name: "MacBook Pro 16-inch",
        name_hi: "मैकबुक प्रो 16-इंच",
        slug: "macbook-pro-16-inch",
        description: "M3 Pro chip, 36GB RAM, perfect for editing",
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
        created_at: "2026-01-03T00:00:00Z",
    },
];

export interface ProductFilters {
    category?: string;
    search?: string;
    city?: string;
    minPrice?: number;
    maxPrice?: number;
    sortBy?: string;
    page?: number;
    limit?: number;
}

export interface ProductResponse {
    products: any[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    source: "database" | "mock";
}

export class ProductService {
    static async getProducts(filters: ProductFilters): Promise<ProductResponse> {
        try {
            // Attempt Supabase fetch
            const { category, search, city, minPrice, maxPrice, sortBy, page = 1, limit = 12 } = filters;

            // Check if Supabase is properly configured via env vars
            const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
            const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;

            if (!supabaseUrl || !supabaseKey || !supabase) {
                throw new Error("Supabase not configured");
            }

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

            if (error) throw error;

            if (data) {
                const products = data.map((p: any) => ({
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
                    source: "database"
                };
            }
        } catch (error) {
            console.warn("Supabase Fetch Failed, falling back to mock. Error:", error);
        }

        // Fallback
        return this.getMockProducts(filters);
    }

    private static getMockProducts(filters: ProductFilters): ProductResponse {
        const { category, search, city, minPrice, maxPrice, sortBy, page = 1, limit = 12 } = filters;
        let filtered = [...MOCK_PRODUCTS];

        if (category) filtered = filtered.filter(p => p.category.slug === category);
        if (search) {
            const q = search.toLowerCase();
            filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.name_hi.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
        }
        if (city) filtered = filtered.filter(p => p.city === city);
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
            source: "mock"
        };
    }
}
