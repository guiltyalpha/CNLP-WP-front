import { gql } from "@apollo/client";

export const GET_AUTHORS = gql`
  query GET_AUTHORS($offset: Int = 0, $size: Int = 10) {
    users(where: {offsetPagination: {size: $size, offset: $offset}}) {
      nodes {
        authorsImage {
          authorImg {
            uri
          }
        }
        name
        slug
        userId
        posts {
          nodes {
            postId
            title
            slug
            dateGmt
          }
        }
        authorsSocialLinks {
          facebookUrl
          fieldGroupName
          instagramUrl
          linkedinUrl
          redditUrl
          twitterUrl
        }
      }
      pageInfo {
        offsetPagination {
          total
        }
      }
    }
  }
`;

export const GET_AUTHOR_BY_SLUG = gql`
  query GET_AUTHOR($id: ID = "") {
    user(id: $id, idType: SLUG) {
      authorsImage {
        authorImg {
          uri
        }
      }
      name
      posts {
        nodes {
          title
          slug
          tags {
            nodes {
              name
            }
          }
          readTime {
            readingTime
          }
          postId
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
          dateGmt
          author {
            node {
              authorsImage {
                authorImg {
                  uri
                }
              }
              name
              slug
            }
          }
          excerpt(format: RENDERED)
        }
      }
      description
      authorsSocialLinks {
        facebookUrl
        fieldGroupName
        instagramUrl
        linkedinUrl
        redditUrl
        twitterUrl
      }
      slug
    }
  }
`;