import Image from 'next/image';
import type { ImageProps } from 'next/image';

type OptimizedImageProps = {
  alt: string;
  isLcp?: boolean;
} & Omit<ImageProps, 'alt'>

/**
 * Enforces accessible alt text, responsive sizes, quality, and priority/fetchPriority for LCP images.
 */
export function OptimizedImage({
  alt,
  isLcp = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  priority,
  quality = 80,
  fetchPriority,
  ...props
}: OptimizedImageProps) {
  const isPriority = priority ?? isLcp;

  return (
    <Image
      alt={alt}
      sizes={sizes}
      quality={quality}
      priority={isPriority}
      fetchPriority={fetchPriority ?? (isPriority ? 'high' : undefined)}
      {...props}
    />
  );
}
