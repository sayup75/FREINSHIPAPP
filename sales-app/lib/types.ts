export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Transaction {
  id: string;
  items: CartItem[];
  total: number;
  date: string;
  paymentMethod: string;
  customerName?: string;
}

export interface DashboardStats {
  totalRevenue: number;
  totalTransactions: number;
  totalProducts: number;
  lowStockProducts: number;
}
