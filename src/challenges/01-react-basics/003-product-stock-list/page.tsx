// Propleme Title = Product Stock List
// Proplem Description = Create a reusable React component that displays a list of products with their name, price, and stock status using TypeScript props.

import ProductList from "./ProductList";

const products = [
  { id: 1, title: "Keyboard", price: 4500, stock: 12 },
  { id: 2, title: "Mouse", price: 2000, stock: 3 },
  { id: 3, title: "Monitor", price: 32000, stock: 0 },
];

function Page() {
  return (
    <div>
      <h1>Product Stock List</h1>
      <p>This is the Product Stock List component.</p>

      <ProductList products={products} />
    </div>
  );
}

export default Page;
