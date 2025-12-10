import React from 'react';
import Image from 'next/image';

const WellnessZones = () => {
  const zones = [
    {
      id: 1,
      title: 'Recharge Zone',
      subtitle: ['Alpha Waves (8–12 Hz)'],
      desktopImage: '/images/bg/multisensory-images/Recharge-Breathe-Green-Space-570X640-card.png',
      mobileImage: '/images/bg/multisensory-images/Mobile-Recharge-Breathe-Green-Space-300X337-card.png',
      description: 'Step into a Recharge Zone, where nature-inspired, multi-sensory design activates soothing Alpha brain waves to restore balance. Rooted in neuroscience, these spaces are crafted to support calmness, clarity, and stress relief, while reducing blood pressure, cortisol (stress hormone) production, and burnout.',
      secondParagraph: 'By aligning breathe green design principles with the body\'s natural rhythms, Recharge Zones can enhance immune function and stimulate production of dopamine — the brain\'s "happiness chemical". The result: a scientifically designed interior that promotes resilience, recovery, and well-being.'
    },
    {
      id: 2,
      title: 'Create Zone',
      subtitle: ['Gamma Bursts (30–100 Hz)', 'Low/Mid Beta Waves (12–25 Hz)'],
      desktopImage: '/images/bg/multisensory-images/Create-Breathe-Green-Space-570X640-card.png',
      mobileImage: '/images/bg/multisensory-images/Mobile-Create-Breathe-Green-Space-300X337-card.png',
      description: 'Our Create Zones are designed to ignite the brain\'s most powerful states of focus, creativity, and innovation. Through evidence-based multi-sensory design, these spaces activate Gamma bursts and Beta-wave activity associated with productivity, enhanced memory, and problem-solving skills.',
      secondParagraph: 'By blending sustainable interior design, biophilic innovation, and smart technology integration, our Create Zones foster insight and inspiration while reducing burnout. The outcome is a workspace or hospitality environment where performance and creativity thrive, grounded in the science of brain activation.'
    },
    {
      id: 3,
      title: 'Rest Zone',
      subtitle: ['Theta Waves (4–8 Hz)', 'Slow Alpha (8–10 Hz)'],
      desktopImage: '/images/bg/multisensory-images/Rest-Breathe-Green-Space-570X640-card.png',
      mobileImage: '/images/bg/multisensory-images/Mobile-Rest-Breathe-Green-Space-300X337-card.png',
      description: 'The Rest Zone invites deep relaxation, recovery, and healthful sleep cycles. By encouraging Theta- and slow Alpha-wave activation, these multi-sensory environments reduce physiological stress, lower cortisol levels, and support emotional resilience through the activation of oxytocin pathways.',
      secondParagraph: 'Designed with longevity and wellness at their core, Rest Zones help lower blood pressure and heart rate while surrounding users with nature\'s medical benefits. Whether in healthcare, hospitality, or residential spaces, Rest Zones transform interiors into sanctuaries for deep rest and holistic well-being.'
    }
  ];

  return (
    <section className="wellness-zones-section py-8 md:py-12 lg:py-16 px-4 bg-[#f5f5f0]">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <h2 className="heading-primary text-center mb-6 md:mb-8 lg:mb-10 heading-color">
          Discover our 3 signature Wellness Zones
        </h2>

        {/* Subheading */}
        <p className="subheading-primary text-center mb-6 md:mb-8 lg:mb-10 max-w-5xl mx-auto text-black">
          Step into these multi-sensory immersive environments where neuroscience, design, and technology come together.
        </p>

        {/* Paragraph */}
        <p className="paragraph-primary text-center max-w-6xl mx-auto mb-12 md:mb-16 lg:mb-20 text-black">
          At Breathe Green Corp., our science-backed wellness spaces are designed to reduce stress, boost focus, spark creativity, and restore deep rest — benefits proven by research and designed for long-term well-being. Each comprehensive design blueprint that we provide is a living system for human performance and longevity.
        </p>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-4 sm:mb-6 md:mb-8 lg:mb-10">
          {zones.map((zone) => (
            <div 
              key={zone.id} 
              className="wellness-card bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              {/* Image Container */}
              <div className="relative w-full overflow-hidden group">
                <div className="hidden md:block relative w-full aspect-[570/640]">
                  <Image
                    src={zone.desktopImage}
                    alt={zone.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="text-white text-xl md:text-2xl font-bold uppercase text-center pt-[50px]">
                      {zone.title}
                    </h3>
                    {zone.subtitle.map((sub, index) => (
                      <p key={index} className="text-white text-sm md:text-base text-center">
                        {sub}
                      </p>
                    ))}
                  </div>
                </div>
                <div className="md:hidden relative w-full aspect-[300/337]">
                  <Image
                    src={zone.mobileImage}
                    alt={zone.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="100vw"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="text-white text-lg font-bold uppercase text-center pt-[60px]">
                      {zone.title}
                    </h3>
                    {zone.subtitle.map((sub, index) => (
                      <p key={index} className="text-white text-xs text-center">
                        {sub}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Text Content */}
              <div className="p-4 md:p-6">
                
                <p className="text-sm text-black  text-justify mb-3 md:mb-4">
                  {zone.description}
                </p>

                <p className="text-sm text-black text-justify">
                  {zone.secondParagraph}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center">
          <button className="btn-primary">
            READ MORE HEALTH BENEFITS
          </button>
        </div>
      </div>
    </section>
  );
};

export default WellnessZones;