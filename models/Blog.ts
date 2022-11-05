import { ISocials } from "@models";

// запрос за постами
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
    }[]
  }
}

export interface ITagItem {
  id: number
  selectStatus: boolean
  title: string
}

// запрос за авторами
export interface IAuthorItem {
  name: string
  mediaItems: {
    nodes: {
      mediaDetails: {
        sizes: [
          {
            sourceUrl: string
            name: "medium"
            height: "136"
          },
          {
            sourceUrl: string
            name: "large"
            height: "464"
          },
          {
            sourceUrl: string
            name: "thumbnail"
            height: "150"
          },
          {
            sourceUrl: string
            name: "medium_large"
            height: "348"
          }
        ]
      }
    }[]
  }
  posts: {
    nodes: IPostItem[]
  }
  slug: string
  description: string
  authorSocialLinks: {
    facebookUrl: string | null
    instagramUrl: string | null
    linkedinUrl: string | null
    redditUrl: string | null
    twitterUrl: string | null
  }
}
