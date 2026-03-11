import React from 'react';
import logo from '../assets/images/logo.svg';
import hamburger from '../assets/images/icon-hamburger.svg';

// ===================================
// NAVBAR COMPONENT
// Renders the top navigation including the logo and links
// ===================================
const Navbar = ({ onMenuOpen }) => {
  return (
    <nav className="navbar">
      <div className="navbar__mobile-trigger">
        <button className="navbar__hamburger" onClick={onMenuOpen} aria-label="Open mobile menu">
          <img src={hamburger} alt="Menu" />
        </button>
      </div>
      
      <div className="navbar__logo">
        <img src={logo} alt="Room" />
      </div>

      <ul className="navbar__links">
        <li><a href="#home">home</a></li>
        <li><a href="#shop">shop</a></li>
        <li><a href="#about">about</a></li>
        <li><a href="#contact">contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
