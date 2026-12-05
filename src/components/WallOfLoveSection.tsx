import { MapPin, Star } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function WallOfLoveSection() {
  return (
    <section id="wall-of-love" className="bg-canvas px-4 py-14 md:px-8 md:py-22">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <h2 className="font-display text-[28px] font-bold tracking-tight text-ink md:text-[44px]">
            The Wall of Love
          </h2>
          <p className="mt-2 text-base text-muted">
            Tagged stories &amp; 5-star shoutouts from Jaipur patients.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteConfig.reviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border-[1.5px] border-bold-border bg-surface p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-rose-tint px-3 py-1 text-xs font-bold text-brand-ink">
                    {review.treatment}
                  </span>
                  <div
                    className="flex items-center gap-0.5 text-marigold"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-ink">
                  &ldquo;{review.highlight}&rdquo;
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-muted">
                  {review.text}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-bold-border pt-4 text-xs">
                <div>
                  <p className="font-bold text-ink">{review.name}</p>
                  <p className="text-muted">{review.handle}</p>
                </div>
                <span className="inline-flex items-center gap-1 font-bold text-ink">
                  <MapPin className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  {review.locality}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
