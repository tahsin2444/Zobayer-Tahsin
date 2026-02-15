
export enum Category {
  FRUITS = 'অর্গানিক ফল',
  VEGETABLES = 'অর্গানিক সবজি',
  RICE = 'অর্গানিক চাল',
  HONEY = 'অর্গানিক মধু',
  SPICES = 'অর্গানিক মসলা',
  DAIRY = 'দুগ্ধজাত পণ্য'
}

export interface ProductVariation {
  label: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number; // Base price
  image: string;
  description: string;
  stock: number;
  weight?: string;
  variations?: ProductVariation[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedVariation?: ProductVariation;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
}
