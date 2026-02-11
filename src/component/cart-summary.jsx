// const CartSummary = ({ items }) => {
//   const totalMRP = items.reduce(
//     (acc, item) => acc + item.price * item.quantity,
//     0,
//   );
//   const discount = Math.floor(totalMRP * 0.1); // example 10% discount
//   const convenienceFee = 99; // fixed
//   const totalAmount = totalMRP - discount + convenienceFee;

//   return (
//     <div className="bg-white p-6 rounded-xl border border-[#427A43]/20 shadow-lg">
//       <h2 className="text-2xl font-bold text-[#005F02] mb-4">
//         Price Details ({items.length} Items)
//       </h2>
//       <div className="flex justify-between text-gray-700 mb-2">
//         <span>Total MRP</span>
//         <span>${totalMRP.toFixed(2)}</span>
//       </div>
//       {/* <div className="flex justify-between text-green-600 mb-2">
//         <span>Discount on MRP</span>
//         <span>-${discount.toFixed(2)}</span>
//       </div> */}
//       <div className="flex justify-between text-gray-700 mb-2">
//         <span>Convenience Fee</span>
//         <span>${convenienceFee}</span>
//       </div>
//       <div className="flex justify-between text-xl font-bold mt-4 border-t border-gray-300 pt-2">
//         <span>Total Amount</span>
//         <span>${totalAmount.toFixed(2)}</span>
//       </div>
//       <button className="w-full mt-6 bg-pink-500 text-white py-3 rounded-xl font-semibold hover:bg-pink-600 transition">
//         PLACE ORDER
//       </button>
//     </div>
//   );
// };

// export default CartSummary;
// src/components/CartSummary.jsx

import CheckoutButton from "./checkout-button";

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

      <CheckoutButton />
    </div>
  );
};

export default CartSummary;

