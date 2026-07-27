import React from 'react';
import Layout from '@/components/layout/Layout';
import { HeroSection } from '@/sections/home/HeroSection';
import { TrustStripSection } from '@/sections/home/TrustStripSection';
import { RealProblemSection } from '@/sections/home/RealProblemSection';
import { AssessmentSection } from '@/sections/home/AssessmentSection';
import { WhoWeHelpSection } from '@/sections/home/WhoWeHelpSection';
import { HowWeSolveSection } from '@/sections/home/HowWeSolveSection';
import { ServicesSection } from '@/sections/home/ServicesSection';
import { StatementBandSection } from '@/sections/home/StatementBandSection';
import { WhyChooseUsSection } from '@/sections/home/WhyChooseUsSection';
import { IndustriesBandSection } from '@/sections/home/IndustriesBandSection';
import { ProofSection } from '@/sections/home/ProofSection';
import { InsightsSection } from '@/sections/home/InsightsSection';
import { FeaturedCtaSection } from '@/sections/home/FeaturedCtaSection';
import { FinalCtaBandSection } from '@/sections/home/FinalCtaBandSection';

export default function Home() {
  return (
    <Layout>
      <HeroSection />
      <TrustStripSection />
      <RealProblemSection />
      <AssessmentSection />
      <WhoWeHelpSection />
      <HowWeSolveSection />
      <ServicesSection />
      <StatementBandSection />
      <WhyChooseUsSection />
      <IndustriesBandSection />
      <ProofSection />
      <InsightsSection />
      <FeaturedCtaSection />
      <FinalCtaBandSection />
    </Layout>
  );
}
