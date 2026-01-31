import QRCode from 'qrcode';

interface UPIPaymentParams {
    vendorUPI: string;
    vendorName: string;
    amount: number;
    orderNumber: string;
}

export function generateUPIIntent(params: UPIPaymentParams): string {
    const { vendorUPI, vendorName, amount, orderNumber } = params;

    // Clean params to ensure they are valid for URL
    const payeeAddress = vendorUPI;
    const payeeName = (vendorName || 'RentSetu Vendor').replace(/[^a-zA-Z0-9 ]/g, ''); // Basic sanitization
    const transactionNote = `Order-${orderNumber}`;

    // Construct UPI URL strictly following spec
    // upi://pay?pa=...&pn=...&am=...&cu=INR&tn=...

    const upiURL = new URL('upi://pay');
    upiURL.searchParams.set('pa', payeeAddress);        // Payee address
    upiURL.searchParams.set('pn', payeeName);           // Payee name
    upiURL.searchParams.set('am', amount.toString());   // Amount
    upiURL.searchParams.set('cu', 'INR');               // Currency
    upiURL.searchParams.set('tn', transactionNote);     // Transaction note

    return upiURL.toString();
}

/**
 * Generates a QR Code Data URL (base64 image) for the given UPI parameters
 */
export async function generateUPIQRCode(params: UPIPaymentParams): Promise<string> {
    try {
        const upiIntent = generateUPIIntent(params);
        const qrCodeDataURL = await QRCode.toDataURL(upiIntent, {
            width: 300,
            margin: 2,
            color: {
                dark: '#000000',
                light: '#ffffff'
            },
            errorCorrectionLevel: 'H'
        });
        return qrCodeDataURL;
    } catch (error) {
        console.error('QR Code generation failed:', error);
        throw new Error('Failed to generate QR code');
    }
}
