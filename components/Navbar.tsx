"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const tabs = [
  { href: '/', label: 'Grid' },
  { href: '/buy', label: 'Buy' },
  { href: '/marketplace', label: 'Marketplace' },
  { href: '/community', label: 'Community' },
  { href: '/account', label: 'My Account' },
];

export function Navbar() {
  const pathname = usePathname();
  return (
    <header className="h-16 border-b bg-white/80 backdrop-blur sticky top-0 z-50">
      <div className="mx-auto max-w-7xl h-full px-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold">PennyPixels</Link>
        <nav className="flex gap-2">
          {tabs.map(t => {
            const active = pathname === t.href;
            return (
              <Link key={t.href} href={t.href} className={`px-3 py-1.5 rounded-xl2 border transition shadow-sm ${active ? 'bg-brand text-white border-brand' : 'bg-white hover:bg-neutral-50 border-neutral-200'}`}>
                {t.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}