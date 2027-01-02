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

type AddProductFormProps = {
  title: string;
  price: string;
  category: string;
};

type ProductFormErrorsProps = {
  title: string;
  price: string;
  category: string;
};

type ProductForm = {
  id : string,
  title : string,
  price : number,
  category : string
}

export type {
  Product,
  Order,
  ProductSearchProps,
  QuantitySelectorProps,
  CartItem,
  AddProductFormProps,
  ProductFormErrorsProps,
  ProductForm
};
