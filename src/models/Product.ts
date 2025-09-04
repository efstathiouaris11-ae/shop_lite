export type Product = {
  id: string;
  title: string;
  price: number;
  rating: number;
  category: string;
  inStock: boolean;
  images?: string[];
  description?: string;
};
