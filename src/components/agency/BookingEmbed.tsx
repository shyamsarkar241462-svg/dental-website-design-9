'use client';

import { useEffect, useRef, useState } from 'react';

type BookingEmbedProps = {
  url?: string;
  title?: string;
  height?: number;
}

/**
 * Lazy-loaded Cal.com / Calendly embed that defers iframe loading until
 * visible in the viewport (or clicked) to protect initial LCP and TBT.
 */
export function BookingEmbed({
  url,
  title = 'Schedule an Appointment',
  height = 560,
}: BookingEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldLoad) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' },
    );

    observer.observe(el);

    return () =>{  observer.disconnect(); };
  }, [shouldLoad]);

  if (!url) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50"
      style={{ minHeight: `${height}px` }}
    >
      {shouldLoad ? (
        <iframe
          src={url}
          title={title}
          loading="lazy"
          className="w-full border-0"
          style={{ height: `${height}px` }}
        />
      ) : (
        <div
          className="flex flex-col items-center justify-center gap-3 p-6 text-center"
          style={{ height: `${height}px` }}
        >
          <p className="text-sm font-medium text-slate-600">{title}</p>
          <button
            type="button"
            onClick={() =>{  setShouldLoad(true); }}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Load Booking Calendar
          </button>
        </div>
      )}
    </div>
  );
}
