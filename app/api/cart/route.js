// app/api/cart/route.js

export const runtime = 'nodejs';

export async function GET(req) {
  const cookieHeader = req.headers.get('cookie') || '';
  const cookies = Object.fromEntries(
    cookieHeader
      .split(';')
      .map(c => c.trim())
      .filter(Boolean)
      .map(c => {
        const [k, ...rest] = c.split('=');
        return [k, rest.join('=')];
      })
  );

  const cartToken = cookies['cart_token'];
  if (!cartToken) {
    return new Response(JSON.stringify({ items: [], totals: { total_price: '0' } }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Fetch a fresh nonce first
  const nonceRes = await fetch('https://dev-nuwardrobe.pantheonsite.io/wp-json/wc/store/cart', {
    method: 'GET',
    headers: { 'Cart-Token': cartToken },
  });
  const nonce = nonceRes.headers.get('nonce') || nonceRes.headers.get('Nonce');

  const cartRes = await fetch('https://dev-nuwardrobe.pantheonsite.io/wp-json/wc/store/cart', {
    method: 'GET',
    headers: {
      'Cart-Token': cartToken,
      ...(nonce ? { 'Nonce': nonce } : {}),
    },
  });

  const text = await cartRes.text();
  return new Response(text, {
    status: cartRes.status,
    headers: { 'Content-Type': 'application/json' },
  });
}


