import React from 'react';
import Image from 'next/image';
import ContactBanner from "@/src/components/ContactBanner";
import SideWrapper from "@/src/components/SideWrapper"

const Longevity = () => {
  const backgroundImage = "/images/healthbenefits/longevity.png";
  const hero = {
    title: "Longevity & Healthy Aging",
    subtitle: "Healthier people. Longer-lasting physical assets.",
    description: "Natural light, air, and sensory comfort slow cognitive decline and boost vitality. Facilities using restorative design achieve 20–35% ROI, reduced care costs, and extended interior lifespan—enhancing both human and financial longevity."
  };
  const healthBenefits = {
    title: "Health Benefits",
    paragraphs: [
      "Breathe Green Spaces support lifelong wellness by combining sustainable and biophilic design, neuroscience, and adaptable technologies to enhance both mental and physical health. By improving air quality, sensory comfort, and emotional stability, our environments promote healthy aging, cognitive preservation, and reduced burnout across all life stages.",
      "Systematic reviews of nature-integrated design in healthcare settings show reductions in mortality, pain, and stress, with shorter hospital stays—up to 8.5% shorter on average—and lower pain medication use when patients have access to natural views or daylight exposure (The Center for Health Design, 2023). In senior living environments, green exposure and multi-sensory stimulation are correlated with better cognitive scores, slower cognitive decline, and enhanced emotional well-being (BMC Geriatrics, 2024). Even small-scale indoor greening, such as living walls and potted plants, can reduce stress hormones by up to 15% and enhance daily mood and resilience (PMC, 2022).",
      "These outcomes extend across memory-care centers, wellness residences, rehabilitation spaces, and long-stay hospitality environments—supporting healthy aging, vitality, and improved quality of life for residents and staff alike"
    ],
    sectorApplications: "Senior living and memory care, rehabilitation and step-down care, wellness-centered residential, and long-stay hospitality.",
    healthHighlights: "Improved cognitive longevity, emotional stability, immune function, and sustained vitality."
  };
  const roi = {
    title: "Return on Investment",
    paragraphs: [
      "The economic advantages of longevity-focused, restorative environments are compelling. In senior living and memory care, enhanced design can improve resident retention by up to 20% and reduce disruptive incidents by 15%, directly lowering turnover and care costs (BMC Geriatrics, 2024). Healthcare facilities that incorporate natural lighting and sensory-calibrated design have reported operational savings of 8–12% annually, due to shorter recovery times, reduced medication needs, and lower staff absenteeism (Health Design Research, 2023).",
      "Because Breathe Green Spaces are built using sustainable, durable materials and adaptive systems, they cost 25–40% less than traditional interiors to operate while extending the lifespan of design elements and reducing long-term maintenance. These measurable health and cost benefits translate into an average ROI increase of 20–35% in facility performance, patient satisfaction, and asset value—turning wellness design into a cornerstone of economic resilience and human longevity."
    ]
  };

  return (
    <SideWrapper name="LONGEVITY">
      {/* Hero Section */}
      <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={backgroundImage}
            alt="Longevity Banner"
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

export default Longevity;
