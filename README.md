# BANK FAB — Local Banking Simulator

Frontend-only React + TypeScript + Vite application based on the accompanying Stitch reference screens. The visual system uses Fog Gray, warm ivory, charcoal, sage, and muted coral.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev
```

Open the URL printed by Vite. Production build:

```bash
npm run build
npm run preview
```

## Features

- Salsa welcome and five-step guided tutorial; demo account + initial virtual balance.
- Responsive dashboard and navigation (desktop sidebar / mobile bottom navigation).
- Virtual transfer, fictional QRIS merchant payment, bill payment, and wallet top-up.
- Transaction confirmation and configurable 6-digit demo PIN (default `123456`).
- Transaction receipt export, searchable/filterable history, analytics, and simulated transaction lifecycle lab.
- Add virtual funds, reset/restart tutorial, export JSON/CSV, show/hide balance.
- All persistence uses `localStorage`, key `bankfab:simulator:v1`.

## Scope & limitations

**100% local demo.** Not a real bank, payment processor, QRIS merchant, or core banking system. No backend, external API, or real payment functionality. The demo PIN, balance, history, and transactions are browser-editable and not secure. The transaction engine does not provide ACID guarantees, persistent server-side accounts, idempotency across tabs, real beneficiary crediting, or banking-level concurrency controls. Do not enter real credentials or personal financial data.

You can host `dist/` on Cloudflare Pages or another static hosting provider. Configure SPA fallback to index.html as needed.

## Files

- `src/App.tsx`: all screens, user flow and interactions
- `src/store.ts`: typed persistence, local virtual transactions, input validation and exports
- `src/styles.css`: responsive Fog design system
- `stitch-reference/`: original extracted Stitch assets and design system (if present in delivery)

## Suggested subsequent iteration

For a true Go backend engineering demo, replace the browser transaction engine with Go + PostgreSQL, atomic ledger, durable idempotency and integration tests; do not represent localStorage flows as real banking transactions.
