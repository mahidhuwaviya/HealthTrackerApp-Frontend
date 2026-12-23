# HealthTrack: Frontend

[![CI](https://github.com/mahidhuwaviya/HealthTrackerApp-Frontend/actions/workflows/ci.yml/badge.svg)](https://github.com/mahidhuwaviya/HealthTrackerApp-Frontend/actions/workflows/ci.yml)

React frontend for **HealthTrack**, a personal health tracker where users log meals, workouts, water and steps and follow their progress on a dashboard.

- **Live app:** https://health-tracker-app-frontend.vercel.app/
- **Demo login:** `testing1@yopmail.com` / `testing1@yopmail.com` (shared demo account with two weeks of sample meals, workouts, water and steps)
- **Backend repo (API, architecture, security notes):** [HealthTrackerApp-Backend](https://github.com/mahidhuwaviya/HealthTrackerApp-Backend)

## Features

- **Sign up and log in:** email and password with an emailed one-time code, or Google sign-in. Forgot password and account settings (change email, delete account) are included.
- **Dashboard overview:** today's calories eaten and burned, water and steps, with charts for any date range
- **Meals:** search foods and log them with calories and macros
- **Workouts:** search exercises and log duration; calories burned are calculated by the API
- **Water and steps:** quick logging and per-entry delete
- **Health:** weight and BMI from the user's profile
- **Profile setup:** a step-by-step form for body stats and goals; new accounts are taken straight to it
- **Admin view:** user list and per-user details for admin accounts

## Tech stack

| Area | Technology |
|---|---|
| Framework | React 18, TypeScript, Vite |
| UI | Tailwind CSS, shadcn/ui (Radix UI), lucide-react icons, Recharts |
| Data | TanStack Query, Axios |
| Forms | React Hook Form, Zod |
| Tests | Vitest, Testing Library, jsdom |
| Hosting | Vercel |

## How it talks to the API

- All requests go through `src/api/client.ts` to `VITE_API_URL`.
- Login uses an **HttpOnly cookie** set by the backend, so the token is never stored in JavaScript. Axios sends it with `withCredentials: true`.
- Each request sends the browser's timezone in an `X-Timezone` header, so the API knows which day is "today" for the user.

## Run locally

**Requirements:** Node.js 18 or newer, and the backend running locally or a deployed backend URL.

```bash
git clone https://github.com/mahidhuwaviya/HealthTrackerApp-Frontend.git
cd HealthTrackerApp-Frontend
npm install
cp example.env .env        # set VITE_API_URL to your backend, e.g. http://localhost:8080
npm run dev
```

The app runs on `http://localhost:5000`. The backend's CORS settings allow this port.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm test` | Run the Vitest test suite once |
| `npm run lint` | Run ESLint |

## CI

GitHub Actions ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) runs on every push to `main` and every pull request: install with `npm ci`, run ESLint, type check with `tsc`, run the Vitest suite, and build.

## Project structure

```text
src/
├── api/          # Axios client and API calls
├── components/
│   ├── auth/       # login, sign-up, one-time code, forgot password
│   ├── dashboard/  # overview, meals, workouts, water, steps, health, admin
│   ├── landing/    # landing page sections
│   ├── layout/
│   └── ui/         # shadcn/ui components
├── context/      # auth state
├── hooks/
├── pages/        # Landing, Login, Dashboard, NotFound
└── utils/, lib/, constants/, config/
```

## Deployment

Deployed on Vercel. `vercel.json` sends every route to `index.html`, so client-side routes like `/dashboard` work on refresh. Set `VITE_API_URL` in the Vercel project settings.
