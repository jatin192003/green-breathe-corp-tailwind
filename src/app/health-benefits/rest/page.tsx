import React from 'react';
import Image from 'next/image';
import ContactBanner from "@/src/components/ContactBanner";
import SideWrapper from "@/src/components/SideWrapper"

const Rest = () => {
  const backgroundImage = "/images/healthbenefits/rest.png";
  const hero = {
    title: "REST & RECHARGE",
    subtitle: "Recovery that pays dividends.",
    description: "Circadian lighting, natural sound, and botanical scent reduce cortisol, improve sleep, and accelerate recovery. Hospitals see up to 41% shorter stays, and hospitality venues report 10–15% higher occupancy—while lowering energy and maintenance costs by 25–40%."
  };
  const healthBenefits = {
    title: "Health Benefits",
    paragraphs: [
      "Each Breathe Green Space is scientifically calibrated to reduce physiological stress and promote deep recovery. Multi-sensory cues such as soft circadian lighting, natural soundscapes, botanical aromatherapy, and tactile materials trigger the body's parasympathetic response—the human system responsible for relaxation and repair.",
      "Research demonstrates that exposure to nature lowers salivary cortisol and heart rate, indicating reduced physiological stress. Recent studies also show that biophilic design in hospital environments can reduce hospitalization time by up to 41%, while improving patient recovery, lowering mortality, and reducing pain levels for both patients and healthcare providers (Frontiers in Built Environment, 2024). Circadian-informed lighting has been shown to improve sleep quality and vigilance compared to conventional lighting in shift-like conditions, and hospital design guidelines recommend bright days and very dim nights to preserve circadian rhythms (OUP Academic, 2024). Lavender aromatherapy decreases blood pressure, heart rate, and cortisol, reducing anxiety in clinical populations (PubMed 35708557). Additionally, natural soundscapes—such as birdsong and flowing water—are linked with significantly lower stress and anxiety compared with mixed or traffic noise environments (PLOS ONE, 2024)"
    ],
    "sectorApplications": "Hospitals (patient areas, ICUs, lobbies), spas & fitness recovery lounges, luxury hospitality, and residential wellness suites.",
    "healthHighlights": "Reduced stress and anxiety, better sleep cycles, improved immune response, and emotional balance."
  };
  const roi = {
    title: "Return on Investment",
    paragraphs: [
      "Breathe Green Spaces not only enhance physiological recovery but also deliver measurable financial benefits. In healthcare environments, evidence shows that biophilic and circadian-informed patient rooms can reduce average recovery time by 15–30%, leading to shorter hospital stays and lower operating costs (The Center for Health Design, 2023). Facilities that integrate restorative sensory design also report staff absenteeism reductions of up to 20%, improving workforce efficiency and patient satisfaction.",
      "In the hospitality and wellness sectors, sleep-optimized and stress-reducing environments drive 10–15% higher occupancy and guest satisfaction gains of 25%, directly correlating with increased repeat bookings and premium pricing potential. Moreover, Breathe Green Spaces traditionally cost 25–40% less than conventional interiors over their lifecycle, thanks to energy-efficient circadian lighting, renewable materials, and long-lifespan design systems that minimize maintenance and replacement expenses. By merging scientific design with economic intelligence, Breathe Green transforms stress recovery environments into self-sustaining wellness assets—proving that what restores the human body can also strengthen the bottom line."
    ]
  };

  return (
    <SideWrapper name="REST">
      {/* Hero Section */}
      <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={backgroundImage}
            alt="Rest Banner"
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

export default Rest;
