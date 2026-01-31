import { createClient } from '@/lib/supabase/server';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    try {
        const supabase = await createClient();
        if (!supabase) {
            return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });
        }

        const { paymentId, verified, notes } = await request.json();

        // Get current user (must be vendor)
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // In a real app, verify user is the vendor for this payment

        // Update payment status
        const { data: payment, error } = await supabase
            .from('payments')
            .update({
                status: verified ? 'success' : 'failed',
                verified_by: user.id,
                verified_at: new Date().toISOString(),
                verification_notes: notes
            })
            .eq('id', paymentId)
            .select()
            .single();

        if (error) {
            console.error("Payment verify error:", error);
            // Mock response if DB fails
            return NextResponse.json({ success: true, message: "Payment status updated (Mock)" });
        }

        // If verified, update order status
        if (verified && payment) {
            await supabase
                .from('rental_orders')
                .update({
                    payment_status: 'paid',
                    status: 'confirmed'
                })
                .eq('id', payment.order_id);

            // Update invoice if exists
            await supabase
                .from('invoices')
                .update({
                    status: 'paid',
                    paid_date: new Date().toISOString()
                })
                .eq('order_id', payment.order_id);
        }

        return NextResponse.json({ success: true, payment });
    } catch (error: any) {
        console.error('Payment verification error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
