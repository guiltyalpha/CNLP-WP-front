import { ISocials } from "@models";

// запрос за постами
export interface IPostItem {
  postId: number
  // likes: number // количество лайков в посте
  author: {
    node: {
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
      },
      name: string
    }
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
  id: number
  name: string
  avatar_urls: {
    "24": string
    "48": string
    "96": string
  }
  posts: IPostItem[] // посты автора
  slug: string
  description: string // био. автора
  socials: ISocials // соц. сети автора
  tags: ITagItem[] // список уникальных тегов к постам
}
