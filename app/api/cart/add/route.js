// app/api/cart/add/route.js
export async function POST(req) {
  try {
    const { id, quantity } = await req.json();
    console.log(id)

    // Step 1: Get cart session first
    const sessionRes = await fetch("http://localhost:3000/api/cart/session");
    const sessionData = await sessionRes.json();

    if (!sessionData.token || !sessionData.nonce) {
      return new Response(
        JSON.stringify({ error: "Missing cart session token/nonce" }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    // Step 2: Call Woo add-to-cart API
    const wooRes = await fetch(
      "https://dev-nuwardrobe.pantheonsite.io/wp-json/wc/store/cart/add-item",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Cart-Token": sessionData.token,
          "Nonce": sessionData.nonce,
        },
        body: JSON.stringify({
          id: id,
          quantity: quantity || 1,
        }),
      }
    );

    const text = await wooRes.text(); // read raw first
    let json;
    try {
      json = JSON.parse(text); // try parsing
    } catch {
      json = { raw: text }; // fallback if Woo returns HTML/error
    }

    return new Response(JSON.stringify(json), {
      status: wooRes.status,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}



// export default async function handler(req, res) {
//   if (req.method !== 'POST') {
//     return res.status(405).json({ message: 'Method not allowed' });
//   }

//   try {
//     const { product_id, quantity, variation_id } = req.body;

//     // WooCommerce doesn't have a direct cart/add endpoint in REST API
//     // Instead, we need to use a session-based approach or use a cart plugin
    
//     // OPTION 1: Using a cart plugin like WooCommerce API Cart
//     // This requires you to install a cart extension on your WordPress site
    
//     // OPTION 2: Create a custom endpoint in WordPress
//     // OPTION 3: Use session/cookies (simpler approach)
    
//     // For now, let's return a mock success response for testing
//     console.log('Would add to cart:', { product_id, quantity, variation_id });
    
//     res.status(200).json({
//       success: true,
//       message: 'Product added to cart successfully',
//       product_id,
//       quantity,
//       variation_id
//     });

//   } catch (error) {
//     console.error('API Error:', error);
//     res.status(500).json({ 
//       error: error.message,
//       details: error.response?.data 
//     });
//   }
// }