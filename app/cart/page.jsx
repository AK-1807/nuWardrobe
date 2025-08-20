import React from 'react'
import { GraphQLClient } from 'graphql-request';
import { GET_CART} from '../../lib/cart';
import Image from 'next/image';
import Link from 'next/link';

const graphQLClient = new GraphQLClient('https://dev-nuwardrobe.pantheonsite.io/graphql');

export default async function CartPage() {
  const data = await graphQLClient.request(GET_CART);
  console.log('Cart data:', data);
  
  // Debug output for server-side console
  console.log('Cart isEmpty:', data?.cart?.isEmpty);
  console.log('Cart items count:', data?.cart?.contents?.itemCount);
  console.log('Cart items:', JSON.stringify(data?.cart?.contents?.nodes, null, 2));
  
  const cart = data?.cart;
  const isEmpty = cart?.isEmpty;
  const cartItems = cart?.contents?.nodes || [];

  if (isEmpty) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-6">Your Cart is Empty</h1>
        <p className="mb-8">Looks like you haven't added any products to your cart yet.</p>
        <Link href="/" className="bg-red-600 text-white px-6 py-3 rounded-md hover:bg-red-700 transition">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {/* Cart Items */}
          <div className="space-y-4">
            {cartItems.map((item) => {
              const product = item.product?.node;
              const variation = item.variation?.node;
              const displayName = variation ? `${product.name} - ${variation.name}` : product.name;
              const price = variation ? variation.price : product.price;
              const imageUrl = product.image?.sourceUrl || 'https://via.placeholder.com/150';
              console.log('Item variation:', variation);
              
              return (
                <div key={item.key} className="flex border rounded-lg p-4 gap-4">
                  <div className="w-24 h-24 relative flex-shrink-0">
                    <Image 
                      src={imageUrl}
                      alt={product.image?.altText || displayName}
                      fill
                      className="object-cover rounded"
                    />
                  </div>
                  
                  <div className="flex-grow">
                    <h3 className="font-medium">{displayName}</h3>
                    <p className="text-gray-600 text-sm">Quantity: {item.quantity}</p>
                    <p className="font-medium mt-1">{item.subtotal}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        <div className="lg:col-span-1">
          {/* Order Summary */}
          <div className="border rounded-lg p-6 sticky top-8">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{cart.subtotal}</span>
              </div>
              {/* Add shipping, tax, etc. here if available */}
            </div>
            
            <div className="border-t pt-4 mt-4">
              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span>{cart.total}</span>
              </div>
            </div>
            
            <button className="w-full bg-red-600 text-white px-6 py-3 rounded-md hover:bg-red-700 transition mt-6">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
