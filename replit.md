# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### EMON AI Insights (Expo Mobile App) — `/`
A mobile app prototype matching the EMON (Energy Monitoring) design system from Bosch/Vaillant-style heat pump apps. Built with Expo + Expo Router.

**Screens:**
- `app/index.tsx` — EMON main screen (replicates full design system + adds AI Insights entry card at bottom)
- `app/ai-insights.tsx` — AI Insights screen with 3 feature cards

**Components:**
- `components/ExplainWhyCOPCard.tsx` — "Explain Why" COP Status card
- `components/NaturalLanguageDigestCard.tsx` — Natural Language Energy Digest card
- `components/CO2SavingsCard.tsx` — CO₂ Savings vs Gas Baseline card (with monthly/yearly toggle)

**Design tokens:** `constants/colors.ts` — matches EMON screenshot design system (grey background, white cards, navy button, teal/blue accent, chart colors).

**All data is mocked** — no real API calls.

### API Server — `/api`
Express 5 + TypeScript REST API server.

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
