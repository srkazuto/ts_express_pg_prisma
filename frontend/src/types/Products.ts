export interface Product {
  id: number;
  name: string;
  quantity: number;
  price: number;
  stock: number
  category: string
  imageUrl?: string;
  description?: string;
}
