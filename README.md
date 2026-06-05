# ICOBO Website & Platform

This repository contains the official website and platform for **ICOBO Group** — a modern web application with a React frontend and Express backend, communicating via tRPC and using Drizzle ORM for database management.

ICOBO Group focuses on global materials trading, circular supply chains, recycled metals, and AI-powered business systems.

## Project Purpose

The purpose of this website is to present ICOBO Group's business model, divisions, materials portfolio, investor positioning, and global circular supply strategy.

## Main Areas

- Global materials and circular supply
- Metal scrap trading
- SmartCycle circular alloy supply
- OmniWorks industrial logistics
- Mantle virgin raw materials and ores
- Investor and supplier communication
- Market intelligence and business development

## Technology Stack

- **Frontend**: React 19, Vite, Tailwind CSS, Framer Motion, Radix UI, Wouter (routing), Recharts (data visualization).
- **Backend**: Node.js, Express, tRPC (type-safe APIs), Drizzle ORM (MySQL / TiDB).
- **Package Manager**: pnpm

This project was built and improved using AI-assisted development tools, including Manus AI, Google Antigravity, GitHub, and modern web development tools.

---

## Getting Started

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

3. Configure your environment variables:
   Create a `.env` file in the root directory and define your environment variables (e.g. database credentials, JWT secret, etc.):
   ```env
   DATABASE_URL="your-database-connection-url"
   JWT_SECRET="your-jwt-secret"
   ```

---

## Development Commands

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

## Folder Structure

```text
├── client/          # React frontend (Vite configuration, pages, components, context, styles)
├── server/          # Express server, database schemas, and tRPC routers
├── shared/          # Shared constants, utilities, and TypeScript types
├── drizzle/         # Database migrations and schema logs
├── package.json     # Project dependencies and script runner
└── tsconfig.json    # TypeScript configurations
```

## Status

The website is under active improvement and development.

## Important Note

This repository should not include private supplier contacts, buyer contacts, investor documents, API keys, `.env` files, or confidential business data.
