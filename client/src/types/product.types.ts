export interface ProductVariant {
  color: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  priceType?: string;
  image: string;
  features?: string[];
  variants: ProductVariant[];
  learnMoreUrl: string;
  isFree?: boolean;
}

export interface Category {
  id: string;
  name: string;
  products: Product[];
}

export interface ProductsData {
  categories: Category[];
}

export interface SelectedProduct {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  variant?: string;
  categoryId: string;
}
