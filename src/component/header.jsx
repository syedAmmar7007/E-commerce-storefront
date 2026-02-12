import { Link } from "react-router-dom";
import { useCart } from "../store/cart-context";

const Header = () => {
  const { cartItems } = useCart();

  return (
    <header className="bg-[#F2E3BB] shadow-md py-4 border-b border-[#427A43]/20">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6">
        {/* Logo */}
        <Link
          to="/dashboard"
          className="text-3xl font-bold text-[#005F02] hover:text-[#427A43] transition"
        >
          E-Shop
        </Link>

        {/* Right actions */}
        <div className="flex items-center gap-4">
          {/* Profile */}
          <Link
            to="/profile"
            className="px-4 py-2 rounded-full border border-[#005F02] text-[#005F02] font-semibold hover:bg-[#005F02] hover:text-white transition"
          >
            Profile
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative px-4 py-2 rounded-full bg-[#005F02] text-white font-semibold hover:bg-[#427A43] transition flex items-center gap-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m12-9l2 9m-6-9v9"
              />
            </svg>

            <span>Cart</span>

            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold">
                {cartItems.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
};
export default Header;
