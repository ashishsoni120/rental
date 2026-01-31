import { NextRequest, NextResponse } from 'next/server';
import { generateUPIQRCode } from '@/lib/upi.utils';

export async function POST(request: NextRequest) {
    try {
        const { vendorUPI, vendorName, amount, orderNumber } = await request.json();

        if (!vendorUPI || !amount || !orderNumber) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const qrCodeUrl = await generateUPIQRCode({
            vendorUPI,
            vendorName: vendorName || 'RentSetu Vendor',
            amount,
            orderNumber
        });

        const intentUrl = `upi://pay?pa=${vendorUPI}&pn=${encodeURIComponent(vendorName || 'RentSetu Vendor')}&am=${amount}&cu=INR&tn=Order-${orderNumber}`;

        return NextResponse.json({
            success: true,
            qrCode: qrCodeUrl,
            intentUrl: intentUrl
        });
    } catch (error: any) {
        console.error('UPI Generation error:', error);
        return NextResponse.json({ error: error.message || 'Failed to generate UPI QR' }, { status: 500 });
    }
}
