# Weather Chat App

A full-stack demo app where users pick a city to see live weather and chat in real-time with others who selected the same city.

**Stack:** React 19 · NestJS · Socket.io · Open-Meteo API · SQLite (in-memory) · Ant Design · TanStack Query · Zustand

---

## Prerequisites

Make sure you have these installed before starting:

- [Node.js](https://nodejs.org) **v18 or higher** (`node -v` to check)
- [npm](https://npmjs.com) **v9 or higher** (`npm -v` to check)

---

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/ishrak71/code-challenge-iman.git
cd code-challenge-iman
```

### 2. Install dependencies

Run this from the repo root — it installs packages for all three workspaces (frontend, backend, shared) at once:

```bash
npm install
```

### 3. Configure environment variables

Copy the example file and fill in the values:

```bash
cp .env.example .env
```

Open `.env` and update:

```env
# Backend
NODE_ENV=development
PORT=3000
JWT_SECRET=any_random_string_here
JWT_EXPIRES_IN=7d

# Frontend
VITE_API_URL=http://localhost:3000
VITE_WS_URL=http://localhost:3000
```

> `JWT_SECRET` can be any string for local development (e.g. `mysecret`).
> No database setup is required — the app uses SQLite in-memory.

### 4. Build the shared package

The `shared` package contains TypeScript types used by both frontend and backend. It must be compiled before starting the servers:

```bash
npm run build --workspace=shared
```

### 5. Start the development servers

Run both servers simultaneously from the repo root:

```bash
npm run dev
```

This starts:
- **Backend** at `http://localhost:3000`
- **Frontend** at `http://localhost:5173`

Or start them separately in two terminals:

```bash
# Terminal 1 — backend
npm run dev --workspace=backend

# Terminal 2 — frontend
npm run dev --workspace=frontend
```

### 6. Open the app

Go to **[http://localhost:5173](http://localhost:5173)** in your browser.

---

## Using the App

| Step | What to do |
|------|------------|
| **Login** | Enter any email and password — all credentials are accepted in demo mode |
| **Select a city** | Type a city name in the search bar and pick one from the dropdown |
| **View weather** | Current temperature, conditions, humidity, and wind speed are shown |
| **Chat** | A chat panel appears in the bottom-right corner — open multiple browser tabs with different "users" to see real-time messages between them |

---

## Project Structure

```
.
├── shared/          # TypeScript types shared between frontend and backend
├── backend/         # NestJS API + WebSocket server
│   └── src/
│       ├── modules/
│       │   ├── auth/       # JWT authentication endpoints
│       │   ├── users/      # User CRUD
│       │   └── messages/   # WebSocket gateway + REST push endpoint
│       └── database/       # SQLite in-memory via TypeORM
└── frontend/        # React + Vite SPA
    └── src/
        ├── features/
        │   ├── auth/       # Login form, auth hooks
        │   ├── weather/    # City search, weather card, Open-Meteo hooks
        │   └── messages/   # Chat room component + WebSocket hook
        ├── pages/          # Route-level page components
        ├── store/          # Zustand global state (auth, selected city)
        └── constants/      # Colors, routes, API endpoints
```
