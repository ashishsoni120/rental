import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Format price in Indian Rupees
export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

// Format date in Indian format
export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

// Generate UPI Intent URL
export function generateUPIIntent(
  vendorUPI: string,
  vendorName: string,
  amount: number,
  orderNumber: string
): string {
  const params = new URLSearchParams({
    pa: vendorUPI,
    pn: vendorName,
    am: amount.toString(),
    cu: "INR",
    tn: `Order-${orderNumber}`,
  });
  return `upi://pay?${params.toString()}`;
}

// Validate Indian GSTIN
export function validateGSTIN(gstin: string): boolean {
  const gstinRegex =
    /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  return gstinRegex.test(gstin.toUpperCase());
}

// Validate Indian Pincode
export function validatePincode(pincode: string): boolean {
  return /^[1-9][0-9]{5}$/.test(pincode);
}

// Calculate GST
export function calculateGST(
  subtotal: number,
  vendorState: string,
  customerState: string
) {
  const isInterstate =
    vendorState.toLowerCase() !== customerState.toLowerCase();

  let cgst = 0;
  let sgst = 0;
  let igst = 0;

  if (isInterstate) {
    igst = Math.round(subtotal * 0.18 * 100) / 100;
  } else {
    cgst = Math.round(subtotal * 0.09 * 100) / 100;
    sgst = Math.round(subtotal * 0.09 * 100) / 100;
  }

  return {
    subtotal,
    cgst,
    sgst,
    igst,
    total: Math.round((subtotal + cgst + sgst + igst) * 100) / 100,
    isInterstate,
  };
}
