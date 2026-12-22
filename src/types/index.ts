export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  discount: number;
  images: string[];
  category: string;
  subCategory: string;
  brand: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  variants?: { name: string; values: string[] }[];
  specs: Record<string, string>;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  subCategories?: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedVariant?: Record<string, string>;
}