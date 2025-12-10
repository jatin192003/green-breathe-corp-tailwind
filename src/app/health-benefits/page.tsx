import ContactBanner from '@/src/components/ContactBanner';
import React from 'react';
import Link from 'next/link';

const healthBenefitsData = [
  {
    title: "COGNITIVE HEALTH & BRAIN ACTIVATION",
    image: "/images/healthbenefits/1.png",
    link: "/health-benefits/cognitive-health",
  },
  {
    title: "REST & RECHARGE",
    image: "/images/healthbenefits/2.png",
    link: "/health-benefits/rest",
  },
  {
    title: "CREATIVITY & PRODUCTIVITY",
    image: "/images/healthbenefits/3.png",
    link: "/health-benefits/creativity",
  },
  {
    title: "LONGEVITY & HEALTHY AGING",
    image: "/images/healthbenefits/4.png",
    link: "/health-benefits/longevity",
  }
];

const tabImages = [
  "/images/healthbenefits/tabs/Tab-Cognitive-Breathe-Green-Health Benefit-275X90.png.png",
  "/images/healthbenefits/tabs/Tab-Rest and recharge-Breathe-Green-Health Benefit-275X90.png.png",
  "/images/healthbenefits/tabs/Tab-Creativity and Productivity-Breathe-Green-Health Benefit-275X90.png.png",
  "/images/healthbenefits/tabs/Tab-Longivity and Aging-Breathe-Green-Health Benefit-275X90.png.png",
];

const HealthBenefits = () => {
  return (
    <>
      <section className="health-benefits-section py-4 sm:py-6 tablet:py-8 lg:py-10 px-4 bg-[#f5f5f0]">
        <div className="tablet:px-[90px] px-[10px]">
          {/* Heading */}
          <h1 className="heading-primary text-center mb-4 sm:mb-6 tablet:mb-8 lg:mb-10 text-black">
            MEASURABLE HEALTH BENEFITS
          </h1>

          {/* Subheading */}
          <p className="paragraph-primary text-center mb-4 sm:mb-6 tablet:mb-8 lg:mb-10 mx-auto text-black">
            At Breathe Green Corp, design is science in action. Each space enhances how people think, feel, and perform—delivering measurable wellness and economic gains. Through neuroscience, circadian lighting, and multi-sensory design, Breathe Green Spaces boost clarity, reduce stress, increase productivity, and support long-term well-being—while costing up to 40% less than traditional interiors (World Green Building Council, 2021).
          </p>

          {/* Bold Italic Subheading */}
          <p className="text-center text-black mb-4 sm:mb-6 tablet:mb-8 lg:mb-10 text-xs sm:text-xl tablet:text-2xl font-bold italic text-gray-800">
            "Design for health is also design for profit."
          </p>

          {/* Health Benefits Grid */}
          <div className="hidden tablet:block">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {healthBenefitsData.map((benefit, index) => (
                <Link key={index} href={benefit.link} className="flex flex-col items-center group cursor-pointer">
                  <div className="h-14 flex items-end justify-center mb-4 w-full px-2">
                    <h3 className="text-sm font-bold text-black uppercase text-center leading-tight">
                      {benefit.title}
                    </h3>
                  </div>
                  <div className="w-full mb-6 overflow-hidden">
                    <img
                      src={benefit.image}
                      alt={benefit.title}
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="w-10 h-[1px] bg-gray-400 mb-3"></div>
                  <p className="text-sm italic text-gray-600">
                    Learn more
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Tab Images for Tablet and Below */}
          <div className="tablet:hidden">
            <div className="space-y-4 mb-12">
              {tabImages.map((image, index) => (
                <Link key={index} href={healthBenefitsData[index].link} className="block">
                  <img src={image} alt={`Health Benefit ${index + 1}`} className="w-full h-auto rounded-2xl" />
                </Link>
              ))}
            </div>
          </div>

          {/* ROI Convergence Section */}
          <div className="bg-[#EBEBEB] p-4 sm:p-6 tablet:p-8 lg:p-10 mb-4 sm:mb-6 tablet:mb-8 lg:mb-10 text-black">
            {/* Heading */}
            <h2 className="heading-primary text-center mb-4 sm:mb-6 tablet:mb-8 lg:mb-10">
              Where Design, Health, and ROI Converge
            </h2>

            {/* Paragraphs */}
            <div className="space-y-4 sm:space-y-6 mb-4 sm:mb-6 tablet:mb-8 lg:mb-10">
              <p className="paragraph-primary text-justify">
                Every Breathe Green Space is a living system for human health and performance—scientifically designed to enhance Cognitive Health & Brain Activation, Rest & Recharge, Creativity & Productivity, and Longevity & Healthy Aging. Grounded in neuroscience, environmental psychology, and biophilic design research, our multi-sensory environments improve focus and memory, reduce stress and physiological strain, boost innovation and performance, and extend wellbeing and vitality across the lifespan.
              </p>

              <p className="paragraph-primary text-justify">
                Peer-reviewed research shows that biophilic workplaces increase productivity by 6–11% and creativity by up to 15% (Gensler, 2021; World Green Building Council, 2021), while restorative environments shorten hospital stays by up to 41% and reduce staff burnout (Frontiers in Built Environment, 2024; The Center for Health Design, 2023). In senior living and healthcare settings, nature-integrated design improves cognitive scores and lowers stress by up to 15% (BMC Geriatrics, 2024; PMC, 2022).
              </p>

              <p className="paragraph-primary text-justify">
                Breathe Green Spaces deliver measurable value—achieving 20–35% higher ROI, 15–30% faster recovery, and 25–40% lower lifecycle costs through sustainable materials, adaptive technologies, and evidence-based design strategies (Miola, 2025; Harvard T.H. Chan School of Public Health, 2017). From offices and hospitals to hospitality and memory care, Breathe Green Corp transforms wellness into a high-performance investment that benefits both people and the bottom line.
              </p>
            </div>

            {/* Subheading */}
            <p className="subheading-primary text-center">
              Breathe Green Corp is the only company in the world offering this level of comprehensive, neuroscience-based wellness design consultation.
            </p>
          </div>
        </div>
      </section>
      <ContactBanner/>
    </>
  );
};

export default HealthBenefits;