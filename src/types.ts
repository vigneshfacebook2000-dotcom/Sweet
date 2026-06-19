export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'mithai' | 'chikki' | 'floss';
  tags: string[];
  features?: string[];
  weightOptions?: string[]; // e.g., ["250g", "500g", "1kg"]
  customizationLabel?: string; // e.g. "Select Flavour Layering" or "Nut Ratios"
  customizationOptions?: string[]; // e.g. ["Pista", "Kaju", "Almond"] or ["Rose", "Saffron", "Cardamom"]
}

export interface CustomBox {
  id: string;
  boxStyleId: string;
  selectedItems: { product: Product; quantity: number }[];
  greetingMessage: string;
  recipientName: string;
  giftRibbon: string;
  price: number;
  totalItemsCount: number;
}

export interface BoxStyle {
  id: string;
  name: string;
  colorClass: string;
  bgGradient: string;
  accentColor: string;
  description: string;
  extraCost: number;
}

export interface CartItem {
  id: string; // unique cart line ID
  isCustomBox: boolean;
  product?: Product;
  customBoxDetails?: CustomBox;
  quantity: number;
  selectedWeight?: string;
  selectedOptions?: string[]; // custom flavors, notes
  specialInstructions?: string;
}

export interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
  deliveryDate: string;
  deliveryTimeSlot: string;
  giftRibbon: string;
  paymentMethod: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  customerInfo: CustomerInfo;
  subtotal: number;
  packagingFee: number;
  deliveryFee: number;
  total: number;
  status: 'ordered' | 'crystallizing' | 'handcrafting' | 'gilded' | 'shipped' | 'delivered';
  orderDate: string;
}
