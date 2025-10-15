// src/services/Products.ts
import { API_URL } from "../config/api";
import type { Product } from "../types/Products";

// Productos quemados de ejemplo con imágenes
export const products: Product[] = [
  {
    id: 1,
    name: "T-shirt",
    quantity: 15,
    price: 25,
    stock: 50,
    category: "Clothing",
    imageUrl: "https://i.imgur.com/tshirt.png",
    description: "Comfortable cotton t-shirt"
  },
  {
    id: 2,
    name: "Sneakers",
    quantity: 15,
    price: 120,
    stock: 30,
    category: "Shoes",
    imageUrl: "https://i.imgur.com/sneakers.png",
    description: "Stylish running shoes"
  },
  {
    id: 3,
    name: "Backpack",
    quantity: 15,
    price: 60,
    stock: 20,
    category: "Bags",
    imageUrl: "https://i.imgur.com/backpack.png",
    description: "Durable backpack for everyday use"
  },
  {
    id: 4,
    name: "Hat",
    quantity: 15,
    price: 15,
    stock: 40,
    category: "Accessories",
    imageUrl: "https://i.imgur.com/hat.png",
    description: "Trendy cotton hat"
  }
];

// Obtener todos los productos desde el backend
export async function getProducts(): Promise<Product[]> {
  try {
    const response = await fetch(`${API_URL}/products`);
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Error fetching products");
    }
    return response.json();
  } catch (error) {
    console.error("Falling back to hardcoded products:", error);
    return products; // Retorna los productos quemados si falla la API
  }
}

// Eliminar un producto por ID
export async function deleteProductById(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/products/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Error deleting product");
  }
}
