'use client';

import { useState } from 'react';
import { ArrowUpRight, Instagram, Play, X } from 'lucide-react';
import { OptimizedImage } from '@/components/agency/OptimizedImage';
import { type ReelItem, siteConfig } from '@/config/site';

export function ReelsWallSection() {
  const [selectedReel, setSelectedReel] = useState<ReelItem | null>(null);

  return (
    <section id="reels" className="bg-canvas px-4 py-14 md:px-8 md:py-22">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-[28px] font-bold tracking-tight text-ink md:text-[44px]">
              Don&apos;t take our word for it—see the buzz
            </h2>
          </div>

          {siteConfig.socials.instagram && (
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-[1.5px] border-ink bg-surface px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-white"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>Follow {siteConfig.instagramHandle}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>

        <div className="no-scrollbar flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory md:grid md:grid-cols-4 md:overflow-visible md:pb-0">
          {siteConfig.reels.map((reel) => (
            <article
              key={reel.id}
              className="group relative aspect-[9/16] min-w-[75vw] snap-start overflow-hidden rounded-[24px] border-[1.5px] border-bold-border bg-buzz-dark sm:min-w-[280px] md:min-w-0"
            >
              <OptimizedImage
                src={reel.thumbnail}
                alt={`${reel.handle} — ${reel.caption}`}
                fill
                sizes="(max-width: 768px) 75vw, 25vw"
                className="object-cover opacity-85 transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-buzz-dark via-buzz-dark/25 to-transparent" />

              <button
                type="button"
                onClick={() => {
                  setSelectedReel(reel);
                }}
                aria-label={`Play reel from ${reel.handle}: ${reel.caption}`}
                className="absolute top-1/2 left-1/2 flex min-h-[56px] min-w-[56px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white shadow-buzz transition-transform hover:scale-105 hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Play className="ml-0.5 h-6 w-6" aria-hidden="true" />
              </button>

              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-xs font-bold text-marigold">
                  {reel.handle} • {reel.views}
                </p>
                <p className="mt-1 text-sm font-semibold leading-snug text-white">
                  {reel.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedReel && (
        <dialog
          open
          aria-labelledby="reel-modal-title"
          className="fixed inset-0 z-50 m-0 flex h-full w-full max-h-none max-w-none items-center justify-center bg-buzz-dark/85 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-md rounded-[24px] border-[1.5px] border-bold-border bg-surface p-6 text-ink shadow-buzz">
            <button
              type="button"
              onClick={() => {
                setSelectedReel(null);
              }}
              aria-label="Close reel preview dialog"
              className="absolute top-4 right-4 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-bold-border text-ink hover:bg-rose-tint focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <span className="inline-block rounded-full bg-rose-tint px-3 py-1 text-xs font-bold text-brand-ink">
              {selectedReel.treatment} • {selectedReel.views}
            </span>
            <h3 id="reel-modal-title" className="mt-3 font-display text-2xl font-bold text-ink">
              {selectedReel.handle}
            </h3>
            <p className="mt-2 text-base font-semibold text-ink">
              {selectedReel.caption}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {selectedReel.summary}
            </p>

            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
                `Hi ${siteConfig.name}, I saw ${selectedReel.handle}'s ${selectedReel.treatment} reel and want to book a slot!`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-bold text-white hover:bg-brand-hover"
            >
              Book This Treatment on WhatsApp
            </a>
          </div>
        </dialog>
      )}
    </section>
  );
}
