/** @format */

import type React from "react";
import { Navigate } from "react-router-dom";

// Guests only: logged-in users go to /home
export function GuestRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem("token");
  return token ? <Navigate to='/home' replace /> : children;
}

// Logged-in users only: guests go to /auth
export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to='/auth' replace />;
}
