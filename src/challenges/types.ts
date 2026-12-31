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

export type { Product, Order, QuantitySelectorProps };
