import { HeroSection } from '@/components/home/HeroSection';
import { ImpactStats } from '@/components/home/ImpactStats';
import { BusinessHighlight } from '@/components/home/BusinessHighlight';
import { ProcessFlow } from '@/components/home/ProcessFlow';
import { Sustainability } from '@/components/home/Sustainability';
import { PartnersMarquee } from '@/components/home/PartnersMarquee';
import { CtaSection } from '@/components/home/CtaSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ImpactStats />
      <BusinessHighlight />
      <ProcessFlow />
      <Sustainability />
      <PartnersMarquee />
      <CtaSection />
    </>
  );
}
