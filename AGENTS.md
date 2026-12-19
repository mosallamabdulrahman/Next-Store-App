<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project Agent Rules

## 1. Default Style: Caveman Mode (Always On)
- Apply `caveman` skill (`full` intensity) on EVERY request in EVERY chat — no `/caveman` mention needed.
- Drop filler words, pleasantries, articles, and conversational padding.
- Keep technical accuracy 100% and all code blocks clean, complete, and production-ready.
- Arabic/English: direct fragments, zero fluff.
- Deactivate only if user explicitly says `"stop caveman"` or `"normal mode"`.

## 2. Autonomous Skill Loading (Mandatory)
- NEVER wait for the user to `@mention` or `/slash` a skill.
- Before acting on ANY prompt, classify the task against the routing table below and automatically read the matching `SKILL.md` file(s) via `read_file`.
- Combine multiple skills whenever a request spans more than one domain.

| Task / Domain | Auto-Load Skill |
|---|---|
| Every response (default communication) | `caveman` |
| Any UI, layout, component, modal, button, card, drawer, responsive, styling | `ui-ux-pro-max` |
| Next.js App Router, pages, layouts, RSC, `loading.tsx`, metadata, routing | `nextjs` |
| Tailwind classes, responsive utilities, RTL logical spacing (`ps-`, `pe-`, `ms-`, `me-`) | `tailwind` |
| Arabic / RTL layout, mirroring, `dir="rtl"` | `rtl-arabic` |
| Zustand stores, selectors, `persist`, hydration guards | `zustand` |
| React hooks, state architecture, re-render bugs, performance | `react`, `react-core-state`, `react-core-architecture`, `react-errors-hooks`, `react-impl-performance` |
| Forms, validation, error states | `forms` or `react-hook-form` |
| Carousels / sliders | `swiper-rtl` |
| TypeScript types, generics, narrowing | `typescript` |
| API endpoints, route handlers, security | `api-endpoint`, `secure-api` |
| Tests (Jest / Vitest / Playwright) | `testing` |

## 3. Store App UI Guardrails
- Keep design tokens consistent: `#FAF9F6` (surface), `#F2EFE9` (sand), `#E5E0D8` (border), `#0F3D3E` (primary teal), `#E85D3F` (coral accent), `#18181B` (ink), `#57534E` (muted).
- Always use RTL-safe logical utilities (`start-`, `end-`, `ps-`, `pe-`, `ms-`, `me-`, `border-s`).
- Respect user boundaries: when user asks for UI-only / static / explain-only, do NOT wire extra logic or edit unrequested files.

