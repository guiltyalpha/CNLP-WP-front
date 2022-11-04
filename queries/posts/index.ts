import { gql } from "@apollo/client";

export const GET_POSTS_BY_TAGS = gql`
  query GET_POSTS_BY_TAGS {
    posts(where: { tag: "" }) {
      nodes {
        title(format: RENDERED)
        excerpt(format: RENDERED)
        content(format: RENDERED)
        postId
        slug
        dateGmt
        readTime {
          readingTime
        }
        hasVideo {
          hasVideo
        }
        featuredImage {
          node {
            mediaDetails {
              sizes {
                sourceUrl
                name
              }
            }
          }
        }
        tags {
          nodes {
            name
          }
        }
        author {
          node {
            mediaItems {
              nodes {
                mediaDetails {
                  sizes {
                    sourceUrl
                    name
                  }
                }
              }
            }
            name
          }
        }
      }
    }
  }
`;
