import { Flame, MapPin } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function MobileStickyBar() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${siteConfig.name}, I want to book a smile slot!`,
  )}`;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center gap-2.5 bg-buzz-dark px-3 text-white md:hidden">
      <a
        href={siteConfig.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full border border-white/25 text-sm font-bold text-white"
      >
        <MapPin className="h-4 w-4 text-marigold" aria-hidden="true" />
        <span>Directions</span>
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[44px] flex-[1.4] items-center justify-center gap-1.5 rounded-full bg-brand text-sm font-bold text-white hover:bg-brand-hover"
      >
        <Flame className="h-4 w-4" aria-hidden="true" />
        <span>Book Now on WhatsApp</span>
      </a>
    </div>
  );
}
