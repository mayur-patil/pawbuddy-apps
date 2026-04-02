# PawBuddy Apps

Frontend monorepo — web (React + Vite) and mobile (React Native + Expo).
See CLAUDE.md for conventions. Backend lives in pawbuddy-backend repo.

## Quick start
```bash
# Web
npm run web

# Mobile (opens Expo dev server, scan QR with Expo Go)
npm run mobile
```

## Shared types
All domain types are in `packages/shared`. Import with:
```ts
import type { Booking, Visit } from '@pawbuddy/shared'
```
