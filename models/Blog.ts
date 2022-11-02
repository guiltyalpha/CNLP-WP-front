import { ISocials } from "@models";

export interface IBlogHeroSectionData {
  id: number
  likes: number
  author: string
  authorImage: string
  createdAt: string
  description: string
  linkTitle: string
  image: string
  projectId: number
  projectName: string
  priorityNumber: number
  status: boolean
  updatedAt: string
  tags: string[]
}

export interface IBlogHighlightItem {
  id: number
  likes: number
  author: string
  authorImage: string
  createdAt: string
  timeToRead: string
  title: string
  description: string
  linkTitle: string
  image: string
  tags: string[]
}

export interface ITagsItem {
  id: number
  selectStatus: boolean
  title: string
}

export interface IArticleItem {
  id: number
  createdAt: string
  title: string
  likes: number
  read: number
}

// export interface IAuthorItem {
//   id: number               - id
//   author: string           - name
//   authorImage: string      - avatar_urls
//   articles: IArticleItem[] - []
//   link: string             - slug
//   about: string            - description
//   socials: ISocials        - []
// }

export interface IAuthorItem {
  id: number
  name: string
  avatar_urls: {
    "24": string
    "48": string
    "96": string
  }
  articles: IArticleItem[]
  slug: string
  description: string
  socials: ISocials
}

export interface IPostItem {
  id: number
  likes: number
  author: string
  authorImage: string
  createdAt: string
  timeToRead: string
  title: string
  description: string
  linkTitle: string
  image: string
  tags: string[]
}
