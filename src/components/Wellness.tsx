import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

const Wellness = () => {
  const stats = [
    {
      percentage: '20%',
      label: 'AIR PURIFICATION',
      trend: 'up'
    },
    {
      percentage: '40%',
      label: 'SENSORY ACTIVATION',
      trend: 'up'
    },
    {
      percentage: '30%',
      label: 'TEMP/HUMIDITY OPTIMIZATION',
      trend: 'up'
    },
    {
      percentage: '50%',
      label: 'DECREASE IN STRESS',
      trend: 'down'
    },
    {
      percentage: '25%',
      label: 'MENTAL HEALTH RESTORATION',
      trend: 'up'
    },
    {
      percentage: '12%',
      label: 'ENHANCED PRODUCTIVITY',
      trend: 'up'
    }
  ];

  return (
    <section className="wellness-section py-4 sm:py-6 md:py-8 lg:py-10 px-4 bg-[#f5f5f0]">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <h2 className="heading-primary text-center mb-4 sm:mb-6 md:mb-8 lg:mb-10 heading-color">
          What is Breathe Green Space?
        </h2>

        {/* Subheading */}
        <p className="subheading-primary text-center mb-4 sm:mb-6 md:mb-8 lg:mb-10 max-w-5xl mx-auto text-black">
          A Breathe Green Space is a design-driven wellness environment where neuroscience, nature, and architecture converge to enhance human health and performance.
        </p>

        {/* Paragraphs */}
        <div className="space-y-6 mb-4 sm:mb-6 md:mb-8 lg:mb-10 max-w-6xl mx-auto text-black">
          <p className="paragraph-primary text-justify">
            Our Breathe Green Environments are built upon science, designed for the senses, and made to inspire Focus, Recovery, and Deep Rest.* Each space is fully customized, grounded in medical and environmental research, and crafted to help people reduce stress, enhance clarity, and achieve deep restorative balance. At its core is neural feedback for wellness — a multi-sensory approach that activates specific brainwave states associated with calmness, focus, and restorative rest. Every design harmonizes light, air, sound, scent, and touch to promote physiological balance, mental clarity, and emotional well-being.
          </p>

          <p className="paragraph-primary text-justify">
            Our expertise integrates circadian-aligned lighting, thermal comfort, aromatherapy, neuroacoustic soundscapes, tactile therapies, and sustainable materials, designing environments proven to reduce stress, support recovery, and enhance human performance.
          </p>

          <p className="paragraph-primary text-justify">
            We provide custom drawings, research, and strategy, collaborating with architects, planners, and builders to create spaces that enable you to think, heal, and perform. Each Breathe Green Space transforms scientific evidence into measurable wellness outcomes—a living system for health, longevity, and human potential.
          </p>
        </div>

        {/* Bold Statement */}
        <p className="paragraph-primary text-center mb-4 sm:mb-6 md:mb-8 lg:mb-10 font-bold text-black">
          Breathe Green Corp. is the only company in the world offering this level of comprehensive, neuroscience-based wellness design consultation.
        </p>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-4 md:gap-6 mb-4 sm:mb-6 md:mb-8 lg:mb-10 bg-[#FEF9F8] px-4 py-4 sm:py-6 md:py-8 lg:py-10 rounded-xl">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-2 sm:p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {/* UP TO label */}
              <div className="text-[10px] sm:text-[10px] md:text-xs text-black tracking-wider mb-2 sm:mb-4 md:mb-4 lg:mb-4 text-center font-bold">
                UP TO
              </div>

              {/* Percentage with Icon */}
              <div className="flex items-center justify-center gap-1 md:gap-2 mb-2 sm:mb-4 md:mb-4 lg:mb-4">
                <span className="text-lg sm:text-2xl md:text-4xl lg:text-5xl font-bold text-[#457b2f]">
                  {stat.percentage}
                </span>
                {stat.trend === 'up' ? (
                  <ArrowUp className="w-3 h-3 sm:w-4 sm:h-4 md:w-6 md:h-6 text-[#457b2f]" />
                ) : (
                  <ArrowDown className="w-3 h-3 sm:w-4 sm:h-4 md:w-6 md:h-6 text-[#457b2f]" />
                )}
              </div>

              {/* Label */}
              <div className="text-[6px] sm:text-[8px] md:text-[10px] lg:text-xs text-gray-700 font-semibold text-center tracking-wide leading-tight">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Learn More Button */}
        <div className="flex justify-center">
          <button className="btn-primary">
            LEARN MORE
          </button>
        </div>
      </div>
    </section>
  );
};

export default Wellness;
