import React, { useState } from "react";
// @ts-expect-error JSX modules
import { useCart } from "../context/CartContext.jsx";

export function meta() {
  return [
    { title: "Checkout - KStore" },
    { name: "description", content: "Complete your order and enter your details" },
  ];
}

export default function Checkout() {
  const { clear } = useCart();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    paymentMethod: "card",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });

  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      formData.paymentMethod === "card" &&
      (!formData.cardNumber || !formData.cardName || !formData.expiry || !formData.cvv)
    ) {
      alert("⚠️ Please fill in all card details before confirming the order!");
      return;
    }

    // Build order and persist to localStorage
    try {
      const raw = window.localStorage.getItem('kstore_cart');
      const items = raw ? JSON.parse(raw) : [];
      const order = {
        id: Date.now(),
        items,
        total: items.reduce((s: number, i: any) => s + i.price * (i.quantity || 1), 0),
        createdAt: new Date().toISOString(),
        status: 'delivered',
      };
      const prevRaw = window.localStorage.getItem('recentOrders');
      const prev = prevRaw ? JSON.parse(prevRaw) : [];
      window.localStorage.setItem('recentOrders', JSON.stringify([order, ...prev]));
    } catch {}

    setOrderConfirmed(true);
    clear();
  };

  if (orderConfirmed) {
    return (
      <main className="pt-20 flex flex-col items-center text-center px-4">
        <h1 className="text-3xl font-bold text-orange-500 mb-4">🎉 Order Confirmed!</h1>
        <p className="text-gray-600 max-w-md">
          Thank you for your purchase, <span className="font-semibold">{formData.fullName}</span>!
          <br /> You’ll receive a confirmation email shortly at{" "}
          <span className="text-orange-500">{formData.email}</span>.
        </p>
        <a
          href="/"
          className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition"
        >
          Back to Home
        </a>
      </main>
    );
  }

  return (
    <main className="pt-20 p-4 container mx-auto max-w-3xl">
      <h1 className="text-3xl font-bold text-center text-orange-500 mb-8">🧾 Checkout</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-lg p-8 space-y-6"
      >
        {/* Personal Info */}
        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
          />
        </div>

        <textarea
          name="address"
          placeholder="Full Address"
          value={formData.address}
          onChange={(e) =>
            setFormData({ ...formData, address: e.target.value })
          }
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
        />

        {/* Payment Method */}
        <div>
          <h2 className="font-semibold text-gray-700 mb-2">Payment Method</h2>
          <div className="flex gap-6">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="paymentMethod"
                value="card"
                checked={formData.paymentMethod === "card"}
                onChange={handleChange}
              />
              💳 Credit / Debit Card
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="paymentMethod"
                value="cash"
                checked={formData.paymentMethod === "cash"}
                onChange={handleChange}
              />
              💵 Cash on Delivery
            </label>
          </div>
        </div>

        {/* Card Details - show only if card selected */}
        {formData.paymentMethod === "card" && (
          <div className="space-y-4 border-t pt-4">
            <h3 className="font-semibold text-gray-700">Card Details</h3>
            <input
              type="text"
              name="cardNumber"
              placeholder="Card Number"
              value={formData.cardNumber}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
            />
            <input
              type="text"
              name="cardName"
              placeholder="Cardholder Name"
              value={formData.cardName}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                name="expiry"
                placeholder="MM/YY"
                value={formData.expiry}
                onChange={handleChange}
                className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
              />
              <input
                type="text"
                name="cvv"
                placeholder="CVV"
                value={formData.cvv}
                onChange={handleChange}
                className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg mt-4 transition"
        >
          Confirm Order
        </button>
      </form>
    </main>
  );
}
