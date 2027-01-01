// Propleme Title = Shopping Cart
// Proplem Description = Create a reusable React component that allows users to add products to a shopping cart and manage the quantities of each product in the cart.

import type { Product } from "../../types";
import ShoppingCart from "./ShoppingCart";

const products: Omit<Product, "stock">[] = [
  { id: 1, title: "Mouse", price: 2000 },
  { id: 2, title: "Keyboard", price: 4500 },
  { id: 3, title: "Monitor", price: 32000 },
  { id: 4, title: "Headphones", price: 6500 },
  { id: 5, title: "Mouse Pad", price: 900 },
];

function Page() {
  return (
    <div>
      <h1>Shopping Cart</h1>
      <p>Manage your products and quantities</p>
      <ShoppingCart products={products} />
    </div>
  );
}

export default Page;
