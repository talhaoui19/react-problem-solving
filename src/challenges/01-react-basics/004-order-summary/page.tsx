// Propleme Title = Order Summary
// Proplem Description = Create a reusable React component that displays a list of orders with their customer name, amount, and status using TypeScript props.

import type { Order } from "../../types";
import OrderList from "./OrderList";

const orders: Order[] = [
  { id: 101, customer: "Ali", amount: 3500, status: "delivered" },
  { id: 102, customer: "Lina", amount: 1200, status: "pending" },
  { id: 103, customer: "Omar", amount: 5000, status: "cancelled" },
];

function Page() {
  return (
    <div>
      <h1>Order Summary</h1>
      <p>
        This component displays a list of orders with their customer name,
        amount, and status. It also calculates the total amount of non-cancelled
        orders.
      </p>

      <OrderList orders={orders} />
    </div>
  );
}

export default Page;
