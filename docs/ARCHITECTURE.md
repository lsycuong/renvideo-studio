# RenVideo Studio — System Architecture

## 1. Asynchronous Render Lifecycle

1. Client submits a generation request from the Next.js studio UI (`fe/`).
2. `be/src/generate` validates user credit balance, deducts/reserves credits atomically, and enqueues a job onto BullMQ.
3. Worker dispatches the task to the upstream video synthesis API and registers a signed callback route.
4. On completion or failure callback, `be/src/gateway` pushes real-time progress events to the active user room over Socket.IO / WebSockets.

## 2. Billing & Entitlements

- Supports recurring subscription tiers (`be/src/plan`) alongside one-off credit top-ups (`be/src/credit-packs`).
- Webhook handlers verify signatures from Dodo Payments and PayPal before crediting accounts.
