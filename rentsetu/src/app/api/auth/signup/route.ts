import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email, password, full_name, phone, role, company_name, gstin } = body;

        const supabase = await createClient();
        if (!supabase) {
            return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });
        }

        // 1. Sign up with Supabase Auth
        const { data: authData, error: authError } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name,
                    phone,
                    role: role || "customer",
                },
            },
        });

        if (authError) {
            return NextResponse.json({ error: authError.message }, { status: 400 });
        }

        if (!authData.user) {
            return NextResponse.json({ error: "Failed to create user" }, { status: 500 });
        }

        // 2. If vendor, create vendor record specifically
        if (role === "vendor") {
            const { error: vendorError } = await supabase.from("vendors").insert({
                user_id: authData.user.id,
                business_name: company_name || full_name,
                gstin: gstin || null,
                is_verified: false,
                is_active: true,
                city: body.city || "Unknown", // Basic defaults if not provided
                state: body.state || "Unknown",
                address: body.address || "",
                phone: phone,
                owner_name: full_name
            });

            if (vendorError) {
                console.error("Failed to create vendor table entry:", vendorError);
            }
        }

        return NextResponse.json({
            success: true,
            user: authData.user,
            session: authData.session
        });

    } catch (error: any) {
        console.error("Signup error:", error);
        return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
    }
}
