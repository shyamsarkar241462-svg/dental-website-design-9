import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { OptimizedImage } from '@/components/agency/OptimizedImage';
import { siteConfig } from '@/config/site';

export function CrowdFavoritesSection() {
  return (
    <section id="favorites" className="bg-canvas px-4 py-14 md:px-8 md:py-22">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="inline-block rounded-full bg-rose-tint px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-ink">
            MOST BOOKED IN JAIPUR
          </p>
          <h2 className="mt-3 font-display text-[28px] font-bold tracking-tight text-ink md:text-[44px]">
            Crowd Favorites
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.map((service) => {
            const waUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
              `Hi ${siteConfig.name}, I'd like to book "${service.title}" (${service.priceRange}).`,
            )}`;

            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border-[1.5px] border-bold-border bg-surface p-5"
              >
                <div>
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-rose-tint">
                    <OptimizedImage
                      src={service.image ?? siteConfig.hero.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                    {service.badge && (
                      <span className="absolute top-3 left-3 rounded-full border border-ink bg-marigold px-3 py-1 text-[11px] font-extrabold text-ink shadow-sm">
                        ★ {service.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-ink">
                      <Link href={`/services/${service.slug}`} className="hover:text-brand">
                        {service.title}
                      </Link>
                    </h3>
                    <span className="shrink-0 text-sm font-bold text-brand-ink">
                      {service.priceRange}
                    </span>
                  </div>

                  <p className="mt-2 text-[15px] leading-[1.6] text-muted">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-bold-border pt-4">
                  <span className="text-xs font-bold text-muted">{service.duration}</span>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-brand-ink hover:text-ink"
                  >
                    <span>Book on WhatsApp</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
