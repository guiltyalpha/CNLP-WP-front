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
