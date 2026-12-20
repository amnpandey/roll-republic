export type PaymentMethod = "upi" | "card" | "cod";

export interface CheckoutCustomer {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
  notes?: string;
}

export interface DemoOrder {
  id: string;
  createdAt: string;
  customer: CheckoutCustomer;
  paymentMethod: PaymentMethod;
  items: import("./cart").CartItem[];
  totals: import("./cart").CartTotals;
}
