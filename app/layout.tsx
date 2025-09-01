import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '../components/Navbar';

export const metadata: Metadata = {
  title: 'PennyPixels',
  description: 'Own a piece of the internet grid. Buy, trade, and customise pixels.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased text-neutral-900">
        <Navbar />
        <main className="h-[calc(100vh-64px)]">{children}</main>
      </body>
    </html>
  );
}