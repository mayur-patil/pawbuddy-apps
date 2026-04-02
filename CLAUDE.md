# PawBuddy Apps

## Structure
apps/web      — React + Vite + TypeScript (pet parent web app, mobile-first)
apps/mobile   — React Native + Expo + TypeScript (sitter Android app)
packages/shared — shared TypeScript types, API client config, domain constants

## Stack
- TypeScript throughout — no plain JS files
- Expo SDK (latest stable) + Expo Router (file-based routing)
- React Query for data fetching in both web and mobile
- npm workspaces (no Turborepo — add when build pain justifies it)

## Backend
- Base URL and WebSocket URL configured in packages/shared/src/config.ts
- Replace LOCAL_IP in config.ts with your Mac's LAN IP for device testing
- Spring Boot runs on :8080, Metro bundler on :8081 — no port conflict

## Mobile specifics
- Dev workflow: Expo Go app on friend's Android phone (QR code)
- APK for distribution: eas build --platform android --profile preview
- EAS project configured in apps/mobile/eas.json
- Android emulator: use 10.0.2.2 instead of LAN IP for localhost

## Shared package rules
- ALL domain types live in packages/shared/src/types.ts
- Import in web/mobile: import type { Booking, Visit } from '@pawbuddy/shared'
- Never duplicate types between web and mobile
- Types must mirror backend DTOs exactly — update both when API changes

## Conventions
- Functional components + hooks only
- No class components
- File-based routing in mobile (Expo Router) — folder = route group
- Route groups: (auth) for login flow, (sitter) for main sitter screens
- Consistent error handling: React Query's onError + toast notifications
