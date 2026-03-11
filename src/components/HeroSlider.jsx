import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import MobileMenu from './MobileMenu';
import SliderContent from './SliderContent';
import SliderControls from './SliderControls';

// Import Desktop Images 
import desktopImg1 from '../assets/images/desktop-image-hero-1.jpg';
import desktopImg2 from '../assets/images/desktop-image-hero-2.jpg';
import desktopImg3 from '../assets/images/desktop-image-hero-3.jpg';

// Import Mobile Images for easy responsiveness
import mobileImg1 from '../assets/images/mobile-image-hero-1.jpg';
import mobileImg2 from '../assets/images/mobile-image-hero-2.jpg';
import mobileImg3 from '../assets/images/mobile-image-hero-3.jpg';

// ===================================
// SLIDER DATA
// Data array for the slider contents
// ===================================
const sliderData = [
  {
    desktopImage: desktopImg1,
    mobileImage: mobileImg1,
    title: 'Discover innovative ways to decorate',
    description: 'We provide unmatched quality, comfort, and style for property owners across the country. Our experts combine form and function in bringing your vision to life. Create a room in your own style with our collection and make your property a reflection of you and what you love.'
  },
  {
    desktopImage: desktopImg2,
    mobileImage: mobileImg2,
    title: 'We are available all across the globe',
    description: "With stores all over the world, it's easy for you to find furniture for your home or place of business. Locally, we're in most major cities throughout the country. Find the branch nearest you using our store locator. Any questions? Don't hesitate to contact us today."
  },
  {
    desktopImage: desktopImg3,
    mobileImage: mobileImg3,
    title: 'Manufactured with the best materials',
    description: 'Our modern furniture store provides a high level of quality. Our company has invested in advanced technology to ensure that every product is made as perfect and as consistent as possible. With three decades of experience in this industry, we understand what customers want for their home and office.'
  }
];

// ===================================
// HERO SLIDER COMPONENT
// Main layout container for the top section
// ===================================
const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // Handle window resize for responsive images
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handlePrev = () => {
    setCurrentSlide(prev => (prev === 0 ? sliderData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide(prev => (prev === sliderData.length - 1 ? 0 : prev + 1));
  };

  const handleMenuOpen = () => setIsMenuOpen(true);
  const handleMenuClose = () => setIsMenuOpen(false);

  const activeData = sliderData[currentSlide];

  return (
    <section className="hero">
      <Navbar onMenuOpen={handleMenuOpen} />
      <MobileMenu isOpen={isMenuOpen} onClose={handleMenuClose} />
      
      <div className="hero__image-container">
        <img 
          src={isMobile ? activeData.mobileImage : activeData.desktopImage} 
          alt="Room furniture" 
          className="hero__image"
        />
        {isMobile && <SliderControls onPrev={handlePrev} onNext={handleNext} />}
      </div>

      <div className="hero__content-container">
        <SliderContent 
          title={activeData.title} 
          description={activeData.description} 
        />
        {!isMobile && <SliderControls onPrev={handlePrev} onNext={handleNext} />}
      </div>
    </section>
  );
};

export default HeroSlider;
