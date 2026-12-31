import { useState } from "react";
import type { QuantitySelectorProps } from "../../types";

function QuantitySelector({ price, stock }: QuantitySelectorProps) {
  const [quantity, setQuantity] = useState(1);

  if (stock === 0) {
    return <p>Out of stock</p>;
  }
  return (
    <div>
      {price} DA || Stock: {stock}
      <br />
      <br />
      <button
        type="button"
        disabled={quantity <= 1}
        onClick={() => {
          setQuantity(quantity - 1);
        }}
      >
        -
      </button>
      <span>{quantity}</span>
      <button
        type="button"
        disabled={quantity >= stock}
        onClick={() => {
          setQuantity(quantity + 1);
        }}
      >
        +
      </button>
      <p>Total: {price * quantity} DA</p>
      <button
        type="button"
        disabled={quantity === 1}
        onClick={() => {
          setQuantity(1);
        }}
      >
        Reset
      </button>
    </div>
  );
}

export default QuantitySelector;
