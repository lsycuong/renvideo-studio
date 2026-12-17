# RenVideo Studio — AI Video Generation & Credit-Billing SaaS

Full-stack AI video and image creation platform built with **NestJS 11**, **BullMQ**, **TypeORM**, and **Next.js 16**, supporting asynchronous generation pipelines, Server-Sent Events (SSE) task updates, credit-pack accounting, and multi-gateway billing (Dodo Payments & PayPal).

![Preview](docs/screenshots/preview.jpg)

![Home Dashboard](docs/screenshots/home.jpg)
![Landing Page](docs/screenshots/landing.jpg)

## Features

- **Async AI Generation Pipeline (`be/src/generate`, `be/src/gateway`)**: Routes text/image-to-video and image tasks through `AIProviderFactory` (`ViduProvider` & `VietcodProvider`), tracks task state in PostgreSQL, streams real-time callback updates over SSE (`GET /generate/tasks/events/:taskId`), and downloads completed media asynchronously via BullMQ (`download-queue`).
- **Credit Packs, Plans & Multi-Gateway Billing (`be/src/{plan,credit-packs,payments,paypal}`)**: Hybrid subscription + top-up credit model supporting **Dodo Payments** and **PayPal** checkout sessions and webhooks.
- **Auth, Media & Security (`be/src/auth`, `be/src/account`, `be/src/uploads`)**: Google OAuth + JWT access/refresh cookies, Argon2 password hashing, CSRF middleware, IP whitelist on admin routes, Helmet headers, `@nestjs/throttler` rate-limiting, and Multer uploads under `/public/uploads/`.
- **Localized Studio Frontend (`fe/src/`)**: Next.js 16 App Router, React 19, Tailwind CSS v4, `next-intl` (`en` / `vi`), Zustand state management, and Framer Motion UI.

## Repository Structure

```text
renvideo-studio/
├── be/                     # NestJS 11 API, BullMQ download worker, TypeORM (PostgreSQL) & SSE gateway (port 8000)
├── fe/                     # Next.js 16 client app (App Router, Tailwind v4, next-intl; dev port 80, prod port 3000)
├── docs/ARCHITECTURE.md    # Queue flow, SSE lifecycle, endpoints & billing notes
└── docs/screenshots/       # Visual demo assets (preview.png)
```

## Quick Start

Prerequisites: Node.js 20+, PostgreSQL, and Redis (for BullMQ `mail-queue` and `download-queue`).

```bash
# 1. Backend (http://localhost:8000)
cd be
cp .env.example .env
npm install --legacy-peer-deps
npm run dev

# 2. Frontend (dev server on http://localhost:80)
cd ../fe
cp .env.example .env.local
npm install
npm run dev
```

## Scripts

| Workspace | Command | Purpose |
|---|---|---|
| `be/` | `npm run dev` | Start NestJS API in watch mode (`PORT \|\| 8000`) |
| `be/` | `npm run build` | Compile backend with `nest build` |
| `be/` | `npm run prod` | Run compiled build (`node dist/main`) |
| `be/` | `npm run lint` / `npm run test` | Lint TypeScript sources / run Jest unit tests |
| `fe/` | `npm run dev` | Start Next.js dev server (`next dev --port 80`) |
| `fe/` | `npm run build` / `npm run start` | Build and start production Next.js server (`3000`) |
| `fe/` | `npm run lint` | Run ESLint across frontend sources |

## License

Source-available for viewing and evaluation only. Modification, redistribution, or commercial use requires prior written permission from [Le Sy Cuong](mailto:lesycuong0167@gmail.com) — see [LICENSE](LICENSE).
