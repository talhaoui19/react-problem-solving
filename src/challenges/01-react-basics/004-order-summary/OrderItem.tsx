import type { Order } from "../../types";

function getStatusLabel(status: Order["status"]) {
  return status === "pending"
    ? "قيد الانتظار"
    : status === "delivered"
      ? "تم التوصيل"
      : "ملغى";
}

function OrderItem({ customer, amount, status }: Order) {
  return (
    <div>
      <p>
        {customer} - {amount} DA - {getStatusLabel(status)}
      </p>
    </div>
  );
}

export default OrderItem;
