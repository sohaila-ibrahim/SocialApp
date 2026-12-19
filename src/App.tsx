/** @format */

import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import { Toast } from "@heroui/react";
import Layout from "./Layout/Layout";
import Home from "./Pages/Home/Home.tsx";
import Auth from "./Pages/auth/Auth.tsx";
import { GuestRoute, ProtectedRoute } from "./Components/AuthGuard/AuthGuard.tsx";
import Profile from "./Pages/Profile/Profile.tsx";
import Notification from "./Pages/Notification/Notification.tsx";

const router = createBrowserRouter([
  // Empty link: always go to /auth (the guard sends logged-in users to /home)
  { path: "/", element: <Navigate to='/auth' replace /> },

  // Pages for logged-in users only
  {
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      { path: "/home", element: <Home /> },
      { path: "/profile", element: <Profile /> },
      { path: "/notification", element: <Notification /> },
    ],
  },

  // Page for guests only
  {
    path: "/auth",
    element: (
      <GuestRoute>
        <Auth />
      </GuestRoute>
    ),
  },

  // Anything unknown goes to /auth
  { path: "*", element: <Navigate to='/auth' replace /> },
]);

function App() {
  return (
    <>
      <Toast.Provider placement='top' />
      <RouterProvider router={router} />
    </>
  );
}

export default App;
