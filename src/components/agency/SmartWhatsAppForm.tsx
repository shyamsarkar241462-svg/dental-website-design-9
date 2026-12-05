'use client';

import { useState } from 'react';
import { siteConfig } from '@/config/site';

type SmartWhatsAppFormProps = {
  defaultService?: string;
  localityContext?: string;
  heading?: string;
}

const TIME_SLOTS = [
  'Morning (9:30 AM – 1:30 PM)',
  'Evening (5:30 PM – 8:00 PM)',
  'Sunday (11:00 AM – 1:30 PM)',
] as const;

export function SmartWhatsAppForm({
  defaultService,
  localityContext,
  heading = 'Book Your Visit via WhatsApp',
}: SmartWhatsAppFormProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedService, setSelectedService] = useState<string>(
    defaultService || siteConfig.services[0]?.title || 'General Consultation',
  );
  const [name, setName] = useState('');
  const [preferredTime, setPreferredTime] = useState<string>(TIME_SLOTS[0]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const cleanNumber = siteConfig.whatsappNumber.replaceAll(/\s+/g, '');
    const lines = [
      `Hi ${siteConfig.name}, I would like to book an appointment with ${siteConfig.doctor.name}.`,
      `• Name: ${name.trim()}`,
      `• Service: ${selectedService}`,
      `• Preferred Time: ${preferredTime}`,
      ...(localityContext ? [`• Area: ${localityContext}`] : []),
    ];

    const url = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="shadow-luxury-sm rounded-[28px] border border-[rgba(15,46,40,0.14)] bg-surface p-6 sm:p-8">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h3 className="font-serif text-xl text-ink sm:text-2xl">{heading}</h3>
        <span className="bg-sage shrink-0 rounded-full px-3 py-1 text-xs font-semibold text-brand">
          Step {step} of 2
        </span>
      </div>

      {step === 1 ? (
        <div className="space-y-4">
          <div>
            <label
              htmlFor="wa-service"
              className="mb-1.5 block font-mono text-xs tracking-wider text-muted uppercase"
            >
              1. Select Treatment
            </label>
            <select
              id="wa-service"
              value={selectedService}
              onChange={(e) =>{  setSelectedService(e.target.value); }}
              className="w-full rounded-xl border border-[rgba(15,46,40,0.2)] bg-canvas px-3.5 py-3 text-sm text-ink focus:border-brand focus:outline-none"
            >
              {siteConfig.services.map((service) => (
                <option key={service.slug} value={service.title}>
                  {service.title} ({service.priceRange})
                </option>
              ))}
              <option value="General Consultation">General Consultation</option>
            </select>
          </div>

          <button
            type="button"
            onClick={() =>{  setStep(2); }}
            className="hover:bg-obsidian w-full cursor-pointer rounded-full bg-brand px-5 py-3.5 text-sm font-semibold text-canvas transition"
          >
            Continue →
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="wa-name"
              className="mb-1.5 block font-mono text-xs tracking-wider text-muted uppercase"
            >
              2. Your Name
            </label>
            <input
              id="wa-name"
              type="text"
              required
              minLength={2}
              placeholder="e.g. Aarav Sharma"
              value={name}
              onChange={(e) =>{  setName(e.target.value); }}
              className="w-full rounded-xl border border-[rgba(15,46,40,0.2)] bg-canvas px-3.5 py-3 text-sm text-ink focus:border-brand focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="wa-time"
              className="mb-1.5 block font-mono text-xs tracking-wider text-muted uppercase"
            >
              Preferred Time Slot
            </label>
            <select
              id="wa-time"
              value={preferredTime}
              onChange={(e) =>{  setPreferredTime(e.target.value); }}
              className="w-full rounded-xl border border-[rgba(15,46,40,0.2)] bg-canvas px-3.5 py-3 text-sm text-ink focus:border-brand focus:outline-none"
            >
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={() =>{  setStep(1); }}
              className="hover:bg-sand cursor-pointer rounded-full border border-[rgba(15,46,40,0.2)] px-5 py-3 text-sm font-medium text-ink"
            >
              Back
            </button>
            <button
              type="submit"
              className="hover:bg-obsidian flex-1 cursor-pointer rounded-full bg-brand px-5 py-3 text-sm font-semibold text-canvas transition"
            >
              Send on WhatsApp
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
