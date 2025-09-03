"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import useUser from '../../hooks/useUser';


export default function BuyAndCartBtn({ pId, q, variationId }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const user = useUser();

  console.log(pId, q)
  const API_BASE = "https://dev-nuwardrobe.pantheonsite.io/wp-json/wc/store";




  async function initCartSession() {
    const res = await fetch("/api/cart/session");
    return res.json(); // { token, nonce }
  }

  async function initWooSession() {
    const res = await fetch("https://dev-nuwardrobe.pantheonsite.io/wp-json/custom/v1/session", {
      credentials: "include",
    });
    const { nonce } = await res.json();
    return nonce;
  }

  async function getStoreNonce() {
    const res = await fetch("https://dev-nuwardrobe.pantheonsite.io/wp-json/custom/v1/nonce");
    const { nonce } = await res.json();
    return nonce;
  }
 
  const handleAddToCart = async () => {
     const { token, nonce } = await initCartSession();

    const res = await fetch("/api/cart/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        token,
        nonce,
        id: pId,
        quantity: q,
      }),
    });

    const cart = await res.json();
    console.log("Cart updated:", cart);
  };
  // const handleAddToCart = async() =>{
  //   const res = await fetch("https://dev-nuwardrobe.pantheonsite.io/wp-json/headless/v1/add-to-cart", {
  //     method: "POST",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify({ product_id: pId, quantity: q })
  //   });

  //   const data = await res.json();
  //   console.log(data);

  // }

  const handleBuyNow = async () => {
    await handleAddToCart();
    router.push("/checkout"); 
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