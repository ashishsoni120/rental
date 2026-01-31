// ============================================
// RentSetu Database Types
// TypeScript interfaces for all models
// ============================================

// =====================
// CATEGORY
// =====================
export interface Category {
    id: string;
    name: string;
    name_hi?: string;
    slug: string;
    icon?: string;
    parent_id?: string;
    is_active: boolean;
    created_at: string;
}

// =====================
// VENDOR
// =====================
export interface Vendor {
    id: string;
    user_id?: string;
    business_name: string;
    business_name_hi?: string;
    description?: string;
    description_hi?: string;
    gstin?: string;
    pan_number?: string;
    upi_id?: string;
    bank_account_number?: string;
    bank_ifsc?: string;
    bank_name?: string;
    address?: string;
    city?: string;
    state?: string;
    pincode?: string;
    is_verified: boolean;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

// =====================
// USER
// =====================
export interface User {
    id: string;
    email: string;
    phone?: string;
    full_name?: string;
    company_name?: string;
    gstin?: string;
    role: 'customer' | 'vendor' | 'admin';
    preferred_language: 'en' | 'hi';
    avatar_url?: string;
    created_at: string;
    updated_at: string;
}

// =====================
// PRODUCT
// =====================
export interface Product {
    id: string;
    vendor_id: string;
    category_id?: string;
    name: string;
    name_hi?: string;
    description?: string;
    description_hi?: string;
    slug: string;
    hourly_rate?: number;
    daily_rate: number;
    weekly_rate?: number;
    monthly_rate?: number;
    security_deposit: number;
    quantity_total: number;
    quantity_available: number;
    images: string[];
    specifications?: Record<string, any>;
    is_published: boolean;
    is_featured: boolean;
    city?: string;
    state?: string;
    pincode?: string;
    created_at: string;
    updated_at: string;

    // Joined relations
    category?: Category;
    vendor?: Vendor;
}

// =====================
// RENTAL ORDER
// =====================
export interface RentalOrder {
    id: string;
    order_number: string;
    customer_id: string;
    vendor_id: string;
    rental_start: string;
    rental_end: string;
    subtotal: number;
    cgst_amount: number;
    sgst_amount: number;
    igst_amount: number;
    total_amount: number;
    security_deposit: number;
    payment_method?: 'upi' | 'bank_transfer' | 'cash';
    payment_status: 'pending' | 'partial' | 'paid' | 'refunded';
    status: 'draft' | 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled';
    delivery_address?: Address;
    pickup_location?: Address;
    notes?: string;
    created_at: string;
    updated_at: string;

    // Joined relations
    customer?: User;
    vendor?: Vendor;
    items?: OrderItem[];
}

// =====================
// ORDER ITEM
// =====================
export interface OrderItem {
    id: string;
    order_id: string;
    product_id: string;
    quantity: number;
    rate_type: 'hourly' | 'daily' | 'weekly' | 'monthly';
    unit_price: number;
    duration: number;
    line_total: number;
    created_at: string;

    // Joined relations
    product?: Product;
}

// =====================
// PAYMENT
// =====================
export interface Payment {
    id: string;
    order_id: string;
    amount: number;
    payment_method: 'upi' | 'bank_transfer' | 'cash';
    utr_number?: string;
    screenshot_url?: string;
    status: 'pending' | 'verified' | 'rejected' | 'refunded';
    verified_by?: string;
    verified_at?: string;
    verification_notes?: string;
    created_at: string;
}

// =====================
// INVOICE
// =====================
export interface Invoice {
    id: string;
    order_id: string;
    invoice_number: string;
    subtotal: number;
    cgst_amount: number;
    sgst_amount: number;
    igst_amount: number;
    total_amount: number;
    paid_amount: number;
    balance_due: number;
    status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
    due_date?: string;
    paid_date?: string;
    pdf_url?: string;
    created_at: string;
}

// =====================
// REVIEW
// =====================
export interface Review {
    id: string;
    product_id: string;
    user_id: string;
    order_id?: string;
    rating: 1 | 2 | 3 | 4 | 5;
    title?: string;
    comment?: string;
    is_verified: boolean;
    is_published: boolean;
    created_at: string;
}

// =====================
// WISHLIST ITEM
// =====================
export interface WishlistItem {
    id: string;
    user_id: string;
    product_id: string;
    created_at: string;

    // Joined relations
    product?: Product;
}

// =====================
// RESERVATION
// =====================
export interface Reservation {
    id: string;
    product_id: string;
    order_id?: string;
    quantity: number;
    start_date: string;
    end_date: string;
    status: 'active' | 'completed' | 'cancelled';
    created_at: string;
}

// =====================
// HELPER TYPES
// =====================
export interface Address {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    pincode: string;
    landmark?: string;
}

export interface GSTBreakdown {
    subtotal: number;
    cgst: number;  // 9%
    sgst: number;  // 9%
    igst: number;  // 18% for inter-state
    total: number;
}

// =====================
// API RESPONSE TYPES
// =====================
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

export interface PaginatedResponse<T> {
    success: boolean;
    data: {
        items: T[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}

export interface ProductFilters {
    category?: string;
    city?: string;
    state?: string;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
    featured?: boolean;
    sortBy?: 'price_asc' | 'price_desc' | 'newest' | 'popular';
}
