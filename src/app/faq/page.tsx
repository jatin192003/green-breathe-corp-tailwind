"use client";

import React, { useState } from 'react';
import SideWrapper from '@/src/components/SideWrapper';
import Link from 'next/link';
import { Plus, Minus } from 'lucide-react';
import ContactBanner from '@/src/components/ContactBanner';

interface FAQItemData {
  question: string;
  answer: string[];
  link?: {
    text: string;
    href: string;
  };
}

interface FAQCategory {
  title: string;
  items: FAQItemData[];
}

const faqData: FAQCategory[] = [
    {
      title: "What We Do",
      items: [
        {
          question: "What is the scope of Breathe Green's services?",
          answer: [
            "Breathe Green Corp. provides end-to-end wellness design consultation, merging neuroscience, biophilic design, and responsive technologies to create multisensory environments that enhance health, productivity, and longevity. Our designs achieve these gains by means of three Wellness Zones–Recharge, Create, and Rest–that utilize five neuroactive therapies–light, sound, scent, touch, and cognitive therapy. Our modular and data-driven approach allows collaboration with international architects, planners, and development teams, adapting to local culture and climate.",
            "Our core services include:",
            "• Concept and strategy development in consultation with the client with a focus on Wellness goals and Return on Investment.",
            "• Creation of iterative architectural and conceptual drawings and 3D renderings, including construction and installation drawings and documents. Research and integration of lighting, materials, and sensory systems, technology and AI-based environmental optimization.",
            "• Architectural and interior design collaboration with client teams and project partners such as lighting designers, acousticians, horticultural specialists, and health specialists.",
            "• Our optional services include project management in collaboration with local contractors, and specialists.",
            "• Optional add-on services include installation oversight and post-occupancy performance tracking, both available as premium offerings for clients who wish to validate long-term wellness outcomes.",
          ],
          link: {
            text: "Learn more about Our Process on our What We Do page.",
            href: "/what-we-do",
          },
        },
        {
          question: "What Are the Three Wellness Zones, and How Do They Work?",
          answer: [
            "Each Breathe Green Space is organized into three Wellness Zones—Recharge, Create, and Rest—that work together to activate distinct brainwave states linked to calmness, creativity, focus, and deep restoration.",
            "These zones integrate the Five Multi-Sensory Therapies—light, sound, scent, touch, and cognitive biofeedback—to support measurable improvements in mental clarity, emotional balance, and physical recovery. Every element—from circadian lighting to acoustic flow—is designed to align environmental stimuli with the body's natural rhythms, transforming architecture into a tool for performance and healing.",
            "🌿 Recharge Zone",
            "The Recharge Zone promotes Alpha brainwave activity, which promotes Calmness, Clarity & Recovery. Breathe Green achieves this through balanced daylight exposure, soft circadian lighting, natural soundscapes, botanical aromatherapy, and organic materials that help lower cortisol and heart rate. The spatial design intentionally slows sensory input—using gentle color palettes, breathable textures, and acoustic balance—to restore the body's parasympathetic state.",
            "Recharge Zones are ideal for healthcare settings, wellness lounges, and residential environments where emotional reset and mental balance are essential.",
            "💡 Create Zone",
            "The Create Zone engages Beta and Gamma brainwave patterns, which drive Focus, Innovation & Creativity and facilitate deep learning and problem-solving. Breathe Green achieves this through dynamic lighting modulation, responsive acoustics, and responsive environmental and technology systems that adapt to user behavior and circadian rhythm. Healing sound zones enhance concentration, while subtle scent cues and tactile materials stimulate the sensory systems linked to cognitive flexibility and flow.",
            "The Create Zone is designed for offices, coworking lounges, innovation hubs, and educational studios—where Breathe Green environments directly enhance performance, collaboration, and creative thinking.",
            "🌙 Rest Zone",
            "The Rest Zone supports Theta and Slow-Alpha brainwave states, which correspond to deep Rest, Recovery, and Emotional Healing. Breathe Green spaces achieves this through elements such as circadian lighting, warm tactile finishes, rhythmic ambient sound, and gentle aromatic diffusion that calm the nervous system and reduce physiological stress. Air quality, temperature, and sound are tuned to promote melatonin regulation and parasympathetic activity—creating an atmosphere optimized for sleep, recovery, and inner restoration.",
            "Rest Zones are especially appropriate for senior living, hospitality, and healthcare spaces where restorative rest is essential to well-being and longevity.",
            "Together, the Recharge, Create, and Rest Zones form the core of Breathe Green Corp.'s neuroscience-based design framework—creating adaptive environments that guide users through natural cycles of focus, restoration, and renewal. Each zone is a microclimate that balances sensory input and biofeedback, proving that the right design can measurably enhance both human and organizational health.",
          ],
          link: {
            text: "Discover more on our What We Do page.",
            href: "/what-we-do",
          },
        },
        {
          question:
            "What Are the Five Multi-Sensory Wellness Therapies, and How Do They Work?",
          answer: [
            "The Five Multi-Sensory Wellness Therapies are the scientific foundation of every Breathe Green space—each one purposefully designed to engage the senses, regulate the nervous system, and enhance physical and emotional well-being.",
            "Through an evidence-based approach that merges neuroscience, biophilic architecture, sensory design, and responsive technologies, Breathe Green synchronizes the body's natural rhythms with the built environment—transforming spaces into living systems that improve focus, recovery, and overall human performance.",
            "Light Therapy (Visual + Spatial Design)",
            "Breathe Green achieves Light Therapy through circadian-aligned lighting design, daylight modulation, and strategic use of natural color tones. Tunable LED systems mimic the progression of sunlight—from bright, cool tones that promote alertness to warm, dim hues that prepare the body for rest. Every light source and surface is positioned to balance visual comfort, hormonal rhythm, and cognitive clarity—helping occupants sleep better, feel more energized, and maintain consistent focus throughout the day.",
            "Sound Therapy (Auditory + Acoustics)",
            "Sound Therapy is embedded into every Breathe Green environment through biophilic soundscapes, acoustic zoning, and vibration-calibrated materials. Spaces are designed to diffuse noise and amplify restorative natural frequencies—such as water, wind, and birdsong—that lower cortisol and support concentration. The result is a sound environment that promotes mental restoration, deep focus, and creative flow across workplaces, hospitality settings, and healthcare environments.",
            "Scent Therapy (Olfactory + Air Quality Design)",
            "Breathe Green integrates Scent Therapy by pairing botanical aromatherapy systems with purified airflow technology. Each space is calibrated to deliver gentle, wellness-focused aromatic cues, such as lavender, cedar, and citrus—known to reduce anxiety and improve cognitive clarity. These scents are synchronized with ventilation and lighting patterns, activating the limbic system (the part of the brain that governs emotion, memory, and stress response) to foster calm, emotional balance, and immune support.",
            "Touch Therapy (Tactile + Material Design)",
            "Touch Therapy is achieved through tactile architectural detailing and material intelligence. Breathe Green uses organic textures—wood, stone, linen, clay, and adaptive temperature surfaces—that promote thermal and ergonomic comfort. Every texture is chosen for its grounding and stress-reducing properties, encouraging activation of the body parasympathetic system, the body's built-in recovery system.",
            "Cognitive & Biofeedback Therapy (Responsive Technology Integration)",
            "Breathe Green's Cognitive & Biofeedback Therapy connects wearable data (in R&D phase), environmental sensors, and user-responsive control systems to create adaptive spaces that 'listen' to the body. The environment adjusts light levels, sound frequencies, air flow, and scent delivery in response to biometric signals like heart rate, stress, and alertness or user wellness goals. This creates a real-time feedback loop between human physiology and spatial design, turning the environment itself into an intelligent wellness partner.",
            "Together, these five evidence-based therapies form the foundation of Breathe Green's neuroscience-driven design system—creating interiors that respond dynamically to promote healing. Each Breathe Green Space becomes a living ecosystem that reduces stress, enhances productivity, and supports long-term wellness, and that always provides a measurable return on investment.",
          ],
          link: {
            text: "Discover more on our What We Do page",
            href: "/what-we-do",
          },
        },
        {
          question: "Which sectors do you specialize in?",
          answer: [
            "Breathe Green Corp serves multiple industries where human performance and well-being are essential, including:",
            "• Healthcare & patient environments",
            "• Senior living, memory care, & longevity spaces",
            "• Hospitality & luxury residential",
            "• Offices & innovation hubs",
            "• Fitness, spa, and wellness centers",
            "Our modular approach adapts seamlessly to each sector's unique functional and user needs.",
          ],
          link: {
            text: "Discover more on our Sectors page",
            href: "/sectors",
          },
        },
        {
          question:
            "What makes Breathe Green Corp. different from other design firms?",
          answer: [
            "Breathe Green Corp. is one of the only firms in the world uniting neuroscience, architecture, and responsive sensory technologies to create spaces that actively enhance human health and performance. Unlike traditional design firms, Breathe Green goes beyond aesthetics — every Breathe Green Space functions as a living, data-informed wellness system that responds to the users' health indicators and wellness goals.",
            "We combine peer-reviewed science, biophilic design principles, and technology-responsive environments to measurably improve focus, stress recovery, creativity, and longevity. Each recommendation is supported by cognitive and physiological data, making wellness both visible and verifiable.",
            "Our interdisciplinary partnerships with architects, engineers, neuroscientists, and biomedical innovators position Breathe Green at the frontier of the built environment — transforming spaces into intelligent living systems that enhance well-being, performance, and longevity.",
            "Breathe Green represents the voice of the future in wellness design — a new standard where spaces not only look good, but also make people think more clearly, feel calmer, and live longer.",
          ],
          link: {
            text: "Discover more on our What We Do page",
            href: "/what-we-do",
          },
        },
      ],
    },
    {
      title: "Benefits and Research",
      items: [
        {
          question:
            "What measurable health or wellness benefits do your designs provide?",
          answer: [
            "Breathe Green Spaces are designed using neuroscience, environmental psychology, and evidence-based design principles to deliver measurable improvements in human health and performance. Reported outcomes include:",
            "• Reduced blood pressure, cortisol, and stress levels",
            "• Improved cognitive function, creativity, and focus",
            "• Enhanced immune response and emotional resilience",
            "• Restored sleep cycles and circadian balance",
            "• Increased overall vitality and longevity",
            "Our Recharge and Rest Zones are specifically designed to induce Alpha and Theta brainwave activity, which lowers anxiety, reduces burnout, and promotes emotional recovery.",
            "While results consistently show positive correlations between multi-sensory design and wellness metrics, individual outcomes may vary depending on factors such as duration of exposure, the level of Breathe Green integration, spatial configuration, and user physiology.",
            "In every project, Breathe Green delivers scientifically informed environments that optimize health potential, reinforce emotional balance, and enhance performance — turning evidence into everyday experience.",
          ],
          link: {
            text: "Visit our Health Benefits page to learn more.",
            href: "/health-benefits",
          },
        },
        {
          question:
            "Are your designs supported by scientific data or case studies?",
          answer: [
            "Absolutely. Every project is constructed on the basis of peer-reviewed scientific research and our own real-world case studies. We document environmental data, occupant feedback, and sensor analytics to demonstrate quantifiable wellness improvements.",
            "Performance validation is grounded in scholarship that examines how environmental design influences physiological and cognitive outcomes. Each Breathe Green space is evaluated through wearables, sensor feedback, and post-occupancy analysis to assess measurable changes in well-being, engagement, and recovery.",
          ],
          link: {
            text: "Discover more on our Health Benefits page.",
            href: "/health-benefits",
          },
        },
        {
          question: "How does neuroscience influence your design process?",
          answer: [
            "Neuroscience guides how we structure each space. We study how different brainwave patterns correspond to cognitive and emotional states — variations in Alpha waves for calmness, Gamma for creativity, and Theta for deep rest — and use that data to design interiors that naturally evoke those states.",
            "Lighting spectra, acoustic design, and spatial form are calibrated to influence the brain toward optimal focus, rest, and recovery.",
          ],
          link: {
            text: "Visit our Health Benefits page for featured studies and results.",
            href: "/health-benefits",
          },
        },
      ],
    },
    {
      title: "Working with Breathe Green",
      items: [
        {
          question:
            "How long does a typical project take from concept to completion?",
          answer: [
            "Timelines vary based on scope and customization, but most projects take 30-45 days from concept through delivery of the design package.",
            "Optional add-on services like installation oversight or performance monitoring will extend timelines.",
          ],
          link: {
            text: "Discover more on our What We Do page.",
            href: "/what-we-do",
          },
        },
        {
          question:
            "Can your design modules be customized for different environments or organizations?",
          answer: [
            "Yes — every module is fully adaptable. We tailor each design's sensory composition, materials, and technology systems to the space, climate, budget, and user demographics.",
            "Our team collaborates with local architects, planners, and facility managers to ensure integration with regional standards.",
          ],
          link: {
            text: "Discover more on our What We Do page.",
            href: "/what-we-do",
          },
        },
        {
          question:
            "Can your modules be adapted for existing buildings or retrofits?",
          answer: [
            "Absolutely. Our retrofit process transforms existing spaces into wellness-optimized environments with minimal disruption.",
            "We assess light, airflow, and acoustic patterns to overlay biophilic and neuroscience-based elements that enhance health outcomes without major reconstruction.",
          ],
          link: {
            text: "Discover more on our What We Do page.",
            href: "/what-we-do",
          },
        },
        {
          question: "How can we partner with Breathe Green?",
          answer: [
            "We welcome funders, researchers, and innovation partners in areas such as biomedical research, smart-building technology, and sustainable design.",
            "Partnerships can take the form of co-development, pilot studies, or venture collaborations.",
          ],
          link: {
            text: "Learn more on our Investor Relations or Research Partnerships pages.",
            href: "/contact",
          },
        },
      ],
    },
  ];

