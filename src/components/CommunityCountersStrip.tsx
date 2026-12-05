import { siteConfig } from '@/config/site';

export function CommunityCountersStrip() {
  return (
    <section
      aria-label="Community impact numbers"
      className="bg-buzz-dark px-4 py-12 text-white md:px-8"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 lg:grid-cols-4">
        {siteConfig.communityCounters.map((counter) => (
          <div key={counter.label} className="text-center lg:text-left">
            <p className="tabular-nums font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              {counter.value}
            </p>
            <p className="mt-1.5 text-xs font-bold uppercase tracking-wider text-slate-300 sm:text-sm">
              {counter.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
