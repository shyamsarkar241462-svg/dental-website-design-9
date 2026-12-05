import Link from 'next/link';
import { Instagram } from 'lucide-react';
import { MobileMenu } from '@/components/MobileMenu';
import { siteConfig } from '@/config/site';

const navLinks = [
  { href: '/#reels', label: 'The Buzz' },
  { href: '/#favorites', label: 'Favorites' },
  { href: '/#wall-of-love', label: 'Community' },
  { href: '/#founder', label: 'Founder' },
  { href: '/#book-buzz', label: 'Visit Us' },
];

export function Navbar() {
  const marqueeLoop = [...siteConfig.marqueeItems, ...siteConfig.marqueeItems];

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Infinite CSS Marquee Strip (36px) */}
      <div className="h-[36px] overflow-hidden bg-buzz-dark text-white flex items-center">
        <div className="animate-marquee items-center gap-8 text-xs font-bold uppercase tracking-wider">
          {marqueeLoop.map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span className="text-marigold">★</span>
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Bold Main Navbar (74px) */}
      <div className="h-[74px] border-b border-black/10 bg-canvas/90 px-4 backdrop-blur-md md:px-8">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4">
          <Link
            href="/"
            className="flex min-h-[44px] items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <span className="font-display text-2xl font-extrabold tracking-tight text-ink">
              {siteConfig.shortName}
            </span>
            <span className="rounded-full bg-marigold px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-ink">
              #1 Jaipur
            </span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-6 md:flex"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-2 py-2 text-sm font-bold text-muted transition-colors hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {siteConfig.socials.instagram && (
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow ${siteConfig.instagramHandle} on Instagram`}
                className="hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-full border-[1.5px] border-bold-border bg-surface text-ink hover:border-brand hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:inline-flex"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <Link
              href="/#book-buzz"
              className="hidden min-h-[44px] items-center justify-center rounded-full bg-brand px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-ink md:inline-flex"
            >
              Book a Slot
            </Link>
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
