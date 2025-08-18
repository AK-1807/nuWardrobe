
export const dynamic = 'force-dynamic'; 

import { GraphQLClient } from 'graphql-request';
import { GET_HOME_PAGE } from '../lib/homepage-query';
import PageBuilder from "../components/PageBuilder"
import AllProducts from '../components/AllProducts';

const graphQLClient = new GraphQLClient('https://dev-nuwardrobe.pantheonsite.io/graphql');

export default async function Home() {
  const data = await graphQLClient.request(GET_HOME_PAGE);
  const sections = data?.pageBy?.pageBuilder?.sections

  return (
    <>
      <PageBuilder blades={sections} />
      <AllProducts />
    </>
  );
}

