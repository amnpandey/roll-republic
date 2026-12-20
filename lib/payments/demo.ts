import type { PaymentMethod } from "@/types/checkout";

export const paymentMethods: Array<{
  id: PaymentMethod;
  label: string;
  hint: string;
}> = [
  {
    id: "upi",
    label: "UPI",
    hint: "Demo only. Razorpay UPI will plug in here.",
  },
  {
    id: "card",
    label: "Card",
    hint: "Demo only. No card is charged.",
  },
  {
    id: "cod",
    label: "Cash on delivery",
    hint: "Pay the rider when the roll arrives.",
  },
];

export function createDemoOrderId() {
  const stamp = Date.now().toString(36).toUpperCase();
  return `RR-${stamp.slice(-6)}`;
}
