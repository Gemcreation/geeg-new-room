import React from 'react';
import arrowLeft from '../assets/images/icon-angle-left.svg';
import arrowRight from '../assets/images/icon-angle-right.svg';

//Creating the slider control separately for easy control at the hero section to display the slider content. Other methode fails me.
// SLIDER CONTROLS COMPONENT
// Handles the next/prev buttons for the hero slider images and the text
const SliderControls = ({ onPrev, onNext }) => {
  return (
    <div className="slider-controls">
      <button className="slider-controls__btn" onClick={onPrev} >
        <img src={arrowLeft} alt="control arrow" />
      </button>
      <button className="slider-controls__btn" onClick={onNext} >
        <img src={arrowRight} alt="control arrow" />
      </button>
    </div>
  );
};

export default SliderControls;
