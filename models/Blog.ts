export interface IPostItem {
  postId: number
  likes: number // количество лайков в посте
  author: {
    node: IAuthorItem | null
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
    nodes: IPostItem[] | null
  }
  slug: string
  description: string | null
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
