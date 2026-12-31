import type { Product } from "../../types";

function ProductItem({ id, title, price, stock }: Product) {
  function getStockStatus(stock: number) {
    if (stock === 0) {
      return "Out of stock";
    }

    if (stock >= 1 && stock <= 5) {
      return "Low stock";
    }

    return "In stock";
  }
  return (
    <div>
      <span> {id} --------</span>
      <p>Title: {title}</p>
      <p>Price: {price} DA</p>
      <p>
        Stock: {getStockStatus(stock)} ({stock})
      </p>
    </div>
  );
}

export default ProductItem;
