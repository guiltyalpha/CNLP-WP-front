export interface IPostItem {
  postId: number
  likes: number // количество лайков в посте
  customAuthors: {
    nodes: IAuthorItem[] | null | undefined
  }
  dateGmt: string
  readTime: {
    readingTime: number | null
  }
  hasVideo: {
    hasVideo: boolean
  }
  title: string | null
  excerpt: string | null
  content: string | null
  featuredImage: {
    node: {
      mediaDetails: {
        sizes: [
          {
            sourceUrl: string | null
            name: "medium"
          },
          {
            sourceUrl: string | null
            name: "large"
          },
          {
            sourceUrl: string | null
            name: "thumbnail"
          },
          {
            sourceUrl: string | null
            name: "medium_large"
          }
        ]
      } | null
    } | null
  } | null
  slug: string
  tags: {
    nodes: {
      name: string
      slug: string
    }[]
  }
  seo: {
    title: string
    metaDesc: string
    metaKeywords: string
    opengraphUrl: string
    opengraphType: string
  }
}

export interface ITagItem {
  id: number
  selectStatus: boolean
  slug: string
  title: string
}

export interface IAuthorItem {
  databaseId: number
  name: string
  slug: string
  description: string | null
  authorsImage: {
    authorImg: {
      mediaDetails: {
        sizes: [
          {
            sourceUrl: string | null
            name: "medium"
          },
          {
            sourceUrl: string | null
            name: "large"
          },
          {
            sourceUrl: string | null
            name: "thumbnail"
          },
          {
            sourceUrl: string | null
            name: "medium_large"
          }
        ]
      }
    } | null
  }
  authorsSocialLinks: {
    facebookUrl: string | null
    instagramUrl: string | null
    redditUrl: string | null
    linkedinUrl: string | null
    twitterUrl: string | null
  }
  posts: {
    nodes: IPostItem[] | null
    pageInfo: {
      offsetPagination: {
        total: number | null
      }
    }
  }
  seo: {
    title: string
    metaDesc: string
    metaKeywords: string
    opengraphUrl: string
    opengraphType: string
  }
}

export interface IPageInfo {
  offsetPagination: {
    total: number
  }
}

export interface IPageSEO {
  seo: {
    title: string
    metaDesc: string
    metaKeywords: string
    opengraphUrl: string
    opengraphType: string
  }
  featuredImage: {
    node: {
      mediaDetails: {
        sizes: [
          {
            sourceUrl: string | null
            name: "medium"
          },
          {
            sourceUrl: string | null
            name: "large"
          },
          {
            sourceUrl: string | null
            name: "thumbnail"
          },
          {
            sourceUrl: string | null
            name: "medium_large"
          }
        ]
      } | null
    } | null
  } | null
}
