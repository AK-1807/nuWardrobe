import React from 'react'
import { GraphQLClient } from 'graphql-request';
import { GET_PRODUCTS } from '../../lib/all-products';
import AllProducts from './AllProducts';


const graphQLClient = new GraphQLClient('https://dev-nuwardrobe.pantheonsite.io/graphql');


export default async function Index() {
     const data = await graphQLClient.request(GET_PRODUCTS);
      const products = data?.products?.nodes
      // console.log(products)

  return (
    <>
      <AllProducts products={products}/>
    </>
  )
}
