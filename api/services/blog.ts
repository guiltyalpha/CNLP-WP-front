import { AxiosResponse } from "axios";

import { ApiService } from "../api";

class BlogService {
  private apiService: any;

  constructor() {
    this.apiService = process.env.NEXT_PUBLIC_BLOG_HOST
      ? new ApiService(process.env.NEXT_PUBLIC_BLOG_HOST)
      : null;
  }

  postBlogArticleLike = (
    id: number,
    type: "like" | "dislike"
  ): Promise<AxiosResponse<any>> => {
    if (this.apiService) {
      return this.apiService.post(
        `/wp-json/likes/update_post_likes?postID=${id}&type=${type}`
      );
    }

    return Promise.reject({ message: "Invalid api address" });
  };
}

export const blogService = new BlogService();
