"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function BuyAndCartBtn({ pId, q, variationId }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [cartCount, setCartCount] = useState(0);


  const handleAddToCart = async () => {
    setLoading(true);
    setError(null);

    try {
    const res = await fetch('https://dev-nuwardrobe.pantheonsite.io/wp-json/custom/v1/add-to-cart', {
      method: 'POST',
      credentials: 'include', // <== crucial
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        product_id: pId,
        quantity: q || 1,
        variation_id: variationId || 0,
      }),
    });

      const data = await res.json();

      if (res.ok && data.success) {
        setCartCount(data.cart_count);
      } else {
        setError(data.message || "Something went wrong");
      }
    } catch (err) {
      setError("Failed to add to cart");
    } finally {
      setLoading(false);
    }
  };


  const handleBuyNow = () => {
 
  };

  return (
    <>
      <div className="flex flex-wrap gap-4">
        <button
          className="bg-red-600 text-white px-6 py-3 rounded-md hover:bg-red-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={handleAddToCart}
          disabled={loading}
        >
          {loading ? "Adding..." : `Add to Cart (${cartCount})`}
        </button>
        <button 
          className="bg-gray-200 text-gray-800 px-6 py-3 rounded-md hover:bg-gray-300 transition"
          onClick={handleBuyNow}
          disabled={loading}
        >
          Buy Now
        </button>
      </div>
      {error && (
        <p className="text-red-600 mt-2">
          Error adding to cart: {error}
        </p>
      )}
    </>
  );
}