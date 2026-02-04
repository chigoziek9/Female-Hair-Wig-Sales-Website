export interface Product {
  id: string;
  name: string;
  category: 'lace' | 'closure' | 'frontal' | 'ready-to-wear';
  price: number;
  images: string[];
  description: string;
  length: string;
  texture: string;
  color: string;
  density: string;
  stock: number;
  featured: boolean;
  newArrival: boolean;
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
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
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
    deliveryOption: 'pickup' | 'shipping';
  };
  paymentMethod: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  isAdmin?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  image: string;
  rating: number;
  comment: string;
  date: string;
}
