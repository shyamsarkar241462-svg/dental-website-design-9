import { BreadcrumbJsonLd, FAQJsonLd, JsonLdScript, LocalBusinessJsonLd } from 'next-seo';
import type { FaqItem, ServiceItem } from '@/config/site';
import { siteConfig } from '@/config/site';
import { getBaseUrl } from '@/utils/Helpers';

export type BreadcrumbEntry = {
  name: string;
  item?: string;
}

/**
 * Injects LocalBusiness (Dentist / MedicalClinic) JSON-LD schema
 * plus WebSite schema for sitelinks and brand knowledge graph.
 */
export function LocalBusinessSchema() {
  const baseUrl = getBaseUrl();
  const sameAs = [
    siteConfig.socials.instagram,
    siteConfig.socials.facebook,
    siteConfig.socials.justdial,
    siteConfig.socials.practo,
    siteConfig.socials.googleReviewsUrl,
  ].filter((link): link is string => Boolean(link));

  const logoUrl = siteConfig.logo.startsWith('http')
    ? siteConfig.logo
    : `${baseUrl}${siteConfig.logo}`;

  return (
    <>
      <LocalBusinessJsonLd
        type={siteConfig.niche}
        scriptId="local-business-jsonld"
        name={siteConfig.name}
        description={siteConfig.description}
        url={baseUrl}
        telephone={siteConfig.phone}
        email={siteConfig.email}
        priceRange={siteConfig.priceRange}
        image={logoUrl}
        address={{
          streetAddress: siteConfig.address.street,
          addressLocality: siteConfig.address.locality,
          addressRegion: siteConfig.address.state,
          postalCode: siteConfig.address.postalCode,
          addressCountry: siteConfig.address.country,
        }}
        geo={{
          latitude: siteConfig.geo.latitude,
          longitude: siteConfig.geo.longitude,
        }}
        openingHoursSpecification={siteConfig.openingHours.map((slot) => ({
          dayOfWeek: slot.dayOfWeek,
          opens: slot.opens,
          closes: slot.closes,
        }))}
        aggregateRating={{
          ratingValue: siteConfig.socials.ratingValue,
          reviewCount: siteConfig.socials.reviewCount,
        }}
        areaServed={siteConfig.localities.map((loc) => `${loc.name}, ${loc.city}`)}
        sameAs={sameAs}
      />
      <JsonLdScript
        scriptKey="website-jsonld"
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: siteConfig.name,
          url: baseUrl,
          description: siteConfig.description,
        }}
      />
    </>
  );
}

/**
 * Injects Physician / Dentist JSON-LD schema for the lead practitioner.
 */
export function PhysicianSchema() {
  const baseUrl = getBaseUrl();

  return (
    <JsonLdScript
      scriptKey="physician-jsonld"
      data={{
        '@context': 'https://schema.org',
        '@type': 'Physician',
        name: siteConfig.doctor.name,
        jobTitle: siteConfig.doctor.role,
        description: siteConfig.doctor.bio,
        medicalSpecialty: 'Dentistry',
        worksFor: {
          '@type': siteConfig.niche,
          name: siteConfig.name,
          url: baseUrl,
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: siteConfig.address.street,
          addressLocality: siteConfig.address.locality,
          addressRegion: siteConfig.address.state,
          postalCode: siteConfig.address.postalCode,
          addressCountry: siteConfig.address.country,
        },
      }}
    />
  );
}

/**
 * Injects Patient Review JSON-LD schemas alongside the clinic aggregateRating.
 */
export function ReviewSchema() {
  const baseUrl = getBaseUrl();

  return (
    <JsonLdScript
      scriptKey="reviews-jsonld"
      data={{
        '@context': 'https://schema.org',
        '@type': siteConfig.niche,
        name: siteConfig.name,
        url: baseUrl,
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: siteConfig.socials.ratingValue,
          reviewCount: siteConfig.socials.reviewCount,
        },
        review: siteConfig.reviews.map((r) => ({
          '@type': 'Review',
          author: {
            '@type': 'Person',
            name: r.name,
          },
          reviewRating: {
            '@type': 'Rating',
            ratingValue: r.rating,
            bestRating: 5,
          },
          reviewBody: r.text,
        })),
      }}
    />
  );
}

/**
 * Injects Service + Offer JSON-LD schema for individual treatment pages.
 */
export function ServiceSchema({ service }: { service: ServiceItem }) {
  const baseUrl = getBaseUrl();

  return (
    <JsonLdScript
      scriptKey={`service-jsonld-${service.slug}`}
      data={{
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.title,
        serviceType: service.category,
        description: service.fullDescription,
        url: `${baseUrl}/services/${service.slug}`,
        provider: {
          '@type': siteConfig.niche,
          name: siteConfig.name,
          telephone: siteConfig.phone,
          url: baseUrl,
        },
        areaServed: siteConfig.localities.map((loc) => `${loc.name}, ${loc.city}`),
        offers: {
          '@type': 'Offer',
          price: service.priceRange,
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
        },
      }}
    />
  );
}

/**
 * Injects FAQPage JSON-LD schema when FAQs are present.
 */
export function FAQSchema({ faqs }: { faqs: FaqItem[] }) {
  if (faqs.length === 0) {
    return null;
  }

  return (
    <FAQJsonLd
      questions={faqs.map((faq) => ({
        question: faq.question,
        answer: faq.answer,
      }))}
    />
  );
}

/**
 * Injects BreadcrumbList JSON-LD schema for inner pages.
 */
export function BreadcrumbSchema({ items }: { items: BreadcrumbEntry[] }) {
  const baseUrl = getBaseUrl();

  return (
    <BreadcrumbJsonLd
      items={items.map((entry) => ({
        name: entry.name,
        ...(entry.item
          ? {
              item: entry.item.startsWith('http')
                ? entry.item
                : `${baseUrl}${entry.item.startsWith('/') ? entry.item : `/${entry.item}`}`,
            }
          : {}),
      }))}
    />
  );
}
