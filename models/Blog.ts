export interface IPostItem {
  postId: number
  likes: number // количество лайков в посте
  author: {
    node: IAuthorItem
  }
  dateGmt: string
  readTime: {
    readingTime: number | null
  }
  hasVideo: {
    hasVideo: boolean
  }
  title: string
  excerpt: string
  content: string
  featuredImage: {
    node: {
      mediaDetails: {
        sizes: [
          {
            sourceUrl: string
            name: "medium"
          },
          {
            sourceUrl: string
            name: "large"
          },
          {
            sourceUrl: string
            name: "thumbnail"
          },
          {
            sourceUrl: string
            name: "medium_large"
          }
        ]
      }
    }
  }
  slug: string
  tags: {
    nodes: {
      name: string
      slug: string
    }[]
  }
}

export interface ITagItem {
  id: number
  selectStatus: boolean
  slug: string
  title: string
}

export interface IAuthorItem {
  userId: number
  name: string
  authorsImage: {
    authorImg: {
      uri: string | null
    } | null
  }
  posts: {
    nodes: IPostItem[]
  }
  slug: string
  description: string
  authorsSocialLinks: {
    facebookUrl: string | null
    instagramUrl: string | null
    linkedinUrl: string | null
    redditUrl: string | null
    twitterUrl: string | null
  }
}

export interface IPageInfo {
  offsetPagination: {
    total: number
  }
}
