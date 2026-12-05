import { ArrowUpRight, CheckCircle2, Instagram } from 'lucide-react';
import { OptimizedImage } from '@/components/agency/OptimizedImage';
import { siteConfig } from '@/config/site';

export function FounderBuzzSection() {
  const { doctor } = siteConfig;

  return (
    <section id="founder" className="px-4 py-10 md:px-8 md:py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 rounded-[28px] border-[1.5px] border-bold-border bg-rose-tint p-8 md:p-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border-[1.5px] border-ink bg-surface shadow-sticker">
            <OptimizedImage
              src={siteConfig.hero.image}
              alt={`${doctor.name} at ${siteConfig.name}`}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <span className="inline-block rounded-full bg-surface px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-ink">
            THE FACE BEHIND THE BUZZ
          </span>
          <h2 className="mt-3 font-display text-[28px] leading-[1.1] font-bold text-ink md:text-[38px]">
            {doctor.originTitle}
          </h2>
          <p className="mt-2 text-sm font-bold text-ink">
            {doctor.name} • {doctor.degrees}
          </p>

          <p className="mt-4 text-base leading-[1.6] text-muted">
            {doctor.bio}
          </p>

          <ul className="mt-5 space-y-2 text-sm font-semibold text-ink">
            {doctor.credentials.map((cred) => (
              <li key={cred} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                  aria-hidden="true"
                />
                <span>{cred}</span>
              </li>
            ))}
          </ul>

          {siteConfig.socials.instagram && (
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-buzz-dark px-6 py-3 text-sm font-bold text-white hover:bg-gray-800"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>Follow {siteConfig.instagramHandle}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
