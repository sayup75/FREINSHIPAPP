import { Product, Transaction } from './types';

const PRODUCTS_KEY = 'sales_app_products';
const TRANSACTIONS_KEY = 'sales_app_transactions';

// Products
export const getProducts = (): Product[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(PRODUCTS_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveProducts = (products: Product[]): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
};

export const addProduct = (product: Product): void => {
  const products = getProducts();
  products.push(product);
  saveProducts(products);
};

export const updateProduct = (id: string, updatedProduct: Product): void => {
  const products = getProducts();
  const index = products.findIndex(p => p.id === id);
  if (index !== -1) {
    products[index] = updatedProduct;
    saveProducts(products);
  }
};

export const deleteProduct = (id: string): void => {
  const products = getProducts();
  const filtered = products.filter(p => p.id !== id);
  saveProducts(filtered);
};

// Transactions
export const getTransactions = (): Transaction[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(TRANSACTIONS_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveTransactions = (transactions: Transaction[]): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
};

export const addTransaction = (transaction: Transaction): void => {
  const transactions = getTransactions();
  transactions.push(transaction);
  saveTransactions(transactions);
};

// Initialize with sample data if empty
export const initializeSampleData = (): void => {
  if (typeof window === 'undefined') return;
  
  const products = getProducts();
  if (products.length === 0) {
    const sampleProducts: Product[] = [
      {
        id: '1',
        name: 'Laptop Dell XPS 13',
        description: 'Laptop premium dengan layar 13 inch',
        price: 15000000,
        stock: 10,
        category: 'Elektronik',
        createdAt: new Date().toISOString(),
      },
      {
        id: '2',
        name: 'Mouse Logitech MX Master',
        description: 'Mouse wireless ergonomis',
        price: 1200000,
        stock: 25,
        category: 'Aksesoris',
        createdAt: new Date().toISOString(),
      },
      {
        id: '3',
        name: 'Keyboard Mechanical',
        description: 'Keyboard mechanical RGB',
        price: 800000,
        stock: 15,
        category: 'Aksesoris',
        createdAt: new Date().toISOString(),
      },
      {
        id: '4',
        name: 'Monitor LG 27 inch',
        description: 'Monitor 4K IPS 27 inch',
        price: 4500000,
        stock: 8,
        category: 'Elektronik',
        createdAt: new Date().toISOString(),
      },
      {
        id: '5',
        name: 'Webcam Logitech C920',
        description: 'Webcam HD 1080p',
        price: 1500000,
        stock: 20,
        category: 'Aksesoris',
        createdAt: new Date().toISOString(),
      },
    ];
    saveProducts(sampleProducts);
  }
};
