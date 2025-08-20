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
  console.log('Product slug:', slug);
  
  const data = await graphQLClient.request(GET_PRODUCT, { slug: [slug] });
  console.log('Product data:', data)
  
  const product = data?.products?.nodes?.[0]
  
  if (!product) return notFound()

  return (
    <>
      <ProductDetail pd={product}/>
    </>
  )
}