import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

// Helper to check ownership
async function checkOwnership(supabase: any, user: any, productId: string) {
    // Get vendor ID
    const { data: vendor } = await supabase
        .from('vendors')
        .select('id')
        .eq('user_id', user.id)
        .single();

    if (!vendor) return false;

    // Check product ownership
    const { data: product } = await supabase
        .from('products')
        .select('vendor_id')
        .eq('id', productId)
        .single();

    if (!product) return false;

    return product.vendor_id === vendor.id;
}

export async function PUT(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params;
        const body = await request.json();

        const supabase = await createClient();
        if (!supabase) {
            return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });
        }

        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError || !user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const isOwner = await checkOwnership(supabase, user, id);
        if (!isOwner) {
            return NextResponse.json({ error: "Forbidden: You don't own this product" }, { status: 403 });
        }

        const { data, error } = await supabase
            .from('products')
            .update(body)
            .eq('id', id)
            .select()
            .single();

        if (error) {
            return NextResponse.json({ error: error.message }, { status: 400 });
        }

        return NextResponse.json({ success: true, data });

    } catch (error: any) {
        console.error("Update product error:", error);
        return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params;

        const supabase = await createClient();
        if (!supabase) {
            return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });
        }

        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError || !user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const isOwner = await checkOwnership(supabase, user, id);
        if (!isOwner) {
            return NextResponse.json({ error: "Forbidden: You don't own this product" }, { status: 403 });
        }

        // Soft delete usually preferred, but using hard delete for now as per minimal requirement
        // Or if 'is_deleted' column exists, update it.
        // Let's assume hard delete for now or update 'is_published' to false

        const { error } = await supabase
            .from('products')
            .delete()
            .eq('id', id);

        if (error) {
            return NextResponse.json({ error: error.message }, { status: 400 });
        }

        return NextResponse.json({ success: true, message: "Product deleted" });

    } catch (error: any) {
        console.error("Delete product error:", error);
        return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
    }
}
