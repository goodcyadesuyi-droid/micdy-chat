import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
 title: 'MICDY CHAT — Connect beautifully',
 description: 'A premium messaging platform for private chats, groups, calls, status updates and business communication.',
 applicationName: 'MICDY CHAT',
 manifest: '/manifest.json',
 appleWebApp: { capable: true, title: 'MICDY CHAT', statusBarStyle: 'black-translucent' },
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body>{children}</body></html>; }
