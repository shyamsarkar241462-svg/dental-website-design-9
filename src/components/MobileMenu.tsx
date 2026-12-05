'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/#reels', label: 'The Buzz' },
  { href: '/#favorites', label: 'Favorites' },
  { href: '/#wall-of-love', label: 'Community' },
  { href: '/#founder', label: 'Founder' },
  { href: '/#book-buzz', label: 'Visit Us' },
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => {
          setOpen((prev) => !prev);
        }}
        aria-expanded={open}
        aria-controls="buzz-mobile-menu"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border-[1.5px] border-bold-border bg-surface text-ink hover:bg-rose-tint focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {open && (
        <div
          id="buzz-mobile-menu"
          className="shadow-buzz absolute top-[74px] right-0 left-0 z-50 border-b border-bold-border bg-surface px-4 py-5"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => {
                  setOpen(false);
                }}
                className="flex min-h-[44px] items-center rounded-xl px-4 text-sm font-bold text-ink hover:bg-rose-tint"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#book-buzz"
              onClick={() => {
                setOpen(false);
              }}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-bold text-white hover:bg-brand-hover"
            >
              Book a Slot
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
