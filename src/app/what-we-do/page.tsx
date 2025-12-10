import ContactBanner from '@/src/components/ContactBanner';
import React from 'react';

const whatWeDoData = [
  {
    title: "OUR PROCESS",
    image: "/images/whatwedo/1.png",
    tabImage: "/images/whatwedo/tabs/our process.png",
  },
  {
    title: "3 WELLNESS ZONES",
    image: "/images/whatwedo/3.png",
    tabImage: "/images/whatwedo/tabs/wellness zones.png",
  },
  {
    title: "5 MULTI SENSORY THERAPIES",
    image: "/images/whatwedo/2.png",
    tabImage: "/images/whatwedo/tabs/multisensory.png",
  },
  {
    title: "EXPERIENCE VIDEO",
    image: "/images/whatwedo/4.png",
    tabImage: "/images/whatwedo/tabs/experience video.png",
  },
];

const tabImages = [
  "/images/whatwedo/tabs/our process.png",
  "/images/whatwedo/tabs/wellness zones.png",
  "/images/whatwedo/tabs/multisensory.png",
  "/images/whatwedo/tabs/experience video.png",
];

const WhatWeDo = () => {
  return (
    <>
      <section className="what-we-do-section py-4 sm:py-6 tablet:py-8 lg:py-10 px-4 bg-[#f5f5f0]">
        <div className="tablet:px-[90px] px-[10px]">
          {/* Heading */}
          <h1 className="heading-primary text-center mb-2 sm:mb-2 tablet:mb-3 lg:mb-5 text-black">
            WHAT WE DO
          </h1>

          {/* Subheading */}
          <p className="paragraph-primary max-w-2xl text-center mb-4 sm:mb-6 tablet:mb-8 lg:mb-10 mx-auto text-black">
            Breathe Green translates neuroscience into spatial experience connecting the human brain and the built environment through design precision and sensory science.
          </p>

          {/* What We Do Grid */}
          <div className="hidden tablet:block">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {whatWeDoData.map((item, index) => (
                <div key={index} className="flex flex-col items-center group cursor-pointer">
                  <div className="h-14 flex items-end justify-center mb-4 w-full px-2">
                    <h3 className="text-sm font-bold text-black uppercase text-center leading-tight">
                      {item.title}
                    </h3>
                  </div>
                  <div className="w-full mb-6 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="w-10 h-[1px] bg-gray-400 mb-3"></div>
                  <p className="text-sm italic text-gray-600">
                    Learn more
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Tab Images for Tablet and Below */}
          <div className="tablet:hidden">
            <div className="space-y-4 mb-12">
              {tabImages.map((image, index) => (
                <img key={index} src={image} alt={`What We Do ${index + 1}`} className="w-full h-auto rounded-2xl" />
              ))}
            </div>
          </div>

          {/* Our Process Section */}
          <div className="bg-[#EBEBEB] p-4 sm:p-6 tablet:p-8 lg:p-10 mb-4 sm:mb-6 tablet:mb-8 lg:mb-10 text-black">
            {/* Heading */}
            <h2 className="heading-primary text-center mb-4 sm:mb-6 tablet:mb-8 lg:mb-10">
              OUR PROCESS
            </h2>

            {/* Paragraphs */}
            <div className="space-y-4 sm:space-y-6 mb-4 sm:mb-6 tablet:mb-8 lg:mb-10">
              <p className="paragraph-primary text-justify">
                Our designs transform scientific insight into custom experiences—delivering measurable, sustainable, and human-centric wellness outcomes.
              </p>

              <p className="paragraph-primary text-justify" dangerouslySetInnerHTML={{
                __html: "<strong>Discovery & Assessment</strong> — We analyze your goals, space, user needs, budget, and environmental and spatial data to identify the wellness zones appropriate to your project"
              }} />

              <p className="paragraph-primary text-justify" dangerouslySetInnerHTML={{
                __html: "<strong>Strategy & Concept Design</strong> — We develop science-based design concepts, defining the multi-sensory framework and target brainwave outcomes for each zone."
              }} />

              <p className="paragraph-primary text-justify" dangerouslySetInnerHTML={{
                __html: "<strong>Technical Drawings & Research Documentation</strong> — We provide detailed plans and scientific references for your project team and local partners."
              }} />

              <p className="paragraph-primary text-justify" dangerouslySetInnerHTML={{
                __html: "<strong>Implementation Collaboration</strong> — We work alongside architects, planners, and builders, offering guidance and oversight (available as an additional service)."
              }} />

              <p className="paragraph-primary text-justify" dangerouslySetInnerHTML={{
                __html: "<strong>Post-Occupancy Wellness Tracking</strong> — Optional follow-up phase to measure performance and optimize user wellness outcomes through ongoing data review and design input."
              }} />

              <p className="paragraph-primary text-justify">
                Every project that we deliver is grounded in tangible results—linking neuroscience and design to verifiable improvements in wellness, focus, and longevity.
              </p>
            </div>
          </div>
        </div>
      </section>
      <ContactBanner/>
    </>
  );
};

export default WhatWeDo;
