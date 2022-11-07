import { gql } from "@apollo/client";

export const GET_POSTS_BY_TAGS = gql`
  query GET_POSTS_BY_TAGS($tags: String = "") {
    posts(where: { tag: $tags }) {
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
            name
            authorsImage {
              authorImg {
                uri
              }
            }
          }
        }
      }
    }
  }
`;

export const GET_POSTS_BY_CATEGORY = gql`
  query GET_POSTS_BY_CATEGORY($categoryName: String = "") {
    posts(where: {categoryName: $categoryName}) {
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
            name
            authorsImage {
              authorImg {
                uri
              }
            }
          }
        }
      }
    }
  }
`;

export const GET_POSTS_SLUGS = gql`
  query GET_POST_SLUGS {
    posts {
      nodes {
        slug
      }
    }
  }
`;

export const GET_POST_BY_SLUG = gql`
  query GET_POST_BY_SLUG($slug: String = "") {
    postBy(slug: $slug) {
      slug
      postId
      dateGmt
      hasVideo {
        hasVideo
      }
      readTime {
        readingTime
      }
      tags {
        nodes {
          name
        }
      }
      title(format: RENDERED)
      content(format: RENDERED)
      author {
        node {
          name
          posts {
            nodes {
              postId
              dateGmt
              hasVideo {
                hasVideo
              }
              readTime {
                readingTime
              }
              tags {
                nodes {
                  name
                }
              }
              author {
                node {
                  name
                  authorsImage {
                    authorImg {
                      uri
                    }
                  }
                }
              }
              title(format: RENDERED)
              excerpt(format: RENDERED)
              slug
            }
          }
          authorsImage {
            authorImg {
              uri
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
        }
      }
    }
  }
`;
