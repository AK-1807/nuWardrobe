import { gql } from 'graphql-request';

export const GET_CART = gql`
  query GetCart {
    cart {
      isEmpty
      subtotal
      total
      contents {
        itemCount
        nodes {
          key
          product {
            node {
              id
              name
              productId
              ... on SimpleProduct {
                price
                salePrice
              }
              ... on VariableProduct {
                price
                salePrice
              }
              image {
                sourceUrl
                altText
              }
            }
          }
          variation {
            node {
              id
              databaseId
              name
              price
              salePrice
            }
            attributes {
              id       
              label
              name
              value
            }
          }
          quantity
          total
          subtotal
        }
      }
    }
  }
`;
