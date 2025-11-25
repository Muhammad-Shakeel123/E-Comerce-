import React from 'react';
import MainSection from '../../components/sections/aboutSections/MainSection';
import SectionWrapper from '../../components/common/SectionWrapper';
import PerformanceCards from '../../components/sections/aboutSections/PerformanceCards';
import TeamSection from '../../components/sections/aboutSections/TeamSection';
import FeaturesSection from '../../components/common/FeaturesSection';
function About() {
  return (
    <>
      <MainSection />
      <SectionWrapper>
        <PerformanceCards />
      </SectionWrapper>
      <SectionWrapper>
        <TeamSection />
      </SectionWrapper>
      <SectionWrapper className="mt-[140px]">
        <FeaturesSection />
      </SectionWrapper>
    </>
  );
}

export default About;
