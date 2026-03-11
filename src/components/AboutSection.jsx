import React from 'react';
import aboutDark from '../assets/images/image-about-dark.jpg';
import aboutLight from '../assets/images/image-about-light.jpg';

// ===================================
// ABOUT SECTION COMPONENT
// Handles the bottom multi-column section
// ===================================
const AboutSection = () => {
  return (
    <section className="about">
      <div className="about__image-container about__image-container--dark">
        <img src={aboutDark} alt="Dark furniture setup" className="about__image" />
      </div>

      <div className="about__text-container">
        <h2 className="about__title">ABOUT OUR FURNITURE</h2>
        <p className="about__description">
          Our multifunctional collection blends design and function to suit your individual taste. 
          Make each room unique, or pick a cohesive theme that best express your interests and what inspires you. 
          Find the furniture pieces you need, from traditional to contemporary styles or anything in between. 
          Product specialists are available to help you create your dream space.
        </p>
      </div>

      <div className="about__image-container about__image-container--light">
        <img src={aboutLight} alt="Light furniture setup" className="about__image" />
      </div>
    </section>
  );
};

export default AboutSection;
