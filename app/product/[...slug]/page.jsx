import { notFound } from 'next/navigation'
// import { fetchProductBySlug } from '@/lib/api' 
import React from 'react'
import { GraphQLClient } from 'graphql-request';
import { GET_PRODUCT } from '../../../lib/product';
import ProductDetail from '../ProductDetail';

const graphQLClient = new GraphQLClient('https://dev-nuwardrobe.pantheonsite.io/graphql');

export default async function ProductPage({ params }) {
  // Await params before accessing its properties
  const slugArray = await params?.slug;
  const slug = slugArray?.[0];
  
  // const data = await graphQLClient.request(GET_PRODUCT, { slug: [slug] });

  const res = await fetch('https://dev-nuwardrobe.pantheonsite.io/wp-json/wc/v3/products',{
    headers : {
      Authorization: `Basic ${Buffer.from(
        `${process.env.NEXT_PUBLIC_WOOCOMMERCE_CONSUMER_KEY}:${process.env.NEXT_PUBLIC_WOOCOMMERCE_CONSUMER_SECRET}`
      ).toString('base64')}`,
    },
  })
  const resp = await res.json();
  console.log(resp)
  
  // const product = data?.products?.nodes?.[0]
  const product = resp[0]
  
  // if (!product) return notFound()

  return (
    <>
      <ProductDetail pd={product}/>
    </>
  )
}