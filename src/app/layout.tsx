import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
 title: 'MICDY CHAT — Connect beautifully',
 description: 'A premium messaging platform for private chats, groups, calls, status updates and business communication.',
 applicationName: 'MICDY CHAT',
 icons: { icon: '/micdy-icon.svg', apple: '/micdy-icon.svg' },
 manifest: '/manifest.json',
 appleWebApp: { capable: true, title: 'MICDY CHAT', statusBarStyle: 'black-translucent' },
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body>{children}</body></html>; }
