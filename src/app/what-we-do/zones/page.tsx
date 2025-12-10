"use client";

import React from 'react';
import Image from 'next/image';
import SideWrapper from '@/src/components/SideWrapper';

const wellnessZonesData = {
  "hero": {
    "backgroundImage": "/images/wellnesszone/MainBanner.png",
    "title": "OUR THREE WELLNESS ZONES",
    "description": "Every Breathe Green Space is organized into three primary Wellness Zones—Recharge, Create, and Rest—each activating distinct neural and sensory pathways through evidence-based, multi-sensory design. Each zone functions as a unique yet interconnected wellness module, engineered to deliver measurable benefits in recovery, focus, and restorative balance while aligning the body’s natural rhythms with the science of wellbeing."
  },
  "zones": [
    {
      "image": "/images/wellnesszone/RechargeSquare.png",
      "title": "Recharge Zone",
      "subtitle": "Calmness, Clarity, Recovery",
      "paragraphs": [
        "The Recharge Zone stimulates Alpha brainwave activity (8–12 Hz)—the state linked to calmness, clarity, and mental recovery.",
        "By harmonizing elements such as circadian-aligned lighting, natural soundscapes, botanical aromatherapy, and organic tactile materials, these spaces lower stress hormones, reduce burnout, and enhance immune response.",
        "Recharge Zones are ideal for healthcare, workplace, and relaxation areas, creating environments that reduce stress, restore equilibrium, and promote resilience."
      ]
    },
    {
      "image": "/images/wellnesszone/RestSquare.png",
      "title": "Rest Zone",
      "subtitle": "Deep Relaxation and Rejuvenation",
      "paragraphs": [
        "The Rest Zone supports Theta and Slow Alpha brainwave activity (4–10 Hz)—frequencies connected with deep rest, emotional resilience, and rejuvenation.",
        "Soft circadian lighting, low-frequency ambient sound, warm natural textures, and subtle aromatherapy activate the parasympathetic nervous system, lowering blood pressure and easing anxiety.",
        "Paired with biofeedback-responsive systems, Rest Zones create the ideal conditions for sleep recovery and holistic wellbeing—suited for hospitality, senior living, healthcare, and other rest-oriented wellness environments."
      ]
    },
    {
      "image": "/images/wellnesszone/CreateSquare.png",
      "title": "Create Zone",
      "subtitle": "Focus, Innovation, Insight",
      "paragraphs": [
        "The Create Zone activates Beta and Gamma brainwave patterns (12–100 Hz)—associated with heightened focus, problem-solving, and creative flow.",
        "Through dynamic lighting, stimulating spatial geometry, and acoustic feedback, and more, these environments promote alertness, memory, and innovation.",
        "Ideal for offices, hospitality, and collaborative spaces, Create Zones transform neuroscience and design into measurable gains in productivity and cognitive performance."
      ]
    }
  ],
  "conclusion": {
    "text1": "Together, these three signature wellness zones form the heart of Breathe Green Corp’s neuroscience-based design framework, translating scientific insight into immersive, adaptive environments that restore energy, enhance focus, and promote longevity.Each completed Breathe Green Space becomes a living system of design and science, continuously balancing sensory inputs to sustain human performance, creativity, and wellbeing.",
    "text2": "Every space is a dynamic ecosystem—where neuroscience, nature, and design converge to enhance how people live, work, and recover."
  }
};

const ZonesPage = () => {
  return (
    <SideWrapper name="WELLNESS ZONES">
      <div className="w-full bg-white min-h-screen">
        {/* Hero Section */}
        <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src={wellnessZonesData.hero.backgroundImage}
              alt="Wellness Zones Banner"
              fill
              className="object-cover"
              priority
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40"></div>
          </div>

          {/* Hero Content */}
          <div className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6 w-full max-w-5xl mx-auto mt-0 md:mt-[-50px]">
            <div className="bg-[#1B2538] inline-block py-2 px-4 sm:px-6 rounded-xl mb-4 sm:mb-6 shadow-lg">
              <h1 className="font-roboto font-semibold text-white text-xl sm:text-2xl md:text-4xl lg:text-5xl tracking-wide leading-tight">
                {wellnessZonesData.hero.title}
              </h1>
            </div>
            <p className="text-white text-sm sm:text-base md:text-lg lg:text-xl font-medium drop-shadow-lg font-roboto max-w-4xl leading-relaxed px-2">
              {wellnessZonesData.hero.description}
            </p>
          </div>
        </div>

        {/* Zones Section */}
        <div className="w-full px-4 sm:px-6 md:px-12 lg:px-[90px] py-12 md:py-20 space-y-16 md:space-y-24">
          {wellnessZonesData.zones.map((zone, index) => (
            <div key={index} className="flex flex-col md:flex-row items-start gap-8 md:gap-12 lg:gap-16">
              {/* Image */}
              <div className="w-full md:w-[350px] lg:w-[450px] shrink-0 relative aspect-square overflow-hidden rounded-2xl shadow-xl">
                <Image
                  src={zone.image}
                  alt={zone.title}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700 ease-in-out"
                />
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col">
                <h2 className="font-roboto font-semibold text-gray-900 uppercase mb-2 sm:mb-3 text-xl sm:text-2xl md:text-3xl lg:text-4xl">
                  {zone.title}
                </h2>
                <h3 className="text-[#457b2f] font-bold text-base sm:text-lg md:text-2xl mb-4 sm:mb-6 font-roboto">
                  {zone.subtitle}
                </h3>
                <div className="space-y-3 sm:space-y-4 text-gray-600 text-left md:text-justify">
                  {zone.paragraphs.map((para, pIndex) => (
                    <p key={pIndex} className="font-inter leading-relaxed text-sm sm:text-base md:text-lg">
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Conclusion Section */}
        <div className="w-full bg-[#f9f9f9] py-12 md:py-20 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto text-center space-y-6 sm:space-y-8">
            <p className="font-inter leading-relaxed text-gray-700 text-sm sm:text-base md:text-lg">
              {wellnessZonesData.conclusion.text1}
            </p>
            <p className="font-inter leading-relaxed text-[#457b2f] font-bold italic text-base sm:text-lg md:text-xl">
              {wellnessZonesData.conclusion.text2}
            </p>
          </div>
        </div>
      </div>
    </SideWrapper>
  );
};

export default ZonesPage;
