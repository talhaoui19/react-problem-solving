import type { Product } from "../../types";
import ProductItem from "./ProductItem";

function ProductList({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return <p>No product found</p>;
  }

  return (
    <div>
      {products.map((product) => (
        <ProductItem
          key={product.id}
          id={product.id}
          title={product.title}
          price={product.price}
          stock={product.stock}
        />
      ))}

      <p>|||||||||||||||</p>
      <p>
        Available : {products.filter((product) => product.stock).length} /{" "}
        {products.length}
      </p>
    </div>
  );
}

export default ProductList;
