import { gql } from 'graphql-request';

export const GET_PRODUCTS = gql`
  query Getproducts {
    products {
      nodes {
        image {
          filePath
          altText
        }
        name
        slug
        ... on SimpleProduct {
            id
            name
            price
          }
      }
    }
  }
`;
