import { gql } from 'graphql-request';





import { HERO_BANNER_FRAGMENT } from './section-fragments/hero-banner';
//...TabWithTestimonialLayout ${TAB_WITH_TESTIMONIAL_FRAGMENT}

export const GET_HOME_PAGE = gql`
  ${HERO_BANNER_FRAGMENT}
  

  query GetHomePage {
    pageBy(pageId: 76) {
      title
      pageBuilder {
        sections {
          ...HeroBannerLayout
          
        }
      }
    }
  }
`;
