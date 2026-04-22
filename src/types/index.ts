export interface User {
  id: string;
  login: string;
  email: string;
  password: string;
  dateOfBirth: string;
  emailVerified: boolean;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  category: string;
  rating: number;
  reviews: Review[];
  image: string;
  images: string[];
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  text: string;
  date: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  product: Product;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'paid' | 'shipping' | 'ready' | 'picked_up' | 'cancelled';
  createdAt: string;
  paidAt?: string;
  shippedAt?: string;
  pickedUpAt?: string;
  deliveryAddress?: DeliveryAddress;
}

export interface DeliveryAddress {
  city: string;
  street: string;
  building: string;
  apartment: string;
  zipCode: string;
}

export interface AuthContextType {
  user: User | null;
  login: (login: string, password: string) => boolean;
  register: (login: string, email: string, password: string, dateOfBirth: string) => boolean;
  logout: () => void;
  verifyEmail: () => void;
}

export interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
}

export interface OrderContextType {
  orders: Order[];
  createOrder: (items: CartItem[], total: number, address: DeliveryAddress, userId: string) => string;
  payOrder: (orderId: string) => void;
  markPickedUp: (orderId: string) => void;
  getUserOrders: () => Order[];
}
