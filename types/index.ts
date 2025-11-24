export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number; // Цена до скидки
  image: string;
  images?: string[]; // Дополнительные фото
  category: string;
  brand?: string;
  sizes?: string[]; // Доступные размеры
  colors?: string[]; // Доступные цвета
  inStock: boolean;
  rating?: number;
  reviewsCount?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface User {
  name: string;
  location: string;
  avatar?: string;
  referralCode?: string;
  bonusPoints?: number;
}

export interface FilterOptions {
  category: string;
  minPrice?: number;
  maxPrice?: number;
  sizes: string[];
  colors: string[];
  inStockOnly: boolean;
}

export interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'sale' | 'new_collection' | 'order' | 'bonus';
  read: boolean;
  createdAt: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  deliveryCost: number;
  finalTotal: number;
  paymentMethod: string;
  deliveryData: {
    name: string;
    phone: string;
    address: string;
    city: string;
    postalCode?: string;
    deliveryType: 'courier' | 'pickup';
  };
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  updatedAt: string;
  trackingNumber?: string;
}

