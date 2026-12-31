import type { Order } from "../../types";
import OrderItem from "./OrderItem";

function OrderList({ orders }: { orders: Order[] }) {
  if (orders.length === 0) {
    return <p>No orders found</p>;
  }

  const totalAmount = orders
    .filter((order) => order.status !== "cancelled")
    .reduce((sum, order) => sum + order.amount, 0);

  return (
    <div>
      <p>
        Total: {totalAmount}
        DA
      </p>
      {orders.map((order) => (
        <OrderItem
          key={order.id}
          id={order.id}
          customer={order.customer}
          amount={order.amount}
          status={order.status}
        />
      ))}
    </div>
  );
}

export default OrderList;
