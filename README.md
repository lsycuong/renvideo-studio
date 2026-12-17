# RenVideo Studio — AI Video Generation & Credit-Billing SaaS

Full-stack AI video creation platform built with **NestJS 11**, **BullMQ**, **TypeORM**, and **Next.js 16**, supporting asynchronous render pipelines, WebSocket task updates, credit-pack accounting, and multi-gateway subscriptions (Dodo Payments & PayPal).

## Features

- **Async Video Generation Pipeline (`be/src/generate`, `be/src/gateway`)**: Queues text-to-video / image-to-video jobs via **BullMQ**, processes provider webhooks, and streams live status updates over WebSockets (`@nestjs/websockets`).
- **Credit Packs, Plans & Multi-Gateway Billing (`be/src/{plan,credit-packs,payments,paypal}`)**: Hybrid subscription + top-up credit model supporting **Dodo Payments**, **Polar**, and **PayPal**.
- **Auth & Security (`be/src/auth`, `be/src/account`)**: Google OAuth + JWT access/refresh tokens, Argon2 password hashing, Helmet security headers, and rate-limiting via `@nestjs/throttler`.
- **Modern Localized Frontend (`fe/src/`)**: Next.js 16 App Router, React 19, Tailwind CSS v4, `next-intl` i18n, Zustand state management, and Framer Motion UI.

## Repository Structure

```text
renvideo-studio/
├── be/                     # NestJS 11 API, BullMQ workers, TypeORM & WebSocket gateway
├── fe/                     # Next.js 16 client app (App Router, Tailwind v4, next-intl)
└── docs/ARCHITECTURE.md    # Queue flow, billing state & deployment notes
```

## Quick Start

```bash
# 1. Backend
cd be
cp .env.example .env
npm install
npm run dev

# 2. Frontend
cd ../fe
cp .env.example .env.local
npm install
npm run dev
```

## License

Licensed under the [MIT License](LICENSE).
