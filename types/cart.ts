export interface CartCustomization {
  label: string;
  value: string;
}

export interface CartItem {
  lineId: string;
  productId?: string;
  slug?: string;
  name: string;
  image: string;
  unitPrice: number;
  quantity: number;
  diet?: "veg" | "non-veg";
  customizations?: CartCustomization[];
}

export interface CartState {
  items: CartItem[];
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
}