const FAQItem = ({ item }: { item: FAQItemData }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between p-4 md:p-6 bg-[#f9f9f9] hover:bg-[#f0f0f0] transition-colors duration-200 rounded-lg ${isOpen ? 'rounded-b-none' : ''}`}
      >
        <div className="flex items-start gap-4 text-left">
          <span className="text-[#e31e24] font-bold text-lg md:text-xl mt-0.5">?</span>
          <span className="text-[#457b2f] font-bold text-xs md:text-base lg:text-lg">{item.question}</span>
        </div>
        <div className={`flex-shrink-0 ml-4 w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-[#457b2f] text-white' : 'bg-[#e8f5e9] text-[#457b2f]'}`}>
          {isOpen ? <Minus size={16} className="md:w-5 md:h-5" /> : <Plus size={16} className="md:w-5 md:h-5" />}
        </div>
      </button>
      
      {isOpen && (
        <div className="bg-white p-4 md:p-6 border border-t-0 border-gray-100 rounded-b-lg shadow-sm">
          <div className="space-y-4 text-gray-600 leading-relaxed text-justify">
            {item.answer.map((paragraph, idx) => {
              // Check for special headers in the text
              const isHeader = paragraph.startsWith("🌿") || paragraph.startsWith("💡") || paragraph.startsWith("🌙") || paragraph.includes("Therapy (");
              
              if (isHeader) {
                return (
                  <p key={idx} className="font-bold text-[#457b2f] mt-4 mb-2 text-xs md:text-sm lg:text-base">
                    {paragraph}
                  </p>
                );
              }
              
              return <p key={idx} className="paragraph-primary">{paragraph}</p>;
            })}
            
            {item.link && (
              <div className="mt-4 pt-2">
                <Link href={item.link.href} className="text-[#457b2f] font-semibold hover:underline flex items-center gap-2 paragraph-primary">
                  {item.link.text}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const FAQPage = () => {
  return (
    <SideWrapper name="FAQ">
      <div className="w-full bg-white min-h-screen">
        <div className="w-full max-w-5xl mx-auto px-4 py-8 md:py-16">
          {faqData.map((category, index) => (
            <div key={index} className="mb-8 md:mb-12 last:mb-0">
              <h2 className="heading-primary text-[#457b2f] uppercase border-b-2 border-[#457b2f] pb-2 mb-6 md:mb-8 mx-4 inline-block">
                {index + 1}. {category.title}
              </h2>
              <div className="space-y-2">
                {category.items.map((item, itemIndex) => (
                  <FAQItem key={itemIndex} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <ContactBanner/>
    </SideWrapper>
  );
};

export default FAQPage;