"use client";

import { useEffect, useState } from "react";

export default function CartPage() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [nonce, setNonce] = useState("");
  const [error, setError] = useState("");

  // Fetch cart using local API which forwards Cart-Token
  useEffect(() => {
    const fetchCart = async () => {
      setLoading(true);
      try {
        // Ensure session cookie exists
        await fetch("/api/cart/session", { credentials: "include" });
        const res = await fetch("/api/cart", { credentials: "include" });
        const data = await res.json();
        setCart(data);
      } catch (err) {
        setError("Failed to load cart");
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  if (loading) return <p>Loading cart...</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  if (!cart || !cart.items || cart.items.length === 0) return <p>Your cart is empty.</p>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold mb-4">Your Cart</h1>
      <ul className="space-y-4">
        {cart.items.map((item) => (
          <li key={item.key} className="border p-4 rounded">
            <h2 className="text-xl font-semibold">{item.name}</h2>
            <p>Quantity: {item.quantity}</p>
            <p>Price: {item.totals.total}</p>
          </li>
        ))}
      </ul>

      <div className="mt-6">
        <h2 className="text-xl font-bold">Total: {cart.totals.total}</h2>
      </div>
    </div>
  );
}
