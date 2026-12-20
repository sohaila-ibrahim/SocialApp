export interface User {
  _id: string;
  name: string;
  username: string;
  email: string;
  dateOfBirth: string;
  gender: "male" | "female";
  photo: string;
  cover: string;
  bookmarks: unknown[];
  followers: unknown[];
  following: unknown[];
  createdAt: string;
  followersCount: number;
  followingCount: number;
  bookmarksCount: number;
  id?: string;
}

export interface ApiResponse<T> {
     success: boolean;
     message: string;
     data:T;
}