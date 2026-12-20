/** @format */

import { api } from "./axios";
import type { PostsResponse } from "../types/post";

export const getPosts = async (page = 1, limit = 10) => {
  const { data } = await api.get<PostsResponse>("/posts", { params: { page, limit } });
  return data;
};

export const createPost = (formData: FormData) => api.post("/posts", formData);