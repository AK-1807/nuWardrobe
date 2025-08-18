import { gql } from 'graphql-request';

export const HERO_BANNER_FRAGMENT = gql`
  fragment HeroBannerLayout on PageBuilderSectionsHeroBannerLayout {
    fieldGroupName
    slides {
      image {
        node {
          altText
          filePath
        }
      }
      link
    }
  }
`;
