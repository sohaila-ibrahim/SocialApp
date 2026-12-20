# Route Posts

A social media web app built with React, TypeScript and Vite, using the Route Academy Posts API.

## Features

- Sign up and log in with form validation (react-hook-form + zod)
- Protected routes for logged-in users and guest-only routes
- Token handling with an Axios instance (auto-attached token, auto-logout on expired session)
- Home feed with post cards and "Load more" pagination
- Responsive navbar and layout

## Tech stack

- React 19, TypeScript, Vite
- Tailwind CSS 4 and HeroUI
- React Router
- Axios
- react-hook-form and zod

## Getting started

1. Install the dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   On Windows (cmd): `copy .env.example .env`
3. Start the dev server:
   ```bash
   npm run dev
   ```

## Scripts

| Command           | What it does                  |
| ----------------- | ----------------------------- |
| `npm run dev`     | Start the dev server          |
| `npm run build`   | Type-check and build for prod |
| `npm run lint`    | Run ESLint                    |
| `npm run preview` | Preview the production build  |

## Project structure

```
src/
  api/          Axios instance, token helpers and API calls
  Components/   Shared components (route guards)
  Config/       App constants (brand name)
  Layout/       Navbar, footer and the main layout
  Pages/        Auth, Home, Profile, Notification
  types/        TypeScript types for API data
```

## Roadmap

- [x] Authentication
- [x] Home feed
- [ ] Create, edit and delete posts
- [ ] Likes, comments and replies
- [ ] Profile page
- [ ] Notifications
- [ ] Live demo link and screenshots