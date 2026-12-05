import Link from 'next/link';
import { Flame, Play } from 'lucide-react';
import { OptimizedImage } from '@/components/agency/OptimizedImage';
import { siteConfig } from '@/config/site';

export function HeroSection() {
  return (
    <section className="bg-canvas px-4 pt-10 pb-14 md:px-8 md:pt-14 md:pb-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left 6 Cols: Bold Social Hook */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-ink bg-marigold px-4 py-1.5 text-xs font-extrabold text-ink shadow-sticker">
            <Flame className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{siteConfig.hero.pill}</span>
          </div>

          <h1 className="mt-5 font-display text-[36px] leading-[1.02] font-extrabold tracking-[-0.03em] text-ink sm:text-[50px] lg:text-[62px]">
            {siteConfig.hero.headline}
          </h1>

          <p className="mt-5 max-w-[54ch] text-[15px] leading-[1.6] text-muted sm:text-base">
            {siteConfig.hero.subheadline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              href="/#book-buzz"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              Reserve Your Spot
            </Link>

            <Link
              href="/#reels"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-[1.5px] border-ink bg-surface px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              Watch Our Vibe
            </Link>
          </div>

          {/* Bandwagon Micro-Proof */}
          <div className="mt-8 flex items-center gap-3.5">
            <div className="flex -space-x-2.5" aria-hidden="true">
              {['PM', 'MK', 'RS', 'AA', 'NV'].map((init) => (
                <span
                  key={init}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-canvas bg-buzz-dark text-xs font-bold text-white"
                >
                  {init}
                </span>
              ))}
            </div>
            <p className="text-xs font-bold text-ink sm:text-sm">
              {siteConfig.hero.microProof}
            </p>
          </div>
        </div>

        {/* Right 6 Cols: Dynamic 3-Photo Community Collage */}
        <div className="grid grid-cols-2 gap-4 lg:col-span-6">
          <div className="relative aspect-[9/14] overflow-hidden rounded-[24px] border-[1.5px] border-bold-border bg-surface">
            <OptimizedImage
              src={siteConfig.hero.image}
              alt={`${siteConfig.name} smile studio in ${siteConfig.address.locality}, ${siteConfig.address.city}`}
              fill
              isLcp
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-surface/95 px-3 py-1 text-[11px] font-bold text-ink shadow-sm">
              {siteConfig.hero.reelLikesBadge}
            </span>
          </div>

          <div className="flex flex-col gap-4">
            <div className="relative aspect-square overflow-hidden rounded-[24px] border-[1.5px] border-bold-border bg-surface">
              <OptimizedImage
                src={siteConfig.hero.collageTop}
                alt="Natural E-Max porcelain veneer smile transformation"
                fill
                sizes="(max-width: 1024px) 50vw, 22vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[24px] border-[1.5px] border-bold-border bg-surface">
              <OptimizedImage
                src={siteConfig.hero.collageBottom}
                alt="45-minute laser teeth whitening result"
                fill
                sizes="(max-width: 1024px) 50vw, 22vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
