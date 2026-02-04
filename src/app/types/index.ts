export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'lace' | 'closure' | 'frontal' | 'ready-to-wear';
  length: string;
  texture: string;
  color: string;
  density: string;
  images: string[];
  stock: number;
  featured?: boolean;
  newArrival?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  image: string;
}

export interface Booking {
  id: string;
  serviceId: string;
  serviceName: string;
  date: string;
  status: 'pending' | 'confirmed' | 'completed';
  customerName: string;
  customerPhone: string;
  wigPhoto?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  customerInfo: {
    name: string;
    phone: string;
    address: string;
  };
  deliveryOption: 'pickup' | 'shipping';
  paymentMethod: string;
  date: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  isAdmin?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  image?: string;
}
