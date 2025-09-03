
export const dynamic = 'force-dynamic'; 

import { GraphQLClient } from 'graphql-request';
import { GET_HOME_PAGE } from '../lib/homepage-query';
import PageBuilder from "../components/PageBuilder"
import AllProducts from '../components/AllProducts';

const graphQLClient = new GraphQLClient('https://dev-nuwardrobe.pantheonsite.io/graphql');

export default async function Home() {
  let sections = [];
  try {
    const data = await graphQLClient.request(GET_HOME_PAGE);
    sections = data?.pageBy?.pageBuilder?.sections || [];
  } catch (err) {
    console.error('Failed to load home page data:', err);
    sections = [];
  }
  
  // let products = await getProducts()
  // console.log(products)
  return (
    <>
      <PageBuilder blades={sections} />
      {/* <AllProducts /> */}
      {/* <AllProducts products={products}/> */}
    </>
  );
}

