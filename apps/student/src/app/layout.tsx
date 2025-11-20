import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Marlion Winter Internship 2025',
  description: 'AI-powered student registration, onboarding, learning, and progress tracking system for Marlion Technologies Winter Internship 2025',
  manifest: '/manifest.json',
  keywords: ['internship', 'AI', 'AR/VR', 'full stack', 'data science', 'Marlion Technologies'],
  authors: [{ name: 'Marlion Technologies' }],
  openGraph: {
    title: 'Marlion Winter Internship 2025',
    description: 'Join our winter internship program in AI, AR/VR, Full Stack, and Data Science',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#7C3AED',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
      </head>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
