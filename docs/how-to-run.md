# How to run

Last checked: 28 Dec 2026 (by reading the code; not run)

## 1. Tools

- Node.js 18.17+ (20 LTS recommended). Check: `node -v`
- pnpm 9: `npm install -g pnpm@9` or `corepack enable`
- PostgreSQL. Pick one:
  - Docker: `docker run -d --name gadgethub-db -e POSTGRES_PASSWORD=postgres -p 5432:5432 postgres:16`, then create the db: `docker exec gadgethub-db createdb -U postgres gadgethub`
  - Neon / Supabase free Postgres: copy the connection string
- Accounts (free): Clerk (auth), Stripe in test mode (checkout)

## 2. Install

```bash
git clone https://github.com/zonaetmunna/gadgethub-ecommerce-platform.git
cd gadgethub-ecommerce-platform
pnpm install --frozen-lockfile
```

`postinstall` runs `prisma generate`. Use `--frozen-lockfile`: `prisma` and `@clerk/nextjs` are `latest` in `package.json`, and a fresh resolve could pull a new major version.

## 3. Environment

```bash
cp .env.example .env
```

Fill in:

1. `DATABASE_URL`: your Postgres string.
2. Clerk: create an application at https://dashboard.clerk.com, open API keys, copy the publishable key and secret key.
3. Stripe: at https://dashboard.stripe.com (test mode), Developers > API keys, copy the secret key (`sk_test_...`).
4. `NEXT_PUBLIC_APP_URL`: `http://localhost:3000` for local.

## 4. Database

```bash
pnpm prisma:migrate      # applies prisma/migrations (asks for a name only if the schema changed)
pnpm prisma:seed         # sample categories, brands and products
```

Other options: `pnpm prisma:seed:sql` loads `scripts/seed-database.sql` with `psql`. `pnpm db:reset` wipes and re-seeds.

## 5. Start

```bash
pnpm dev
```

Open http://localhost:3000. Sign in with the button in the navbar (Clerk modal).

## 6. Make an admin

1. Sign in once in the app.
2. Clerk dashboard > Users > your user > copy the id (`user_...`).
3. Run:

```bash
ADMIN_CLERK_ID=user_xxx pnpm setup:admin
```

4. Open http://localhost:3000/admin.

## 7. Test a payment

Add items to the cart, go to checkout, fill the address, and pay on the Stripe page with test card `4242 4242 4242 4242`, any future date, any CVC. You return to `/checkout/success`.

## 8. Production build

```bash
pnpm build
pnpm start
```

## Troubleshooting

- 404 at `/sign-in?redirect=...`: you opened a protected page while signed out. The app has no `/sign-in` page yet. Go to `/` and use the navbar sign-in button. Also keep `NEXT_PUBLIC_CLERK_SIGN_IN_URL` empty.
- `Environment variable not found: DATABASE_URL` from Prisma: the value is in `.env.local`. Prisma only reads `.env`.
- `@prisma/client did not initialize yet`: run `pnpm prisma:generate`.
- Checkout fails with a Stripe error: `STRIPE_SECRET_KEY` is missing or not a test key.
- Stripe redirects to `undefined/checkout/success`: `NEXT_PUBLIC_APP_URL` is not set.
- Admin pages say access denied: run the `setup:admin` step with your own Clerk user id.
