'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

interface Slide {
  desktop: string;
  tablet: string;
  mobile: string;
  title: string;
  subtitle: string;
  icon: string;
  iconText: string;
  iconTextColor: string;
}

const slides: Slide[] = [
  {
    desktop: "/images/hero/SliderImages2/Create-Breathe-Green-Space-1470X650-banner.png",
    tablet: "/images/hero/SliderImages2/Tablet-Create-Breathe-Green-Space-820x512-banner.png",
    mobile: "/images/hero/SliderImages2/Mobile-Create-Breathe-Green-Space-320X200-banner.png",
    title: "We Are Shaping The Future Of Wellness By Activating Brain Waves For Longevity, Productivity, And Rest.",
    subtitle: "We design Multi-sensory spaces powered by Nature & Technology",
    icon: "/images/hero/SlideIcons/Gamme-Breathe-Green-Brain Wave-icon.png",
    iconText: "EXPERIENCE 65% MORE FOCUS & PRODUCTIVITY",
    iconTextColor: "#FFD700",
  },
  {
    desktop: "/images/hero/SliderImages2/Recharge-Breathe-Green-Space-1470X650-bannr.png",
    tablet: "/images/hero/SliderImages2/Tablet-Recharge-Breathe-Green-Space-820x512-banner.png",
    mobile: "/images/hero/SliderImages2/Mobile-Recharge-Breathe-Green-Space-320X200-banner.png",
    title: "We Are Shaping The Future Of Wellness By Activating Brain Waves For Longevity, Productivity, And Restoration.",
    subtitle: "We design Multi-sensory spaces powered by Nature & Technology",
    icon: "/images/hero/SlideIcons/Alpha-Breathe-Green-Brain Wave-icon.png",
    iconText: "EXPERIENCE 65% MORE RECOVER & REJUVENATION",
    iconTextColor: "#4CAF50",
  },
  {
    desktop: "/images/hero/SliderImages2/Rest-Breathe-Green-Space-1470X650-banner.png",
    tablet: "/images/hero/SliderImages2/Tablet-Rest-Breathe-Green-Space-820x512-banner.png",
    mobile: "/images/hero/SliderImages2/Mobile-Rest-Breathe-Green-Space-320X200-banner.png",
    title: "We Are Shaping The Future Of Wellness By Activating Brain Waves For Longevity, Productivity, And Restoration.",
    subtitle: "We design Multi-sensory spaces powered by Nature & Technology",
    icon: "/images/hero/SlideIcons/Theta-Breathe-Green-Brain Wave-icon.png",
    iconText: "EXPERIENCE 80% MORE DEEP SLEEP & RENEWAL",
    iconTextColor: "#2196F3",
  },
];

const ImageSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [screenSize, setScreenSize] = useState<'small-mobile' | 'mobile' | 'tablet' | 'desktop'>('desktop');

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 425) {
        setScreenSize('small-mobile');
      } else if (width < 768) {
        setScreenSize('mobile');
      } else if (width < 1024) {
        setScreenSize('tablet');
      } else {
        setScreenSize('desktop');
      }
    };

    // Set initial screen size
    handleResize();

    // Add event listener
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };


  return (
    <div className="relative w-full overflow-hidden">
      {/* Slides */}
      <div className="relative w-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`${index === currentSlide ? 'relative' : 'absolute top-0 left-0'} w-full transition-opacity duration-700 ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {/* Background Images - Responsive */}
            <div className="relative w-full">
              {/* Desktop */}
              <img
                src={slide.desktop}
                alt={slide.title}
                className="hidden lg:block w-full h-auto object-cover"
              />
              {/* Tablet */}
              <img
                src={slide.tablet}
                alt={slide.title}
                className="hidden md:block lg:hidden w-full h-auto object-cover"
              />
              {/* Mobile */}
              <img
                src={slide.mobile}
                alt={slide.title}
                className="block md:hidden w-full h-auto object-cover"
              />
            </div>

            {/* Overlay Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-between pt-4 sm:pt-6 md:pt-8">
              {/* Center Icon and Text */}
              <div className="flex-1 flex flex-col items-center justify-center">
                <img
                  src={slide.icon}
                  alt="Brain wave icon"
                  className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-28 lg:h-28 xl:w-36 xl:h-36 2xl:w-40 2xl:h-40 object-contain mb-1 sm:mb-2 md:mb-3"
                />
                <p
                  className="text-[10px] sm:text-xs md:text-sm lg:text-base xl:text-lg 2xl:text-xl font-bold text-center px-2 sm:px-3 md:px-4 bg-black/60 p-1 sm:p-1.5 md:p-2 rounded-lg"
                  style={{ color: slide.iconTextColor }}
                >
                  {slide.iconText}
                </p>
              </div>

              {/* Bottom Title and Subtitle (touches bottom) */}
              <div className="absolute left-0 right-0 bottom-0 w-full bg-black/70 pb-4 sm:pb-6 md:pb-8 lg:pb-10 px-2 sm:px-3 md:px-4 z-20">
                <h2 className="text-white text-[7px] sm:text-xs md:text-sm lg:text-base xl:text-lg 2xl:text-xl font-bold text-center mb-0.5 sm:mb-1">
                  {slide.title}
                </h2>
                <p
                  className="text-[6px] sm:text-[10px] md:text-xs lg:text-sm xl:text-base 2xl:text-lg text-center"
                  style={{ color: '#5e9249' }}
                >
                  {slide.subtitle}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dot Navigation */}
      <div className={`absolute bottom-3 sm:bottom-4 left-1/2 transform -translate-x-1/2 flex ${screenSize === 'small-mobile' ? 'gap-1' : screenSize === 'mobile' ? 'gap-2' : 'gap-3'} z-30`}>
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`${screenSize === 'small-mobile' ? 'w-1 h-1' : screenSize === 'mobile' ? 'w-2 h-2' : 'w-3 h-3'} rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-white scale-125'
                : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;
