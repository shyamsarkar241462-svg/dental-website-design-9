'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function BuzzBookingForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(
    siteConfig.services[0]?.title ?? '45-Min Laser Glow',
  );

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = `Hi ${siteConfig.name}! I want to reserve a slot:\n• Treatment: ${service}\n• Name: ${name.trim() || 'Guest'}\n• Phone: ${phone.trim() || 'Not provided'}`;
    const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border-[1.5px] border-bold-border bg-surface p-6 sm:p-8"
    >
      <span className="inline-block rounded-full bg-rose-tint px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-ink">
        WEEKEND SLOTS FILL FAST
      </span>
      <h2 className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">
        Reserve Your Smile Slot
      </h2>

      <div className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="buzz-name"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted"
          >
            Your Name
          </label>
          <input
            id="buzz-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
            placeholder="e.g. Priya Mathur"
            className="min-h-[48px] w-full rounded-xl border-[1.5px] border-bold-border bg-canvas px-4 py-3 text-base text-ink placeholder:text-muted/60 focus:border-brand focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="buzz-phone"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted"
          >
            WhatsApp / Mobile Number
          </label>
          <input
            id="buzz-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
            }}
            placeholder="e.g. 98290XXXXX"
            className="min-h-[48px] w-full rounded-xl border-[1.5px] border-bold-border bg-canvas px-4 py-3 text-base text-ink placeholder:text-muted/60 focus:border-brand focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="buzz-service"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted"
          >
            Choose Favorite
          </label>
          <select
            id="buzz-service"
            name="service"
            value={service}
            onChange={(e) => {
              setService(e.target.value);
            }}
            className="min-h-[48px] w-full rounded-xl border-[1.5px] border-bold-border bg-canvas px-4 py-3 text-base text-ink focus:border-brand focus:outline-none"
          >
            {siteConfig.services.map((item) => (
              <option key={item.id} value={item.title}>
                {item.title} ({item.priceRange})
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
        >
          <span>Lock Slot on WhatsApp</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
