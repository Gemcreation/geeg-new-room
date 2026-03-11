import React from 'react';
import arrowIcon from '../assets/images/icon-arrow.svg';

// Creating the slider content separately for easy control at the hero section.
// SLIDER CONTENT COMPONENT
// Displays text and Call to Action for the active slide

const SliderContent = ({ title, description }) => {
  return (
    <div className="slider-content">
      <div className="slider-content__inner">
        <h1 className="slider-content__title">{title}</h1>
        <p className="slider-content__description">{description}</p>
        <button className="slider-content__button">
          SHOP NOW
          <img src={arrowIcon} alt="Arrow right" className="slider-content__button-icon" />
        </button>
      </div>
    </div>
  );
};

export default SliderContent;
