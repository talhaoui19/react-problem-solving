// Propleme Title = Quantity Selector
// Proplem Description = Create a reusable React component that allows users to select a quantity for a product.
import QuantitySelector from "./QuantitySelector";

function Page() {
  return (
    <div>
      <h1>Quantity Selector</h1>
      <p>This component allows users to select a quantity for a product.</p>

      <QuantitySelector price={100} stock={10} />
    </div>
  );
}

export default Page;
