"use client";
import { useEffect } from "react";
import "./BrainActivation.css"

export default function BrainActivation() {
  useEffect(() => {
    const track = document.getElementById('brainSliderTrack');
    const prevBtn = document.getElementById('brainNavPrev');
    const nextBtn = document.getElementById('brainNavNext');
    
    if (!track || !prevBtn || !nextBtn) return;

    const slides = track.querySelectorAll('.brain-slide');
    let currentIndex = 0;

    const updateSlider = () => {
      const slideWidth = slides[0].clientWidth;
      const gap = 20; // gap between slides
      const offset = currentIndex * (slideWidth + gap);
      track.style.transform = `translateX(-${offset}px)`;
      
      // Update button states
      prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
      prevBtn.style.cursor = currentIndex === 0 ? 'not-allowed' : 'pointer';
      nextBtn.style.opacity = currentIndex === slides.length - 1 ? '0.5' : '1';
      nextBtn.style.cursor = currentIndex === slides.length - 1 ? 'not-allowed' : 'pointer';
    };

    const handlePrev = () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
      }
    };

    const handleNext = () => {
      if (currentIndex < slides.length - 1) {
        currentIndex++;
        updateSlider();
      }
    };

    prevBtn.addEventListener('click', handlePrev);
    nextBtn.addEventListener('click', handleNext);

    // Reset on window resize
    const handleResize = () => {
      currentIndex = 0;
      updateSlider();
    };
    window.addEventListener('resize', handleResize);

    updateSlider();

    return () => {
      prevBtn.removeEventListener('click', handlePrev);
      nextBtn.removeEventListener('click', handleNext);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section className="brainactivation-section">
      <div className="container">
        <h2>5 Multi-Sensory Therapies that Power our Wellness Zones</h2>
        {/* <div className="separator-image">
          <img src="images/separator2.png" alt="" />
        </div> */}
      </div>

      {/* Horizontal Slider */}
      <div className="brain-slider-container">
        <div className="brain-slider-wrapper">
          <div className="brain-slider-track" id="brainSliderTrack">
            
            {/* Visual Therapy */}
            <div className="brain-slide">
              <div className="slide-image">
                <picture>
                  <source media="(max-width: 768px)" srcSet="images/brainactivation/mobile-images/Mobile-Visual Therapy-Breathe-Green-Therapies-Cards-277X400.png" />
                  <img src="images/brainactivation/Visual Therapy-Breathe-Green-Therapies-Cards-745X516.png" alt="Visual Therapy" />
                </picture>
                <div className="slide-overlay">
                  <div className="overlay-content">
                    <h3>Visual Therapy</h3>
                    <span>Light + Spatial Design</span>
                  </div>
                </div>
              </div>
              <div className="slide-content">
                <h3>Visual Therapy</h3>
                <h4>Light + Spatial Design</h4>
                <p>Activates the brain's visual and circadian systems to promote calmness, focus, or rest through biophilic and light-responsive design.</p>
              </div>
            </div>

            {/* Auditory Therapy */}
            <div className="brain-slide">
              <div className="slide-image">
                <picture>
                  <source media="(max-width: 768px)" srcSet="images/brainactivation/mobile-images/Mobile-Auditory Therapy-Breathe-Green-Therapies-Cards-277X400.png" />
                  <img src="images/brainactivation/Auditory Therapy-Breathe-Green-Therapies-Cards-745X516.png.png" alt="Auditory Therapy" />
                </picture>
                <div className="slide-overlay">
                  <div className="overlay-content">
                    <h3>Auditory Therapy</h3>
                    <span>Sound + Acoustics</span>
                  </div>
                </div>
              </div>
              <div className="slide-content">
                <h3>Auditory Therapy</h3>
                <h4>Sound + Acoustics</h4>
                <p>Shapes mood and brain activity through frequency-based soundscapes and acoustic control. Sound is engineered to reduce stress, boost productivity, or induce relaxation depending on the zone.</p>
              </div>
            </div>

            {/* Olfactory Therapy */}
            <div className="brain-slide">
              <div className="slide-image">
                <picture>
                  <source media="(max-width: 768px)" srcSet="images/brainactivation/mobile-images/Mobile-Olfactory Therapy-Breathe-Green-Therapies-Cards-277X400.png" />
                  <img src="images/brainactivation/Olfactory Therapy-Breathe-Green-Therapies-Cards-745X516.png.png" alt="Olfactory Therapy" />
                </picture>
                <div className="slide-overlay">
                  <div className="overlay-content">
                    <h3>Olfactory Therapy</h3>
                    <span>Scent + Air Quality</span>
                  </div>
                </div>
              </div>
              <div className="slide-content">
                <h3>Olfactory Therapy</h3>
                <h4>Scent + Air Quality</h4>
                <p>Uses scent and purified air to stimulate the limbic system, influencing emotion, cognition, and physiological well-being.</p>
              </div>
            </div>

            {/* Tactile Therapy */}
            <div className="brain-slide">
              <div className="slide-image">
                <picture>
                  <source media="(max-width: 768px)" srcSet="images/brainactivation/mobile-images/Mobile-Tactile Therapy-Breathe-Green-Therapies-Cards-277X400.png" />
                  <img src="images/brainactivation/Tactile Therapy-Breathe-Green-Therapies-Cards-745X516.png.png" alt="Tactile Therapy" />
                </picture>
                <div className="slide-overlay">
                  <div className="overlay-content">
                    <h3>Tactile Therapy</h3>
                    <span>Material + Touch Design</span>
                  </div>
                </div>
              </div>
              <div className="slide-content">
                <h3>Tactile Therapy</h3>
                <h4>Material + Touch Design</h4>
                <p>Engages the sense of touch to stimulate engagement, regulate emotion, and enhance comfort and connection to the environment.</p>
              </div>
            </div>

            {/* Cognitive Therapy */}
            <div className="brain-slide">
              <div className="slide-image">
                <picture>
                  <source media="(max-width: 768px)" srcSet="images/brainactivation/mobile-images/Mobile-Cognitive Therapy-Breathe-Green-Therapies-Cards-277X400.png" />
                  <img src="images/brainactivation/Cognitive Therapy-Breathe-Green-Therapies-Cards-745X516.png.png" alt="Cognitive Therapy" />
                </picture>
                <div className="slide-overlay">
                  <div className="overlay-content">
                    <h3>Cognitive Therapy</h3>
                    <span>Data-Driven Environmental Control</span>
                  </div>
                </div>
              </div>
              <div className="slide-content">
                <h3>Cognitive Therapy</h3>
                <h4>Data-Driven Environmental Control</h4>
                <p>Leverages smart tech, adaptable environmental systems, and wearables (in R&D phase), to adapt each space dynamically to the occupant's physiological state.</p>
              </div>
            </div>

          </div>
        </div>
        
        {/* Navigation Arrows */}
        <div className="brain-slider-nav">
          <button className="brain-nav-btn brain-nav-prev" id="brainNavPrev">‹</button>
          <button className="brain-nav-btn brain-nav-next" id="brainNavNext">›</button>
        </div>
      </div>

      <a href="/what-we-do"><button className="btn-primary">LEARN MORE – WHAT WE DO</button></a>
    </section>
  );
}
