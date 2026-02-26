import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
  clearCart,
} from "../redux/cartSlice";

const CartPage = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.cart);

  // ✅ Total calculations
  const totalAmount = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalItems = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // ✅ Checkout simulation
  const handleCheckout = () => {
    if (items.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    alert("🎉 Order placed successfully!");
    dispatch(clearCart());
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 mt-20">
      <h2 className="text-3xl font-bold mb-8">Shopping Cart</h2>

      {items.length === 0 ? (
        <div className="text-center text-gray-500 text-lg mt-10">
          🛒 Your cart is empty.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* CART ITEMS */}
          <div className="md:col-span-2 space-y-6">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 bg-white p-4 rounded-xl shadow"
              >
                {/* IMAGE */}
                <img
                  src={item.images?.[0]?.imageUrl || "/logo.png"}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-lg border"
                />

                {/* DETAILS */}
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">
                    {item.name}
                  </h3>

                  <p className="text-gray-600 mt-1">
                    ₹{item.price}
                  </p>

                  {/* QUANTITY CONTROLS */}
                  <div className="flex items-center gap-3 mt-3">
                    <button
                      disabled={item.quantity === 1}
                      onClick={() => dispatch(decreaseQty(item.id))}
                      className={`px-3 py-1 border rounded ${
                        item.quantity === 1
                          ? "opacity-50 cursor-not-allowed"
                          : ""
                      }`}
                    >
                      −
                    </button>

                    <span className="font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => dispatch(increaseQty(item.id))}
                      className="px-3 py-1 border rounded"
                    >
                      +
                    </button>
                  </div>

                  {/* Subtotal */}
                  <p className="mt-3 font-medium text-sm">
                    Subtotal: ₹{item.price * item.quantity}
                  </p>
                </div>

                {/* REMOVE BUTTON */}
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="text-red-600 text-xl font-bold"
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          {/* ORDER SUMMARY */}
          <div className="bg-white p-6 rounded-xl shadow h-fit">
            <h3 className="text-xl font-semibold mb-6">
              Order Summary
            </h3>

            <div className="flex justify-between mb-3">
              <span>Total Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="flex justify-between mb-6 text-lg font-bold">
              <span>Total Amount</span>
              <span>₹{totalAmount}</span>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;