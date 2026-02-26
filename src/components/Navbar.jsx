import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useSelector } from "react-redux";

const Navbar = () => {
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);

  return (
    <nav className="bg-white shadow-md fixed top-0 w-full z-40">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16 items-center">

          {/* LEFT - LOGO */}
          <Link to="/" className="text-xl font-bold">
           PriyaWear
          </Link>

          {/* CENTER - LINKS */}
          <div className="flex gap-6">
            <Link to="/" className="hover:text-gray-500">
              Home
            </Link>
            <Link to="/products" className="hover:text-gray-500">
              Products
            </Link>
          </div>

          {/* RIGHT - CART */}
          <button
            onClick={() => navigate("/cart")}
            className="relative"
          >
            <ShoppingCart size={24} />
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartItems.length}
              </span>
            )}
          </button>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;