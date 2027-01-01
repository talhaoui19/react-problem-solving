type Product = {
  id: number;
  title: string;
  price: number;
  stock: number;
};

type Order = {
  id: number;
  customer: string;
  amount: number;
  status: "pending" | "delivered" | "cancelled";
};

type QuantitySelectorProps = { price: number; stock: number };

type ProductSearchProps = {
  id: number;
  title: string;
};

export type CartProduct = {
  id: number;
  title: string;
  price: number;
};

type CartItem = Omit<Product, "stock"> & {
  quantity: number;
};

export type {
  Product,
  Order,
  ProductSearchProps,
  QuantitySelectorProps,
  CartItem,
};
