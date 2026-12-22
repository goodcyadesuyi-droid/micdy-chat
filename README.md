# MICDY CHAT

MICDY CHAT is a responsive, premium black-and-gold messaging website built with Next.js 15, React 19 and TypeScript.

## Website experience

The website now includes:
- Conversation list with search and All / Unread / Groups filters.
- A chat workspace with a local message composer.
- Navigation for Chats, Calls, Updates / Status, Communities, Business Tools and Settings.
- Status composer for text updates in the current browser preview.
- Call shortcuts, community and business-tool screens.
- Account, privacy, notification, linked-device and app information settings screens.
- Responsive mobile chat navigation.
- PWA manifest, service worker registration and an Install MICDY CHAT prompt.

## Run locally

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Run `npm run dev` and open http://localhost:3000.
4. Run `npm run build` before deploying.

## Important functionality status

This release improves the website journey and interactive front-end. It is **not yet a complete production messaging service**. The displayed contacts and example messages are sample data. Messages and status updates are currently local browser preview interactions and are not delivered to other people or stored in a shared database.

The following still require a dedicated MICDY CHAT backend and end-to-end testing:
- Secure registration, login, sessions and user profiles.
- Real-time private and group messaging, delivery/read receipts and group administration.
- Secure photo, video, voice-note and file uploads.
- Real voice/video calls and call notifications.
- Persistent status updates, expiry and audience controls.
- Business account data, catalogues, customer inbox and analytics.
- Push notifications and account-level privacy controls.

Do not treat sample content or local interactions as real multi-user messaging. Do not reuse another application's database. When ready, connect a dedicated Supabase project with authentication, database, storage and carefully tested row-level security policies. Keep service-role keys on the server only.

## PWA

The app includes a web app manifest and service worker. On supported browsers, the install prompt appears when the browser reports that installation is available. On browsers without an install prompt, users can use the browser menu and choose **Add to Home screen**.

## Deploy

Import this repository into Vercel or connect the GitHub repository to the existing Vercel project. Framework: Next.js. Build command: `npm run build`. Install command: `npm install`. No environment variables are required for the front-end preview.
