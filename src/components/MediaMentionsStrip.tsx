import { siteConfig } from '@/config/site';

export function MediaMentionsStrip() {
  return (
    <section
      aria-label="Featured and loved by"
      className="border-b border-black/10 bg-canvas px-4 py-8 md:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <p className="mb-5 text-center text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
          FEATURED &amp; LOVED BY
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {siteConfig.mediaMentions.map((badge) => (
            <span
              key={badge}
              className="font-display text-sm font-bold tracking-wider text-ink/60 uppercase sm:text-base"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
