import type { Metadata } from 'next';
import { CommunityCountersStrip } from '@/components/CommunityCountersStrip';
import { CrowdFavoritesSection } from '@/components/CrowdFavoritesSection';
import { FaqSection } from '@/components/FaqSection';
import { FounderBuzzSection } from '@/components/FounderBuzzSection';
import { HeroSection } from '@/components/HeroSection';
import { HighEnergyBookingBanner } from '@/components/HighEnergyBookingBanner';
import { MediaMentionsStrip } from '@/components/MediaMentionsStrip';
import { ReelsWallSection } from '@/components/ReelsWallSection';
import { WallOfLoveSection } from '@/components/WallOfLoveSection';
import { FAQSchema, PhysicianSchema, ReviewSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  canonicalPath: '/',
});

export default function HomePage() {
  return (
    <>
      <FAQSchema faqs={siteConfig.faqs} />
      <PhysicianSchema />
      <ReviewSchema />
      <HeroSection />
      <CommunityCountersStrip />
      <MediaMentionsStrip />
      <div className="below-fold">
        <ReelsWallSection />
      </div>
      <div className="below-fold">
        <CrowdFavoritesSection />
      </div>
      <div className="below-fold">
        <WallOfLoveSection />
      </div>
      <div className="below-fold">
        <FounderBuzzSection />
      </div>
      <FaqSection />
      <div className="below-fold">
        <HighEnergyBookingBanner />
      </div>
    </>
  );
}
