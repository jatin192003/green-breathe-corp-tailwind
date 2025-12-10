
import React from 'react';
import Image from 'next/image';
import ContactBanner from "@/src/components/ContactBanner";
import SideWrapper from "@/src/components/SideWrapper"

const CognitiveHealth = () => {
  const backgroundImage = "/images/healthbenefits/cognitive.png";
  const hero = {
    title: "COGNITIVE HEALTH & BRAIN ACTIVATION",
    subtitle: "Sharper minds. Stronger margins.",
    description: "Breathe Green Spaces enhance focus, memory, and clarity—raising productivity by 6–11% and creativity by up to 15%. Companies report $2K–$3.5K in annual performance gains per employee, all from spaces that cost 25–40% less to operate."
  };
  const healthBenefits = {
    title: "Health Benefits",
    paragraphs: [
      "Breathe Green Spaces are scientifically structured to stimulate optimal brain activity associated with clarity, memory, and sustained attention. By aligning light, sound, and air quality with circadian and neural rhythms, each space supports neuroplasticity, cognitive flexibility, and mental performance.",
      "Peer-reviewed studies show that biophilic workplaces increase productivity by approximately 6 percent and creativity by up to 15 percent compared to standard offices. Daylight-rich offices are linked with longer sleep duration and better sleep quality, supporting daytime alertness and cognition (PMC). Reviews of nature-based, multisensory interiors also associate regular exposure with improved attention and memory, as well as reduced stress markers (PMC)."
    ],
    sectorApplications: "Offices and workspaces; education; healthcare clinical and administrative areas; hospitality meeting spaces.",
    healthHighlights: "Improved concentration, reduced mental fatigue, enhanced memory retention, and long-term cognitive resilience."
  };
  const roi = {
    title: "Return on Investment",
    paragraphs: [
      "Beyond measurable health and performance outcomes, Breathe Green Spaces deliver strong economic returns. Studies by the World Green Building Council (2021) show that workplaces incorporating natural light, adaptive acoustics, and biophilic design report productivity gains of 8–11% and employee retention increases of up to 15%—translating into substantial cost savings in labor efficiency and reduced absenteeism. In corporate and healthcare environments, improved cognitive performance and stress reduction are associated with annual financial returns averaging $2,000–$3,500 per employee, primarily through decreased errors, reduced fatigue, and higher engagement.",
      "Moreover, Breathe Green Spaces typically cost 25–40% less than traditional interiors over the space's lifecycle due to their reliance on adaptive materials, renewable design systems, and sensor-driven optimization that reduce energy, maintenance, and material turnover. By integrating evidence-based design with intelligent resource allocation, Breathe Green Corp transforms wellness investment into a self-sustaining performance asset—improving both human potential and financial resilience."
    ]
  };

  return (
    <SideWrapper name="COGNITIVE HEALTH">
      {/* Hero Section */}
      <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={backgroundImage}
            alt="Cognitive Health Banner"
            fill
            className="object-cover"
            priority
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/30"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center text-center px-4 w-full max-w-4xl mx-auto mt-0 md:mt-[-50px]">
          <div className="bg-[#1B2538] inline-block py-1 px-4 rounded-xl mb-4">
            <h1 className="heading-primary text-white">{hero.title}</h1>
          </div>
          <p className="lg:text-2xl md:text-lg sm:text-sm font-semibold mb-2 text-black">{hero.subtitle}</p>
          <p className="paragraph-primary max-w-2xl mx-auto text-white">{hero.description}</p>
        </div>
      </div>

      <section className="py-4 px-4 bg-[#f5f5f0]">
        <div className="tablet:px-[90px] px-2.5 mx-auto">
          <h2 className="heading-primary text-center mb-3 text-[#457b2f]">{healthBenefits.title}</h2>
          <div className="space-y-4">
            {healthBenefits.paragraphs.map((para, index) => (
              <p key={index} className="text-justify text-[#6b6b6b]  font-semibold text-[8px] md:text-[12px] lg:text-sm">{para}</p>
            ))}
          </div>
          <p className=" text-justify text-[#6b6b6b] font-semibold text-[8px] md:text-[12px] lg:text-sm mt-4">
            <strong className="text-[#457b2f] font-normal uppercase">Sector Applications:</strong> {healthBenefits.sectorApplications}
          </p>
          <p className="text-justify text-[#6b6b6b] font-semibold text-[8px] md:text-[12px] lg:text-sm mt-4 mb-3">
            <strong className="text-[#457b2f] font-normal uppercase">Health Highlights:</strong> {healthBenefits.healthHighlights}
          </p>
        </div>
      </section>

      {/* ROI Section */}
      <section className="py-4 px-4" style={{ backgroundColor: '#1B2538' }}>
        <div className="tablet:px-[90px] px-2.5 mx-auto text-white">
          <h2 className="heading-primary text-center mb-3" style={{ color: '#AED768' }}>{roi.title}</h2>
          <div className="space-y-4 mb-3">
            {roi.paragraphs.map((para, index) => (
              <p key={index} className="paragraph-primary text-justify">{para}</p>
            ))}
          </div>
        </div>
      </section>
      <ContactBanner/>
    </SideWrapper>
  );
};

export default CognitiveHealth;