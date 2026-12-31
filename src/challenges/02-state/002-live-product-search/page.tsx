// Propleme Title = Live Product Search
// Proplem Description = This component allows users to search for products in real-time.

import type { ProductSearchProps } from "../../types";
import ProductSearch from "./ProductSearch";

const products: ProductSearchProps[] = [
  { id: 1, title: "Keyboard" },
  { id: 2, title: "Mouse" },
  { id: 3, title: "Monitor" },
  { id: 4, title: "Headphones" },
  { id: 5, title: "Mouse Pad" },
];

function Page() {
  return (
    <div>
      <h1>Live Product Search</h1>
      <p>This component allows users to search for products in real-time.</p>

      <ProductSearch products={products} />
    </div>
  );
}

export default Page;
