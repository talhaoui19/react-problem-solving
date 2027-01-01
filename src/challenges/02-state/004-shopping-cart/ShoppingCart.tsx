import { useState } from "react";
import type { CartItem, CartProduct } from "../../types";

function ShoppingCart({ products }: { products: CartProduct[] }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  function addToCart(product: CartProduct) {
    if (cart.find((item) => item.id === product.id)) {
      setCart(
        cart.map((item) => {
          if (item.id === product.id) {
            return { ...item, quantity: item.quantity + 1 };
          } else {
            return item;
          }
        }),
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  }

  function updateQuantity(id: number, amount: number) {
    setCart(
      cart
        .map((item) => {
          if (item.id === id) {
            return { ...item, quantity: item.quantity + amount };
          } else {
            return item;
          }
        })
        .filter((item) => item.quantity > 0),
    );
  }

  return (
    <div>
      {products.map((product) => (
        <div key={product.id}>
          <p>Title: {product.title}</p>
          <p>Price: {product.price} DA</p>
          <button type="button" onClick={() => addToCart(product)}>
            Add to cart
          </button>
          <br />
          <span>----------------------</span>
        </div>
      ))}
      <p>---------------------- Cart ----------------------</p>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        cart.map((item) => (
          <div key={item.id}>
            <p>Title: {item.title}</p>
            <p>Price: {item.price} DA</p>
            <div style={{ display: "flex" }}>
              <button type="button" onClick={() => updateQuantity(item.id, -1)}>
                -
              </button>
              <p>Quantity : {item.quantity}</p>
              <button type="button" onClick={() => updateQuantity(item.id, 1)}>
                +
              </button>
            </div>
            <span>----------------------</span>
          </div>
        ))
      )}
      <p>
        Total: {cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}{" "}
        DA
      </p>
    </div>
  );
}

export default ShoppingCart;
