# DealMatch – Next.js + TypeScript + Tailwind Starter

A scaffolded live-demo for a modern buyer/seller acquisition platform.

## Features
- App Router (Next.js 15) + React 19 + TypeScript
- Tailwind with soft, approachable design language
- Buyer/Seller onboarding flows
- Swipe-style buyer cards and full profile view
- Guided deal workflow with AI placeholders (file analyzer, insights)
- Settings, Profile, and top-level nav stubs

## Quickstart
```bash
pnpm i   # or npm i / yarn
pnpm dev # or npm run dev
```

Deploy on Vercel by importing the repo. No env required for the demo.

## Structure
```
app/
  onboarding/buyer
  onboarding/seller
  deals/[dealId]
  profiles/buyer/[id]
components/
  ai/
data/
```

## Notes
- AI components are placeholders to be wired to your preferred provider.
- State is mocked for demo; integrate a DB (e.g., Supabase/Postgres) for persistence.
