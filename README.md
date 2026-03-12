# ☝️ IHaventForgot App

A modern, fullstack todo application built as a learning project to explore core web development concepts including user authentication, database integration, frontend/backend communication, and deployment workflows.

---

## 🎯 Project Purpose

This project was built to gain practical experience with:

- **User authentication** — implementing sign-up, sign-in, and protected routes
- **Backend databases** — designing schemas, writing queries, and enforcing data security with Row-Level Security
- **Frontend development** — building UIs with React/Next.js, component libraries, and animations
- **Full-stack communication** — connecting a React frontend to a Supabase backend via React Query
- **Networking & DevOps** — deploying to Vercel, setting up CI/CD pipelines, and managing environment configuration
- **Modern tooling** — working with TypeScript, ESLint, Prettier, pnpm, and GitHub Actions

---

## 🛠️ Tech Stack

### Frontend
| Tool | Purpose |
|------|---------|
| [Next.js 15](https://nextjs.org/) | React framework with App Router |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe JavaScript |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling |
| [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/) | Accessible component primitives |
| [Framer Motion](https://www.framer.com/motion/) | Animations |
| [React Query (TanStack)](https://tanstack.com/query) | Data fetching, caching, and optimistic updates |

### Backend
| Tool | Purpose |
|------|---------|
| [Supabase](https://supabase.com/) | Postgres database + API layer (PostgREST/RPC) |
| Supabase Row-Level Security (RLS) | Per-user data access policies |
| Supabase Functions | Optional server-side logic |

### Authentication
| Tool | Purpose |
|------|---------|
| [Clerk](https://clerk.com/) | User auth with headless UI mode; maps to Supabase user context |

### Hosting & DevOps
| Tool | Purpose |
|------|---------|
| [Vercel](https://vercel.com/) | Next.js hosting + serverless functions |
| [GitHub](https://github.com/) | Version control |
| GitHub → Vercel | CI/CD: automatic preview deployments on every push |
| GitHub Actions | Optional automation workflows |

### Tooling
- **ESLint + Prettier** — linting and formatting
- **pnpm / npm** — package management

---

## 🗺️ Project Phases

### Phase 0 — Planning & Environment Setup
- Created GitHub repository
- Installed Node.js and pnpm
- Initialized Next.js 15 app with TypeScript
- Configured Tailwind CSS and shadcn/ui
- Initialized Supabase project
  - Used Supabase's new **Publishable Key** (instead of the legacy anon public key)
  - Private Key deferred until needed
- Created Clerk project and connected it to the Next.js app
- Deployed skeleton app to Vercel — CI/CD pipeline now active

### Phase 1 — Backend Foundation
- Designed database schema in Supabase
- Configured Row-Level Security (RLS)
- Wrote policies to ensure users can only access their own data
- Set up optional RPCs for custom business logic

### Phase 2 — Auth Integration
- Implemented Clerk Provider in root layout
- Added sign-up / sign-in routes
- Configured middleware to protect authenticated routes
- Created a server-side helper to map Clerk users → Supabase users
- Ensured `user_id` is correctly passed into all database queries
- Seeded test data as an authenticated user

### Phase 3 — Core App Features
- Built base UI layout (sidebar, header)
- Created the Todos page
- Connected to Supabase via React Query
- Implemented full CRUD: create, read, update, delete
- Added optimistic updates for snappy UX
- Added optional realtime sync via Supabase Channels

### Phase 4 — UI/UX Enhancements
- Built a consistent design system (colors, spacing, typography)
- Styled components with Tailwind CSS and shadcn/ui
- Added animations and transitions with Framer Motion

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- pnpm (or npm)
- A [Supabase](https://supabase.com/) project
- A [Clerk](https://clerk.com/) project

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name

# Install dependencies
pnpm install
```

### Environment Variables

Create a `.env.local` file in the root of the project:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key

# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
```

### Run the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
├── app/                  # Next.js App Router pages and layouts
│   ├── layout.tsx        # Root layout with Clerk Provider
│   ├── page.tsx          # Home page
│   └── todos/            # Todos feature route
├── components/           # Reusable UI components
├── lib/                  # Utilities, Supabase client, helpers
├── middleware.ts         # Auth-protected route config (Clerk)
├── public/               # Static assets
└── .env.local            # Local environment variables (gitignored)
```

---

## 🔐 Authentication & Security

- Authentication is handled by **Clerk** with headless UI mode for full design control
- Every authenticated Clerk user is mapped to a corresponding Supabase user context on the server
- **Row-Level Security (RLS)** is enabled on all Supabase tables — users can only read and write their own data
- The Supabase **Publishable Key** is used for client-side access; the Private Key is reserved for privileged server-side operations if needed

---

## 🌐 Deployment

This app is deployed on **Vercel** with automatic CI/CD:

1. Push to any branch → Vercel generates a **preview deployment**
2. Merge to `main` → Vercel deploys to **production**

No manual deploy steps required.

---

## 📚 Key Learnings

- Setting up a **monolithic fullstack app** using Next.js App Router with both client and server components
- Enforcing **data isolation** at the database level using Supabase RLS policies
- Bridging **third-party auth (Clerk)** with a backend database (Supabase) via server-side user mapping
- Using **React Query** for data fetching, cache invalidation, and optimistic UI updates
- Configuring **CI/CD** from GitHub to Vercel for seamless preview and production deployments
- Working with **TypeScript** throughout a real project to catch bugs at compile time

---

## 📄 License

This project is for personal learning purposes. Feel free to use it as a reference.
