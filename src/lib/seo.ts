import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { getBaseUrl } from '@/utils/Helpers';

export type ConstructMetadataOptions = {
  title?: string;
  description?: string;
  canonicalPath?: string;
  image?: string;
  keywords?: string[];
  noIndex?: boolean;
}

/**
 * Generates consistent, SEO-complete Next.js Metadata for any page,
 * including canonical URLs, OpenGraph, Twitter Cards, Geo tags, and Googlebot directives.
 */
export function constructMetadata({
  title,
  description = siteConfig.description,
  canonicalPath = '/',
  image = siteConfig.ogImage,
  keywords = [],
  noIndex = false,
}: ConstructMetadataOptions = {}): Metadata {
  const baseUrl = getBaseUrl();
  const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const canonicalUrl = `${baseUrl}${normalizedPath === '/' ? '' : normalizedPath}`;
  const resolvedTitle = title
    ? `${title} | ${siteConfig.name}`
    : `${siteConfig.name} — ${siteConfig.tagline}`;
  const imageUrl = image.startsWith('http') ? image : `${baseUrl}${image}`;

  const defaultKeywords = [
    siteConfig.name,
    siteConfig.doctor.name,
    `${siteConfig.nicheLabel} in ${siteConfig.address.locality}`,
    `${siteConfig.nicheLabel} in ${siteConfig.address.city}`,
    ...siteConfig.services.map((s) => `${s.title} ${siteConfig.address.city}`),
  ];

  return {
    title: resolvedTitle,
    description,
    keywords: keywords.length > 0 ? keywords : defaultKeywords,
    category: siteConfig.nicheLabel,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: canonicalUrl,
    },
    other: {
      'geo.region': `${siteConfig.address.country}-${siteConfig.address.state.slice(0, 2).toUpperCase()}`,
      'geo.placename': `${siteConfig.address.locality}, ${siteConfig.address.city}`,
      'geo.position': `${siteConfig.geo.latitude};${siteConfig.geo.longitude}`,
      ICBM: `${siteConfig.geo.latitude}, ${siteConfig.geo.longitude}`,
    },
    openGraph: {
      title: resolvedTitle,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      type: 'website',
      locale: 'en_IN',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: resolvedTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedTitle,
      description,
      images: [imageUrl],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
  };
}
