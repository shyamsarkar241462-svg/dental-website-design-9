import { FaqAccordion } from '@/components/FaqAccordion';
import { siteConfig } from '@/config/site';

export function FaqSection() {
  return (
    <section id="faqs" className="bg-canvas px-4 py-14 md:px-8 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h2 className="font-display text-[28px] font-bold tracking-tight text-ink md:text-[40px]">
            Quick Buzz &amp; Booking FAQs
          </h2>
        </div>
        <FaqAccordion faqs={siteConfig.faqs} />
      </div>
    </section>
  );
}
