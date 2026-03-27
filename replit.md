# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM + Supabase
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server
│   ├── mockup-sandbox/     # Component preview server
│   └── sada-chat/          # صدى (Sada) Arabic Chat App - main product
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts
├── pnpm-workspace.yaml     # pnpm workspace config
├── tsconfig.base.json      # Shared TS options
└── tsconfig.json           # Root TS project references
```

## Sada Chat App (`artifacts/sada-chat`)

### Description
Arabic social chat app with AI assistant, direct messaging, feed, drawing, and games.

### Tech Stack
- React 18 + Vite 7 + TypeScript
- Tailwind CSS v4 via `@tailwindcss/vite`
- Supabase (auth, database, storage, realtime)
- Zustand (state management with localStorage persistence)
- React Router v6
- Tajawal font (Arabic-optimized)

### Key Features Implemented
1. **Google Account Isolation** - Each Google account is a completely separate user in Supabase; RLS policies ensure data isolation
2. **Chat Category UI Fix** - Text overflow fixed with `max-w-[80px]`, `truncate`, `flex-shrink-0` on category buttons
3. **Unique Persistent User IDs** - Generated as `TIMESTAMP36-RANDOM6` on first login; stored in `profiles.user_id_short` in Supabase; visible and copyable in ProfilePage
4. **Full Media Support** - Images, files, voice notes (MediaRecorder API) in ChatPage and DirectChatPage; files uploaded to Supabase `chat-files` storage bucket
5. **Arabic Privacy Policy** - Full verbatim text displayed in modal on SettingsPage under "الخصوصية والأمان"
6. **Notifications Filter** - Only `payment` and `settings` icon notifications shown; all other types filtered out
7. **32-Language i18n** - Complete translations in Zustand store; instant switching with RTL/LTR document direction update; saved to localStorage via Zustand persist

### Authentication Flow
- Email/password: Direct login via Supabase Auth (no verification code required)
- Google OAuth: Via `supabase.auth.signInWithOAuth` (requires Google provider configured in Supabase dashboard)
- On first login: profile auto-created with unique `user_id_short`

### Supported Languages (32)
Arabic (default), English, Persian, Turkish, Kurdish, French, German, Spanish, Italian, Russian, Chinese, Japanese, Korean, Hindi, Urdu, Bengali, Malay, Indonesian, Thai, Vietnamese, Greek, Dutch, Swedish, Danish, Norwegian, Finnish, Polish, Czech, Hungarian, Romanian, Hebrew, Swahili

### RTL Languages
Arabic, Persian, Kurdish, Hebrew, Urdu

### Environment Variables
- `VITE_SUPABASE_URL` - Supabase project URL
- `VITE_SUPABASE_PUBLISHABLE_KEY` - Supabase anon key
- `VITE_SUPABASE_PROJECT_ID` - Supabase project ID

### Supabase Tables
- `profiles` - user profiles with `user_id_short` (unique user ID), `name`, `bio`, `avatar_url`
- `direct_chats` - direct message conversations
- `direct_messages` - messages in direct chats (supports text, image_url, file_url, file_name)
- `posts` - social feed posts
- `post_comments` - comments on posts

### Supabase Storage Buckets
- `avatars` - user avatar images
- `chat-files` - files/images/audio in direct messages
- `posts` - images attached to feed posts

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references.

- **Always typecheck from the root** — run `pnpm run typecheck`
- **`emitDeclarationOnly`** — only emit `.d.ts` files during typecheck
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references
