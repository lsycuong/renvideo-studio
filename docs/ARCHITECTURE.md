# RenVideo Studio — System Architecture

## 1. Asynchronous Render Lifecycle

1. Client submits a generation request from the Next.js studio UI (`fe/`).
2. `be/src/generate` (`GenerationService`) validates model/resolution pricing, reserves and deducts credits inside a PostgreSQL transaction (`pessimistic_write` lock), and dispatches the job to `ViduProvider` or `VietcodProvider` via `AIProviderFactory`.
3. Upstream provider posts completion/failure updates to `POST /generate/tasks/callback` (while `GET /generate/tasks/status/:task_id` acts as a polling fallback).
4. `TaskController` triggers `VideoEventsGateway` (`be/src/gateway/events.gateway.ts`) to push real-time status events over **Server-Sent Events** (`GET /generate/tasks/events/:taskId`), and enqueues completed media into BullMQ (`download-queue` -> `DownloadProcessor`) to persist local assets under `/public/download/item/`.

```mermaid
flowchart LR
  FE["Next.js Studio (fe/ :80)"] -->|POST /generate/*| GEN["GenerateModule (be/ :8000)"]
  GEN -->|Lock & deduct credits| PG[(PostgreSQL)]
  GEN -->|Dispatch task| PROV["AIProviderFactory (Vidu / Vietcod)"]
  PROV -->|POST /generate/tasks/callback| CB["TaskController"]
  CB -->|Refund on fail / save URL| PG
  CB -->|Emit task event| SSE["VideoEventsGateway -> SSE /generate/tasks/events/:taskId"]
  SSE -->|EventSource stream| FE
  CB -->|Enqueue download| BQ["BullMQ (download-queue / Redis)"]
  BQ -->|Save media| FS["public/download/item/"]
```

## 2. Billing & Entitlements

- Supports recurring subscription tiers (`be/src/plan`) alongside one-off credit top-ups (`be/src/credit-packs`).
- Checkout sessions are created via `POST /payments/create-session` (Dodo Payments) or `POST /payments/paypal/create-session` (PayPal).
- Webhook handlers (`POST /webhooks/dodo` and `POST /webhooks/paypal`) verify provider secrets/payloads and credit accounts transactionally with idempotency checks (`PaymentEvent`).

## 3. Core Endpoints / Commands / Controls

| Surface | Path / Command | Auth / Guard | Purpose |
|---|---|---|---|
| Auth | `POST /auth/{send-code,verify-code,register,login,google-login,refresh}` | `@Public()` (`RtGuard` on `refresh`) | Email/OTP signup, login, Google OAuth, cookie token rotation |
| Auth (session) | `POST /auth/logout`, `GET /auth/profile` | JWT (`AtGuard`) | Clear auth cookies / fetch current user profile |
| Account | `POST /account/{forgot,reset-password-by-token,change-password}` | `@Public()` on forgot/reset; JWT on change | Password reset & update (`nodemailer`) |
| Account (admin) | `GET /account/all`, `GET /account/:id`, `DELETE /account/:id` | `RolesGuard` + `IpWhitelistMiddleware` on `all` | Admin/mod account management |
| Plans & Packs | `GET /plans`, `GET /plans/:key`, `GET /credit-packs/list` | `@Public()` | Public pricing tiers & credit pack catalog |
| Billing | `POST /payments/create-session`, `POST /payments/paypal/create-session` | `@Public()` (user ID in body) | Create Dodo Payments or PayPal checkout session |
| Webhooks | `POST /webhooks/dodo`, `POST /webhooks/paypal` | `@Public()` + CSRF exempt | Verify payment events & grant credits/tiers |
| Uploads | `POST /uploads/upload`, `POST /uploads/delete-file` | JWT (`AtGuard`) | Upload/delete image, video, audio assets (max 50MB) |
| Image Gen | `POST /generate/image/{text2img,img2img}` | JWT (`AtGuard`) | Submit image generation tasks |
| Video Gen | `POST /generate/video/{text2video,img2video,reference2video,replace,template,template-story,one-click-mv,mimic,ad-one-click}` | JWT (`AtGuard`) | Submit video generation tasks |
| Voice & Tasks | `GET /generate/video/get-voice`, `GET /generate/tasks/{config,history,status/:task_id,events/:taskId}`, `POST /generate/tasks/{calculate-price,callback}` | Mixed (`config`, `calculate-price`, `get-voice`, `callback` are `@Public()`) | Model config, pricing, history, polling, SSE stream, provider callback |
| CLI (BE / FE) | `be`: `npm run dev \| build \| prod \| test` · `fe`: `npm run dev \| build \| start \| lint` | Local | Backend runs on `8000`; Frontend dev runs on `80` (`start` on `3000`) |
