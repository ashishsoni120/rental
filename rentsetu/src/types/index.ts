// User Types
export interface User {
    id: string;
    email: string;
    phone?: string;
    full_name: string;
    company_name?: string;
    gstin?: string;
    role: "customer" | "vendor" | "admin";
    preferred_language: "en" | "hi";
    avatar_url?: string;
    created_at: string;
}

// Vendor Types
export interface Vendor {
    id: string;
    user_id: string;
    business_name: string;
    business_name_hi?: string;
    description?: string;
    description_hi?: string;
    gstin: string;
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
}

// Category Types
export interface Category {
    id: string;
    name: string;
    name_hi?: string;
    slug: string;
    icon?: string;
    parent_id?: string;
}

// Product Types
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
    specifications?: Record<string, string>;
    is_published: boolean;
    is_featured: boolean;
    city?: string;
    state?: string;
    pincode?: string;
    vendor?: Vendor;
    category?: Category;
}

// Order Types
export type OrderStatus =
    | "draft"
    | "confirmed"
    | "picked_up"
    | "active"
    | "returned"
    | "completed"
    | "cancelled";

export type PaymentStatus =
    | "pending"
    | "verification_pending"
    | "paid"
    | "refunded"
    | "failed";

export type PaymentMethod = "UPI" | "BANK_TRANSFER" | "COD" | "CASH";

export interface OrderItem {
    id: string;
    order_id: string;
    product_id: string;
    quantity: number;
    rate_type: "hourly" | "daily" | "weekly" | "monthly";
    unit_price: number;
    duration: number;
    line_total: number;
    product?: Product;
}

export interface Order {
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
    payment_method?: PaymentMethod;
    payment_status: PaymentStatus;
    status: OrderStatus;
    delivery_address?: {
        line1: string;
        line2?: string;
        city: string;
        state: string;
        pincode: string;
    };
    notes?: string;
    items?: OrderItem[];
    created_at: string;
}

// Cart Types
export interface CartItem {
    product: Product;
    quantity: number;
    rental_start: Date;
    rental_end: Date;
    rate_type: "hourly" | "daily" | "weekly" | "monthly";
    duration: number;
    line_total: number;
}

// Invoice Types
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
    status: "draft" | "sent" | "paid" | "overdue" | "cancelled";
    due_date?: string;
    paid_date?: string;
    pdf_url?: string;
}
