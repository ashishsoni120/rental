import { NextResponse } from "next/server";
import { calculateGST, formatPrice } from "@/lib/utils";

interface OrderItem {
    product_id: string;
    product_name: string;
    quantity: number;
    rate_type: "hourly" | "daily" | "weekly" | "monthly";
    rate: number;
    duration: number;
    line_total: number;
    security_deposit: number;
}

interface CreateOrderRequest {
    items: OrderItem[];
    customer: {
        name: string;
        email: string;
        phone: string;
        gstin?: string;
    };
    shipping_address: {
        address_line1: string;
        address_line2?: string;
        city: string;
        state: string;
        pincode: string;
    };
    payment_method: "upi" | "bank_transfer" | "cod" | "qr";
    utr_number?: string;
    vendor_state: string;
}

export async function POST(request: Request) {
    try {
        const body: CreateOrderRequest = await request.json();

        // Validate required fields
        if (!body.items || body.items.length === 0) {
            return NextResponse.json(
                { success: false, error: "No items in order" },
                { status: 400 }
            );
        }

        if (!body.customer || !body.shipping_address) {
            return NextResponse.json(
                { success: false, error: "Customer and shipping details required" },
                { status: 400 }
            );
        }

        // Calculate totals
        const subtotal = body.items.reduce(
            (sum, item) => sum + item.line_total,
            0
        );
        const totalSecurityDeposit = body.items.reduce(
            (sum, item) => sum + item.security_deposit,
            0
        );

        // Calculate GST based on vendor and customer states
        const gst = calculateGST(
            subtotal,
            body.vendor_state,
            body.shipping_address.state
        );

        // Generate order ID
        const orderId = `RO-2026-${Date.now().toString().slice(-6)}`;

        // Create order object (in real app, save to database)
        const order = {
            id: orderId,
            items: body.items,
            customer: body.customer,
            shipping_address: body.shipping_address,
            payment: {
                method: body.payment_method,
                utr_number: body.utr_number,
                status: body.payment_method === "cod" ? "pending" : "awaiting_verification",
            },
            pricing: {
                subtotal,
                cgst: gst.cgst,
                sgst: gst.sgst,
                igst: gst.igst,
                total_gst: gst.total - subtotal,
                security_deposit: totalSecurityDeposit,
                grand_total: gst.total + totalSecurityDeposit,
                is_interstate: gst.isInterstate,
            },
            status: "pending",
            created_at: new Date().toISOString(),
        };

        // In a real application:
        // 1. Save order to Supabase
        // 2. Send confirmation email
        // 3. Send WhatsApp notification
        // 4. Generate invoice

        return NextResponse.json({
            success: true,
            data: {
                order_id: orderId,
                status: order.status,
                payment_status: order.payment.status,
                grand_total: formatPrice(order.pricing.grand_total),
                message:
                    body.payment_method === "cod"
                        ? "Order placed! Pay at pickup."
                        : "Order placed! We will verify your payment shortly.",
            },
        });
    } catch (error) {
        console.error("Error creating order:", error);
        return NextResponse.json(
            { success: false, error: "Failed to create order" },
            { status: 500 }
        );
    }
}

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get("userId");

        if (!userId) {
            return NextResponse.json(
                { success: false, error: "User ID required" },
                { status: 400 }
            );
        }

        // Sample orders - in real app, fetch from Supabase
        const orders = [
            {
                id: "RO-2026-001",
                status: "confirmed",
                payment_status: "paid",
                items_count: 2,
                grand_total: 15340,
                created_at: "2026-01-28T10:30:00Z",
                rental_start: "2026-02-01",
                rental_end: "2026-02-05",
            },
            {
                id: "RO-2026-002",
                status: "pending",
                payment_status: "awaiting_verification",
                items_count: 1,
                grand_total: 8500,
                created_at: "2026-01-30T15:45:00Z",
                rental_start: "2026-02-10",
                rental_end: "2026-02-12",
            },
        ];

        return NextResponse.json({
            success: true,
            data: orders,
        });
    } catch (error) {
        console.error("Error fetching orders:", error);
        return NextResponse.json(
            { success: false, error: "Failed to fetch orders" },
            { status: 500 }
        );
    }
}
