import { siteConfig } from '@/config/site';
import { getBaseUrl } from '@/utils/Helpers';

export function GET() {
  const baseUrl = getBaseUrl();

  const lines = [
    `# ${siteConfig.name}`,
    '',
    `> ${siteConfig.tagline}`,
    '',
    siteConfig.description,
    '',
    '## Clinic Details',
    `- **Specialty**: ${siteConfig.nicheLabel}`,
    `- **Lead Clinician**: ${siteConfig.doctor.name} (${siteConfig.doctor.degrees})`,
    `- **Phone**: ${siteConfig.phone}`,
    `- **Email**: ${siteConfig.email}`,
    `- **Address**: ${siteConfig.address.street}, ${siteConfig.address.locality}, ${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.postalCode}`,
    `- **Google Rating**: ${siteConfig.socials.ratingValue}/5 (${siteConfig.socials.reviewCount}+ reviews)`,
    '',
    '## Core Treatments',
    ...siteConfig.services.map(
      (s) =>
        `- [${s.title}](${baseUrl}/services/${s.slug}): ${s.shortDescription} (${s.priceRange}, ${s.duration})`,
    ),
    '',
    '## Locations Served',
    ...siteConfig.localities.map(
      (l) => `- [${l.name}, ${l.city}](${baseUrl}/locations/${l.slug}): ${l.description}`,
    ),
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
