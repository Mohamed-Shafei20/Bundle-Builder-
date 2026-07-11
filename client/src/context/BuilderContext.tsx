import { createContext, useState, useEffect, type ReactNode } from "react";
import products from "../data/cart.json";
import type { SelectedProduct } from "../types/product.types";

// Types
interface BuilderState {
  selectedProducts: SelectedProduct[];
  totalPrice: number;
}

interface BuilderContextType extends BuilderState {
  addProduct: (product: SelectedProduct) => void;
  updateProduct: (
    productId: string,
    updates: Partial<SelectedProduct>,
    variant?: string,
  ) => void;
  removeProduct: (productId: string, variant?: string) => void;
  saveCart: () => Promise<void>;
}

// Create Context
// eslint-disable-next-line react-refresh/only-export-components
export const BuilderContext = createContext<BuilderContextType | undefined>(
  undefined,
);

// Provider Component
export const BuilderProvider = ({ children }: { children: ReactNode }) => {
  const [selectedProducts, setSelectedProducts] = useState<SelectedProduct[]>(
    [],
  );
  // Fetch default cart data from server
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await fetch("http://localhost:3001/api/cart");
        if (!response.ok) {
          throw new Error("Failed to fetch cart");
        }
        const data = await response.json();
        setSelectedProducts(data);
      } catch (error) {
        console.error("Error fetching cart:", error);

        // Try to load from localStorage backup first
        try {
          const localBackup = localStorage.getItem("wyze-cart-backup");
          if (localBackup) {
            const { products: localProducts } = JSON.parse(localBackup);
            setSelectedProducts(localProducts);
            return;
          }
        } catch (localError) {
          console.error("Error loading from localStorage:", localError);
        }

        // Use fallback cart data if no localStorage backup
        setSelectedProducts(products);
      }
    };

    fetchCart();
  }, []);

  // Calculate total price
  const totalPrice = selectedProducts.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0,
  );

  // Add or update product
  const addProduct = (product: SelectedProduct) => {
    setSelectedProducts((prev) => {
      const existingIndex = prev.findIndex(
        (p) =>
          p.productId === product.productId && p.variant === product.variant,
      );

      if (existingIndex >= 0) {
        // Update existing product
        const updated = [...prev];
        updated[existingIndex] = product;
        return updated;
      } else {
        // Add new product
        return [...prev, product];
      }
    });
  };

  // Update specific product fields
  const updateProduct = (
    productId: string,
    updates: Partial<SelectedProduct>,
    variant?: string,
  ) => {
    setSelectedProducts((prev) =>
      prev.map((p) => {
        // Match by productId and variant (or both undefined/empty)
        const variantMatch = p.variant === variant || (!p.variant && !variant);
        const isMatch = p.productId === productId && variantMatch;
        return isMatch ? { ...p, ...updates } : p;
      }),
    );
  };

  // Remove product
  const removeProduct = (productId: string, variant?: string) => {
    setSelectedProducts((prev) =>
      prev.filter((p) => {
        // Match by productId and variant (or both undefined/empty)
        const variantMatch = p.variant === variant || (!p.variant && !variant);
        return !(p.productId === productId && variantMatch);
      }),
    );
  };

  // Save cart to server
  const saveCart = async () => {
    try {
      const response = await fetch("http://localhost:3001/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(selectedProducts),
      });

      if (!response.ok) {
        throw new Error("Failed to save cart");
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Error saving cart:", error);
      throw error;
    }
  };

  const value: BuilderContextType = {
    selectedProducts,
    totalPrice,
    addProduct,
    updateProduct,
    removeProduct,
    saveCart,
  };

  return (
    <BuilderContext.Provider value={value}>{children}</BuilderContext.Provider>
  );
};
