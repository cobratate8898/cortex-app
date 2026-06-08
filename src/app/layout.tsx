import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { BottomNav } from '@/components/bottom-nav';

export const metadata: Metadata = {
  title: 'Cortex | AI Psychology Companion',
  description: 'Understand your mind with AI-powered insights and pattern recognition.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground min-h-screen">
        <main className="max-w-md mx-auto min-h-screen relative md:max-w-full pb-24 md:pb-0">
          {children}
        </main>
        <BottomNav />
        <Toaster />
      </body>
    </html>
  );
}
