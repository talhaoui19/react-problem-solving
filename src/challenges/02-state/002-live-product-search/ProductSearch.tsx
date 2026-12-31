import { useState } from "react";
import type { ProductSearchProps } from "../../types";

function ProductSearch({ products }: { products: ProductSearchProps[] }) {
  const [searchValue, setSearchValue] = useState("");

  const filteredProducts = products
    .filter((product) =>
      product.title
        .trim()
        .toLowerCase()
        .includes(searchValue.trim().toLowerCase()),
    )
    .map((product) => <p key={product.id}>{product.title}</p>);
  return (
    <div>
      <h2>Product Search</h2>
      <input
        type="text"
        placeholder="Search products..."
        value={searchValue}
        onChange={(event) => setSearchValue(event.target.value)}
      />

      {filteredProducts.length > 0 ? (
        filteredProducts
      ) : (
        <p>No results for "{searchValue}"</p>
      )}

      <p>Results: {filteredProducts.length}</p>

      <button
        type="button"
        disabled={searchValue === ""}
        onClick={() => setSearchValue("")}
      >
        Clear
      </button>
    </div>
  );
}

export default ProductSearch;
