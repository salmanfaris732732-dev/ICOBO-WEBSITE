# ICOBO Website & Platform

This repository contains the source code for the **ICOBO Website & Platform**, a modern web application built using a React frontend and an Express backend, communicating via tRPC and using Drizzle ORM for database management.

## 🛠️ Technology Stack

- **Frontend**: React 19, Vite, Tailwind CSS, Framer Motion, Radix UI, Wouter (routing), Recharts (data visualization).
- **Backend**: Node.js, Express, tRPC (type-safe APIs), Drizzle ORM (MySQL / TiDB).
- **Package Manager**: pnpm

---

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js (v18+) and [pnpm](https://pnpm.io/) installed on your machine.

### Installation

1. Clone the repository (if you are on a new machine):
   ```bash
   git clone https://github.com/salmanfaris732732-dev/ICOBO-WEBSITE.git
   cd ICOBO-WEBSITE
   ```

2. Install the dependencies:
   ```bash
   pnpm install
   ```

3. Configure your Environment Variables:
   Create a `.env` file in the root directory and define your environment variables (e.g. database credentials, JWT secret, etc.):
   ```env
   DATABASE_URL="your-database-connection-url"
   JWT_SECRET="your-jwt-secret"
   ```

---

## 💻 Development Commands

| Command | Description |
|---|---|
| `pnpm run dev` | Start the development server (client & API). |
| `pnpm run build` | Build the frontend and backend for production. |
| `pnpm run start` | Start the built production server. |
| `pnpm run db:push` | Generate and apply database migrations using Drizzle Kit. |
| `pnpm run check` | Run TypeScript type checks. |
| `pnpm run test` | Run tests with Vitest. |
| `pnpm run format` | Format the codebase with Prettier. |

---

## 📂 Folder Structure

```text
├── client/          # React frontend (Vite configuration, pages, components, context, styles)
├── server/          # Express server, database schemas, and tRPC routers
├── shared/          # Shared constants, utilities, and TypeScript types
├── drizzle/         # Database migrations and schema logs
├── package.json     # Project dependencies and script runner
└── tsconfig.json    # TypeScript configurations
```
