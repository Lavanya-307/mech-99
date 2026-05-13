import React from 'react';
import '../Global.css';
import logo from '../Asserts/Mech-99-logo.png';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <a href="/">
          <img src={logo} alt="Mech 99 Logo" className="navbar-logo" />
        </a>
      </div>
      
      <div className="navbar-links">
        <a href="#how-it-works" className="navbar-link">How it works</a>
        <a href="#services" className="navbar-link">Services</a>
        <a href="#garage-partners" className="navbar-link">Garage Partners</a>
        <a href="#app" className="navbar-link">App</a>
      </div>
      
      <div className="navbar-actions">
        <button className="navbar-button">Book Service</button>
      </div>
    </nav>
  );
};

export default Navbar;
