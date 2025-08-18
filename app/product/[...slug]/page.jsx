import { notFound } from 'next/navigation'
// import { fetchProductBySlug } from '@/lib/api' 
import React from 'react'
import { GraphQLClient } from 'graphql-request';
import { GET_PRODUCT } from '../../../lib/product';
import ProductDetail from '../ProductDetail';

const graphQLClient = new GraphQLClient('https://dev-nuwardrobe.pantheonsite.io/graphql');

export default async function ProductPage({ params }) {
  const slug = params?.slug[0]
    console.log(slug)
      const data = await graphQLClient.request(GET_PRODUCT, { slug: ["cotton-linen-pants-nomad-valhalla"] });
      console.log(data)
      const product = data?.products?.nodes?.[0]
//   const product = await fetchProductBySlug(slug)
// 
//   if (!product) return notFound()

  return (
    <>
      <ProductDetail pd={product}/>
    </>
  )
}