export interface ProductProps {
  id: string;
  name: string;
  price: string;
  photo: string | null;
}

export interface ProductState {
  products: ProductProps[];
  addProduct: (product: Omit<ProductProps, "id">) => boolean;
  removeProduct: (id: string) => void;
}
