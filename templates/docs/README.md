# Template Guide (Docs)

This document explains how to use the **Next.js + Redux template** in the `templates/` folder. The template is intentionally opinionated: its primary goal is to teach and enforce an industry-standard, easy-to-follow folder structure so developers (and teams) can quickly understand, maintain, and scale the codebase. It focuses only on the template files and how to work with them.

## ✅ What this template includes

- Next.js App Router setup (`app/`)
- Redux Toolkit + RTK Query (`store/`)
- Auth helpers (`components/auth/` + `hooks/useAuth.js`)

This template includes Redux Toolkit and RTK Query for state and data fetching, auth helpers and HOCs for route protection, reusable UI components, and example pages to help you learn the patterns used throughout.
- Layout shell (`components/layout/`)
- Reusable UI primitives (`components/ui/`)
- Docs for API integration, architecture, and examples (`docs/`)

## 🚀 How to use the template

### 1) Copy or create the template

- Use this folder as your project base, or copy its contents into a fresh Next.js project.
- The template already has `package.json`, `next.config.js`, and `jsconfig.json`.

### 2) Install dependencies

Use the `package.json` that lives inside `templates/`.

### 3) Configure environment variables

1. Copy `.env.template` into `.env.local`.
2. Update the API base URL to your backend:

```
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
```

### 4) Start building pages

- Public pages go under `app/` (ex: `app/page.jsx`).
- Protected pages should live inside the `(dashboard)` route group and be wrapped by `withAuth`.

## 🔧 How it works (high level)

- **Redux Provider** is mounted in `app/layout.jsx` via `store/ReduxProvider.jsx`.
- **Auth** flows use RTK Query and `authSlice` to manage tokens.
- **API calls** are handled by `store/api/apiSlice.js` with automatic token refresh.
- **Protected routing** uses `components/auth/withAuth.jsx` and `components/auth/withPublic.jsx`.

For deeper guides, see:
- `docs/API_INTEGRATION.md`
- `docs/ARCHITECTURE.md`
- `docs/EXAMPLES.md`
- `docs/PROJECT_STRUCTURE.md`

## 📁 Template folder structure

```
templates/
├── app/
│   ├── layout.jsx
│   ├── page.jsx
│   ├── globals.css
│   ├── login/
│   │   └── page.jsx
│   └── (dashboard)/
│       ├── layout.jsx
│       ├── dashboard/
│       │   └── page.jsx
│       └── users/
│           └── page.jsx
├── components/
│   ├── auth/
│   │   ├── withAuth.jsx
│   │   └── withPublic.jsx
│   ├── layout/
│   │   ├── Header.jsx
│   │   └── Sidebar.jsx
│   └── ui/
│       ├── Button.jsx
│       ├── ErrorDisplay.jsx
│       ├── Input.jsx
│       ├── Loading.jsx
│       ├── Modal.jsx
│       └── index.js
├── contexts/
│   └── AuthContext.jsx
├── docs/
│   ├── API_INTEGRATION.md
│   ├── ARCHITECTURE.md
│   ├── EXAMPLES.md
│   ├── PROJECT_STRUCTURE.md
│   └── README.md
├── hooks/
│   ├── useAsync.js
│   ├── useAuth.js
│   └── useForm.js
├── lib/
│   └── api/
│       ├── apiClient.js
│       ├── auth.api.js
│       └── user.api.js
├── store/
│   ├── api/
│   │   ├── apiSlice.js
│   │   ├── authApi.js
│   │   ├── exampleApi.js
│   │   └── userApi.js
│   ├── slices/
│   │   └── authSlice.js
│   ├── ReduxProvider.jsx
│   └── store.js
├── .env.template
├── jsconfig.json
├── next.config.js
└── package.json
```

## 🧩 Common customization points

- **API base URL** → `store/api/apiSlice.js`
- **Auth payload shape** → `store/api/authApi.js`
- **App layout UI** → `components/layout/`
- **Route protection** → `components/auth/withAuth.jsx`
- **New RTK Query resources** → copy `store/api/exampleApi.js`

## ✅ Quick sanity checklist

- `.env.local` exists and has `NEXT_PUBLIC_API_URL`
- `app/layout.jsx` wraps the app in `ReduxProvider`
- Protected pages use `withAuth`
- You reference APIs via RTK Query hooks (not manual fetch)

## 🔄 Keep dependencies updated

Package versions change over time. To upgrade to the latest safe versions, run:

```
npm run deps:update
```

This updates `package.json` and installs the latest versions available.
