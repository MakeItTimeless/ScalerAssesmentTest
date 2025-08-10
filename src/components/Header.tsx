import Link from 'next/link';
import { Compass } from 'lucide-react';

export function Header() {
  return (
    <header className="py-4 px-4 sm:px-6 lg:px-8 border-b bg-card">
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Compass className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold text-foreground font-headline">Career Compass</h1>
        </Link>
      </div>
    </header>
  );
}
