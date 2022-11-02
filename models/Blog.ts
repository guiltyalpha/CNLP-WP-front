import { ISocials } from "@models";

export interface IPostItem {
  id: number
  likes: number // -
  author: {
    id: number
    image: { // -
      "24": string
      "48": string
      "96": string
    }
    name: string // -
  }
  date: string
  timeToRead: string // -
  hasVideo: boolean // -
  title: {
    rendered: string
  }
  excerpt: {
    rendered: string
  }
  content: {
    rendered: string
  }
  image: string // -
  slug: string
  tags: ITagsItem[]
}

export interface ITagsItem {
  id: number
  selectStatus: boolean
  title: string
}


export interface IBlogHighlightItem {
  id: number
  likes: number // -
  author: {
    id: number
    image: { // -
      "24": string
      "48": string
      "96": string
    }
    name: string // -
  }
  date: string
  timeToRead: string // -
  hasVideo: boolean // -
  title: {
    rendered: string
  }
  excerpt: {
    rendered: string
  }
  image: string // -
  slug: string
  tags: ITagsItem[]
}

export interface IBlogHeroSectionData {
  id: number
  likes: number // -
  author: {
    id: number
    image: { // -
      "24": string
      "48": string
      "96": string
    }
    name: string // -
  }
  date: string
  timeToRead: string // -
  hasVideo: boolean // -
  title: {
    rendered: string
  }
  excerpt: {
    rendered: string
  }
  image: string // -
  slug: string
  tags: ITagsItem[]
}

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

export interface IArticleItem {
  id: number
  date: string
  title: {
    rendered: string
  }
  likes: number
  timeToRead: string // -
}
