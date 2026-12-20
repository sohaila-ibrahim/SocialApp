/** @format */

import type { ApiResponse } from "./user";

export interface PostUser {
  _id: string;
  name: string;
  username: string;
  photo: string;
}

export interface Post {
  _id: string;
  body: string;
  image?: string;
  privacy: string;
  user: PostUser;
  createdAt: string;
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  isShare: boolean;
  bookmarked: boolean;
  // Shape unknown for now (they were empty in the response)
  sharedPost: unknown;
  topComment: unknown;
  likes: unknown[];
}

export interface Pagination {
  currentPage: number;
  numberOfPages: number;
  limit: number;
  nextPage: number | null;
  total: number;
}

export type PostsResponse = ApiResponse<{ posts: Post[] }> & {
  meta: { pagination: Pagination };
};
