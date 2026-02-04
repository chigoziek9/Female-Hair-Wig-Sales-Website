export interface Product {
  id: string;
  name: string;
  category: 'lace-wig' | 'closure-wig' | 'frontal-wig' | 'ready-to-wear';
  price: number;
  images: string[];
  length: string;
  texture: string;
  color: string;
  density: string;
  inStock: boolean;
  description: string;
  careInstructions: string[];
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Booking {
  id: string;
  service: Service;
  date: string;
  time: string;
  customerName: string;
  phone: string;
  email: string;
  wigPhoto?: string;
  notes?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  customerName: string;
  phone: string;
  address: string;
  deliveryMethod: 'pickup' | 'shipping';
  paymentMethod: 'bank-transfer' | 'paystack' | 'flutterwave';
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  orders: Order[];
  bookings: Booking[];
}
