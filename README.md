# GadgetHub

What it is: an online store for mobile accessories (headphones, chargers, cables, LED lights, mini printers) with cart, wishlist, Stripe checkout, orders and an admin dashboard.

Live: https://gadgethub-ecommerce-platform.vercel.app

## Purpose

A small shop needs the full buying flow: browse products by category and brand, keep a cart, pay, and see orders, while the owner manages the catalog and orders. GadgetHub does this in one Next.js app.

As a portfolio piece it shows a full-stack Next.js 14 store: Prisma + PostgreSQL data model, Clerk auth with an admin role, Stripe hosted Checkout, a cart that syncs between the browser (Zustand + localStorage) and the database, and admin CRUD pages.

## Status

Active (polish list in the owner's PLAN.md, item P3). Deployed on Vercel.

- Works (by reading the code): product list and detail, categories, brands, search, cart (local and synced), wishlist, reviews, checkout with Stripe Checkout, success and cancel pages, order history, profile, admin pages (dashboard, products, categories, brands, orders, users).
- Sign-in is a Clerk modal from the navbar. There is no `/sign-in` page: when a signed-out user opens a protected page (`/checkout`, `/orders`, `/admin`...), the middleware redirects to `/sign-in` and they get a 404.
- There are two Next.js configs: `next.config.js` (used, Next.js loads it first) and `next.config.mjs` (ignored). Both skip lint and type errors during build.
- `prisma` and `@clerk/nextjs` are set to `latest` in `package.json`. The lockfile pins Prisma 6.12 and Clerk 6.27: install with `--frozen-lockfile`.
- No tests (`pnpm test` only prints a message). No CI.

## Stack

Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, shadcn/ui (Radix), Prisma 6 + PostgreSQL, Clerk, Stripe (Checkout Sessions), Zustand, TanStack Query.

## Folder structure

```
src/app/                 pages: home, products, categories, brands, cart, wishlist, checkout, orders, profile
src/app/admin/           admin pages: dashboard, products, categories, brands, orders, users
src/app/api/             route handlers: products, cart, wishlist, reviews, search, orders,
                         create-payment-intent (makes a Stripe Checkout session), verify-payment, admin/*
src/components/          UI by area: home, products, cart, checkout, admin, layout, ui
src/lib/                 Prisma client, Zustand stores, React Query client, types, helpers
src/middleware.ts        Clerk route protection
prisma/                  schema.prisma, migrations, seed.ts (categories, brands, products)
scripts/                 setup-admin.ts (make a user admin), seed-database.sql
docs/                    API, database, development, planning notes
```

## Prerequisites

- Node.js 18.17+ (Next.js 14). Node 20 LTS recommended.
- pnpm 9 (lockfile is pnpm v9).
- PostgreSQL 14+ (local, Docker, or a hosted one like Neon).
- Clerk account (free) and Stripe account in test mode (free).

## Setup and run

```bash
git clone https://github.com/zonaetmunna/gadgethub-ecommerce-platform.git
cd gadgethub-ecommerce-platform
pnpm install --frozen-lockfile        # also runs prisma generate
cp .env.example .env                  # fill in DATABASE_URL, Clerk and Stripe keys
pnpm prisma:migrate                   # create tables
pnpm prisma:seed                      # sample categories, brands, products
pnpm dev                              # http://localhost:3000
```

Make yourself admin: sign in once, copy your Clerk user id, then `ADMIN_CLERK_ID=user_xxx pnpm setup:admin`. Open http://localhost:3000/admin.

Full steps and troubleshooting: [docs/how-to-run.md](docs/how-to-run.md).

## Environment variables

File: `.env` (copy from `.env.example`). Use `.env`, not `.env.local`: the Prisma CLI only reads `.env`.

| Name | Required | What it is | Where to get it | Example |
|---|---|---|---|---|
| `DATABASE_URL` | yes | PostgreSQL connection string | your Postgres / Neon dashboard | `postgresql://postgres:postgres@localhost:5432/gadgethub` |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | yes | Clerk public key | Clerk dashboard > API keys | `pk_test_replace_me` |
| `CLERK_SECRET_KEY` | yes | Clerk secret key | Clerk dashboard > API keys | `sk_test_replace_me` |
| `NEXT_PUBLIC_CLERK_SIGN_IN_URL` | no | Clerk sign-in route; leave empty (no page yet) | - | empty |
| `NEXT_PUBLIC_CLERK_SIGN_UP_URL` | no | Clerk sign-up route; leave empty | - | empty |
| `NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL` | no | Page after sign-in | - | `/` |
| `NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL` | no | Page after sign-up | - | `/` |
| `STRIPE_SECRET_KEY` | for checkout | Stripe secret key (test mode) | Stripe dashboard > Developers > API keys | `sk_test_replace_me` |
| `NEXT_PUBLIC_APP_URL` | for checkout | App URL for Stripe success/cancel links | your URL | `http://localhost:3000` |
| `ADMIN_CLERK_ID` | only for `setup:admin` | Clerk user id to make admin | Clerk dashboard > Users | `user_replace_me` |

## Tests, lint, build

| Command | What it does |
|---|---|
| `pnpm lint` | `next lint` |
| `pnpm type-check` | `tsc --noEmit` |
| `pnpm build` / `pnpm start` | production build and serve |
| `pnpm prisma:studio` | browse the database |
| `pnpm db:reset` | drop, migrate and seed again (deletes data) |

No automated tests.

## Deploy

Vercel (live link above). Set the same env vars in Vercel, with `NEXT_PUBLIC_APP_URL` set to the Vercel URL. Run `pnpm prisma:migrate:deploy` against the production database.

## Docs

- [docs/how-to-run.md](docs/how-to-run.md): full run steps and troubleshooting
- [docs/API.md](docs/API.md), [docs/DATABASE.md](docs/DATABASE.md), [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)
- [CHANGELOG.md](CHANGELOG.md)
