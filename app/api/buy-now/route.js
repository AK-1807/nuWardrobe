// File: /app/api/buy-now/route.js
import { NextResponse } from "next/server";


export async function POST(req) {
   
  const body = await req.json();
  const { product_id, quantity, variation_id, user } = body;

  const WOO_BASE_URL = "https://dev-nuwardrobe.pantheonsite.io/wp-json/wc/v3";
  const WOO_CONSUMER_KEY = process.env.NEXT_PUBLIC_WOOCOMMERCE_CONSUMER_KEY;
  const WOO_CONSUMER_SECRET = process.env.NEXT_PUBLIC_WOOCOMMERCE_CONSUMER_SECRET;

  const orderData = {
    payment_method: "cod",
    payment_method_title: "Cash on Delivery",
    set_paid: false,
    billing: {
      first_name: "anonymus",
      address_1: "123 Demo Street",
      city: "Aligarh",
      state: "",
      postcode: "00100",
      country: "India",
      email: user ? user.email : "guest",
      phone: "0771234567",
    },
    shipping: {
      first_name: "anonymus",
      address_1: "123 Demo Street",
      city: "Aligarh",
      state: "",
      postcode: "00100",
      country: "LK",
    },
    line_items: [
      {
        product_id: parseInt(product_id),
        quantity: parseInt(quantity),
        ...(variation_id && { variation_id: parseInt(variation_id) }),
      },
    ],
    shipping_lines: [
      {
        method_id: "flat_rate",
        method_title: "Flat Rate",
        total: "0.00",
      },
    ],
  };

  try {
    const response = await fetch(
      `${WOO_BASE_URL}/orders?consumer_key=${WOO_CONSUMER_KEY}&consumer_secret=${WOO_CONSUMER_SECRET}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json({ message: data.message || "Error placing order" }, { status: 500 });
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ message: error.message || "Server error" }, { status: 500 });
  }
}
