# Next.js + Convex Template

## Use this template

```bash
npx create-next-app@latest --example https://github.com/nelwincatalogo/next16-convex [project-name-here]
```

## With Convex

```bash
npx create-next-app@latest --example https://github.com/nelwincatalogo/next16-convex/tree/with-convex [project-name-here]
```

Next.js 16 · Tailwind CSS 4 · TypeScript · oxlint · Prettier · Zod env

### Package Manager: `pnpm`

## Use this template

```bash
pnpm create next-app [project-name-here] -e https://github.com/nelwincatalogo/next16-convex
```

## With Shadcn

```bash
pnpm create next-app [project-name-here] -e https://github.com/nelwincatalogo/next16-convex/tree/with-shadcn
```

## Convex with Auth

```bash
pnpm create next-app [project-name-here] -e https://github.com/nelwincatalogo/next16-convex/tree/convex-with-auth
```

## Setup

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

## Scripts

| Script              | What                                                       |
| ------------------- | ---------------------------------------------------------- |
| `pnpm lint`         | oxlint (unused imports = error)                            |
| `pnpm lint:fix`     | oxlint --fix + Prettier (sorts imports & Tailwind classes) |
| `pnpm format:check` | Prettier check                                             |
| `pnpm typecheck`    | tsc                                                        |

## Structure

```
src/
  app/                 # routes only
  components/ui/       # shared, reusable UI
  features/<name>/     # feature-owned code
    components/
    hooks/ lib/ types/ # add as needed
    index.ts           # public exports
  lib/utils.ts         # cn()
  env.ts               # Zod-validated env
```

Import with `@/` (e.g. `import { env } from "@/env"`).

## Env

Add vars to the schemas in `src/env.ts`. Client vars need the `NEXT_PUBLIC_` prefix and must be added to `clientEnv`. Invalid env fails at startup.

## Convex

Run both in separate terminals:

```bash
pnpm dev:convex       # first run: log in / pick a project, writes NEXT_PUBLIC_CONVEX_URL to .env.local
pnpm dev
pnpm convex:dashboard # open the Convex dashboard
```

- Backend lives in `convex/`, one folder per module: `convex/<module>/{schema,queries,mutations}.ts`. Register each table in `convex/schema.ts`.
- Import the generated API via `@convex/_generated/api`.
- Provider: `ConvexAuthNextjsServerProvider` in `src/app/layout.tsx` (also provides the Convex client).
- Example: `src/features/todo` (hook = logic, view = UI) at `/todo`.

## Auth (Convex Auth v2 — username + password)

Routes: `/sign-in`, `/sign-up`, `/dashboard`. `/dashboard` and `/todo` need a session.

- Backend: `convex/convex.config.ts` (auth components), `convex/auth.ts` (username + password), `convex/auth.config.ts`, `convex/users.ts` (`createUser`), `users` table in `convex/schema.ts`.
- Next.js: `src/lib/serverAuth.ts` (route handler config), `src/lib/convexAuth.tsx` (server provider and proxy helpers), `src/proxy.ts` (route protection), `src/app/auth/*` (sign-in, refresh and sign-out handlers).
- Frontend: `src/features/auth` (hooks = logic, components = UI).

No auth env vars are needed: v2 signs tokens with the deployment's own key.

## Deploy (Docker / Coolify)

Ships a multi-stage `Dockerfile` (Next.js standalone, Node 24, port 3000) and a `.nvmrc`.

The image builds the Next.js frontend only. `convex/` is deployed separately, by hand.

Prod checklist:

1. Deploy the backend first: `pnpm deploy:convex`. It pushes functions and schema to the prod deployment, and needs `npx convex login` or `CONVEX_DEPLOY_KEY` set. Run it before redeploying Coolify whenever `convex/` changes.
2. In Coolify: build pack **Dockerfile**, exposed port `3000`, and set both `NEXT_PUBLIC_APP_URL` and `NEXT_PUBLIC_CONVEX_URL` as **build** variables — both are inlined into the client bundle at build time. Use the **prod** Convex URL from the Convex dashboard, not the dev one in `.env.local`.

Local build/run:

```bash
docker build --build-arg NEXT_PUBLIC_APP_URL=https://example.com --build-arg NEXT_PUBLIC_CONVEX_URL=https://your-deployment.convex.cloud -t next16-convex .
docker run -p 3000:3000 next16-convex
```
