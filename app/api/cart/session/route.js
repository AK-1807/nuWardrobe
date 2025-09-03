// app/api/cart/session/route.js 2
export async function GET() {
  try {
    const wooRes = await fetch(
      "https://dev-nuwardrobe.pantheonsite.io/wp-json/wc/store/cart",
      { method: "GET" }
    );

    // Get headers
    const cartToken =
      wooRes.headers.get("cart-token") || wooRes.headers.get("Cart-Token");
    const nonce =
      wooRes.headers.get("nonce") || wooRes.headers.get("x-wc-store-api-nonce");

    if (!cartToken || !nonce) {
      return new Response(
        JSON.stringify({
          error: "WooCommerce didn’t return cart-token/nonce",
          headers: Object.fromEntries(wooRes.headers),
        }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({
        token: cartToken,
        nonce: nonce,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
