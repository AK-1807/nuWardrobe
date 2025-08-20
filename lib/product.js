import { gql } from 'graphql-request';// export const GET_PRODUCT = gql`
export const GET_PRODUCT = gql`
  query GetProduct($slug: [String]) {
    products(where: { slugIn: $slug }) {
    nodes {
      id
      name
      description
      ... on SimpleProduct {
        id
        name
        shortDescription
        shippingRequired
        salePrice
        onSale
        price
        productId
        productTags {
          nodes {
            name
            productTagId
          }
        }
        productTypes {
          nodes {
            name
            productTypeId
          }
        }
        galleryImages {
          nodes {
            filePath
            altText
          }
        }
        attributes {
          nodes {
            name
          }
        }
        productCategories {
          nodes {
            name
          }
        }
      }
      ... on VariableProduct {
        id
        name
        shortDescription
        salePrice
        onSale
        price
        productId
        variations {
          nodes {
            id
            databaseId
            name
            price
            salePrice
            onSale
          }
        }
        galleryImages {
          nodes {
            filePath
            altText
          }
        }
        attributes {
          nodes {
            name
            options
          }
        }
        productCategories {
          nodes {
            name
          }
        }
      }
    }
  }
}
`;


