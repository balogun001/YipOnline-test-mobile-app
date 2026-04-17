import { create } from "zustand";
import { ProductState } from "./types";

export const MAX_PRODUCTS = 5;

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],

  addProduct: (product) => {
    const { products } = get();
    if (products.length >= MAX_PRODUCTS) return false;
    set({
      products: [...products, { ...product, id: Date.now().toString() }],
    });
    return true;
  },

  removeProduct: (id) =>
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
    })),
}));
