import React from 'react';
import Image from 'next/image';
import SideWrapper from '@/src/components/SideWrapper';
import ContactBanner from '@/src/components/ContactBanner';

const aboutUsData = {
  "hero": {
    "backgroundImage": "/images/aboutus/banner.png",
    "mobileBackgroundImage": "/images/aboutus/Mobile-About Us-bg banner-320X200.png",
    "title": "ABOUT US",
    "boldParagraph": "We are shaping the future of wellness by activating brain waves for Longevity, Productivity, and Rest",
    "subtitle": "Multi-sensory spaces powered by Nature & Technology"
  },
  "team": {
    "sectionTitle": "OUR TEAM",
    "members": [
      {
        "image": "/images/aboutus/1.png",
        "name": "William Koehler",
        "role": "Vice President for Business Development",
        "bio": [
          "Dr. William Koehler is a life-long educator, business consultant, and entrepreneur. He has helped found a half-dozen businesses and consulted with many others. Koehler works with socially focused and women/BIPOC founders to assist in the formulation, launch, and growth of sustainable new firms. Koehler, the Dean of the Sloane School of Business & Communication at Regis College, in Weston, Massachusetts, is an alumnus of Franklin & Marshall College, the University of Chicago, Boston University, and Brandeis University. His research and teaching interests lie primarily in business strategy, marketing, social entrepreneurship, and professional development, but almost everything sparks his curiosity.",
          "William Koehler, Educational Innovator, Entrepreneur, Social Justice Advocate"
        ]
      },
      {
        "image": "/images/aboutus/2.png",
        "name": "Sourav Dutt",
        "role": "Chief Technology Advisor",
        "bio": [
          "Sourav Dutt is a seasoned Executive, Strategic Innovator, and Global Leader with a strong foundation in Business Intelligence and Operational Excellence. He has a strong reputation for building high-performing global teams in the US, India, China, and Europe and delivering revenue growth of more than $5M. He is armed with a Master’s degree in Operations research and is a Six Sigma Black Belt certified. Sourav brings business skills like Business Intelligence, Commercial Analytics, Artificial Intelligence (AI), Field Force Excellence, Contract Negotiations, and much more to create a strong technological foundation for Breathe Green.",
          "Sourav Dutt, Strategic Innovator & Global Leader"
        ]
      },
      {
        "image": "/images/aboutus/3.png",
        "name": "Anupama Khanna",
        "role": "Vice President, Global Partnerships",
        "bio": [
          "Anupama Khanna has accumulated nearly 23 years of multifaceted experience in the Hospitality Industry, spanning Hotels, Airlines, Travel companies, and Corporates. Her career evolution reflects expertise in Operations, Sales, Marketing, and managing substantial client portfolios across India. With a broad spectrum of skills, she has successfully managed independent profit centers and extensive teams nationwide. Anupama holds qualifications in Hotel Management, English Honours, and a postgraduate diploma in Business Management from the Indian Institute of Management, Lucknow, which have underpinned her career trajectory. Notably, she was instrumental as Deputy General Manager during the launch phase of Airtel Telecom in India. She is an ardent supporter of Nature, Art, and Animal welfare.",
          "Anupama Khanna, General Manager & Global Partnership Expert"
        ]
      },
      {
        "image": "/images/aboutus/4.png",
        "name": "Madhu Dutta-Koehler",
        "role": "President & Chief Green Officer, The Greener Health Company",
        "bio": [
          "Dr. Madhu Dutta Koehler is a Massachusetts Institute of Technology-educated dreamer, designer, dancer, and entrepreneur. Dutta-Koehler has been a professor of architecture and planning for over two decades and recently founded The Greener Health Benefit Corporation. She is an award-winning practitioner and has lectured worldwide on issues where human development and climate change collide. Her mission is to make the world a better place by creating people, plant, and planet-friendly greenprints, policies, and movements, for equitable, green, and healthy environments.",
          "Madhu Dutta-Koehler, Bioclimatic Designer and Sustainability Expert"
        ]
      },
      {
        "image": "/images/aboutus/5.png",
        "name": "Hrittika Deb",
        "role": "Associate Green Designer",
        "bio": [
          "Hrittika Deb, a motivated architect, is driven by a passion for architecture. Her focus is on innovative, sustainable design that enhances the lives of occupants. She also has a keen interest in interior design, graphic design, construction management, and entrepreneurship, showcasing a multifaceted approach to the field.",
          "Hrittika Deb, Young Architect"
        ]
      }
    ]
  }
};

const AboutUs = () => {
  return (
    <SideWrapper name="ABOUT US">
      <div className="w-full bg-white">
        {/* Hero Section */}
        <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src={aboutUsData.hero.backgroundImage}
              alt="About Us Banner"
              fill
              className="object-cover hidden md:block"
              priority
            />
             <Image
              src={aboutUsData.hero.mobileBackgroundImage}
              alt="About Us Banner Mobile"
              fill
              className="object-cover block md:hidden"
              priority
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/30"></div>
          </div>

          {/* Hero Content */}
          <div className="relative z-10 flex flex-col items-center text-center px-4 w-full max-w-4xl mx-auto mt-0 md:mt-[-50px]">
            <h2 className="text-white text-xl md:text-4xl font-bold tracking-widest mb-4 font-roboto uppercase">
              {aboutUsData.hero.title}
            </h2>
            <h1 className="text-white text-sm md:text-lg lg:text-xl font-bold leading-tight mb-6 drop-shadow-lg font-roboto max-w-3xl">
              {aboutUsData.hero.boldParagraph}
            </h1>
            <p className="text-white text-sm md:text-lg lg:text-xl font-semibold tracking-wide drop-shadow-md font-roboto">
              {aboutUsData.hero.subtitle}
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="max-w-7xl mx-auto px-4 py-6 md:py-8 lg:py-12">
          <h2 className="text-center text-3xl md:text-4xl font-bold text-gray-900 mb-12 md:mb-16 uppercase tracking-wide font-roboto">
            {aboutUsData.team.sectionTitle}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 justify-items-center">
            {aboutUsData.team.members.map((member, index) => (
              <div key={index} className="flex flex-col items-center w-full max-w-sm">
                {/* Member Image */}
                <div className="relative w-full aspect-[3/4] mb-6 overflow-hidden shadow-lg">
                   <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover grayscale hover:grayscale-0 transition-all duration-500 ease-in-out"
                   />
                </div>
                
                {/* Member Info */}
                <div className="text-center w-full px-2">
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 uppercase mb-2 font-roboto">
                    {member.name}
                  </h3>
                  <p className="text-[#457b2f] font-bold text-sm md:text-base mb-4 min-h-[40px] flex items-center justify-center font-roboto leading-tight">
                    {member.role}
                  </p>
                  
                  <div className="text-xs md:text-sm text-justify text-gray-600 leading-relaxed space-y-3 font-roboto">
                    <p>{member.bio[0]}</p>
                    {member.bio[1] && (
                      <p className="font-semibold mt-2 text-center md:text-left italic text-[#457b2f]">
                        {member.bio[1]}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <ContactBanner/>
    </SideWrapper>
  );
};

export default AboutUs;