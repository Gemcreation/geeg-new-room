import React from 'react';
import closeIcon from '../assets/images/icon-close.svg';

// ===================================
// MOBILE MENU COMPONENT
// Handles the full-screen overlay menu for mobile devices
// ===================================
const MobileMenu = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="mobile-menu-overlay">
      <div className="mobile-menu">
        <button className="mobile-menu__close" onClick={onClose} aria-label="Close menu">
          <img src={closeIcon} alt="Close" />
        </button>
        <ul className="mobile-menu__links">
          <li><a href="#home" onClick={onClose}>home</a></li>
          <li><a href="#shop" onClick={onClose}>shop</a></li>
          <li><a href="#about" onClick={onClose}>about</a></li>
          <li><a href="#contact" onClick={onClose}>contact</a></li>
        </ul>
      </div>
      <div className="mobile-menu__backdrop" onClick={onClose}></div>
    </div>
  );
};

export default MobileMenu;
