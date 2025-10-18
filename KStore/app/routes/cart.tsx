import React from "react";
import { FaTrashAlt } from "react-icons/fa";
import { useNavigate } from "react-router"; 
import { useCart } from "../context/CartContext.jsx";

export function meta() {
  return [
    { title: "Shopping Cart - KStore" },
    { name: "description", content: "View and manage your shopping cart" },
  ];
}

export default function Cart() {
  const navigate = useNavigate(); 
  const { items: cartItems, removeItem, updateQuantity, subtotal } = useCart();

  const [coupon, setCoupon] = React.useState("");
  const [discount, setDiscount] = React.useState(0);
  const [message, setMessage] = React.useState("");
  const [notification, setNotification] = React.useState("");

  const shipping = subtotal > 0 ? 0 : 0;

  const handleApplyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (code === "SAVE20") {
      setDiscount(subtotal * 0.2);
      setMessage(" Coupon applied! You got 20% off.");
    } else if (code === "DISCOUNT10") {
      setDiscount(subtotal * 0.1);
      setMessage(" Coupon applied! You got 10% off.");
    } else if (code === "") {
      setMessage(" Please enter a coupon code.");
      setDiscount(0);
    } else {
      setMessage(" Invalid coupon code.");
      setDiscount(0);
    }
  };

  const total = subtotal - discount + shipping;

  const handleCheckout = () => {
    navigate("/checkout"); 
  };

  return (
    <main className="pt-20 px-4 container mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-center text-orange-500">
         Your Shopping Cart
      </h1>

      {}
      {notification && (
        <div className="fixed top-5 right-5 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg animate-bounce">
          {notification}
        </div>
      )}

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {/* 🧺 Cart Items */}
        <div className="md:col-span-2 bg-white rounded-2xl shadow-lg p-6 space-y-6">
          {cartItems.length === 0 ? (
            <p className="text-gray-600 text-center">Your cart is empty </p>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-b border-gray-200 pb-4 hover:bg-orange-50 rounded-xl p-2 transition-all duration-200"
              >
                <div className="flex items-center gap-4">
                  <img
                      src={item.image}
                      alt={item.title || item.name}
                    className="w-20 h-20 object-cover rounded-xl shadow-sm"
                  />
                  <div>
                      <h2 className="text-lg font-semibold text-gray-800">{item.title || item.name}</h2>
                      <p className="text-xs text-gray-500">{item.selectedColor} • {item.selectedSize}</p>
                    <p className="text-orange-500 font-medium">
                        ${item.price.toFixed(2)}
                    </p>
                  </div>
                </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border rounded-lg">
                      <button className="px-2" onClick={() => updateQuantity(item.id, item.selectedColor, item.selectedSize, item.quantity - 1)}>-</button>
                      <span className="px-3">{item.quantity}</span>
                      <button className="px-2" onClick={() => updateQuantity(item.id, item.selectedColor, item.selectedSize, item.quantity + 1)}>+</button>
                    </div>
                    <button
                      onClick={() => { removeItem(item.id, item.selectedColor, item.selectedSize); setNotification(`${item.title || item.name} removed from cart 🗑️`); setTimeout(() => setNotification(""), 2500); }}
                      className="text-red-500 hover:text-red-600 transition"
                    >
                      <FaTrashAlt size={18} />
                    </button>
                  </div>
              </div>
            ))
          )}
        </div>

        {/* 💰 Summary */}
        <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4 h-fit">
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-4">
            Order Summary
          </h2>

          {/* Coupon Input */}
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Enter coupon code"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <button
              onClick={handleApplyCoupon}
              className="bg-orange-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-orange-600 transition"
            >
              Apply
            </button>
          </div>

          {message && (
            <p
              className={`text-sm mt-1 ${
                message.startsWith("🎉") || message.startsWith("✅")
                  ? "text-green-600"
                  : "text-red-500"
              }`}
            >
              {message}
            </p>
          )}

          <div className="border-t pt-4 space-y-2 text-gray-700">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Discount:</span>
              <span className="text-green-600">-${discount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping:</span>
              <span className="text-green-500">Free</span>
            </div>

            <hr className="my-2" />

            <div className="flex justify-between text-lg font-bold text-gray-800">
              <span>Total:</span>
              <span className="text-orange-500">${total.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={handleCheckout}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg mt-4 transition-all duration-200"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </main>
  );
}
