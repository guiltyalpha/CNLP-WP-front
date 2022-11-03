import { ISocials } from "@models";

// запрос за постами
export interface IPostItem {
  id: number
  likes: number // количество лайков в посте
  author: {
    id: number
    image: { // фото автора
      "24": string
      "48": string
      "96": string
    }
    name: string // имя автора
  }
  date: string
  timeToRead: string // время чтения поста
  hasVideo: boolean // есть ли в посте видео
  title: {
    rendered: string
  }
  excerpt: {
    rendered: string
  }
  content: {
    rendered: string
  }
  image: string // картинка поста
  slug: string
  tags: ITagItem[]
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
