import type { Metadata } from 'next';
import Link from 'next/link';
import { BreadcrumbSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: 'About Arvane Dental Clinic',
  description: `Learn about ${siteConfig.name} and ${siteConfig.doctor.name} in ${siteConfig.address.locality}, ${siteConfig.address.city}.`,
  canonicalPath: '/about',
});

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', item: '/' },
          { name: 'About', item: '/about' },
        ]}
      />

      <section className="mx-auto max-w-5xl px-4 py-14 md:px-8 md:py-22">
        <span className="inline-block rounded-full bg-marigold px-4 py-1 text-xs font-extrabold text-ink">
          #1 SMILE HUB IN JAIPUR
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
          {siteConfig.name} — Led by {siteConfig.doctor.name}
        </h1>
        <p className="mt-4 max-w-[58ch] text-base leading-[1.6] text-muted sm:text-lg">
          {siteConfig.doctor.bio}
        </p>

        <div className="mt-8 grid gap-5 rounded-[24px] bg-buzz-dark p-8 text-white sm:grid-cols-3">
          <div>
            <p className="tabular-nums font-display text-3xl font-extrabold">
              15,000+
            </p>
            <p className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-300">
              Happy Jaipur Smiles
            </p>
          </div>
          <div>
            <p className="tabular-nums font-display text-3xl font-extrabold text-marigold">
              {siteConfig.socials.ratingValue} ★
            </p>
            <p className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-300">
              {siteConfig.socials.reviewCount}+ Google Reviews
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-extrabold">45K+</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-300">
              Instagram Community
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-brand px-7 py-3 text-sm font-bold text-white hover:bg-brand-hover"
          >
            Reserve Your Spot
          </Link>
          <Link
            href="/#favorites"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border-[1.5px] border-ink bg-surface px-7 py-3 text-sm font-bold text-ink hover:bg-ink hover:text-white"
          >
            Explore Crowd Favorites
          </Link>
        </div>
      </section>
    </>
  );
}
