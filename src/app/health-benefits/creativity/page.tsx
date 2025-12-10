import React from 'react';
import Image from 'next/image';
import ContactBanner from "@/src/components/ContactBanner";
import SideWrapper from "@/src/components/SideWrapper"

const Creativity = () => {
  const backgroundImage = "/images/healthbenefits/creativity.png";
  const hero = {
    title: "Creativity & Productivity",
    subtitle: "Wellness fuels innovation.",
    description: "Dynamic light, acoustics, and sensory balance drive flow and creative problem-solving. Biophilic workspaces yield 15% productivity gains and 10% fewer absences, generating 150–200% ROI within five years—all through sustainable, aesthetically engaging low-cost design."
  };
  const healthBenefits = {
    title: "Health Benefits",
    paragraphs: [
      "Breathe Green environments are optimized to foster focus, flow, and creative problem-solving. Through dynamic lighting, precision acoustics, and adaptive environmental control, each design stimulates the brain networks responsible for innovation and sustained productivity.",
      "Multisite workplace studies reveal that integrating plants and natural textures increases productivity by approximately 15 percent over several weeks, while enhancing engagement and overall employee satisfaction (Time). Studies of multisensory and biophilic design report significant improvements in cognitive performance, productivity, mood, and connectedness to nature (ScienceDirect, 2021), leading to stronger organizational culture and fewer sick days. The Human Spaces Report further confirms that biophilic workplaces are associated with productivity gains of +6% and creativity boosts of up to +15% (Gensler).",
      "These benefits are particularly evident in corporate offices, innovation hubs, hospitality coworking lounges, and creative studios—spaces where sensory variety, lighting control, and natural materials directly support performance and well-being."
    ],
    sectorApplications: "Offices and innovation hubs, hospitality co-working and meeting areas, higher-education studios, and creative laboratories.",
    healthHighlights: "Higher productivity, stronger collaboration, faster task completion, and greater creative output."
  };
  const roi = {
    title: "Return on Investment",
    paragraphs: [
      "The measurable impact of creativity and productivity translates directly into financial gain. According to the World Green Building Council (2021), companies adopting biophilic and sensory-optimized environments see an average 8–11% increase in overall productivity and a 15–25% improvement in employee retention, resulting in substantial cost savings through reduced turnover and training expenses. Enhanced air quality and lighting conditions alone have been associated with an 11% increase in performance efficiency and a 10% reduction in absenteeism (Harvard T.H. Chan School of Public Health, 2017).",
      "Moreover, Breathe Green Spaces typically cost 25–40% less than conventional interiors over their lifecycle, owing to intelligent use of renewable materials, energy-efficient systems, and adaptive spatial planning that reduces waste. Over a five-year period, organizations experience a typical ROI of 150–200% from improved performance, creativity, and reduced employee burnout, making every Breathe Green environment a high-return investment in both human and financial capital."
    ]
  };

  return (
    <SideWrapper name="CREATIVITY">
      {/* Hero Section */}
      <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={backgroundImage}
            alt="Creativity Banner"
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

export default Creativity;