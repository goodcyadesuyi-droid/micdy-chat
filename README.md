# MICDY CHAT

A premium messaging interface starter built with Next.js 15, React 19 and TypeScript. The visual direction uses a black-and-gold luxury theme and includes a responsive conversation list, chat workspace, status/community shortcuts and profile panel.

## Run locally

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` if you plan to connect Supabase.
4. Run `npm run dev` and open http://localhost:3000.
5. Run `npm run build` before deploying.

## Important status

This repository currently contains a front-end starter/demo. Messages shown in the interface are sample data; sending a message updates local page state only. Real multi-user authentication, persistent messages, media storage, group membership, push notifications, and live voice/video calling are not yet connected. Do not treat this as a production-secure messaging service until those backend features and security rules have been implemented and tested.

## Supabase setup (next phase)

Create a dedicated Supabase project for MICDY CHAT. Do not reuse another application's database. Add the project URL and anon key to the environment variables in Vercel. Design and test row-level security policies before exposing any user data.

## Deploy

Import this GitHub repository into Vercel. Framework: Next.js. Build command: `npm run build`. Install command: `npm install`. No environment variables are required for this demo UI.
