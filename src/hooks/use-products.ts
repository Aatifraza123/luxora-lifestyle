import { useState, useEffect } from "react";
import { Product } from "@/data/products";
import { productsApi } from "@/lib/api";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const apiProducts = await productsApi.getAll();
      setProducts(apiProducts);
    } catch (error) {
      console.error('Failed to load products from API:', error);
      setError('Failed to load products');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
    
    // Global event listener for product updates
    const handleProductUpdate = () => {
      loadProducts();
    };

    // Listen for custom events from admin panel
    window.addEventListener("products_updated", handleProductUpdate);
    window.addEventListener("product_added", handleProductUpdate);
    window.addEventListener("product_deleted", handleProductUpdate);
    window.addEventListener("product_modified", handleProductUpdate);
    
    // Also listen for storage changes (fallback)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "luxora_products") {
        loadProducts();
      }
    };
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("products_updated", handleProductUpdate);
      window.removeEventListener("product_added", handleProductUpdate);
      window.removeEventListener("product_deleted", handleProductUpdate);
      window.removeEventListener("product_modified", handleProductUpdate);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  return { 
    products, 
    loading, 
    error,
    refresh: loadProducts 
  };
}
