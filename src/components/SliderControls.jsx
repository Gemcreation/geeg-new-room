import React from 'react';
import arrowLeft from '../assets/images/icon-angle-left.svg';
import arrowRight from '../assets/images/icon-angle-right.svg';

//Creating the slider control separately for easy control at the hero section to display the slider content. Other methode fails me.
// SLIDER CONTROLS COMPONENT
// Handles the next/prev buttons for the hero slider images and the text
const SliderControls = ({ onPrev, onNext }) => {
  return (
    <div className="slider-controls">
      <button className="slider-controls__btn" onClick={onPrev} aria-label="Previous slide">
        <img src={arrowLeft} alt="" />
      </button>
      <button className="slider-controls__btn" onClick={onNext} aria-label="Next slide">
        <img src={arrowRight} alt="" />
      </button>
    </div>
  );
};

export default SliderControls;
