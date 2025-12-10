import React from 'react';

const ROI = () => {
  return (
    <section className="roi-section py-4 sm:py-6 md:py-8 lg:py-10 px-4 md:px-8 lg:px-16 bg-[#1B2F38]">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-4 sm:mb-6 md:mb-8 lg:mb-10">
          <h1 className="heading-primary text-white mb-4">
            RETURN ON INVESTMENT
          </h1>
          <p className="text-[10px] sm:text-lg md:text-xl max-w-4xl mx-auto">
            Investing in Breathe Green's neuroscience-driven, multi-sensory
            wellness interiors delivers measurable value across health,
            performance, and profitability. Whether you're in the Healthcare,
            Senior Living, Hospitality, or Fitness & Wellness industries, our
            designs convert wellness into quantifiable business outcomes.
          </p>
        </div>

        {/* Content */}
        <div className="space-y-4 sm:space-y-6 mb-4 sm:mb-6 md:mb-8 lg:mb-10">
          <p className="paragraph-primary">
            <strong className="text-[#4FA91B]">Healthcare & Patient Care:</strong> Our environments support
            faster recovery and fewer complications — leading to a 15–30%
            reduction in average patient recovery time and a 20% decrease in
            staff stress-related absences.
          </p>

          <p className="paragraph-primary">
            <strong className="text-[#4FA91B]">Senior Living, Cognitive Longevity & Memory Care:</strong>{" "}
            Our sensory-calibrated spaces enhance resident well-being, boost
            engagement by 25%, reduce disturbances by 15%, and extend memory
            retention for seniors by up to 20%.
          </p>

          <p className="paragraph-primary">
            <strong className="text-[#4FA91B]">Hospitality & Luxury Residential:</strong> Our
            wellness-infused interiors increase guest satisfaction (up to 25%
            higher), elevate occupancy by 10–15%, and enable premium-rate
            bookings to rise by 12%.
          </p>

          <p className="paragraph-primary">
            <strong className="text-[#4FA91B]">Offices & Workspaces:</strong> Our thoughtfully designed
            environments improve focus and productivity, leading to 15–20%
            productivity gains, 10–25% fewer sick days, and a 30% boost in
            creativity and focus.
          </p>

          <p className="paragraph-primary">
            <strong className="text-[#4FA91B]">Fitness & Spas:</strong> With our Recharge and Rest
            environments, client session duration and retention jump by 20–35%,
            premium memberships grow by 10–20%, and perceived recovery from
            exercise improves by 25%.
          </p>

          <p className="paragraph-primary">
            Through the integration of neuroscience, smart technology, and
            sustainable design, Breathe Green Corp translates scientific
            evidence into proven financial and wellness gains, validating that
            every design decision delivers measurable impact.
          </p>

          <small className="text-gray-300 block text-[8px] sm:text-lg md:text-xl">
            ROI data and performance outcomes referenced above are based on
            findings from peer-reviewed scientific studies, environmental
            psychology research, and industry-validated wellness design
            outcomes. Results may vary depending on project scale, location, and
            implementation methodology. Breathe Green Corp continually refines
            its evidence base to reflect the latest advancements in
            neuroscience, biophilic design, and human performance research.
          </small>

          <p className="paragraph-primary text-center">
            Explore our Sectors We Focus On page to see how this value plays out
            across sectors.
          </p>
        </div>

        {/* Button */}
        <div className="text-center">
          <a href="/sectors-we-focus-on">
            <button className="btn-primary">
              READ MORE - SECTORS WE FOCUS ON
            </button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ROI;