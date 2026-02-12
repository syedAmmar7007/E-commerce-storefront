import PlaceOrderButton from "./place-order";

const CartSummary = ({ items }) => {
  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">Price Details</h2>

      <div className="flex justify-between mb-2">
        <span>Total</span>
        <span>${total}</span>
      </div>

      <PlaceOrderButton />
    </div>
  );
};

export default CartSummary;

