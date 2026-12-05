import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function HighEnergyBookingBanner() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${siteConfig.name}, I'd love to lock a weekend/evening slot with ${siteConfig.doctor.name}!`,
  )}`;

  return (
    <section id="book-buzz" className="bg-canvas px-4 pb-16 md:px-8 md:pb-24">
      <div className="mx-auto max-w-7xl rounded-[28px] bg-brand px-6 py-12 text-center text-white sm:px-12 sm:py-16">
        <h2 className="mx-auto max-w-2xl font-display text-[30px] leading-[1.08] font-extrabold sm:text-[44px]">
          Ready to see what everyone&apos;s talking about?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-rose-100 sm:text-base">
          Weekend and evening slots in Raja Park fill fast. Lock your visit in 30 seconds.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/contact"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-buzz-dark px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Lock Your Slot Now</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-white px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Message on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
