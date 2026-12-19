/** @format */

import { api } from "./axios";

export const signin = (payload: { email?: string; username?: string; password: string }) =>
  api.post("/users/signin", payload);

export const signup = (payload: Record<string, unknown>) => api.post("/users/signup", payload);
